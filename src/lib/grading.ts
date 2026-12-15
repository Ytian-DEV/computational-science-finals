import {
  CodeBlank,
  ExamAttemptState,
  ExamScoreBreakdown,
  MockExam,
  TracingCell,
} from '../types/exam';

export function normalizeCodeToken(raw: string): string {
  return raw
    .trim()
    .replace(/"/g, "'")
    .replace(/\s+/g, '')
    .replace(/\(\s*/g, '(')
    .replace(/\s*\)/g, ')')
    .replace(/\[\s*/g, '[')
    .replace(/\s*\]/g, ']');
}

export function isBlankCorrect(userInput: string | undefined, blank: CodeBlank): boolean {
  if (!userInput || !userInput.trim()) return false;
  const normUser = normalizeCodeToken(userInput);
  return blank.acceptedAnswers.some((ans) => normalizeCodeToken(ans) === normUser);
}

export function buildFilledCode(template: string, blanks: Record<string, string>, definitions: CodeBlank[]): string {
  let code = template;
  definitions.forEach((b) => {
    const val = (blanks[b.id] || '').trim() || b.placeholder || '___';
    code = code.split(`{{${b.id}}}`).join(val);
  });
  return code;
}

export function normalizeMathText(raw: string): string {
  return raw
    .trim()
    .replace(/\^/g, '**')
    .replace(/−/g, '-')
    .replace(/\s+/g, '')
    .replace(/\.0+(?=\D|$)/g, '');
}

export function isTracingCellCorrectLocal(userInput: string | undefined, cell: TracingCell): boolean {
  if (!userInput || !userInput.trim()) return false;
  const raw = userInput.trim();

  if (cell.isNumeric && cell.expectedNumeric !== undefined) {
    const cleaned = raw.replace(/[^0-9eE.+\-]/g, '');
    const parsed = Number(cleaned);
    if (!Number.isNaN(parsed) && Number.isFinite(parsed)) {
      const tol = cell.numericTolerance ?? 0.0005;
      if (Math.abs(parsed - cell.expectedNumeric) <= tol) {
        return true;
      }
    }
  }

  const normUser = normalizeMathText(raw);
  return cell.acceptedStrings.some((s) => normalizeMathText(s) === normUser);
}

export function computeExamScore(exam: MockExam, attempt: ExamAttemptState): ExamScoreBreakdown {
  // Test 1: 15 MCQs * 1 pt = 15 pts
  let test1 = 0;
  exam.test1.forEach((q) => {
    if (attempt.mcqAnswers[q.id] === q.answer) test1 += 1;
  });
  const test1Max = exam.test1.length;

  // Test 2A: 10 blanks * 2 pts = 20 pts (or verified live score if higher/used)
  let blankScore = 0;
  exam.test2a.blanks.forEach((b) => {
    if (isBlankCorrect(attempt.test2aBlanks[b.id], b)) {
      blankScore += 2;
    }
  });
  const test2aMax = exam.test2a.blanks.length * 2;
  const test2a = Math.min(test2aMax, Math.max(blankScore, attempt.test2aVerifiedScore ?? 0));

  // Test 2B: Coding box 30 pts
  const test2bMax = 30;
  const test2b = Math.min(test2bMax, attempt.test2bResult?.score ?? 0);

  // Test 3: 4 cells * 5 pts = 20 pts
  let test3 = 0;
  exam.test3.cells.forEach((cell) => {
    const localOk = isTracingCellCorrectLocal(attempt.test3Answers[cell.id], cell);
    const sympyOk = attempt.test3SympyVerified?.[cell.id] === true;
    if (localOk || sympyOk) test3 += 5;
  });
  const test3Max = exam.test3.cells.length * 5;

  const total = test1 + test2a + test2b + test3;
  const maxTotal = test1Max + test2aMax + test2bMax + test3Max;
  const percentage = maxTotal > 0 ? Math.round((total / maxTotal) * 100) : 0;

  return {
    test1,
    test1Max,
    test2a,
    test2aMax,
    test2b,
    test2bMax,
    test3,
    test3Max,
    total,
    maxTotal,
    percentage,
  };
}
