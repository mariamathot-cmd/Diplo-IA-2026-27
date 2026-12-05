import type { MentorApiResponse } from '../types';
import { sanitizeClientText } from '../utils/pedagogy';

export type MentorRequestAction =
  | 'phase1_error'
  | 'phase1_open'
  | 'phase2_choice'
  | 'phase2_consigna'
  | 'phase3_metacognition';

export interface AskMentorParams {
  action: MentorRequestAction;
  caseTitle: string;
  caseContext: string;
  theoreticalAxis: string;
  studentInput?: string;
  selectedOptionLabel?: string;
  isCorrectChoice?: boolean;
  misplacedSummary?: string;
  fallbackMessage: string;
}

export async function askSocraticMentor(params: AskMentorParams): Promise<MentorApiResponse> {
  const payload = {
    action: params.action,
    caseTitle: params.caseTitle,
    caseContext: params.caseContext,
    theoreticalAxis: params.theoreticalAxis,
    studentInput: params.studentInput ? sanitizeClientText(params.studentInput, 500) : undefined,
    selectedOptionLabel: params.selectedOptionLabel,
    isCorrectChoice: params.isCorrectChoice,
    misplacedSummary: params.misplacedSummary
  };

  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return {
      ok: true,
      message: params.fallbackMessage,
      source: 'local-fallback',
      offlineReason: 'Sin conexión a internet'
    };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 9000);

  try {
    const response = await fetch('/api/mentor', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });

    if (!response.ok) {
      return {
        ok: true,
        message: params.fallbackMessage,
        source: 'local-fallback',
        offlineReason: 'Modo offline (retroalimentación local activa)'
      };
    }

    const data = (await response.json()) as { ok?: boolean; message?: string };
    if (data.ok && typeof data.message === 'string' && data.message.trim().length > 0) {
      return {
        ok: true,
        message: data.message.trim(),
        source: 'gemini'
      };
    }

    return {
      ok: true,
      message: params.fallbackMessage,
      source: 'local-fallback',
      offlineReason: 'Modo offline (retroalimentación local activa)'
    };
  } catch {
    return {
      ok: true,
      message: params.fallbackMessage,
      source: 'local-fallback',
      offlineReason: 'Modo offline (retroalimentación local activa)'
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
