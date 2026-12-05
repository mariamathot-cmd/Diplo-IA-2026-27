import { useEffect, useState } from 'react';
import { BookOpen, FileText, Map, Home } from 'lucide-react';
import { CASES } from './data/cases';
import type { AppView, CaseProgress, CaseScenario, TextScale } from './types';
import { createInitialProgress } from './utils/pedagogy';
import { generateSimilarCase } from './services/caseGeneratorClient';
import { WelcomeView } from './components/WelcomeView';
import { CaseMapView } from './components/CaseMapView';
import { CaseWorkspace } from './components/CaseWorkspace';
import { GlossaryView } from './components/GlossaryView';
import { LogbookView } from './components/LogbookView';

const STORAGE_KEY = 'andamios_zdp_puce_v1';

interface StoredAppState {
  alias: string;
  textScale: TextScale;
  progressMap: Record<string, CaseProgress>;
  generatedCases: CaseScenario[];
  spawnedFromIds: string[];
}

function loadStoredState(): StoredAppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        alias: '',
        textScale: 'md',
        progressMap: {},
        generatedCases: [],
        spawnedFromIds: []
      };
    }
    const parsed = JSON.parse(raw) as Partial<StoredAppState>;
    return {
      alias: typeof parsed.alias === 'string' ? parsed.alias : '',
      textScale:
        parsed.textScale === 'sm' || parsed.textScale === 'md' || parsed.textScale === 'lg'
          ? parsed.textScale
          : 'md',
      progressMap:
        parsed.progressMap && typeof parsed.progressMap === 'object' ? parsed.progressMap : {},
      generatedCases: Array.isArray(parsed.generatedCases) ? parsed.generatedCases : [],
      spawnedFromIds: Array.isArray(parsed.spawnedFromIds) ? parsed.spawnedFromIds : []
    };
  } catch {
    return {
      alias: '',
      textScale: 'md',
      progressMap: {},
      generatedCases: [],
      spawnedFromIds: []
    };
  }
}

export default function App() {
  const [storedState, setStoredState] = useState<StoredAppState>(() => loadStoredState());
  const [view, setView] = useState<AppView>('welcome');
  const [activeCaseId, setActiveCaseId] = useState<string>(CASES[0].id);
  const [caseSessionVersion, setCaseSessionVersion] = useState<number>(0);
  const [isGeneratingCase, setIsGeneratingCase] = useState<boolean>(false);

  // Persist automatically in localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(storedState));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [storedState]);

  // Apply accessible font scale attribute
  useEffect(() => {
    document.documentElement.setAttribute('data-text-scale', storedState.textScale);
  }, [storedState.textScale]);

  const allCases = [...CASES, ...storedState.generatedCases];

  const completedCount = allCases.filter(
    (c) => storedState.progressMap[c.id]?.status === 'completado'
  ).length;

  const handleSaveAlias = (alias: string) => {
    setStoredState((prev) => ({ ...prev, alias }));
  };

  const handleCycleTextScale = (direction: 'down' | 'up') => {
    const order: TextScale[] = ['sm', 'md', 'lg'];
    const idx = order.indexOf(storedState.textScale);
    const nextIdx =
      direction === 'up' ? Math.min(order.length - 1, idx + 1) : Math.max(0, idx - 1);
    setStoredState((prev) => ({ ...prev, textScale: order[nextIdx] }));
  };

  const handleSelectCase = (caseId: string, reset = false) => {
    setActiveCaseId(caseId);
    if (reset) {
      setCaseSessionVersion((v) => v + 1);
    }
    setStoredState((prev) => {
      const existing = prev.progressMap[caseId];
      const nextProgress =
        reset || !existing
          ? { ...createInitialProgress(caseId), status: 'en_curso' as const }
          : existing;
      return {
        ...prev,
        progressMap: {
          ...prev.progressMap,
          [caseId]: nextProgress
        }
      };
    });
    setView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const spawnSimilarCaseFrom = async (baseCaseId: string, markSourceSpawned = false) => {
    const currentPool = [...CASES, ...storedState.generatedCases];
    const baseScenario =
      currentPool.find((c) => c.id === baseCaseId) ?? CASES[0];
    setIsGeneratingCase(true);
    try {
      const { scenario: newScenario } = await generateSimilarCase(
        baseScenario,
        currentPool.length + 1,
        currentPool
      );
      setStoredState((prev) => {
        const updatedPool = [...CASES, ...prev.generatedCases];
        const finalScenario: CaseScenario = {
          ...newScenario,
          number: updatedPool.length + 1
        };
        return {
          ...prev,
          generatedCases: [...prev.generatedCases, finalScenario],
          spawnedFromIds:
            markSourceSpawned && !prev.spawnedFromIds.includes(baseCaseId)
              ? [...prev.spawnedFromIds, baseCaseId]
              : prev.spawnedFromIds
        };
      });
    } finally {
      setIsGeneratingCase(false);
    }
  };

  const handleUpdateProgress = (updated: CaseProgress) => {
    const wasAlreadyCompleted =
      storedState.progressMap[updated.caseId]?.status === 'completado';
    const isNowCompleted = updated.status === 'completado';
    const alreadySpawned = storedState.spawnedFromIds.includes(updated.caseId);

    setStoredState((prev) => ({
      ...prev,
      progressMap: {
        ...prev.progressMap,
        [updated.caseId]: updated
      }
    }));

    // When a case is completed for the first time, keep it in the list and add a new similar case
    if (isNowCompleted && !wasAlreadyCompleted && !alreadySpawned && !isGeneratingCase) {
      void spawnSimilarCaseFrom(updated.caseId, true);
    }
  };

  const handleResetAll = () => {
    setStoredState((prev) => ({
      ...prev,
      progressMap: {},
      generatedCases: [],
      spawnedFromIds: []
    }));
  };

  const activeScenario = allCases.find((c) => c.id === activeCaseId) ?? allCases[0];
  const activeProgress =
    storedState.progressMap[activeScenario.id] ?? createInitialProgress(activeScenario.id);
  const nextPendingScenario =
    allCases.find(
      (c) =>
        c.id !== activeScenario.id &&
        storedState.progressMap[c.id]?.status !== 'completado'
    ) ??
    allCases.find((c) => c.number > activeScenario.number);

  const navigateView = (nextView: AppView) => {
    setView(nextView);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#24292E]">
      {/* Compact 3-zone Top Bar (< 56px height) */}
      <header className="no-print sticky top-0 z-30 h-14 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E5DEC9]">
        <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigateView('welcome')}
            className="font-display text-base sm:text-lg font-semibold tracking-tight text-[#24292E] whitespace-nowrap shrink-0 hover:text-[#B85035] transition-colors"
          >
            Andamios en Juego
          </button>

          {/* Zone 2: Clean single-line text nav links on desktop */}
          <nav
            aria-label="Navegación principal"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#525860]"
          >
            <button
              type="button"
              onClick={() => navigateView('welcome')}
              className={`whitespace-nowrap shrink-0 hover:text-[#24292E] transition-colors ${
                view === 'welcome' ? 'text-[#B85035] font-semibold underline underline-offset-4' : ''
              }`}
            >
              Inicio
            </button>
            <button
              type="button"
              onClick={() => navigateView('cases')}
              className={`whitespace-nowrap shrink-0 hover:text-[#24292E] transition-colors ${
                view === 'cases' || view === 'workspace'
                  ? 'text-[#B85035] font-semibold underline underline-offset-4'
                  : ''
              }`}
            >
              Escenarios
            </button>
            <button
              type="button"
              onClick={() => navigateView('glossary')}
              className={`whitespace-nowrap shrink-0 hover:text-[#24292E] transition-colors ${
                view === 'glossary' ? 'text-[#B85035] font-semibold underline underline-offset-4' : ''
              }`}
            >
              Glosario
            </button>
            <button
              type="button"
              onClick={() => navigateView('logbook')}
              className={`whitespace-nowrap shrink-0 hover:text-[#24292E] transition-colors ${
                view === 'logbook' ? 'text-[#B85035] font-semibold underline underline-offset-4' : ''
              }`}
            >
              Bitácora
            </button>
          </nav>

          {/* Zone 3: Accessible text scale controls + primary action */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              className="inline-flex items-center rounded-lg border border-[#E5DEC9] bg-white"
              role="group"
              aria-label="Tamaño de texto"
            >
              <button
                type="button"
                onClick={() => handleCycleTextScale('down')}
                disabled={storedState.textScale === 'sm'}
                aria-label="Reducir tamaño de texto"
                className="min-h-[36px] min-w-[36px] px-2 text-xs font-semibold text-[#24292E] disabled:opacity-40 hover:bg-[#F3EFE6] rounded-l-lg transition-colors"
              >
                A-
              </button>
              <span className="w-px h-4 bg-[#E5DEC9]" aria-hidden="true" />
              <button
                type="button"
                onClick={() => handleCycleTextScale('up')}
                disabled={storedState.textScale === 'lg'}
                aria-label="Aumentar tamaño de texto"
                className="min-h-[36px] min-w-[36px] px-2 text-xs font-semibold text-[#24292E] disabled:opacity-40 hover:bg-[#F3EFE6] rounded-r-lg transition-colors"
              >
                A+
              </button>
            </div>

            <button
              type="button"
              onClick={() => navigateView(view === 'logbook' ? 'cases' : 'logbook')}
              className="hidden sm:inline-flex min-h-[38px] items-center justify-center rounded-lg bg-[#2E5E4E] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#244B3E] transition-colors whitespace-nowrap shrink-0"
            >
              {view === 'logbook' ? 'Ir a Escenarios' : 'Mi Bitácora'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className={`flex-1 ${view !== 'workspace' ? 'pb-20 md:pb-8' : ''}`}>
        {view === 'welcome' && (
          <WelcomeView
            alias={storedState.alias}
            completedCount={completedCount}
            totalCases={allCases.length}
            onSaveAlias={handleSaveAlias}
            onStart={() => navigateView('cases')}
            onOpenGlossary={() => navigateView('glossary')}
          />
        )}

        {view === 'cases' && (
          <CaseMapView
            cases={allCases}
            coreCases={CASES}
            progressMap={storedState.progressMap}
            isGeneratingCase={isGeneratingCase}
            onSelectCase={handleSelectCase}
            onGenerateSimilarCase={(baseId) => void spawnSimilarCaseFrom(baseId, false)}
            onOpenLogbook={() => navigateView('logbook')}
          />
        )}

        {view === 'workspace' && (
          <CaseWorkspace
            key={`${activeScenario.id}-${caseSessionVersion}`}
            scenario={activeScenario}
            progress={activeProgress}
            isGeneratingSimilarCase={isGeneratingCase}
            onUpdateProgress={handleUpdateProgress}
            onBackToMap={() => navigateView('cases')}
            onFinishToLogbook={() => navigateView('logbook')}
            onNextCase={
              nextPendingScenario
                ? () => handleSelectCase(nextPendingScenario.id, false)
                : undefined
            }
            onGenerateAnotherSimilarCase={() => void spawnSimilarCaseFrom(activeScenario.id, false)}
          />
        )}

        {view === 'glossary' && <GlossaryView />}

        {view === 'logbook' && (
          <LogbookView
            alias={storedState.alias}
            cases={allCases}
            progressMap={storedState.progressMap}
            onGoToCases={() => navigateView('cases')}
            onResetAll={handleResetAll}
          />
        )}
      </main>

      {/* Mobile Bottom Tab Bar on hub screens (<= 56px height so header + bottom bar stay < 15% viewport) */}
      {view !== 'workspace' && (
        <nav
          aria-label="Menú móvil"
          className="no-print md:hidden fixed bottom-0 left-0 right-0 z-30 h-14 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#E5DEC9] grid grid-cols-4"
        >
          <button
            type="button"
            onClick={() => navigateView('welcome')}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              view === 'welcome' ? 'text-[#B85035] font-semibold' : 'text-[#525860]'
            }`}
          >
            <Home className="w-4 h-4" aria-hidden="true" />
            <span>Inicio</span>
          </button>
          <button
            type="button"
            onClick={() => navigateView('cases')}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              view === 'cases' ? 'text-[#B85035] font-semibold' : 'text-[#525860]'
            }`}
          >
            <Map className="w-4 h-4" aria-hidden="true" />
            <span>Casos</span>
          </button>
          <button
            type="button"
            onClick={() => navigateView('glossary')}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              view === 'glossary' ? 'text-[#B85035] font-semibold' : 'text-[#525860]'
            }`}
          >
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>Glosario</span>
          </button>
          <button
            type="button"
            onClick={() => navigateView('logbook')}
            className={`flex flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${
              view === 'logbook' ? 'text-[#B85035] font-semibold' : 'text-[#525860]'
            }`}
          >
            <FileText className="w-4 h-4" aria-hidden="true" />
            <span>Bitácora</span>
          </button>
        </nav>
      )}
    </div>
  );
}
