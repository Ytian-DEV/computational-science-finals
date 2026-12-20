import { useEffect, useMemo, useState } from 'react';
import {
  FlaskConical,
  BookOpen,
  Terminal,
  FileText,
  Moon,
  Sun,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  Clock,
  RotateCcw,
  Award,
} from 'lucide-react';
import { MOCK_EXAMS } from './data/exams';
import { LAB_PROBLEMS } from './data/labs';
import { ChoiceKey, CodingLabRunResult, ExamAttemptState } from './types/exam';
import { LabAttemptState, LabRunResult } from './types/lab';
import { computeExamScore } from './lib/grading';
import {
  createEmptyAttempt,
  createEmptyLabAttempt,
  loadPersistedState,
  savePersistedState,
} from './lib/storage';
import { Test1MCQ } from './components/Test1MCQ';
import { Test2ACodeAnalysis, Test2BCodingLab } from './components/Test2CodeAnalysis';
import { Test3Tracing } from './components/Test3Tracing';
import { SandboxView } from './components/SandboxView';
import { CheatsheetView } from './components/CheatsheetView';
import { LabPracticalView } from './components/LabPracticalView';
import { MathText } from './components/MathText';

type AppPage = 'lab' | 'exams' | 'sandbox' | 'cheatsheet';
type ExamTab = 'overview' | 'test1' | 'test2a' | 'test2b' | 'test3';

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function App() {
  const initial = useMemo(() => loadPersistedState(MOCK_EXAMS, LAB_PROBLEMS), []);
  const [darkMode, setDarkMode] = useState<boolean>(initial.darkMode);
  const [activeExamId, setActiveExamId] = useState<string>(initial.activeExamId);
  const [attempts, setAttempts] = useState<Record<string, ExamAttemptState>>(initial.attempts);
  const [activeLabId, setActiveLabId] = useState<string>(initial.activeLabId);
  const [labAttempts, setLabAttempts] = useState<Record<string, LabAttemptState>>(initial.labAttempts);
  const [page, setPage] = useState<AppPage>('lab');
  const [tab, setTab] = useState<ExamTab>('overview');

  // 90-minute optional mock exam timer
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(90 * 60);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    savePersistedState({ darkMode, activeExamId, attempts, activeLabId, labAttempts });
  }, [darkMode, activeExamId, attempts, activeLabId, labAttempts]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const activeExam = useMemo(
    () => MOCK_EXAMS.find((e) => e.id === activeExamId) ?? MOCK_EXAMS[0],
    [activeExamId]
  );

  const activeAttempt = attempts[activeExam.id] ?? createEmptyAttempt(activeExam);
  const scoreBreakdown = useMemo(
    () => computeExamScore(activeExam, activeAttempt),
    [activeExam, activeAttempt]
  );

  const summaryStats = useMemo(() => {
    const completed = MOCK_EXAMS.filter((ex) => attempts[ex.id]?.submitted);
    const avg =
      completed.length > 0
        ? Math.round(
            completed.reduce((acc, ex) => {
              const s = computeExamScore(ex, attempts[ex.id]);
              return acc + s.percentage;
            }, 0) / completed.length
          )
        : null;
    const labsSolved = LAB_PROBLEMS.filter((lb) => labAttempts[lb.id]?.solved).length;
    const labTestsPassed = LAB_PROBLEMS.reduce(
      (acc, lb) => acc + (labAttempts[lb.id]?.lastResult?.passedCount ?? 0),
      0
    );
    const labTestsTotal = LAB_PROBLEMS.length * 6;
    return {
      completedCount: completed.length,
      avgPercentage: avg,
      labsSolved,
      labTestsPassed,
      labTestsTotal,
    };
  }, [attempts, labAttempts]);

  const handleLabCodeChange = (labId: string, code: string) => {
    setLabAttempts((prev) => {
      const lb = LAB_PROBLEMS.find((p) => p.id === labId)!;
      const current = prev[labId] ?? createEmptyLabAttempt(lb);
      return { ...prev, [labId]: { ...current, code } };
    });
  };

  const handleLabResult = (labId: string, res: LabRunResult) => {
    setLabAttempts((prev) => {
      const lb = LAB_PROBLEMS.find((p) => p.id === labId)!;
      const current = prev[labId] ?? createEmptyLabAttempt(lb);
      const solved = res.totalCount > 0 && res.passedCount === res.totalCount;
      return {
        ...prev,
        [labId]: {
          ...current,
          lastResult: res,
          solved: current.solved || solved,
        },
      };
    });
  };

  const handleResetLab = (labId: string) => {
    const lb = LAB_PROBLEMS.find((p) => p.id === labId)!;
    setLabAttempts((prev) => ({
      ...prev,
      [labId]: createEmptyLabAttempt(lb),
    }));
  };

  const updateAttempt = (examId: string, updater: (prev: ExamAttemptState) => ExamAttemptState) => {
    setAttempts((prev) => {
      const ex = MOCK_EXAMS.find((m) => m.id === examId)!;
      const current = prev[examId] ?? createEmptyAttempt(ex);
      return { ...prev, [examId]: updater(current) };
    });
  };

  const handleSelectMcq = (questionId: string, choice: ChoiceKey) => {
    updateAttempt(activeExam.id, (prev) => ({
      ...prev,
      mcqAnswers: { ...prev.mcqAnswers, [questionId]: choice },
    }));
  };

  const handleBlankChange = (blankId: string, val: string) => {
    updateAttempt(activeExam.id, (prev) => ({
      ...prev,
      test2aBlanks: { ...prev.test2aBlanks, [blankId]: val },
    }));
  };

  const handleTest2AVerifiedScore = (pts: number) => {
    updateAttempt(activeExam.id, (prev) => ({
      ...prev,
      test2aVerifiedScore: Math.max(prev.test2aVerifiedScore ?? 0, pts),
    }));
  };

  const handleTest2BCodeChange = (code: string) => {
    updateAttempt(activeExam.id, (prev) => ({
      ...prev,
      test2bCode: code,
    }));
  };

  const handleTest2BResult = (res: CodingLabRunResult) => {
    updateAttempt(activeExam.id, (prev) => ({
      ...prev,
      test2bResult: res,
    }));
  };

  const handleTest3AnswerChange = (cellId: string, val: string) => {
    updateAttempt(activeExam.id, (prev) => ({
      ...prev,
      test3Answers: { ...prev.test3Answers, [cellId]: val },
    }));
  };

  const handleTest3SympyVerify = (verifiedMap: Record<string, boolean>) => {
    updateAttempt(activeExam.id, (prev) => ({
      ...prev,
      test3SympyVerified: verifiedMap,
    }));
  };

  const handleSubmitExam = () => {
    setTimerRunning(false);
    updateAttempt(activeExam.id, (prev) => ({
      ...prev,
      submitted: true,
      submittedAt: Date.now(),
    }));
  };

  const handleResetExam = () => {
    setTimerRunning(false);
    setSecondsLeft(90 * 60);
    setAttempts((prev) => ({
      ...prev,
      [activeExam.id]: createEmptyAttempt(activeExam),
    }));
  };

  const selectExam = (examId: string) => {
    setActiveExamId(examId);
    setPage('exams');
    setTab('overview');
  };

  return (
    <div className="min-h-screen bg-[#fafafa] text-neutral-900 transition-colors dark:bg-neutral-950 dark:text-neutral-100">
      {/* Floating left pill icon rail matching DevTrack */}
      <aside className="fixed left-4 top-20 z-30 hidden flex-col items-center gap-2 rounded-full border border-neutral-200 bg-white p-1.5 shadow-sm xl:flex dark:border-neutral-800 dark:bg-neutral-900">
        <button
          type="button"
          onClick={() => setPage('lab')}
          title="Finals Lab Practical (10 DFT/FFT Variations)"
          className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
            page === 'lab'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
              : 'text-neutral-500 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800'
          }`}
        >
          <FlaskConical className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setPage('exams')}
          title="Mock Final Exams"
          className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
            page === 'exams'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
              : 'text-neutral-500 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800'
          }`}
        >
          <BookOpen className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setPage('sandbox')}
          title="In-House Python Sandbox"
          className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
            page === 'sandbox'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
              : 'text-neutral-500 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800'
          }`}
        >
          <Terminal className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setPage('cheatsheet')}
          title="Formula & Syntax Cheatsheet"
          className={`flex h-9 w-9 items-center justify-center rounded-full transition ${
            page === 'cheatsheet'
              ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
              : 'text-neutral-500 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800'
          }`}
        >
          <FileText className="h-4 w-4" />
        </button>
        <div className="my-0.5 h-px w-5 bg-neutral-200 dark:bg-neutral-800" />
        <button
          type="button"
          onClick={() => setDarkMode((d) => !d)}
          title="Toggle Dark Mode"
          className="flex h-9 w-9 items-center justify-center rounded-full text-neutral-500 transition hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800"
        >
          {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </button>
      </aside>

      {/* Main Container */}
      <div className="mx-auto max-w-[1140px] px-4 pb-16 pt-5 sm:px-6 lg:pl-20 xl:pl-6">
        {/* Top Nav Bar matching DevTrack */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setPage('lab')}
              className="mr-1 text-sm font-semibold tracking-tight text-neutral-900 dark:text-neutral-100"
            >
              CompSciTrack
            </button>
            <span className="rounded-md border border-neutral-200 bg-white px-2.5 py-0.5 text-[11px] font-medium text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
              CSci 143 • Finals
            </span>
            {page === 'lab' ? (
              <>
                <span className="rounded-md border border-neutral-200 bg-white px-2.5 py-0.5 font-mono text-[11px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                  labs {summaryStats.labsSolved}/10
                </span>
                <span className="rounded-md border border-neutral-200 bg-white px-2.5 py-0.5 font-mono text-[11px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                  tests {summaryStats.labTestsPassed}/{summaryStats.labTestsTotal}
                </span>
              </>
            ) : (
              <>
                <span className="rounded-md border border-neutral-200 bg-white px-2.5 py-0.5 font-mono text-[11px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                  exams {summaryStats.completedCount}/10
                </span>
                <span className="rounded-md border border-neutral-200 bg-white px-2.5 py-0.5 font-mono text-[11px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                  avg score {summaryStats.avgPercentage !== null ? `${summaryStats.avgPercentage}%` : '--'}
                </span>
              </>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'lab', label: 'Lab Practical' },
                { id: 'exams', label: 'Mock Exams' },
                { id: 'sandbox', label: 'Sandbox' },
                { id: 'cheatsheet', label: 'Cheatsheet' },
              ] as { id: AppPage; label: string }[]
            ).map((nav) => (
              <button
                key={nav.id}
                type="button"
                onClick={() => setPage(nav.id)}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                  page === nav.id
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                    : 'border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800'
                }`}
              >
                {nav.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              className="inline-flex items-center rounded-full border border-neutral-200 bg-white p-1.5 text-neutral-600 xl:hidden dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
              aria-label="Toggle theme"
            >
              {darkMode ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
            </button>
          </div>
        </header>

        {/* Page Title Row matching DevTrack */}
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
              {page === 'lab'
                ? 'Finals Laboratory Practical'
                : page === 'exams'
                ? 'Mock Final Exams'
                : page === 'sandbox'
                ? 'Python Scientific Sandbox'
                : 'Course Cheatsheet'}
            </h1>
            <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
              {page === 'lab'
                ? '10 DFT/FFT laboratory variations modeled on Final_Exam_Dejos.ipynb (Stockholm dataset) & Berkeley Ch. 24.04 with automated Pyodide test-case judging.'
                : page === 'exams'
                ? '10 full-intensity mock exams modeled on last year’s CSci 143 Final Paper (Test I MCQ, Test II-A Code Analysis, Test II-B Coding Box & Test III Tracing).'
                : page === 'sandbox'
                ? 'Execute NumPy, SciPy, SymPy, and Matplotlib code directly in your browser.'
                : 'Quick reference for Module 4 (SciPy) & Course Outcome 5 (SymPy).'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            {page === 'lab' ? (
              <button
                type="button"
                onClick={() => setPage('cheatsheet')}
                className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-800 shadow-sm transition hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
              >
                Open Formula Cheatsheet
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setPage('lab')}
                className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-800 shadow-sm transition hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
              >
                Open Lab Practical
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {page === 'lab' && (
          <LabPracticalView
            problems={LAB_PROBLEMS}
            activeLabId={activeLabId}
            onSelectLab={setActiveLabId}
            labAttempts={labAttempts}
            onCodeChange={handleLabCodeChange}
            onResult={handleLabResult}
            onResetLab={handleResetLab}
          />
        )}
        {page === 'sandbox' && <SandboxView />}
        {page === 'cheatsheet' && <CheatsheetView />}

        {page === 'exams' && (
          <div className="flex flex-col items-start gap-6 lg:flex-row">
            {/* Left Sidebar Card: MOCK EXAMS (0/10 COMPLETED) */}
            <aside className="w-full shrink-0 rounded-2xl border border-neutral-200 bg-white p-3.5 lg:sticky lg:top-6 lg:w-[272px] dark:border-neutral-800 dark:bg-neutral-900">
              <div className="mb-2.5 px-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                MOCK EXAMS ({summaryStats.completedCount}/10 COMPLETED)
              </div>
              <nav className="space-y-1">
                {MOCK_EXAMS.map((ex) => {
                  const isActive = ex.id === activeExam.id;
                  const att = attempts[ex.id];
                  const sc = att ? computeExamScore(ex, att) : null;

                  return (
                    <button
                      key={ex.id}
                      type="button"
                      onClick={() => selectExam(ex.id)}
                      className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs transition ${
                        isActive
                          ? 'bg-neutral-900 font-medium text-white shadow-sm dark:bg-white dark:text-neutral-900'
                          : 'text-neutral-600 hover:bg-neutral-100 dark:text-neutral-400 dark:hover:bg-neutral-800/70'
                      }`}
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          className={`font-mono text-[11px] font-semibold ${
                            isActive ? 'text-neutral-300 dark:text-neutral-600' : 'text-neutral-400'
                          }`}
                        >
                          {ex.id}
                        </span>
                        <span className="truncate">{ex.shortTitle}</span>
                      </span>

                      {att?.submitted && sc && (
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                            isActive
                              ? 'bg-white/20 text-white dark:bg-neutral-900/15 dark:text-neutral-900'
                              : 'bg-neutral-100 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300'
                          }`}
                        >
                          {sc.percentage}%
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </aside>

            {/* Right Main Exam Column */}
            <main className="min-w-0 flex-1 space-y-5">
              {/* Top Exam Card matching Image 1's active module card */}
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
                {/* Section Tabs */}
                <div className="mb-4 flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: 'overview', label: 'Overview' },
                      { id: 'test1', label: 'I. MCQ (15)' },
                      { id: 'test2a', label: 'II-A. Analysis (20)' },
                      { id: 'test2b', label: 'II-B. Coding Box (30)' },
                      { id: 'test3', label: 'III. Tracing (20)' },
                    ] as { id: ExamTab; label: string }[]
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTab(item.id)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                        tab === item.id
                          ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                          : 'border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>

                <h2 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
                  <MathText text={activeExam.title} />
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                  <MathText text={activeExam.subtitle} />
                </p>

                {/* Primary Controls Row */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleSubmitExam}
                    className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 px-4 py-2 text-xs font-semibold text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {activeAttempt.submitted
                      ? `Graded: ${scoreBreakdown.total}/${scoreBreakdown.maxTotal} (${scoreBreakdown.percentage}%)`
                      : 'Submit & Grade Full Exam'}
                  </button>

                  <button
                    type="button"
                    onClick={() => setTimerRunning((r) => !r)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-2 font-mono text-xs font-medium text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-800"
                  >
                    <Clock className="h-3.5 w-3.5" />
                    {timerRunning ? `Pause (${formatTimer(secondsLeft)})` : `90m Timer (${formatTimer(secondsLeft)})`}
                  </button>

                  <button
                    type="button"
                    onClick={handleResetExam}
                    className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-2 text-xs font-medium text-neutral-600 transition hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </button>
                </div>

                {/* Inset Course Outcomes Box matching Image 1 */}
                <div className="mt-5 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-950/60">
                  <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                    SYLLABUS OUTCOMES & EXAM STRUCTURE
                  </div>
                  <ul className="space-y-1 text-xs text-neutral-600 dark:text-neutral-400">
                    {activeExam.syllabusOutcomes.map((lo, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-neutral-400" />
                        <span>
                          <MathText text={lo} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Overview Section */}
              {tab === 'overview' && (
                <div className="space-y-4">
                  {activeAttempt.submitted && (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900">
                          <Award className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                            Mock Exam Score: {scoreBreakdown.total} / {scoreBreakdown.maxTotal} pts ({scoreBreakdown.percentage}%)
                          </div>
                          <div className="text-xs text-neutral-500 dark:text-neutral-400">
                            Open any test section below to inspect line-by-line explanations and automated Python output checks.
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {[
                      {
                        tabId: 'test1' as ExamTab,
                        tag: 'Test I • 15 pts',
                        title: 'Multiple Choice Questions',
                        desc: '15 conceptual and Python API questions matching Image 5 (CAS, SciPy, SymPy, PDEs, Numerical Types).',
                        score: `${scoreBreakdown.test1}/${scoreBreakdown.test1Max}`,
                      },
                      {
                        tabId: 'test2a' as ExamTab,
                        tag: 'Test II-A • 20 pts',
                        title: 'Code Analysis (10 Blanks)',
                        desc: `${activeExam.test2a.title}. Complete 10 missing statements and verify live in Pyodide.`,
                        score: `${scoreBreakdown.test2a}/${scoreBreakdown.test2aMax}`,
                      },
                      {
                        tabId: 'test2b' as ExamTab,
                        tag: 'Test II-B • 30 pts',
                        title: 'In-House Python Coding Box',
                        desc: `${activeExam.test2b.title}. Write and execute real NumPy/FFT code with automated output grading.`,
                        score: `${scoreBreakdown.test2b}/${scoreBreakdown.test2bMax}`,
                      },
                      {
                        tabId: 'test3' as ExamTab,
                        tag: 'Test III • 20 pts',
                        title: 'SymPy Program Tracing',
                        desc: 'Trace 4 Jupyter [In]/[Out] cells (calculus, unevaluated Sum/Product, and 5-decimal evalf).',
                        score: `${scoreBreakdown.test3}/${scoreBreakdown.test3Max}`,
                      },
                    ].map((card) => (
                      <div
                        key={card.tabId}
                        className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-full border border-neutral-200 px-2.5 py-0.5 text-[11px] font-medium text-neutral-500 dark:border-neutral-700 dark:text-neutral-400">
                              {card.tag}
                            </span>
                            <span className="font-mono text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                              {card.score} pts
                            </span>
                          </div>
                          <h3 className="mt-2.5 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                            {card.title}
                          </h3>
                          <p className="mt-1 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                            <MathText text={card.desc} />
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => setTab(card.tabId)}
                          className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-neutral-900 px-3.5 py-1.5 text-xs font-medium text-white transition hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
                        >
                          Start Section
                          <ArrowRight className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'test1' && (
                <Test1MCQ
                  questions={activeExam.test1}
                  answers={activeAttempt.mcqAnswers}
                  onSelect={handleSelectMcq}
                  showFeedback={activeAttempt.submitted}
                />
              )}

              {tab === 'test2a' && (
                <Test2ACodeAnalysis
                  problem={activeExam.test2a}
                  blanks={activeAttempt.test2aBlanks}
                  onBlankChange={handleBlankChange}
                  showFeedback={activeAttempt.submitted}
                  onVerifiedScore={handleTest2AVerifiedScore}
                />
              )}

              {tab === 'test2b' && (
                <Test2BCodingLab
                  problem={activeExam.test2b}
                  code={activeAttempt.test2bCode}
                  onCodeChange={handleTest2BCodeChange}
                  lastResult={activeAttempt.test2bResult}
                  onResult={handleTest2BResult}
                />
              )}

              {tab === 'test3' && (
                <Test3Tracing
                  problem={activeExam.test3}
                  answers={activeAttempt.test3Answers}
                  sympyVerified={activeAttempt.test3SympyVerified ?? {}}
                  onAnswerChange={handleTest3AnswerChange}
                  onSympyVerify={handleTest3SympyVerify}
                  showFeedback={activeAttempt.submitted}
                />
              )}
            </main>
          </div>
        )}
      </div>
    </div>
  );
}
