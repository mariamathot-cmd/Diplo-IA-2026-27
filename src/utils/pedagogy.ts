import type { CaseProgress, CaseScenario, ZoneId } from '../types';

const DIRECT_ANSWER_PATTERNS = [
  'decime la respuesta',
  'dame la respuesta',
  'cual es la respuesta',
  'cuál es la respuesta',
  'decime cual es',
  'decime cuál es',
  'resolveme',
  'hacelo vos',
  'dime la respuesta'
];

const NON_SUBSTANTIVE_INPUTS = new Set([
  'hola',
  'no se',
  'no sé',
  'nose',
  'ni idea',
  'nada',
  'idk',
  'test',
  'asdf',
  'asd',
  '123',
  'ok',
  'si',
  'sí',
  'no'
]);

export function sanitizeLiveDraft(input: string, maxLen = 500): string {
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .slice(0, maxLen);
}

export function sanitizeClientText(input: string, maxLen = 500): string {
  return sanitizeLiveDraft(input, maxLen).trim().slice(0, maxLen);
}

export function classifyOpenTextGuard(
  rawInput: string,
  caseScenario: CaseScenario,
  context: 'openZone' | 'consigna' | 'metacognition'
): { valid: boolean; reason?: 'empty_or_short' | 'direct_answer_request'; socraticPrompt?: string } {
  const cleaned = sanitizeClientText(rawInput);
  const normalized = cleaned
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[¿?¡!.,;:]/g, '')
    .trim();

  if (DIRECT_ANSWER_PATTERNS.some((p) => normalized.includes(p.normalize('NFD').replace(/[\u0300-\u036f]/g, '')))) {
    return {
      valid: false,
      reason: 'direct_answer_request',
      socraticPrompt:
        'Mi rol como mentor es acompañar tu propio razonamiento docente, no darte la solución cerrada. Pensá un segundo en este escenario: ¿qué saber previo ya trae el estudiante hoy y qué pequeña pregunta o apoyo podría tender un puente sin hacerle la tarea?'
    };
  }

  const wordCount = normalized.split(/\s+/).filter(Boolean).length;
  if (cleaned.length < 15 || wordCount < 3 || NON_SUBSTANTIVE_INPUTS.has(normalized)) {
    const locationHint = caseScenario.location.split(',')[0];
    const promptByContext =
      context === 'openZone'
        ? `Para empezar a construir esta zona en el caso de ${locationHint}, escribilo con una frase concreta (al menos 15 caracteres): ¿qué intervención o meta formativa específica imaginás aquí?`
        : context === 'consigna'
          ? `Para ensayar tu voz docente en ${locationHint}, escribí una pregunta o indicación real (mínimo 15 caracteres) que le dirías al estudiante: ¿qué saber previo suyo podrías recuperar primero?`
          : `Tomate un momento para anotar una reflexión breve (al menos 15 caracteres): ¿qué detalle de este caso de ${locationHint} te hizo repensar cómo mirás el aprendizaje?`;

    return {
      valid: false,
      reason: 'empty_or_short',
      socraticPrompt: promptByContext
    };
  }

  return { valid: true };
}

export function shuffleCards<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function evaluatePhase1Placement(
  caseScenario: CaseScenario,
  placements: Record<string, ZoneId | null>
): {
  isComplete: boolean;
  isCorrect: boolean;
  misplacedCards: { cardId: string; label: string; expected: ZoneId; placed: ZoneId | null; hint: string }[];
} {
  const allPlaced = caseScenario.phase1.cards.every((c) => placements[c.id] !== null && placements[c.id] !== undefined);
  if (!allPlaced) {
    return { isComplete: false, isCorrect: false, misplacedCards: [] };
  }

  const misplacedCards: { cardId: string; label: string; expected: ZoneId; placed: ZoneId | null; hint: string }[] = [];

  for (const card of caseScenario.phase1.cards) {
    const placed = placements[card.id] ?? null;
    if (placed !== card.targetZone) {
      const specificHint =
        (placed && card.feedbackIfMisplaced[placed]) ||
        'Revisá qué rol cumple este elemento según Vigotski: ¿ya es autónomo (ZDR), requiere mediación compartida (ZDP), es meta futura (Potencial) o es un distractor ajeno a la ZDP?';
      misplacedCards.push({
        cardId: card.id,
        label: card.label,
        expected: card.targetZone,
        placed,
        hint: specificHint
      });
    }
  }

  return {
    isComplete: true,
    isCorrect: misplacedCards.length === 0,
    misplacedCards
  };
}

export function createInitialProgress(caseId: string): CaseProgress {
  return {
    caseId,
    status: 'pendiente',
    currentStage: 'lectura',
    phase1Attempts: 0,
    phase1ErrorsLog: [],
    phase1Completed: false,
    phase1OpenText: '',
    phase1MentorFeedback: '',
    phase2SelectedOptionId: null,
    phase2Attempts: 0,
    phase2ErrorsLog: [],
    phase2Completed: false,
    phase2ConsignaText: '',
    phase2MentorFeedback: '',
    phase3MetacognitionText: '',
    phase3MentorFeedback: ''
  };
}

export const ZONE_META: Record<
  ZoneId,
  { title: string; shortTitle: string; metaphor: string; description: string }
> = {
  zdr: {
    title: 'Nivel de Desarrollo Real (ZDR)',
    shortTitle: 'ZDR · Fruto',
    metaphor: 'Fruto maduro',
    description: 'Lo que ya resuelve de forma autónoma (mirada retrospectiva).'
  },
  zdp: {
    title: 'Zona de Desarrollo Próximo (ZDP)',
    shortTitle: 'ZDP · Capullo',
    metaphor: 'Capullo y puente',
    description: 'Espacio relacional de mediación y andamiaje compartido.'
  },
  potencial: {
    title: 'Nivel de Desarrollo Potencial',
    shortTitle: 'Potencial · Horizonte',
    metaphor: 'Horizonte posible',
    description: 'Lo que podrá lograr mañana tras internalizar la ayuda.'
  },
  distractor: {
    title: 'Fuera de la ZDP (Distractor)',
    shortTitle: 'Descarte · Distractor',
    metaphor: 'Desajuste pedagógico',
    description: 'Prácticas mecánicas, infantilizantes o fuera de alcance.'
  }
};
