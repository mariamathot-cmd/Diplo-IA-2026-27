import React, { useState } from 'react';
import { Check, Copy, Download, Printer, Trash2, BookOpen } from 'lucide-react';
import type { CaseProgress, CaseScenario } from '../types';
import { GLOSSARY_ENTRIES } from '../data/glossary';
import { ZONE_META } from '../utils/pedagogy';

interface LogbookViewProps {
  alias: string;
  cases: CaseScenario[];
  progressMap: Record<string, CaseProgress>;
  onGoToCases: () => void;
  onResetAll: () => void;
}

export const LogbookView: React.FC<LogbookViewProps> = ({
  alias,
  cases,
  progressMap,
  onGoToCases,
  onResetAll
}) => {
  const [copied, setCopied] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const startedOrCompleted = cases.filter(
    (c) => progressMap[c.id] && progressMap[c.id].status !== 'pendiente'
  );
  const completedCount = cases.filter((c) => progressMap[c.id]?.status === 'completado').length;

  const buildPlainTextLogbook = (): string => {
    const lines: string[] = [
      'ANDAMIOS EN JUEGO: TALLER DE LA ZDP',
      'Bitácora Reflexiva del Futuro Docente (PUCE · Misiones)',
      `Estudiante / Alias: ${alias || 'Sin alias registrado'}`,
      `Fecha de exportación: ${new Date().toLocaleDateString('es-AR')}`,
      `Escenarios completados: ${completedCount} de ${cases.length}`,
      '------------------------------------------------------------',
      ''
    ];

    if (startedOrCompleted.length === 0) {
      lines.push('Todavía no registraste avances en los casos del taller.');
    } else {
      for (const sc of startedOrCompleted) {
        const pr = progressMap[sc.id];
        lines.push(`CASO 0${sc.number}: ${sc.title} (${sc.location})`);
        lines.push(`Estado: ${pr.status === 'completado' ? 'Completado' : 'En curso'}`);
        lines.push(`Eje teórico: ${sc.theoreticalAxis}`);
        lines.push('Zonas mapeadas:');
        for (const card of sc.phase1.cards) {
          lines.push(`  - [${ZONE_META[card.targetZone].shortTitle}] ${card.label}`);
        }
        if (sc.phase1.openZone && pr.phase1OpenText) {
          lines.push(`  - [${sc.phase1.openZone.label}] ${pr.phase1OpenText}`);
        }
        if (pr.phase1ErrorsLog.length > 0 || pr.phase2ErrorsLog.length > 0) {
          lines.push('Desajustes revisados durante el recorrido:');
          pr.phase1ErrorsLog.forEach((e) => lines.push(`  * Fase 1: ${e}`));
          pr.phase2ErrorsLog.forEach((e) => lines.push(`  * Fase 2: ${e}`));
        }
        if (pr.phase2ConsignaText) {
          lines.push(`Consigna docente redactada: "${pr.phase2ConsignaText}"`);
        }
        if (pr.phase3MetacognitionText) {
          lines.push(`Reflexión metacognitiva: "${pr.phase3MetacognitionText}"`);
        }
        if (pr.phase3MentorFeedback) {
          lines.push(`Síntesis del Mentor: ${pr.phase3MentorFeedback}`);
        }
        lines.push('------------------------------------------------------------');
        lines.push('');
      }
    }

    lines.push('GLOSARIO DE BOLSILLO (CÁTEDRA PUCE)');
    for (const entry of GLOSSARY_ENTRIES) {
      lines.push(`- ${entry.term} (${entry.author}): ${entry.definition}`);
    }
    lines.push('');
    lines.push(
      'Nota ética: Las orientaciones del Mentor son formativas y se revisan junto al equipo docente en el espacio presencial de Aula-Taller.'
    );

    return lines.join('\n');
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildPlainTextLogbook());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback for restricted clipboard contexts
      const text = buildPlainTextLogbook();
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  const handleDownloadTxt = () => {
    const content = buildPlainTextLogbook();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bitacora-zdp-${(alias || 'puce').toLowerCase().replace(/[^a-z0-9]+/g, '-')}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="pb-6 border-b border-[#E5DEC9] flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#9E3E26]">
            Registro exportable · Aula-Taller PUCE
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#24292E] mt-1">
            Bitácora del Futuro Docente
          </h1>
          <p className="text-sm text-[#525860] mt-1">
            {alias ? `Estudiante: ${alias} · ` : ''}
            <span className="font-mono-tabular font-semibold text-[#2E5E4E]">
              {completedCount}/{cases.length} casos completados
            </span>
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopy}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[#2E5E4E] px-4 py-2 text-xs font-semibold text-white hover:bg-[#244B3E] transition-colors whitespace-nowrap shrink-0"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copiado al portapapeles' : 'Copiar texto'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadTxt}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[#D5CFC2] bg-white px-4 py-2 text-xs font-semibold text-[#24292E] hover:bg-[#F3EFE6] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Descargar .txt</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-[#D5CFC2] bg-white px-4 py-2 text-xs font-semibold text-[#24292E] hover:bg-[#F3EFE6] transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>Imprimir / PDF</span>
          </button>
        </div>
      </div>

      {/* Transparency / Ethics Disclaimer */}
      <div className="mt-5 rounded-2xl bg-[#FDF9F0] border border-[#D49A3A]/45 p-4 text-xs text-[#3C4248] leading-relaxed">
        <strong className="font-semibold text-[#8A5D12]">Transparencia pedagógica:</strong>{' '}
        Las devoluciones del Mentor son orientaciones formativas generadas para acompañar tu análisis y no reemplazan la evaluación del equipo docente. Llevá esta Bitácora impresa, copiada o descargada para debatirla en el Aula-Taller o subirla al Aula Virtual.
      </div>

      {startedOrCompleted.length === 0 ? (
        <div className="mt-6 rounded-2xl bg-white border border-[#E5DEC9] p-8 text-center">
          <p className="text-base font-medium text-[#24292E]">
            Tu Bitácora todavía está en blanco.
          </p>
          <p className="text-sm text-[#525860] mt-1">
            Iniciá alguno de los 5 escenarios de Misiones para ir guardando tus zonas mapeadas, consignas docentes y reflexiones.
          </p>
          <button
            type="button"
            onClick={onGoToCases}
            className="no-print mt-4 min-h-[48px] inline-flex items-center justify-center rounded-xl bg-[#B85035] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9E3E26] transition-colors"
          >
            Ir a los escenarios
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {startedOrCompleted.map((sc) => {
            const pr = progressMap[sc.id];
            return (
              <article
                key={sc.id}
                className="print-break-inside-avoid rounded-2xl bg-white border border-[#E5DEC9] p-5 sm:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#F0EAE0]">
                  <div>
                    <p className="text-xs text-[#525860]">
                      Caso 0{sc.number} · {sc.location} ·{' '}
                      <span className="font-semibold text-[#2E5E4E]">
                        {pr.status === 'completado' ? 'Completado' : 'En curso'}
                      </span>
                    </p>
                    <h2 className="font-display text-lg font-semibold text-[#24292E] mt-0.5">
                      {sc.title}
                    </h2>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="text-xs font-semibold text-[#2E5E4E] mb-2">
                      Zonas mapeadas
                    </h3>
                    <ul className="space-y-1.5 text-xs text-[#24292E]">
                      {sc.phase1.cards.map((card) => (
                        <li key={card.id} className="rounded-lg bg-[#FAF7F2] p-2.5 border border-[#EFEAE0]">
                          <span className="font-semibold text-[#9E3E26]">
                            {ZONE_META[card.targetZone].shortTitle}:
                          </span>{' '}
                          {card.label}
                        </li>
                      ))}
                      {sc.phase1.openZone && pr.phase1OpenText && (
                        <li className="rounded-lg bg-[#EEF5F1] p-2.5 border border-[#2E5E4E]/20">
                          <span className="font-semibold text-[#2E5E4E]">
                            {sc.phase1.openZone.label}:
                          </span>{' '}
                          {pr.phase1OpenText}
                        </li>
                      )}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    {pr.phase2ConsignaText && (
                      <div className="rounded-xl bg-[#FAF7F2] p-3 border border-[#EFEAE0]">
                        <h3 className="text-xs font-semibold text-[#9E3E26] mb-1">
                          Consigna docente redactada
                        </h3>
                        <p className="text-xs text-[#24292E] leading-relaxed">
                          &ldquo;{pr.phase2ConsignaText}&rdquo;
                        </p>
                      </div>
                    )}

                    {pr.phase3MetacognitionText && (
                      <div className="rounded-xl bg-[#FAF7F2] p-3 border border-[#EFEAE0]">
                        <h3 className="text-xs font-semibold text-[#2E5E4E] mb-1">
                          Reflexión metacognitiva
                        </h3>
                        <p className="text-xs text-[#24292E] leading-relaxed">
                          &ldquo;{pr.phase3MetacognitionText}&rdquo;
                        </p>
                      </div>
                    )}

                    {(pr.phase1ErrorsLog.length > 0 || pr.phase2ErrorsLog.length > 0) && (
                      <div className="rounded-xl bg-[#FDF9F0] p-3 border border-[#D49A3A]/35">
                        <h3 className="text-xs font-semibold text-[#8A5D12] mb-1">
                          Errores revisados como motor de aprendizaje
                        </h3>
                        <ul className="space-y-1 text-[11px] text-[#3C4248]">
                          {pr.phase1ErrorsLog.map((err, i) => (
                            <li key={`p1-${i}`}>• {err}</li>
                          ))}
                          {pr.phase2ErrorsLog.map((err, i) => (
                            <li key={`p2-${i}`}>• {err}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Pocket Glossary summary inside Logbook for print/export */}
      <div className="mt-8 pt-6 border-t border-[#E5DEC9] print-break-inside-avoid">
        <h2 className="font-display text-xl font-semibold text-[#24292E] flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-[#2E5E4E]" aria-hidden="true" />
          <span>Glosario de Bolsillo incluido</span>
        </h2>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {GLOSSARY_ENTRIES.slice(0, 6).map((g) => (
            <div key={g.id} className="rounded-xl bg-white border border-[#E5DEC9] p-3.5">
              <p className="text-xs font-semibold text-[#9E3E26]">{g.term}</p>
              <p className="text-[11px] text-[#525860] mb-1">{g.author}</p>
              <p className="text-xs text-[#3C4248] leading-relaxed">{g.definition}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Local data clear action */}
      {startedOrCompleted.length > 0 && (
        <div className="no-print mt-8 pt-6 border-t border-[#E5DEC9] flex items-center justify-end">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="min-h-[44px] inline-flex items-center gap-1.5 text-xs font-medium text-[#525860] hover:text-[#9E3E26]"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>Borrar progreso local</span>
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <span className="text-xs text-[#9E3E26] font-medium">
                ¿Confirmás reiniciar toda tu bitácora local?
              </span>
              <button
                type="button"
                onClick={() => {
                  onResetAll();
                  setConfirmReset(false);
                }}
                className="min-h-[40px] rounded-lg bg-[#9E3E26] px-3 py-1.5 text-xs font-semibold text-white"
              >
                Sí, reiniciar
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[40px] rounded-lg border border-[#D5CFC2] bg-white px-3 py-1.5 text-xs font-semibold text-[#24292E]"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
