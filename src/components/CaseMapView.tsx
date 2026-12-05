import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  Sprout,
  FileText,
  Plus,
  Loader2
} from 'lucide-react';
import type { CaseProgress, CaseScenario } from '../types';

interface CaseMapViewProps {
  cases: CaseScenario[];
  coreCases: CaseScenario[];
  progressMap: Record<string, CaseProgress>;
  isGeneratingCase: boolean;
  onSelectCase: (caseId: string, reset?: boolean) => void;
  onGenerateSimilarCase: (baseCaseId: string) => void;
  onOpenLogbook: () => void;
}

export const CaseMapView: React.FC<CaseMapViewProps> = ({
  cases,
  coreCases,
  progressMap,
  isGeneratingCase,
  onSelectCase,
  onGenerateSimilarCase,
  onOpenLogbook
}) => {
  const [selectedThemeId, setSelectedThemeId] = useState<string>(coreCases[0]?.id ?? '');
  const completedCount = cases.filter((c) => progressMap[c.id]?.status === 'completado').length;
  const percentage = cases.length > 0 ? Math.round((completedCount / cases.length) * 100) : 0;

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      {/* Header + Seed progress bar */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E5DEC9]">
        <div>
          <p className="text-xs font-medium text-[#525860]">
            Recorrido situado · Misiones y NEA
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#24292E] mt-1">
            Escenarios del Taller
          </h1>
          <p className="text-sm text-[#3C4248] mt-1.5 max-w-2xl">
            Los casos resueltos permanecen disponibles para repasar y, al completar cada uno, se suman nuevos escenarios con temáticas similares.
          </p>
        </div>

        <div className="w-full md:w-72 rounded-2xl bg-white border border-[#E5DEC9] p-4 shrink-0">
          <div className="flex items-center justify-between text-xs font-semibold text-[#2E5E4E]">
            <span className="inline-flex items-center gap-1.5">
              <Sprout className="w-4 h-4" aria-hidden="true" />
              <span>Semillas de Andamiaje</span>
            </span>
            <span className="font-mono-tabular">
              {completedCount}/{cases.length}
            </span>
          </div>
          <div className="mt-2 h-2 w-full rounded-full bg-[#EFEAE0] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#2E5E4E] transition-all duration-300"
              style={{ width: `${percentage}%` }}
            />
          </div>
          {completedCount > 0 && (
            <button
              type="button"
              onClick={onOpenLogbook}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#9E3E26] hover:underline"
            >
              <FileText className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Abrir mi Bitácora Reflexiva</span>
            </button>
          )}
        </div>
      </div>

      {/* Scenarios grid */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {cases.map((scenario) => {
          const progress = progressMap[scenario.id];
          const status = progress?.status ?? 'pendiente';
          const statusLabel =
            status === 'completado'
              ? 'Completado'
              : status === 'en_curso'
                ? 'En curso'
                : 'Pendiente';

          return (
            <article
              key={scenario.id}
              className="rounded-2xl bg-white border border-[#E5DEC9] p-5 flex flex-col justify-between hover:border-[#C8BEA8] transition-colors"
            >
              <div>
                {/* Unboxed metadata with typographic separators */}
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#525860]">
                  <span className="font-mono-tabular font-semibold text-[#9E3E26]">
                    Caso {scenario.number < 10 ? `0${scenario.number}` : scenario.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{scenario.difficulty}</span>
                  <span aria-hidden="true">·</span>
                  <span
                    className={`font-semibold inline-flex items-center gap-1 ${
                      status === 'completado'
                        ? 'text-[#2E5E4E]'
                        : status === 'en_curso'
                          ? 'text-[#8A5D12]'
                          : 'text-[#525860]'
                    }`}
                  >
                    {status === 'completado' && (
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>{statusLabel}</span>
                  </span>
                  {scenario.isGenerated && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#8A5D12]">Nuevo</span>
                    </>
                  )}
                </div>

                <h2 className="font-display text-lg font-semibold text-[#24292E] mt-2 leading-snug">
                  {scenario.title}
                </h2>

                <p className="text-xs font-medium text-[#2E5E4E] mt-1">
                  {scenario.contextLabel} · {scenario.location}
                </p>

                {scenario.sourceThemeTitle && (
                  <p className="text-xs text-[#525860] mt-1">
                    Temática similar a: {scenario.sourceThemeTitle}
                  </p>
                )}

                <p className="text-sm text-[#3C4248] mt-3 leading-relaxed">
                  {scenario.theoreticalAxis}
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#F0EAE0] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectCase(scenario.id, false)}
                  className={`flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    status === 'completado'
                      ? 'bg-[#EEF5F1] text-[#2E5E4E] hover:bg-[#DFECE5]'
                      : 'bg-[#B85035] text-white hover:bg-[#9E3E26]'
                  }`}
                >
                  <span>
                    {status === 'completado'
                      ? 'Revisar caso'
                      : status === 'en_curso'
                        ? 'Continuar'
                        : 'Iniciar caso'}
                  </span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>

                {status !== 'pendiente' && (
                  <button
                    type="button"
                    onClick={() => onSelectCase(scenario.id, true)}
                    title="Rehacer caso con tarjetas mezcladas"
                    aria-label={`Rehacer caso ${scenario.number} con tarjetas mezcladas`}
                    className="min-h-[48px] min-w-[48px] inline-flex items-center justify-center rounded-xl border border-[#D5CFC2] bg-white text-[#525860] hover:text-[#24292E] hover:bg-[#FAF7F2] transition-colors shrink-0"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Add new similar scenario on demand so cases never run out */}
      <div className="mt-8 rounded-2xl bg-[#F3EFE6] border border-[#E5DEC9] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-[#24292E]">
            ¿Querés sumar más escenarios situados para seguir practicando?
          </h2>
          <p className="text-sm text-[#3C4248] mt-1 max-w-2xl">
            Elegí un eje temático de referencia y agregá un caso nuevo situado en Misiones o el NEA sin borrar los que ya resolviste.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
          <select
            aria-label="Elegir temática similar para el nuevo caso"
            value={selectedThemeId}
            onChange={(e) => setSelectedThemeId(e.target.value)}
            className="min-h-[48px] rounded-xl border border-[#D5CFC2] bg-white px-3.5 py-2 text-sm text-[#24292E] focus:outline-none focus:ring-2 focus:ring-[#2E5E4E]/35 focus:border-[#2E5E4E]"
          >
            {coreCases.map((c) => (
              <option key={c.id} value={c.id}>
                Similar a 0{c.number}: {c.shortTitle}
              </option>
            ))}
          </select>

          <button
            type="button"
            disabled={isGeneratingCase}
            onClick={() => onGenerateSimilarCase(selectedThemeId)}
            className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#2E5E4E] px-5 py-3 text-sm font-semibold text-white hover:bg-[#244B3E] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
          >
            {isGeneratingCase ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                <span>Generando caso...</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" aria-hidden="true" />
                <span>Sumar caso similar</span>
              </>
            )}
          </button>
        </div>
      </div>
    </section>
  );
};
