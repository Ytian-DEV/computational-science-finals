import { ExamAttemptState, MockExam } from '../types/exam';
import { LabAttemptState, LabProblem } from '../types/lab';

const STORAGE_KEY = 'compscitrack_csci143_v1';

export interface PersistedAppState {
  darkMode: boolean;
  activeExamId: string;
  attempts: Record<string, ExamAttemptState>;
  activeLabId: string;
  labAttempts: Record<string, LabAttemptState>;
}

export function createEmptyAttempt(exam: MockExam): ExamAttemptState {
  return {
    mcqAnswers: {},
    test2aBlanks: {},
    test2bCode: exam.test2b.starterCode,
    test3Answers: {},
    test3SympyVerified: {},
    submitted: false,
  };
}

export function createEmptyLabAttempt(_problem: LabProblem): LabAttemptState {
  return {
    code: '',
    solved: false,
  };
}

export function loadPersistedState(
  exams: MockExam[],
  labs: LabProblem[] = []
): PersistedAppState {
  const defaultAttempts: Record<string, ExamAttemptState> = {};
  exams.forEach((ex) => {
    defaultAttempts[ex.id] = createEmptyAttempt(ex);
  });

  const defaultLabAttempts: Record<string, LabAttemptState> = {};
  labs.forEach((lb) => {
    defaultLabAttempts[lb.id] = createEmptyLabAttempt(lb);
  });

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        darkMode: false,
        activeExamId: exams[0]?.id ?? 'E1',
        attempts: defaultAttempts,
        activeLabId: labs[0]?.id ?? 'L1',
        labAttempts: defaultLabAttempts,
      };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedAppState>;
    const mergedAttempts: Record<string, ExamAttemptState> = { ...defaultAttempts };
    exams.forEach((ex) => {
      const saved = parsed.attempts?.[ex.id];
      if (saved) {
        mergedAttempts[ex.id] = {
          ...createEmptyAttempt(ex),
          ...saved,
          test2bCode: saved.test2bCode || ex.test2b.starterCode,
        };
      }
    });

    const mergedLabAttempts: Record<string, LabAttemptState> = { ...defaultLabAttempts };
    labs.forEach((lb) => {
      const saved = parsed.labAttempts?.[lb.id];
      if (saved) {
        const savedCode =
          saved.code !== undefined
            ? saved.code.trim() === lb.starterCode.trim()
              ? ''
              : saved.code
            : '';
        mergedLabAttempts[lb.id] = {
          ...createEmptyLabAttempt(lb),
          ...saved,
          code: savedCode,
        };
      }
    });

    return {
      darkMode: Boolean(parsed.darkMode),
      activeExamId:
        parsed.activeExamId && mergedAttempts[parsed.activeExamId]
          ? parsed.activeExamId
          : exams[0]?.id ?? 'E1',
      attempts: mergedAttempts,
      activeLabId:
        parsed.activeLabId && mergedLabAttempts[parsed.activeLabId]
          ? parsed.activeLabId
          : labs[0]?.id ?? 'L1',
      labAttempts: mergedLabAttempts,
    };
  } catch {
    return {
      darkMode: false,
      activeExamId: exams[0]?.id ?? 'E1',
      attempts: defaultAttempts,
      activeLabId: labs[0]?.id ?? 'L1',
      labAttempts: defaultLabAttempts,
    };
  }
}

export function savePersistedState(state: PersistedAppState): void {
  try {
    // Strip base64 plot PNGs from labAttempts to prevent localStorage quota overflow
    const sanitizedLabAttempts: Record<string, LabAttemptState> = {};
    Object.entries(state.labAttempts).forEach(([id, att]) => {
      sanitizedLabAttempts[id] = {
        ...att,
        lastResult: att.lastResult
          ? { ...att.lastResult, plots: [] }
          : undefined,
      };
    });

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        ...state,
        labAttempts: sanitizedLabAttempts,
      })
    );
  } catch {
    // Ignore storage quota errors
  }
}
