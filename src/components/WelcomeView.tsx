import React, { useState } from 'react';
import { ArrowRight, BookOpen, Sprout } from 'lucide-react';
import { sanitizeClientText } from '../utils/pedagogy';

interface WelcomeViewProps {
  alias: string;
  completedCount: number;
  totalCases: number;
  onSaveAlias: (newAlias: string) => void;
  onStart: () => void;
  onOpenGlossary: () => void;
}

export const WelcomeView: React.FC<WelcomeViewProps> = ({
  alias,
  completedCount,
  totalCases,
  onSaveAlias,
  onStart,
  onOpenGlossary
}) => {
  const [aliasDraft, setAliasDraft] = useState(alias);
  const [imageError, setImageError] = useState(false);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveAlias(sanitizeClientText(aliasDraft, 60));
    onStart();
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
        {/* Left column: Hero invitation */}
        <div className="lg:col-span-7 flex flex-col justify-center">
          <p className="text-xs font-medium text-[#525860] mb-3">
            Profesorado Universitario en Ciencias de la Educación · Misiones
          </p>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#24292E] leading-[1.15] text-balance">
            Andamios en Juego: entrená tu mirada sobre la ZDP
          </h1>

          <p className="mt-4 text-base text-[#3C4248] leading-relaxed max-w-2xl">
            ¿Listo/a para analizar situaciones reales de escuelas rurales, de frontera, técnicas y comunitarias de Misiones? Distinguí la{' '}
            <strong className="font-semibold text-[#24292E]">Zona de Desarrollo Real</strong>, diseñá puentes en la{' '}
            <strong className="font-semibold text-[#24292E]">Zona de Desarrollo Próximo</strong> y ensayá intervenciones docentes con mentoría socrática.
          </p>

          <form onSubmit={handleStart} className="mt-6 space-y-4 max-w-lg">
            <div>
              <label
                htmlFor="student-alias"
                className="block text-sm font-medium text-[#24292E] mb-1.5"
              >
                Tu nombre o alias para la Bitácora (opcional, queda solo en tu dispositivo)
              </label>
              <input
                id="student-alias"
                type="text"
                maxLength={60}
                value={aliasDraft}
                onChange={(e) => setAliasDraft(e.target.value)}
                placeholder="Ej: Camila · Comisión B"
                className="w-full min-h-[48px] rounded-xl border border-[#D5CFC2] bg-white px-4 py-2.5 text-base text-[#24292E] placeholder:text-[#787F87] focus:outline-none focus:ring-2 focus:ring-[#B85035]/35 focus:border-[#B85035]"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="submit"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#B85035] px-6 py-3 text-sm font-semibold text-white hover:bg-[#9E3E26] active:scale-[0.99] transition-all whitespace-nowrap shrink-0"
              >
                <span>
                  {completedCount > 0 ? 'Continuar practicando' : 'Empezar a practicar'}
                </span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onOpenGlossary}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-[#D5CFC2] bg-white px-5 py-3 text-sm font-semibold text-[#2E5E4E] hover:bg-[#F3EFE6] transition-colors whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                <span>Glosario de Bolsillo</span>
              </button>
            </div>
          </form>

          {completedCount > 0 && (
            <p className="mt-4 text-xs text-[#2E5E4E] font-medium font-mono-tabular">
              Avance guardado localmente: {completedCount} de {totalCases} escenarios completados
            </p>
          )}
        </div>

        {/* Right column: Editorial Misiones botanical illustration */}
        <div className="lg:col-span-5 flex">
          <div className="w-full rounded-3xl overflow-hidden border border-[#E5DEC9] bg-[#F3EFE6] flex flex-col justify-between">
            {!imageError ? (
              <img
                src="/src/assets/images/hero_misiones_zdp_1796501218903.jpg"
                alt="Ilustración editorial de hojas de yerba mate brotando sobre tierra colorada y anillos concéntricos de crecimiento"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-56 sm:h-72 lg:h-full object-cover"
              />
            ) : (
              <div className="w-full h-56 sm:h-72 lg:h-full bg-gradient-to-br from-[#F3EFE6] via-[#FAF7F2] to-[#E9DFCE] flex flex-col items-center justify-center p-8 text-center">
                <Sprout className="w-12 h-12 text-[#2E5E4E] mb-3" aria-hidden="true" />
                <p className="font-display text-lg font-semibold text-[#24292E]">
                  Selva y Tierra Colorada
                </p>
                <p className="text-sm text-[#525860] mt-1">
                  Taller situado de la Zona de Desarrollo Próximo
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3-pillar concise overview row */}
      <div className="mt-10 pt-8 border-t border-[#E5DEC9] grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <h2 className="text-sm font-semibold text-[#9E3E26]">01. Reconocer la ZDR</h2>
          <p className="mt-1.5 text-sm text-[#3C4248] leading-relaxed">
            Identificá los saberes vivos de la chacra, la frontera o el barrio como frutos consolidados y punto de partida legítimo.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-[#2E5E4E]">02. Mapear la ZDP</h2>
          <p className="mt-1.5 text-sm text-[#3C4248] leading-relaxed">
            Diseñá sistemas relacionales entre estudiante, pares e instrumentos simbólicos para acompañar los capullos en maduración.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-[#8A5D12]">03. Ensayar la palabra docente</h2>
          <p className="mt-1.5 text-sm text-[#3C4248] leading-relaxed">
            Tomá decisiones situadas y recibí repreguntas socráticas basadas en Vigotski, Bruner, Corral Ruso y Freire.
          </p>
        </div>
      </div>
    </section>
  );
};
