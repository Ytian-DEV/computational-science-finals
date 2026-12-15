import { ExamAttemptState, MockExam } from '../types/exam';

const STORAGE_KEY = 'compscitrack_csci143_v1';

export interface PersistedAppState {
  darkMode: boolean;
  activeExamId: string;
  attempts: Record<string, ExamAttemptState>;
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

export function loadPersistedState(exams: MockExam[]): PersistedAppState {
  const defaultAttempts: Record<string, ExamAttemptState> = {};
  exams.forEach((ex) => {
    defaultAttempts[ex.id] = createEmptyAttempt(ex);
  });

  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        darkMode: false,
        activeExamId: exams[0]?.id ?? 'E1',
        attempts: defaultAttempts,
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

    return {
      darkMode: Boolean(parsed.darkMode),
      activeExamId: parsed.activeExamId && mergedAttempts[parsed.activeExamId] ? parsed.activeExamId : (exams[0]?.id ?? 'E1'),
      attempts: mergedAttempts,
    };
  } catch {
    return {
      darkMode: false,
      activeExamId: exams[0]?.id ?? 'E1',
      attempts: defaultAttempts,
    };
  }
}

export function savePersistedState(state: PersistedAppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}
