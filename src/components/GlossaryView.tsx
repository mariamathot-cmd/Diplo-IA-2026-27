import React, { useState } from 'react';
import { BookOpen, Search } from 'lucide-react';
import { GLOSSARY_ENTRIES } from '../data/glossary';

export const GlossaryView: React.FC = () => {
  const [query, setQuery] = useState('');

  const filtered = GLOSSARY_ENTRIES.filter((entry) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      entry.term.toLowerCase().includes(q) ||
      entry.author.toLowerCase().includes(q) ||
      entry.definition.toLowerCase().includes(q)
    );
  });

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
      <div className="pb-6 border-b border-[#E5DEC9] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#2E5E4E] inline-flex items-center gap-1.5">
            <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Marco teórico de cátedra · PUCE</span>
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#24292E] mt-1">
            Glosario de Bolsillo
          </h1>
          <p className="text-sm text-[#3C4248] mt-1.5 max-w-2xl">
            Conceptos clave y citas breves de Vigotski, Bruner, Corral Ruso, Baquero y Freire para consultar mientras resolvés los casos.
          </p>
        </div>

        <div className="w-full sm:w-72 relative">
          <Search
            className="w-4 h-4 text-[#5E656E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar concepto o autor..."
            aria-label="Buscar en el Glosario de Bolsillo"
            className="w-full min-h-[44px] rounded-xl border border-[#D5CFC2] bg-white pl-10 pr-4 py-2 text-sm text-[#24292E] placeholder:text-[#787F87] focus:outline-none focus:ring-2 focus:ring-[#2E5E4E]/35 focus:border-[#2E5E4E]"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl bg-white border border-[#E5DEC9] p-8 text-center">
          <p className="text-sm text-[#525860]">
            No encontramos conceptos que coincidan con &ldquo;{query}&rdquo;.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((entry) => (
            <article
              key={entry.id}
              className="rounded-2xl bg-white border border-[#E5DEC9] p-5 flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[#9E3E26]">{entry.author}</p>
                <h2 className="font-display text-lg font-semibold text-[#24292E] mt-1">
                  {entry.term}
                </h2>
                <p className="text-sm text-[#3C4248] mt-2.5 leading-relaxed">
                  {entry.definition}
                </p>

                {entry.quote && (
                  <blockquote className="mt-3 pt-3 border-t border-[#F0EAE0] text-xs italic text-[#2E5E4E] leading-relaxed">
                    &ldquo;{entry.quote}&rdquo;
                  </blockquote>
                )}
              </div>

              <div className="mt-4 rounded-xl bg-[#FAF7F2] border border-[#E5DEC9] p-3">
                <p className="text-[11px] font-semibold text-[#525860] mb-0.5">
                  Pista en el aula misionera
                </p>
                <p className="text-xs text-[#24292E] leading-relaxed">{entry.classroomClue}</p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
