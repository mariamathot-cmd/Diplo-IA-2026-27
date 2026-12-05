import React, { useEffect, useState } from 'react';
import { Apple, Compass, Layers, CircleDot, Sprout, Ban, X, PenLine } from 'lucide-react';
import type { OpenZoneTask, ZoneCard, ZoneId } from '../types';
import { sanitizeLiveDraft, ZONE_META } from '../utils/pedagogy';

interface ConcentricZdpDiagramProps {
  cards: ZoneCard[];
  placements: Record<string, ZoneId | null>;
  selectedCardId: string | null;
  hasDistractor: boolean;
  openZone?: OpenZoneTask;
  openZoneText: string;
  onOpenZoneTextChange: (value: string) => void;
  onAssignCardToZone: (cardId: string, zone: ZoneId) => void;
  onRemoveCardFromZone: (cardId: string) => void;
  onSelectCard: (cardId: string | null) => void;
  isValidatedSuccess: boolean;
  shakeError: boolean;
  locked: boolean;
}

const ZONE_ORDER: ZoneId[] = ['zdr', 'zdp', 'potencial'];

export const ConcentricZdpDiagram: React.FC<ConcentricZdpDiagramProps> = ({
  cards,
  placements,
  selectedCardId,
  hasDistractor,
  openZone,
  openZoneText,
  onOpenZoneTextChange,
  onAssignCardToZone,
  onRemoveCardFromZone,
  onSelectCard,
  isValidatedSuccess,
  shakeError,
  locked
}) => {
  const [viewMode, setViewMode] = useState<'circles' | 'layers'>('circles');
  const [dragOverZone, setDragOverZone] = useState<ZoneId | null>(null);

  useEffect(() => {
    const checkNarrow = () => {
      if (window.innerWidth < 380) {
        setViewMode('layers');
      }
    };
    checkNarrow();
    window.addEventListener('resize', checkNarrow);
    return () => window.removeEventListener('resize', checkNarrow);
  }, []);

  const cardsInZone = (zone: ZoneId) => cards.filter((c) => placements[c.id] === zone);

  const handleZoneTap = (zone: ZoneId) => {
    if (locked) return;
    if (openZone && openZone.zone === zone) {
      // Open zone accepts writing rather than card drops unless user moves cards elsewhere
      return;
    }
    if (selectedCardId) {
      onAssignCardToZone(selectedCardId, zone);
      onSelectCard(null);
    }
  };

  const handleDrop = (e: React.DragEvent, zone: ZoneId) => {
    e.preventDefault();
    setDragOverZone(null);
    if (locked) return;
    if (openZone && openZone.zone === zone) return;
    const droppedId = e.dataTransfer.getData('text/plain');
    if (droppedId) {
      onAssignCardToZone(droppedId, zone);
      onSelectCard(null);
    }
  };

  const renderZoneIcon = (zone: ZoneId) => {
    switch (zone) {
      case 'zdr':
        return <Apple className="w-4 h-4 text-[#B85035] shrink-0" aria-hidden="true" />;
      case 'zdp':
        return <Sprout className="w-4 h-4 text-[#2E5E4E] shrink-0" aria-hidden="true" />;
      case 'potencial':
        return <Compass className="w-4 h-4 text-[#9A6B1E] shrink-0" aria-hidden="true" />;
      case 'distractor':
        return <Ban className="w-4 h-4 text-[#6B7280] shrink-0" aria-hidden="true" />;
    }
  };

  const zoneBorderStyle = (zone: ZoneId, isSelectedTarget: boolean, isDragOver: boolean) => {
    if (isDragOver || isSelectedTarget) {
      if (zone === 'zdr') return 'border-[#B85035] bg-[#B85035]/10 ring-2 ring-[#B85035]/30';
      if (zone === 'zdp') return 'border-[#2E5E4E] bg-[#2E5E4E]/10 ring-2 ring-[#2E5E4E]/30';
      if (zone === 'potencial') return 'border-[#D49A3A] bg-[#D49A3A]/15 ring-2 ring-[#D49A3A]/35';
      return 'border-[#525860] bg-[#EFEAE0] ring-2 ring-[#525860]/30';
    }
    if (zone === 'zdr') return 'border-[#B85035]/40 bg-[#FAF7F2]';
    if (zone === 'zdp') return 'border-[#2E5E4E]/45 bg-[#F4F8F6]';
    if (zone === 'potencial') return 'border-[#D49A3A]/55 bg-[#FDF9F0]';
    return 'border-[#D5CFC2] bg-[#F3EFE6]';
  };

  const renderZoneSlotContent = (zone: ZoneId) => {
    const isOpen = openZone && openZone.zone === zone;
    const assigned = cardsInZone(zone);
    const meta = ZONE_META[zone];
    const canDropCardHere = Boolean(selectedCardId) && !isOpen && !locked;

    return (
      <div
        key={zone}
        onClick={() => handleZoneTap(zone)}
        onDragOver={(e) => {
          if (!isOpen && !locked) {
            e.preventDefault();
            setDragOverZone(zone);
          }
        }}
        onDragLeave={() => setDragOverZone(null)}
        onDrop={(e) => handleDrop(e, zone)}
        role={!isOpen ? 'button' : undefined}
        tabIndex={!isOpen ? 0 : undefined}
        onKeyDown={(e) => {
          if (!isOpen && (e.key === 'Enter' || e.key === ' ')) {
            e.preventDefault();
            handleZoneTap(zone);
          }
        }}
        aria-label={`${meta.title}. ${assigned.length} tarjetas ubicadas.`}
        className={`rounded-2xl border p-4 transition-all duration-150 ${zoneBorderStyle(
          zone,
          canDropCardHere,
          dragOverZone === zone
        )} ${!isOpen && canDropCardHere ? 'cursor-pointer hover:shadow-sm' : ''} ${
          zone === 'zdp' && isValidatedSuccess ? 'animate-bud-bloom' : ''
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            {renderZoneIcon(zone)}
            <div>
              <h4 className="text-sm font-semibold text-[#24292E] leading-snug">{meta.title}</h4>
              <p className="text-xs text-[#525860] mt-0.5">{meta.description}</p>
            </div>
          </div>
          {canDropCardHere && (
            <span className="text-xs font-semibold text-[#B85035] whitespace-nowrap shrink-0">
              Tocar para ubicar
            </span>
          )}
        </div>

        {isOpen ? (
          <div className="mt-3 pt-3 border-t border-[#E5DEC9]">
            <label
              htmlFor={`open-zone-${zone}`}
              className="flex items-center gap-1.5 text-xs font-semibold text-[#2E5E4E] mb-2"
            >
              <PenLine className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{openZone.label}</span>
            </label>
            <p className="text-xs text-[#3C4248] mb-2 leading-relaxed">{openZone.prompt}</p>
            <textarea
              id={`open-zone-${zone}`}
              value={openZoneText}
              disabled={locked}
              maxLength={500}
              rows={3}
              onChange={(e) => onOpenZoneTextChange(sanitizeLiveDraft(e.target.value, 500))}
              placeholder={openZone.placeholder}
              className="w-full rounded-xl border border-[#D5CFC2] bg-white px-3 py-2.5 text-sm text-[#24292E] placeholder:text-[#787F87] focus:outline-none focus:ring-2 focus:ring-[#2E5E4E]/40 focus:border-[#2E5E4E] disabled:bg-[#F3EFE6]"
            />
            <div className="mt-1 flex items-center justify-between text-xs text-[#5E656E]">
              <span>Mínimo 15 caracteres</span>
              <span className="font-mono-tabular">{openZoneText.length}/500</span>
            </div>
          </div>
        ) : (
          <div className="mt-3 space-y-2">
            {assigned.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#D5CFC2] px-3 py-2.5 text-xs text-[#5E656E]">
                {selectedCardId
                  ? 'Tocá acá para ubicar la tarjeta seleccionada.'
                  : 'Todavía no ubicaste tarjetas en esta zona.'}
              </div>
            ) : (
              assigned.map((card) => (
                <div
                  key={card.id}
                  className="flex items-start justify-between gap-2 rounded-xl bg-white border border-[#E5DEC9] px-3 py-2.5 shadow-xs"
                >
                  <p className="text-sm text-[#24292E] leading-snug">{card.label}</p>
                  {!locked && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemoveCardFromZone(card.id);
                      }}
                      aria-label={`Quitar tarjeta: ${card.label}`}
                      className="min-h-[36px] min-w-[36px] -m-1 flex items-center justify-center rounded-lg text-[#5E656E] hover:text-[#B85035] hover:bg-[#FAF7F2] transition-colors shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={`space-y-4 ${shakeError ? 'animate-gentle-shake' : ''}`}>
      {/* View toggle header */}
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-medium text-[#525860]">
          Mapa relacional de Vigotski
        </span>
        <div className="inline-flex items-center rounded-xl bg-[#EFEAE0] p-1 border border-[#E5DEC9]">
          <button
            type="button"
            onClick={() => setViewMode('circles')}
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'circles'
                ? 'bg-white text-[#24292E] shadow-xs'
                : 'text-[#525860] hover:text-[#24292E]'
            }`}
          >
            <CircleDot className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Círculos</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('layers')}
            className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 ${
              viewMode === 'layers'
                ? 'bg-white text-[#24292E] shadow-xs'
                : 'text-[#525860] hover:text-[#24292E]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Capas</span>
          </button>
        </div>
      </div>

      {/* Concentric SVG Diagram */}
      {viewMode === 'circles' && (
        <div className="rounded-2xl bg-white border border-[#E5DEC9] p-4 sm:p-5">
          <div className="max-w-[340px] mx-auto">
            <svg
              viewBox="0 0 320 320"
              className="w-full h-auto select-none"
              role="img"
              aria-label="Diagrama concéntrico interactivo de la Zona de Desarrollo Real, Próximo y Potencial"
            >
              {/* Outer circle: Nivel Potencial */}
              <g
                onClick={() => handleZoneTap('potencial')}
                className={!locked && selectedCardId && openZone?.zone !== 'potencial' ? 'cursor-pointer' : ''}
              >
                <circle
                  cx="160"
                  cy="160"
                  r="148"
                  fill={dragOverZone === 'potencial' ? '#F6E8C8' : '#FDF9F0'}
                  stroke="#D49A3A"
                  strokeWidth={selectedCardId && openZone?.zone !== 'potencial' ? '3' : '2'}
                  strokeDasharray="6 4"
                />
                <text
                  x="160"
                  y="34"
                  textAnchor="middle"
                  className="fill-[#8A5D12] text-[11px] font-semibold"
                >
                  Nivel Potencial · Horizonte
                </text>
                <text
                  x="160"
                  y="49"
                  textAnchor="middle"
                  className="fill-[#5E656E] text-[10px]"
                >
                  {openZone?.zone === 'potencial'
                    ? '(Redacción abierta abajo)'
                    : `${cardsInZone('potencial').length} ubicada(s)`}
                </text>
              </g>

              {/* Middle ring: ZDP */}
              <g
                onClick={() => handleZoneTap('zdp')}
                className={`${!locked && selectedCardId && openZone?.zone !== 'zdp' ? 'cursor-pointer' : ''} ${
                  isValidatedSuccess ? 'origin-center animate-bud-bloom' : ''
                }`}
              >
                <circle
                  cx="160"
                  cy="168"
                  r="104"
                  fill={dragOverZone === 'zdp' ? '#D9EAE2' : '#EEF5F1'}
                  stroke="#2E5E4E"
                  strokeWidth={selectedCardId && openZone?.zone !== 'zdp' ? '3' : '2.2'}
                />
                <text
                  x="160"
                  y="88"
                  textAnchor="middle"
                  className="fill-[#2E5E4E] text-[11px] font-semibold"
                >
                  ZDP · Capullo y puente
                </text>
                <text
                  x="160"
                  y="103"
                  textAnchor="middle"
                  className="fill-[#3D524A] text-[10px]"
                >
                  {openZone?.zone === 'zdp'
                    ? '(Redacción abierta abajo)'
                    : `${cardsInZone('zdp').length} ubicada(s)`}
                </text>
              </g>

              {/* Inner circle: ZDR */}
              <g
                onClick={() => handleZoneTap('zdr')}
                className={!locked && selectedCardId ? 'cursor-pointer' : ''}
              >
                <circle
                  cx="160"
                  cy="180"
                  r="58"
                  fill={dragOverZone === 'zdr' ? '#F3D6CE' : '#FBF1EE'}
                  stroke="#B85035"
                  strokeWidth={selectedCardId ? '3' : '2.2'}
                />
                <text
                  x="160"
                  y="174"
                  textAnchor="middle"
                  className="fill-[#9E3E26] text-[11.5px] font-bold"
                >
                  ZDR · Fruto
                </text>
                <text
                  x="160"
                  y="191"
                  textAnchor="middle"
                  className="fill-[#525860] text-[10px]"
                >
                  {cardsInZone('zdr').length} ubicada(s)
                </text>
              </g>
            </svg>
          </div>
          <p className="text-center text-xs text-[#525860] mt-2">
            Tocá una tarjeta y luego tocá el círculo o la capa correspondiente para ubicarla.
          </p>
        </div>
      )}

      {/* Synchronized Interactive Zone Slots (also serves as Layers View) */}
      <div className="space-y-3">
        {ZONE_ORDER.map((zone) => renderZoneSlotContent(zone))}
        {hasDistractor && renderZoneSlotContent('distractor')}
      </div>
    </div>
  );
};
