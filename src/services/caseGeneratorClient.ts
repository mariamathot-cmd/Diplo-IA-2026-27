import { CASES } from '../data/cases';
import { EXTRA_CASES_BY_THEME } from '../data/extraCases';
import type { CaseScenario, ZoneCard } from '../types';
import { shuffleCards } from '../utils/pedagogy';

interface GeneratedCasePayload {
  title: string;
  shortTitle?: string;
  location?: string;
  contextLabel?: string;
  narrativePlain: string;
  culturalNote?: string;
  zdrCard?: string;
  zdpCard?: string;
  potencialCard?: string;
  distractorCard?: string;
  openZonePrompt?: string;
  openZonePlaceholder?: string;
  openZoneFallback?: string;
  hints?: string[];
  guidedAnalysis?: string[];
  criticalIncident: string;
  bestOptionLabel: string;
  bestOptionTag?: string;
  bestOptionFeedback?: string;
  bestOptionQuestion?: string;
  wrongOptions: {
    label: string;
    tag?: string;
    feedback?: string;
    question?: string;
  }[];
  consignaPrompt?: string;
  consignaPlaceholder?: string;
  consignaFallback?: string;
  metacognitionPrompt?: string;
  sheetTitle?: string;
  sheetAuthors?: string;
  sheetSummary?: string;
  sheetQuote?: string;
  sheetQuoteAuthor?: string;
}

const FALLBACK_LOCALITIES = [
  'Jardín América, Misiones',
  'Wanda, Misiones',
  'Leandro N. Alem, Misiones',
  'San Javier, Misiones',
  'Concepción de la Sierra, Misiones',
  'Campo Grande, Misiones',
  'Puerto Iguazú, Misiones',
  'Cerro Azul, Misiones'
];

function findThemeKeyForScenario(base: CaseScenario): string {
  const direct = CASES.find(
    (c) => c.id === base.id || c.theoreticalAxis === base.theoreticalAxis
  );
  return direct?.id ?? CASES[0].id;
}

function pickLocalFallbackCase(
  baseScenario: CaseScenario,
  nextNumber: number,
  existingCases: CaseScenario[]
): CaseScenario {
  const existingTitles = new Set(existingCases.map((c) => c.title.toLowerCase()));
  const existingIds = new Set(existingCases.map((c) => c.id));
  const themeKey = findThemeKeyForScenario(baseScenario);

  // 1. Try curated extra cases matching the same theme first, then any remaining curated extra
  const themePool = EXTRA_CASES_BY_THEME[themeKey] ?? [];
  const allExtras = [
    ...themePool,
    ...Object.values(EXTRA_CASES_BY_THEME).flat()
  ];

  const unusedExtra = allExtras.find(
    (ex) => !existingIds.has(ex.id) && !existingTitles.has(ex.title.toLowerCase())
  );

  if (unusedExtra) {
    return {
      ...unusedExtra,
      number: nextNumber,
      sourceThemeTitle: baseScenario.shortTitle,
      isGenerated: true
    };
  }

  // 2. If all curated extras were already used offline, synthesize a fresh regional variation
  //    so cases never run out even offline!
  const locality =
    FALLBACK_LOCALITIES[(nextNumber + existingCases.length) % FALLBACK_LOCALITIES.length];
  const uid = `var-${Date.now()}-${nextNumber}`;
  const clone: CaseScenario = JSON.parse(JSON.stringify(baseScenario)) as CaseScenario;

  return {
    ...clone,
    id: uid,
    number: nextNumber,
    title: `${baseScenario.shortTitle} · Práctica situada en ${locality.split(',')[0]}`,
    location: locality,
    sourceThemeTitle: baseScenario.shortTitle,
    isGenerated: true,
    phase1: {
      ...clone.phase1,
      cards: clone.phase1.cards.map((card, idx) => ({
        ...card,
        id: `${uid}-c${idx}`
      }))
    },
    phase2: {
      ...clone.phase2,
      options: shuffleCards(
        clone.phase2.options.map((opt, idx) => ({
          ...opt,
          id: `${uid}-opt-${idx}`
        }))
      )
    }
  };
}

function buildScenarioFromApiPayload(
  raw: GeneratedCasePayload,
  baseScenario: CaseScenario,
  nextNumber: number
): CaseScenario {
  const uid = `gen-${Date.now()}-${nextNumber}`;
  const openZoneType = baseScenario.phase1.openZone?.zone ?? null;

  const cards: ZoneCard[] = [];
  if (raw.zdrCard) {
    cards.push({
      id: `${uid}-zdr`,
      label: raw.zdrCard,
      targetZone: 'zdr',
      feedbackIfMisplaced: {
        zdp: 'Este desempeño ya aparece con autonomía en la situación inicial. ¿Corresponde a los "frutos" o a los "capullos"?',
        potencial: 'Revisá si esto ya sucede hoy sin guía docente.'
      }
    });
  }
  if (openZoneType !== 'zdp' && raw.zdpCard) {
    cards.push({
      id: `${uid}-zdp`,
      label: raw.zdpCard,
      targetZone: 'zdp',
      feedbackIfMisplaced: {
        zdr: 'Todavía requiere mediación compartida o instrumentos de apoyo.',
        potencial: 'Aquí está presente el andamiaje actual en acción, no la autonomía futura.'
      }
    });
  }
  if (openZoneType !== 'potencial' && raw.potencialCard) {
    cards.push({
      id: `${uid}-pot`,
      label: raw.potencialCard,
      targetZone: 'potencial',
      feedbackIfMisplaced: {
        zdr: 'Hoy todavía no alcanzan este desempeño por sí mismos.',
        zdp: 'Esta formulación describe la autonomía futura tras la internalización.'
      }
    });
  }
  if (baseScenario.phase1.hasDistractor && raw.distractorCard) {
    cards.push({
      id: `${uid}-dist`,
      label: raw.distractorCard,
      targetZone: 'distractor',
      feedbackIfMisplaced: {
        zdr: '¿Esta práctica describe un saber genuino del estudiante o un desajuste didáctico?',
        zdp: 'Fijate si esta propuesta realmente andamia o si bloquea/infantiliza el proceso.'
      }
    });
  }

  // Safety check: ensure we have at least 2 valid cards; otherwise use fallback
  if (cards.length < 2) {
    return pickLocalFallbackCase(baseScenario, nextNumber, []);
  }

  const options = shuffleCards([
    {
      id: `${uid}-best`,
      label: raw.bestOptionLabel,
      isBest: true,
      theoreticalTag: raw.bestOptionTag || 'Andamiaje situado en la ZDP',
      feedback:
        raw.bestOptionFeedback ||
        'Recuperaste el saber previo del estudiante y propusiste un puente mediado dentro de su ZDP.',
      followUpQuestion:
        raw.bestOptionQuestion ||
        '¿Cómo irías retirando gradualmente este apoyo para traspasar la responsabilidad al grupo?'
    },
    ...raw.wrongOptions.slice(0, 3).map((w, i) => ({
      id: `${uid}-wrong-${i}`,
      label: w.label,
      isBest: false,
      theoreticalTag: w.tag || 'Desajuste respecto de la ZDP',
      feedback:
        w.feedback ||
        'Esta decisión no logra articular el saber previo con una mediación contingente en la ZDP.',
      followUpQuestion:
        w.question ||
        '¿Qué efecto tendría esta intervención sobre la agencia y la continuidad de conceptos en el aula?'
    }))
  ]);

  const hintsTuple: [string, string, string] = [
    raw.hints?.[0] || baseScenario.phase1.hints[0],
    raw.hints?.[1] || baseScenario.phase1.hints[1],
    raw.hints?.[2] || baseScenario.phase1.hints[2]
  ];

  return {
    id: uid,
    number: nextNumber,
    title: raw.title,
    shortTitle: raw.shortTitle || raw.title,
    location: raw.location || 'Misiones, Argentina',
    contextLabel: raw.contextLabel || baseScenario.contextLabel,
    difficulty: baseScenario.difficulty,
    theoreticalAxis: baseScenario.theoreticalAxis,
    sourceThemeTitle: baseScenario.shortTitle,
    isGenerated: true,
    narrative: [{ text: raw.narrativePlain }],
    culturalNote: raw.culturalNote || baseScenario.culturalNote,
    phase1: {
      instruction: baseScenario.phase1.instruction,
      hasDistractor: Boolean(baseScenario.phase1.hasDistractor && raw.distractorCard),
      cards,
      openZone: baseScenario.phase1.openZone
        ? {
            ...baseScenario.phase1.openZone,
            prompt: raw.openZonePrompt || baseScenario.phase1.openZone.prompt,
            placeholder: raw.openZonePlaceholder || baseScenario.phase1.openZone.placeholder,
            fallbackFeedback: raw.openZoneFallback || baseScenario.phase1.openZone.fallbackFeedback
          }
        : undefined,
      hints: hintsTuple,
      guidedAnalysis:
        raw.guidedAnalysis && raw.guidedAnalysis.length >= 3
          ? raw.guidedAnalysis
          : baseScenario.phase1.guidedAnalysis
    },
    phase2: {
      criticalIncident: raw.criticalIncident,
      options,
      consignaPrompt: raw.consignaPrompt || baseScenario.phase2.consignaPrompt,
      consignaPlaceholder: raw.consignaPlaceholder || baseScenario.phase2.consignaPlaceholder,
      consignaFallback: raw.consignaFallback || baseScenario.phase2.consignaFallback
    },
    phase3: {
      metacognitionPrompt: raw.metacognitionPrompt || baseScenario.phase3.metacognitionPrompt,
      theoreticalSheet: {
        title: raw.sheetTitle || baseScenario.phase3.theoreticalSheet.title,
        authors: raw.sheetAuthors || baseScenario.phase3.theoreticalSheet.authors,
        summary: raw.sheetSummary || baseScenario.phase3.theoreticalSheet.summary,
        quote: raw.sheetQuote || baseScenario.phase3.theoreticalSheet.quote,
        quoteAuthor: raw.sheetQuoteAuthor || baseScenario.phase3.theoreticalSheet.quoteAuthor
      }
    }
  };
}

export async function generateSimilarCase(
  baseScenario: CaseScenario,
  nextNumber: number,
  existingCases: CaseScenario[]
): Promise<{ scenario: CaseScenario; source: 'gemini' | 'local-fallback' }> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return {
      scenario: pickLocalFallbackCase(baseScenario, nextNumber, existingCases),
      source: 'local-fallback'
    };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 11000);

  try {
    const response = await fetch('/api/cases/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        baseShortTitle: baseScenario.shortTitle,
        theoreticalAxis: baseScenario.theoreticalAxis,
        difficulty: baseScenario.difficulty,
        hasDistractor: baseScenario.phase1.hasDistractor,
        openZoneType: baseScenario.phase1.openZone?.zone ?? null,
        existingTitles: existingCases.map((c) => c.title)
      }),
      signal: controller.signal
    });

    if (!response.ok) {
      return {
        scenario: pickLocalFallbackCase(baseScenario, nextNumber, existingCases),
        source: 'local-fallback'
      };
    }

    const data = (await response.json()) as { ok?: boolean; rawCase?: GeneratedCasePayload };
    if (data.ok && data.rawCase) {
      const built = buildScenarioFromApiPayload(data.rawCase, baseScenario, nextNumber);
      const isDuplicate = existingCases.some(
        (c) => c.title.toLowerCase() === built.title.toLowerCase()
      );
      if (!isDuplicate) {
        return { scenario: built, source: 'gemini' };
      }
    }

    return {
      scenario: pickLocalFallbackCase(baseScenario, nextNumber, existingCases),
      source: 'local-fallback'
    };
  } catch {
    return {
      scenario: pickLocalFallbackCase(baseScenario, nextNumber, existingCases),
      source: 'local-fallback'
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
