import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
  HelpCircle,
  Lightbulb,
  Loader2,
  RotateCcw,
  Sparkles,
  WifiOff,
  BookOpen
} from 'lucide-react';
import type { CaseProgress, CaseScenario, CaseStage, ZoneId } from '../types';
import { askSocraticMentor } from '../services/mentorClient';
import {
  classifyOpenTextGuard,
  evaluatePhase1Placement,
  sanitizeClientText,
  sanitizeLiveDraft,
  shuffleCards,
  ZONE_META
} from '../utils/pedagogy';
import { ConcentricZdpDiagram } from './ConcentricZdpDiagram';
import { BottomSheetMode, MentorBottomSheet } from './MentorBottomSheet';

interface CaseWorkspaceProps {
  scenario: CaseScenario;
  progress: CaseProgress;
  isGeneratingSimilarCase?: boolean;
  onUpdateProgress: (updated: CaseProgress) => void;
  onBackToMap: () => void;
  onFinishToLogbook: () => void;
  onNextCase?: () => void;
  onGenerateAnotherSimilarCase?: () => void;
}

const STAGES: { id: CaseStage; stepNum: number; label: string }[] = [
  { id: 'lectura', stepNum: 1, label: 'Caso' },
  { id: 'fase1', stepNum: 2, label: 'Zonas' },
  { id: 'fase2', stepNum: 3, label: 'Decisión' },
  { id: 'fase3', stepNum: 4, label: 'Reflexión' }
];

export const CaseWorkspace: React.FC<CaseWorkspaceProps> = ({
  scenario,
  progress,
  isGeneratingSimilarCase = false,
  onUpdateProgress,
  onBackToMap,
  onFinishToLogbook,
  onNextCase,
  onGenerateAnotherSimilarCase
}) => {
  const [shuffledCards, setShuffledCards] = useState(() => shuffleCards(scenario.phase1.cards));
  const [placements, setPlacements] = useState<Record<string, ZoneId | null>>(() => {
    const initial: Record<string, ZoneId | null> = {};
    for (const card of scenario.phase1.cards) {
      initial[card.id] = progress.phase1Completed ? card.targetZone : null;
    }
    return initial;
  });

  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [openZoneText, setOpenZoneText] = useState(progress.phase1OpenText || '');
  const [shakeError, setShakeError] = useState(false);
  const [isLoadingMentor, setIsLoadingMentor] = useState(false);
  const [isOfflineNotice, setIsOfflineNotice] = useState(false);

  // Phase 2 local draft states
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(
    progress.phase2SelectedOptionId
  );
  const [consignaText, setConsignaText] = useState(progress.phase2ConsignaText || '');

  // Phase 3 local draft states
  const [metacognitionText, setMetacognitionText] = useState(
    progress.phase3MetacognitionText || ''
  );

  // Bottom sheet state
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetMode, setSheetMode] = useState<BottomSheetMode>('hints');
  const [sheetTitle, setSheetTitle] = useState('Pistas orientadoras');
  const [revealedHintLevel, setRevealedHintLevel] = useState(1);
  const [sheetFeedbackText, setSheetFeedbackText] = useState('');
  const [sheetSource, setSheetSource] = useState<'gemini' | 'local-fallback'>('gemini');
  const [sheetIsError, setSheetIsError] = useState(false);

  const stageIndex = STAGES.findIndex((s) => s.id === progress.currentStage);

  const unassignedCards = useMemo(
    () => shuffledCards.filter((card) => !placements[card.id]),
    [shuffledCards, placements]
  );

  const setStage = (stage: CaseStage) => {
    onUpdateProgress({
      ...progress,
      status: progress.status === 'completado' ? 'completado' : 'en_curso',
      currentStage: stage
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openHintsSheet = () => {
    setSheetMode('hints');
    setSheetTitle('Pistas socráticas');
    setSheetIsError(false);
    setSheetOpen(true);
  };

  const openGuidedAnalysisSheet = () => {
    setSheetMode('guidedAnalysis');
    setSheetTitle('Análisis guiado paso a paso');
    setSheetIsError(false);
    setSheetOpen(true);
  };

  const showFeedbackSheet = (
    title: string,
    text: string,
    source: 'gemini' | 'local-fallback',
    isError: boolean
  ) => {
    if (source === 'local-fallback') setIsOfflineNotice(true);
    setSheetMode('feedback');
    setSheetTitle(title);
    setSheetFeedbackText(text);
    setSheetSource(source);
    setSheetIsError(isError);
    setSheetOpen(true);
  };

  const handleAssignCard = (cardId: string, zone: ZoneId) => {
    setPlacements((prev) => ({ ...prev, [cardId]: zone }));
  };

  const handleRemoveCard = (cardId: string) => {
    setPlacements((prev) => ({ ...prev, [cardId]: null }));
  };

  const handleShuffleUnplacedOrReset = () => {
    if (progress.phase1Completed) return;
    const cleared: Record<string, ZoneId | null> = {};
    for (const c of scenario.phase1.cards) cleared[c.id] = null;
    setPlacements(cleared);
    setSelectedCardId(null);
    setShuffledCards(shuffleCards(scenario.phase1.cards));
  };

  const triggerShake = () => {
    setShakeError(true);
    window.setTimeout(() => setShakeError(false), 400);
  };

  const handleVerifyPhase1 = async () => {
    const evalResult = evaluatePhase1Placement(scenario, placements);

    if (!evalResult.isComplete) {
      triggerShake();
      showFeedbackSheet(
        'Faltan tarjetas por ubicar',
        'Ubicá todas las tarjetas en su círculo (o en el área de descarte si corresponde) antes de comprobar tu mapeo.',
        'local-fallback',
        true
      );
      return;
    }

    // Check openZone text if this case has one (Cases 4 & 5)
    if (scenario.phase1.openZone) {
      const openGuard = classifyOpenTextGuard(openZoneText, scenario, 'openZone');
      if (!openGuard.valid && openGuard.socraticPrompt) {
        triggerShake();
        showFeedbackSheet(
          'Completá tu formulación docente',
          openGuard.socraticPrompt,
          'local-fallback',
          true
        );
        return;
      }
    }

    if (!evalResult.isCorrect) {
      triggerShake();
      const firstError = evalResult.misplacedCards[0];
      const misplacedSummary = evalResult.misplacedCards
        .map(
          (m) =>
            `- Tarjeta "${m.label}" colocada en ${
              m.placed ? ZONE_META[m.placed].shortTitle : 'ninguna'
            } (esperada: ${ZONE_META[m.expected].shortTitle}).`
        )
        .join('\n');

      const nextAttempts = progress.phase1Attempts + 1;
      const errorNote = `Intento ${nextAttempts}: ubicó "${firstError.label.slice(0, 60)}..." en ${
        firstError.placed ? ZONE_META[firstError.placed].shortTitle : 'sin zona'
      }.`;

      onUpdateProgress({
        ...progress,
        status: progress.status === 'completado' ? 'completado' : 'en_curso',
        phase1Attempts: nextAttempts,
        phase1ErrorsLog: [...progress.phase1ErrorsLog, errorNote]
      });

      setIsLoadingMentor(true);
      const mentorResp = await askSocraticMentor({
        action: 'phase1_error',
        caseTitle: scenario.title,
        caseContext: `${scenario.contextLabel} en ${scenario.location}`,
        theoreticalAxis: scenario.theoreticalAxis,
        misplacedSummary,
        fallbackMessage: firstError.hint
      });
      setIsLoadingMentor(false);

      showFeedbackSheet(
        'Revisemos este mapeo desde la teoría',
        mentorResp.message ?? firstError.hint,
        mentorResp.source,
        true
      );
      return;
    }

    // Placement is correct! If openZone exists, evaluate it via Gemini/fallback
    let openZoneFeedback =
      'Zonas mapeadas con precisión: identificaste lo ya consolidado (ZDR), el espacio relacional de mediación (ZDP) y el horizonte de autonomía futura.';
    let feedbackSrc: 'gemini' | 'local-fallback' = 'local-fallback';

    if (scenario.phase1.openZone) {
      setIsLoadingMentor(true);
      const mentorResp = await askSocraticMentor({
        action: 'phase1_open',
        caseTitle: scenario.title,
        caseContext: `${scenario.contextLabel} en ${scenario.location}`,
        theoreticalAxis: scenario.theoreticalAxis,
        studentInput: openZoneText,
        fallbackMessage: scenario.phase1.openZone.fallbackFeedback
      });
      setIsLoadingMentor(false);
      openZoneFeedback = mentorResp.message ?? scenario.phase1.openZone.fallbackFeedback;
      feedbackSrc = mentorResp.source;
      if (feedbackSrc === 'local-fallback') setIsOfflineNotice(true);
    }

    onUpdateProgress({
      ...progress,
      status: progress.status === 'completado' ? 'completado' : 'en_curso',
      phase1Completed: true,
      phase1OpenText: sanitizeClientText(openZoneText, 500),
      phase1MentorFeedback: openZoneFeedback
    });
  };

  const handleCheckPhase2Choice = async () => {
    if (!selectedOptionId) {
      triggerShake();
      showFeedbackSheet(
        'Elegí una intervención',
        'Seleccioná una de las opciones docentes antes de comprobar tu decisión en el aula.',
        'local-fallback',
        true
      );
      return;
    }

    const chosen = scenario.phase2.options.find((o) => o.id === selectedOptionId);
    if (!chosen) return;

    const nextAttempts = progress.phase2Attempts + 1;

    if (!chosen.isBest) {
      triggerShake();
      onUpdateProgress({
        ...progress,
        phase2SelectedOptionId: chosen.id,
        phase2Attempts: nextAttempts,
        phase2ErrorsLog: [
          ...progress.phase2ErrorsLog,
          `Intento ${nextAttempts}: "${chosen.theoreticalTag}" (${chosen.label.slice(0, 65)}...)`
        ]
      });

      setIsLoadingMentor(true);
      const mentorResp = await askSocraticMentor({
        action: 'phase2_choice',
        caseTitle: scenario.title,
        caseContext: `${scenario.contextLabel} en ${scenario.location}`,
        theoreticalAxis: scenario.theoreticalAxis,
        selectedOptionLabel: chosen.label,
        isCorrectChoice: false,
        fallbackMessage: `${chosen.feedback}\n\n${chosen.followUpQuestion}`
      });
      setIsLoadingMentor(false);

      showFeedbackSheet(
        'Repensar la intervención en el aula',
        mentorResp.message ?? `${chosen.feedback}\n\n${chosen.followUpQuestion}`,
        mentorResp.source,
        true
      );
      return;
    }

    // Correct choice!
    setIsLoadingMentor(true);
    const mentorResp = await askSocraticMentor({
      action: 'phase2_choice',
      caseTitle: scenario.title,
      caseContext: `${scenario.contextLabel} en ${scenario.location}`,
      theoreticalAxis: scenario.theoreticalAxis,
      selectedOptionLabel: chosen.label,
      isCorrectChoice: true,
      fallbackMessage: `${chosen.feedback}\n\n${chosen.followUpQuestion}`
    });
    setIsLoadingMentor(false);

    if (mentorResp.source === 'local-fallback') setIsOfflineNotice(true);

    onUpdateProgress({
      ...progress,
      phase2SelectedOptionId: chosen.id,
      phase2Attempts: nextAttempts,
      phase2Completed: true,
      phase2MentorFeedback: mentorResp.message ?? `${chosen.feedback}\n\n${chosen.followUpQuestion}`
    });
  };

  const handleSubmitConsigna = async () => {
    const guard = classifyOpenTextGuard(consignaText, scenario, 'consigna');
    if (!guard.valid && guard.socraticPrompt) {
      triggerShake();
      showFeedbackSheet(
        'Afiná tu consigna para el aula',
        guard.socraticPrompt,
        'local-fallback',
        true
      );
      return;
    }

    setIsLoadingMentor(true);
    const mentorResp = await askSocraticMentor({
      action: 'phase2_consigna',
      caseTitle: scenario.title,
      caseContext: `${scenario.contextLabel} en ${scenario.location}`,
      theoreticalAxis: scenario.theoreticalAxis,
      studentInput: consignaText,
      fallbackMessage: scenario.phase2.consignaFallback
    });
    setIsLoadingMentor(false);

    if (mentorResp.source === 'local-fallback') setIsOfflineNotice(true);

    onUpdateProgress({
      ...progress,
      phase2ConsignaText: sanitizeClientText(consignaText, 500),
      phase2MentorFeedback: mentorResp.message ?? scenario.phase2.consignaFallback,
      currentStage: 'fase3'
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveMetacognition = async () => {
    const guard = classifyOpenTextGuard(metacognitionText, scenario, 'metacognition');
    if (!guard.valid && guard.socraticPrompt) {
      triggerShake();
      showFeedbackSheet(
        'Compartí tu reflexión breve',
        guard.socraticPrompt,
        'local-fallback',
        true
      );
      return;
    }

    setIsLoadingMentor(true);
    const fallbackSynthesis = `Tu reflexión conecta la práctica situada en ${scenario.location} con la mirada relacional de la ZDP. Llevá esta pregunta al Aula-Taller: ¿qué artefacto o diálogo cambiarías en tu propia planificación si el grupo "no arranca"?`;
    const mentorResp = await askSocraticMentor({
      action: 'phase3_metacognition',
      caseTitle: scenario.title,
      caseContext: `${scenario.contextLabel} en ${scenario.location}`,
      theoreticalAxis: scenario.theoreticalAxis,
      studentInput: metacognitionText,
      fallbackMessage: fallbackSynthesis
    });
    setIsLoadingMentor(false);

    if (mentorResp.source === 'local-fallback') setIsOfflineNotice(true);

    onUpdateProgress({
      ...progress,
      status: 'completado',
      phase3MetacognitionText: sanitizeClientText(metacognitionText, 500),
      phase3MentorFeedback: mentorResp.message ?? fallbackSynthesis,
      completedAt: new Date().toISOString()
    });
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-4 sm:py-6 pb-16">
      {/* Compact Workspace Navigation & Stage Stepper */}
      <div className="pb-4 border-b border-[#E5DEC9]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackToMap}
            className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#525860] hover:text-[#24292E] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Todos los casos</span>
          </button>

          <div className="flex items-center gap-3 text-xs text-[#525860]">
            {isOfflineNotice && (
              <span className="inline-flex items-center gap-1 text-[#9E3E26] font-medium">
                <WifiOff className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Modo offline (retroalimentación local activa)</span>
              </span>
            )}
            <span className="font-mono-tabular font-semibold text-[#2E5E4E]">
              Caso 0{scenario.number} · {scenario.difficulty}
            </span>
          </div>
        </div>

        {/* 4-Step Stage Progress Bar */}
        <nav aria-label="Etapas del caso" className="mt-3 grid grid-cols-4 gap-1.5 sm:gap-2">
          {STAGES.map((st, idx) => {
            const isCurrent = st.id === progress.currentStage;
            const isUnlocked =
              idx === 0 ||
              (idx === 1 && progress.status !== 'pendiente') ||
              (idx === 2 && progress.phase1Completed) ||
              (idx === 3 && progress.phase2Completed && Boolean(progress.phase2ConsignaText));

            return (
              <button
                key={st.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => isUnlocked && setStage(st.id)}
                className={`min-h-[44px] rounded-xl px-2 py-2 text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 whitespace-nowrap ${
                  isCurrent
                    ? 'bg-[#2E5E4E] text-white'
                    : isUnlocked
                      ? 'bg-white border border-[#E5DEC9] text-[#24292E] hover:bg-[#F3EFE6]'
                      : 'bg-[#EFEAE0]/60 text-[#7A8087] cursor-not-allowed'
                }`}
              >
                <span className="font-mono-tabular">{st.stepNum}.</span>
                <span>{st.label}</span>
                {idx < stageIndex && isUnlocked && (
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#D49A3A] hidden sm:inline" aria-hidden="true" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* STAGE 1: LECTURA DEL CASO */}
      {progress.currentStage === 'lectura' && (
        <div className="mt-6 max-w-3xl mx-auto">
          <div className="rounded-3xl bg-white border border-[#E5DEC9] p-5 sm:p-8">
            <p className="text-xs font-medium text-[#2E5E4E]">
              {scenario.contextLabel} · {scenario.location}
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#24292E] mt-1.5 leading-snug text-balance">
              {scenario.title}
            </h1>
            <p className="text-xs text-[#525860] mt-2">{scenario.theoreticalAxis}</p>

            <div className="mt-5 pt-5 border-t border-[#F0EAE0] text-base sm:text-[17px] text-[#24292E] leading-relaxed">
              {scenario.narrative.map((seg, idx) =>
                seg.highlight ? (
                  <strong key={idx} className="font-semibold text-[#9E3E26]">
                    {seg.text}
                  </strong>
                ) : (
                  <span key={idx}>{seg.text}</span>
                )
              )}
            </div>

            <div className="mt-5 rounded-2xl bg-[#FAF7F2] border border-[#E5DEC9] p-4">
              <p className="text-xs font-semibold text-[#2E5E4E] mb-1">
                Mirada situada y no estigmatizante
              </p>
              <p className="text-sm text-[#3C4248] leading-relaxed">{scenario.culturalNote}</p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setStage('fase1')}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#B85035] px-6 py-3 text-sm font-semibold text-white hover:bg-[#9E3E26] transition-colors"
              >
                <span>Ir a mapear las Zonas</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: FASE 1 — MAPEA LAS ZONAS */}
      {progress.currentStage === 'fase1' && (
        <div className="mt-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#24292E]">
                Fase 1 · Mapeá las Zonas
              </h2>
              <p className="text-sm text-[#3C4248] mt-1">{scenario.phase1.instruction}</p>
            </div>
            <button
              type="button"
              onClick={openHintsSheet}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D49A3A] bg-[#FDF9F0] px-4 py-2 text-xs font-semibold text-[#8A5D12] hover:bg-[#F7EED7] transition-colors whitespace-nowrap shrink-0 self-start"
            >
              <Lightbulb className="w-4 h-4" aria-hidden="true" />
              <span>¿Necesito una pista?</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left/Top: Interactive Concentric Diagram & Zones */}
            <div className="lg:col-span-7">
              <ConcentricZdpDiagram
                cards={scenario.phase1.cards}
                placements={placements}
                selectedCardId={selectedCardId}
                hasDistractor={scenario.phase1.hasDistractor}
                openZone={scenario.phase1.openZone}
                openZoneText={openZoneText}
                onOpenZoneTextChange={setOpenZoneText}
                onAssignCardToZone={handleAssignCard}
                onRemoveCardFromZone={handleRemoveCard}
                onSelectCard={setSelectedCardId}
                isValidatedSuccess={progress.phase1Completed}
                shakeError={shakeError}
                locked={progress.phase1Completed}
              />
            </div>

            {/* Right/Bottom: Card Tray & Verification Controls */}
            <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-20">
              <div className="rounded-2xl bg-white border border-[#E5DEC9] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3 className="text-sm font-semibold text-[#24292E]">
                    Tarjetas disponibles ({unassignedCards.length})
                  </h3>
                  {!progress.phase1Completed && (
                    <button
                      type="button"
                      onClick={handleShuffleUnplacedOrReset}
                      className="min-h-[36px] inline-flex items-center gap-1 text-xs font-medium text-[#525860] hover:text-[#24292E]"
                    >
                      <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Reiniciar tarjetas</span>
                    </button>
                  )}
                </div>

                {unassignedCards.length === 0 ? (
                  <p className="text-xs text-[#2E5E4E] bg-[#EEF5F1] rounded-xl p-3">
                    Todas las tarjetas están ubicadas en el mapa. Cuando estés listo/a, comprobá tu análisis.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {unassignedCards.map((card) => {
                      const isSelected = selectedCardId === card.id;
                      return (
                        <button
                          key={card.id}
                          type="button"
                          draggable={!progress.phase1Completed}
                          onDragStart={(e) => {
                            e.dataTransfer.setData('text/plain', card.id);
                            setSelectedCardId(card.id);
                          }}
                          onClick={() => setSelectedCardId(isSelected ? null : card.id)}
                          className={`w-full min-h-[52px] text-left rounded-xl border p-3.5 text-sm leading-snug transition-all cursor-pointer ${
                            isSelected
                              ? 'border-[#B85035] bg-[#FBF1EE] text-[#24292E] ring-2 ring-[#B85035]/30'
                              : 'border-[#D5CFC2] bg-[#FAF7F2] text-[#24292E] hover:bg-white hover:border-[#B85035]/60'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span>{card.label}</span>
                            <span
                              className={`text-[11px] font-semibold whitespace-nowrap shrink-0 mt-0.5 ${
                                isSelected ? 'text-[#B85035]' : 'text-[#5E656E]'
                              }`}
                            >
                              {isSelected ? 'Seleccionada' : 'Tocar'}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Guided analysis unlock after 3+ failed attempts */}
                {progress.phase1Attempts >= 3 && !progress.phase1Completed && (
                  <button
                    type="button"
                    onClick={openGuidedAnalysisSheet}
                    className="mt-4 w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#2E5E4E] bg-[#EEF5F1] px-4 py-2 text-xs font-semibold text-[#2E5E4E] hover:bg-[#DFECE5] transition-colors"
                  >
                    <Compass className="w-4 h-4" aria-hidden="true" />
                    <span>Ver análisis guiado paso a paso</span>
                  </button>
                )}

                {!progress.phase1Completed ? (
                  <button
                    type="button"
                    disabled={isLoadingMentor}
                    onClick={handleVerifyPhase1}
                    className="mt-4 w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#B85035] px-5 py-3 text-sm font-semibold text-white hover:bg-[#9E3E26] disabled:opacity-60 transition-colors"
                  >
                    {isLoadingMentor ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>Consultando al Mentor...</span>
                      </>
                    ) : (
                      <span>Comprobar zonas</span>
                    )}
                  </button>
                ) : (
                  <div className="mt-4 space-y-3">
                    <div className="rounded-xl bg-[#EEF5F1] border border-[#2E5E4E]/30 p-3.5">
                      <p className="text-xs font-semibold text-[#2E5E4E] flex items-center gap-1.5 mb-1">
                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                        <span>Zonas validadas</span>
                      </p>
                      <p className="text-xs text-[#24292E] leading-relaxed">
                        {progress.phase1MentorFeedback}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setStage('fase2')}
                      className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#2E5E4E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#244B3E] transition-colors"
                    >
                      <span>Pasar a Decisión en el Aula</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 3: FASE 2 — DECISIÓN EN EL AULA */}
      {progress.currentStage === 'fase2' && (
        <div className="mt-6 max-w-3xl mx-auto space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#24292E]">
                Fase 2 · Decisión en el Aula
              </h2>
              <p className="text-sm text-[#3C4248] mt-1">
                Con el mapa de zonas claro, surge una escena crítica. ¿Cómo intervenís?
              </p>
            </div>
            <button
              type="button"
              onClick={openHintsSheet}
              className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#D49A3A] bg-[#FDF9F0] px-4 py-2 text-xs font-semibold text-[#8A5D12] hover:bg-[#F7EED7] transition-colors whitespace-nowrap shrink-0 self-start"
            >
              <Lightbulb className="w-4 h-4" aria-hidden="true" />
              <span>¿Necesito una pista?</span>
            </button>
          </div>

          {/* Critical Incident Card */}
          <div className="rounded-2xl bg-[#FBF1EE] border border-[#B85035]/30 p-5">
            <p className="text-xs font-semibold text-[#9E3E26] mb-1.5">
              Situación crítica en el aula
            </p>
            <p className="text-base text-[#24292E] leading-relaxed font-medium">
              {scenario.phase2.criticalIncident}
            </p>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {scenario.phase2.options.map((opt, idx) => {
              const isSelected = selectedOptionId === opt.id;
              const isConfirmedBest = progress.phase2Completed && opt.isBest;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={progress.phase2Completed}
                  onClick={() => setSelectedOptionId(opt.id)}
                  className={`w-full min-h-[56px] text-left rounded-2xl border p-4 transition-all ${
                    isConfirmedBest
                      ? 'border-[#2E5E4E] bg-[#EEF5F1] ring-2 ring-[#2E5E4E]/25'
                      : isSelected
                        ? 'border-[#B85035] bg-white ring-2 ring-[#B85035]/30'
                        : 'border-[#E5DEC9] bg-white hover:border-[#C8BEA8]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <span
                      className={`font-mono-tabular text-xs font-bold w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                        isConfirmedBest
                          ? 'bg-[#2E5E4E] text-white'
                          : isSelected
                            ? 'bg-[#B85035] text-white'
                            : 'bg-[#F3EFE6] text-[#525860]'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-sm sm:text-[15px] text-[#24292E] leading-relaxed">
                      {opt.label}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {!progress.phase2Completed ? (
            <button
              type="button"
              disabled={isLoadingMentor}
              onClick={handleCheckPhase2Choice}
              className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#B85035] px-5 py-3 text-sm font-semibold text-white hover:bg-[#9E3E26] disabled:opacity-60 transition-colors"
            >
              {isLoadingMentor ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Analizando decisión...</span>
                </>
              ) : (
                <span>Comprobar intervención</span>
              )}
            </button>
          ) : (
            <div className="space-y-4 pt-2">
              <div className="rounded-2xl bg-[#EEF5F1] border border-[#2E5E4E]/35 p-4 sm:p-5">
                <p className="text-xs font-semibold text-[#2E5E4E] flex items-center gap-1.5 mb-1.5">
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>Devolución formativa · Mentoría Socrática</span>
                </p>
                <p className="text-sm text-[#24292E] leading-relaxed whitespace-pre-line">
                  {progress.phase2MentorFeedback}
                </p>
              </div>

              {/* Open-ended Consigna Writing */}
              <div className="rounded-2xl bg-white border border-[#E5DEC9] p-5">
                <label
                  htmlFor="consigna-input"
                  className="block text-sm font-semibold text-[#24292E] mb-1.5"
                >
                  Tu voz en el aula · Redactá la consigna
                </label>
                <p className="text-sm text-[#3C4248] mb-3 leading-relaxed">
                  {scenario.phase2.consignaPrompt}
                </p>
                <textarea
                  id="consigna-input"
                  value={consignaText}
                  maxLength={500}
                  rows={3}
                  onChange={(e) => setConsignaText(sanitizeLiveDraft(e.target.value, 500))}
                  placeholder={scenario.phase2.consignaPlaceholder}
                  className="w-full rounded-xl border border-[#D5CFC2] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#24292E] placeholder:text-[#787F87] focus:outline-none focus:ring-2 focus:ring-[#2E5E4E]/35 focus:border-[#2E5E4E]"
                />
                <div className="mt-1.5 flex items-center justify-between text-xs text-[#5E656E]">
                  <span>Mínimo 15 caracteres · Máx. 500</span>
                  <span className="font-mono-tabular">{consignaText.length}/500</span>
                </div>

                <button
                  type="button"
                  disabled={isLoadingMentor}
                  onClick={handleSubmitConsigna}
                  className="mt-4 w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#2E5E4E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#244B3E] disabled:opacity-60 transition-colors"
                >
                  {isLoadingMentor ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Evaluando consigna...</span>
                    </>
                  ) : (
                    <>
                      <span>Enviar consigna y pasar a Reflexión</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* STAGE 4: FASE 3 — MENTORÍA SOCRÁTICA Y METARREFLEXIÓN */}
      {progress.currentStage === 'fase3' && (
        <div className="mt-6 max-w-3xl mx-auto space-y-5">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#24292E]">
              Fase 3 · Mentoría Socrática y Síntesis
            </h2>
            <p className="text-sm text-[#3C4248] mt-1">
              Devolución sobre tu consigna docente, ficha teórica desbloqueada y metarreflexión final.
            </p>
          </div>

          {/* Mentor feedback on Consigna */}
          <div className="rounded-2xl bg-white border border-[#E5DEC9] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <span className="text-xs font-semibold text-[#2E5E4E] inline-flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4" aria-hidden="true" />
                <span>Devolución socrática sobre tu consigna</span>
              </span>
              <span className="text-[11px] text-[#525860]">
                Orientación asistida por IA · Basada en la bibliografía de la cátedra
              </span>
            </div>

            {progress.phase2ConsignaText && (
              <p className="text-xs text-[#525860] bg-[#FAF7F2] rounded-xl p-3 mb-3 italic">
                Tu consigna: &ldquo;{progress.phase2ConsignaText}&rdquo;
              </p>
            )}

            <p className="text-sm sm:text-[15px] text-[#24292E] leading-relaxed whitespace-pre-line">
              {progress.phase2MentorFeedback}
            </p>
          </div>

          {/* Unlocked Theoretical Sheet */}
          <div className="rounded-2xl bg-[#EEF5F1] border border-[#2E5E4E]/30 p-5">
            <p className="text-xs font-semibold text-[#2E5E4E] inline-flex items-center gap-1.5">
              <BookOpen className="w-4 h-4" aria-hidden="true" />
              <span>Ficha teórica desbloqueada</span>
            </p>
            <h3 className="font-display text-lg font-semibold text-[#24292E] mt-1.5">
              {scenario.phase3.theoreticalSheet.title}
            </h3>
            <p className="text-xs text-[#525860] mt-0.5">
              {scenario.phase3.theoreticalSheet.authors}
            </p>
            <p className="text-sm text-[#24292E] mt-3 leading-relaxed">
              {scenario.phase3.theoreticalSheet.summary}
            </p>
            <blockquote className="mt-4 pt-3 border-t border-[#2E5E4E]/20 text-sm italic text-[#2E5E4E]">
              &ldquo;{scenario.phase3.theoreticalSheet.quote}&rdquo;
              <footer className="not-italic text-xs font-semibold mt-1 text-[#3C4248]">
                — {scenario.phase3.theoreticalSheet.quoteAuthor}
              </footer>
            </blockquote>
          </div>

          {/* Metacognition Reflection */}
          <div className="rounded-2xl bg-white border border-[#E5DEC9] p-5">
            <label
              htmlFor="metacognition-input"
              className="block text-sm font-semibold text-[#24292E] mb-1.5"
            >
              Pregunta de metarreflexión para tu Bitácora
            </label>
            <p className="text-sm text-[#3C4248] mb-3 leading-relaxed">
              {scenario.phase3.metacognitionPrompt}
            </p>
            <textarea
              id="metacognition-input"
              value={metacognitionText}
              maxLength={500}
              rows={3}
              onChange={(e) => setMetacognitionText(sanitizeLiveDraft(e.target.value, 500))}
              placeholder="Anotá tu reflexión para compartir luego en el Aula-Taller..."
              className="w-full rounded-xl border border-[#D5CFC2] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#24292E] placeholder:text-[#787F87] focus:outline-none focus:ring-2 focus:ring-[#B85035]/35 focus:border-[#B85035]"
            />
            <div className="mt-1.5 flex items-center justify-between text-xs text-[#5E656E]">
              <span>Mínimo 15 caracteres</span>
              <span className="font-mono-tabular">{metacognitionText.length}/500</span>
            </div>

            {progress.phase3MentorFeedback && (
              <div className="mt-4 rounded-xl bg-[#FDF9F0] border border-[#D49A3A]/40 p-4">
                <p className="text-xs font-semibold text-[#8A5D12] mb-1">
                  Cierre del Mentor para llevar al Aula-Taller
                </p>
                <p className="text-sm text-[#24292E] leading-relaxed">
                  {progress.phase3MentorFeedback}
                </p>
              </div>
            )}

            <div className="mt-4 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                disabled={isLoadingMentor}
                onClick={handleSaveMetacognition}
                className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#B85035] px-5 py-3 text-sm font-semibold text-white hover:bg-[#9E3E26] disabled:opacity-60 transition-colors"
              >
                {isLoadingMentor ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span>Guardando reflexión...</span>
                  </>
                ) : (
                  <span>
                    {progress.status === 'completado'
                      ? 'Actualizar reflexión en Bitácora'
                      : 'Guardar en mi Bitácora y completar caso'}
                  </span>
                )}
              </button>

              {progress.status === 'completado' && (
                <>
                  {isGeneratingSimilarCase ? (
                    <span className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#EEF5F1] px-4 py-3 text-xs font-semibold text-[#2E5E4E] whitespace-nowrap shrink-0">
                      <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                      <span>Sumando caso similar...</span>
                    </span>
                  ) : onNextCase ? (
                    <button
                      type="button"
                      onClick={onNextCase}
                      className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#2E5E4E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#244B3E] transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>Siguiente caso</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  ) : (
                    onGenerateAnotherSimilarCase && (
                      <button
                        type="button"
                        onClick={onGenerateAnotherSimilarCase}
                        className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#2E5E4E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#244B3E] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>Sumar nuevo caso similar</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    )
                  )}
                  <button
                    type="button"
                    onClick={onFinishToLogbook}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#D5CFC2] bg-white px-5 py-3 text-sm font-semibold text-[#24292E] hover:bg-[#FAF7F2] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Ver Bitácora</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Bottom Sheet for Socratic Hints, Error Feedback, and Guided Analysis */}
      <MentorBottomSheet
        open={sheetOpen}
        mode={sheetMode}
        onClose={() => setSheetOpen(false)}
        title={sheetTitle}
        hints={scenario.phase1.hints}
        revealedHintLevel={revealedHintLevel}
        onRevealNextHint={() => setRevealedHintLevel((lvl) => Math.min(3, lvl + 1))}
        feedbackText={sheetFeedbackText}
        feedbackSource={sheetSource}
        isErrorFeedback={sheetIsError}
        guidedSteps={scenario.phase1.guidedAnalysis}
      />
    </section>
  );
};
