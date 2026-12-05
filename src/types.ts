export type ZoneId = 'zdr' | 'zdp' | 'potencial' | 'distractor';

export type CaseDifficulty = 'Inicial' | 'Intermedio' | 'Desafío';

export type CaseStage = 'lectura' | 'fase1' | 'fase2' | 'fase3';

export type AppView = 'welcome' | 'cases' | 'workspace' | 'logbook' | 'glossary';

export type TextScale = 'sm' | 'md' | 'lg';

export interface NarrativeSegment {
  text: string;
  highlight?: boolean;
}

export interface ZoneCard {
  id: string;
  label: string;
  targetZone: ZoneId;
  feedbackIfMisplaced: Partial<Record<ZoneId, string>>;
}

export interface OpenZoneTask {
  zone: 'zdp' | 'potencial';
  label: string;
  prompt: string;
  placeholder: string;
  keyTerms: string[];
  modelFocus: string;
  fallbackFeedback: string;
}

export interface Phase2Option {
  id: string;
  label: string;
  isBest: boolean;
  theoreticalTag: string;
  feedback: string;
  followUpQuestion: string;
}

export interface CaseScenario {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  location: string;
  contextLabel: string;
  difficulty: CaseDifficulty;
  theoreticalAxis: string;
  sourceThemeTitle?: string;
  isGenerated?: boolean;
  narrative: NarrativeSegment[];
  culturalNote: string;
  phase1: {
    instruction: string;
    cards: ZoneCard[];
    hasDistractor: boolean;
    openZone?: OpenZoneTask;
    hints: [string, string, string];
    guidedAnalysis: string[];
  };
  phase2: {
    criticalIncident: string;
    options: Phase2Option[];
    consignaPrompt: string;
    consignaPlaceholder: string;
    consignaFallback: string;
  };
  phase3: {
    metacognitionPrompt: string;
    theoreticalSheet: {
      title: string;
      authors: string;
      summary: string;
      quote: string;
      quoteAuthor: string;
    };
  };
}

export interface GlossaryEntry {
  id: string;
  term: string;
  author: string;
  definition: string;
  quote?: string;
  classroomClue: string;
}

export interface CaseProgress {
  caseId: string;
  status: 'pendiente' | 'en_curso' | 'completado';
  currentStage: CaseStage;
  phase1Attempts: number;
  phase1ErrorsLog: string[];
  phase1Completed: boolean;
  phase1OpenText: string;
  phase1MentorFeedback: string;
  phase2SelectedOptionId: string | null;
  phase2Attempts: number;
  phase2ErrorsLog: string[];
  phase2Completed: boolean;
  phase2ConsignaText: string;
  phase2MentorFeedback: string;
  phase3MetacognitionText: string;
  phase3MentorFeedback: string;
  completedAt?: string;
}

export interface MentorApiResponse {
  ok: boolean;
  message?: string;
  source: 'gemini' | 'local-fallback';
  offlineReason?: string;
}
