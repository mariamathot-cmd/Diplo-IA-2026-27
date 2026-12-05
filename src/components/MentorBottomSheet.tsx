import React from 'react';
import { HelpCircle, Lightbulb, Sparkles, WifiOff, X, ChevronRight, Compass } from 'lucide-react';

export type BottomSheetMode = 'hints' | 'feedback' | 'guidedAnalysis';

interface MentorBottomSheetProps {
  open: boolean;
  mode: BottomSheetMode;
  onClose: () => void;
  title: string;
  hints?: [string, string, string];
  revealedHintLevel?: number;
  onRevealNextHint?: () => void;
  feedbackText?: string;
  feedbackSource?: 'gemini' | 'local-fallback';
  isErrorFeedback?: boolean;
  guidedSteps?: string[];
}

export const MentorBottomSheet: React.FC<MentorBottomSheetProps> = ({
  open,
  mode,
  onClose,
  title,
  hints,
  revealedHintLevel = 1,
  onRevealNextHint,
  feedbackText,
  feedbackSource = 'gemini',
  isErrorFeedback = false,
  guidedSteps
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#24292E]/50 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="mentor-sheet-title"
    >
      <div
        className="w-full sm:max-w-lg max-h-[85vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-[#FAF7F2] border border-[#E5DEC9] shadow-xl p-5 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab handle */}
        <div className="w-10 h-1.5 bg-[#D5CFC2] rounded-full mx-auto mb-4 sm:hidden" aria-hidden="true" />

        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                mode === 'hints'
                  ? 'bg-[#D49A3A]/20 text-[#8A5D12]'
                  : mode === 'guidedAnalysis'
                    ? 'bg-[#2E5E4E]/15 text-[#2E5E4E]'
                    : isErrorFeedback
                      ? 'bg-[#B85035]/15 text-[#9E3E26]'
                      : 'bg-[#2E5E4E]/15 text-[#2E5E4E]'
              }`}
            >
              {mode === 'hints' ? (
                <Lightbulb className="w-5 h-5" aria-hidden="true" />
              ) : mode === 'guidedAnalysis' ? (
                <Compass className="w-5 h-5" aria-hidden="true" />
              ) : (
                <HelpCircle className="w-5 h-5" aria-hidden="true" />
              )}
            </div>
            <div>
              <h3 id="mentor-sheet-title" className="text-base font-semibold text-[#24292E] leading-snug">
                {title}
              </h3>
              <p className="text-xs text-[#525860] mt-0.5 flex items-center gap-1.5">
                {mode === 'feedback' && feedbackSource === 'local-fallback' ? (
                  <>
                    <WifiOff className="w-3.5 h-3.5 text-[#9E3E26]" aria-hidden="true" />
                    <span>Modo offline (retroalimentación local activa)</span>
                  </>
                ) : mode === 'feedback' ? (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-[#2E5E4E]" aria-hidden="true" />
                    <span>Orientación asistida por IA · Basada en la bibliografía de la cátedra</span>
                  </>
                ) : (
                  <span>Guía socrática · Preguntas para pensar sin revelar la respuesta</span>
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar guía reflexiva"
            className="min-h-[44px] min-w-[44px] -mr-2 -mt-1 flex items-center justify-center rounded-xl text-[#525860] hover:text-[#24292E] hover:bg-[#EFEAE0] transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-4 pt-4 border-t border-[#E5DEC9]">
          {mode === 'hints' && hints && (
            <div className="space-y-3">
              {hints.slice(0, revealedHintLevel).map((hintText, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-[#E5DEC9] p-4"
                >
                  <p className="text-xs font-semibold text-[#8A5D12] mb-1">
                    Pista {idx + 1} de {hints.length}
                  </p>
                  <p className="text-sm text-[#24292E] leading-relaxed">{hintText}</p>
                </div>
              ))}

              {revealedHintLevel < hints.length && onRevealNextHint && (
                <button
                  type="button"
                  onClick={onRevealNextHint}
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#D49A3A] bg-[#FDF9F0] px-4 py-2.5 text-sm font-semibold text-[#8A5D12] hover:bg-[#F7EED7] transition-colors"
                >
                  <span>Pedir otra pista orientadora ({revealedHintLevel}/{hints.length})</span>
                  <ChevronRight className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          {mode === 'feedback' && (
            <div className="rounded-2xl bg-white border border-[#E5DEC9] p-4">
              <p className="text-sm text-[#24292E] leading-relaxed whitespace-pre-line">
                {feedbackText}
              </p>
            </div>
          )}

          {mode === 'guidedAnalysis' && guidedSteps && (
            <div className="space-y-2.5">
              <p className="text-xs text-[#525860] mb-2">
                Desarmamos el razonamiento por capas para que vuelvas a intentarlo con claridad:
              </p>
              {guidedSteps.map((step, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-white border border-[#E5DEC9] p-3.5 text-sm text-[#24292E] leading-relaxed"
                >
                  {step}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="mt-5">
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[48px] rounded-xl bg-[#2E5E4E] text-white text-sm font-semibold px-4 py-3 hover:bg-[#244B3E] transition-colors"
          >
            {mode === 'feedback' && isErrorFeedback
              ? 'Volver al caso y reintentar'
              : 'Seguir trabajando en el caso'}
          </button>
        </div>
      </div>
    </div>
  );
};
