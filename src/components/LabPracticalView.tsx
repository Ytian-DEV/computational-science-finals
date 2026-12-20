import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  RotateCcw,
  Lightbulb,
  Database,
  FileCode2,
} from 'lucide-react';
import { LabAttemptState, LabDifficulty, LabProblem, LabRunResult } from '../types/lab';
import { MathText } from './MathText';
import { LabCodeSandbox } from './LabCodeSandbox';

interface LabPracticalViewProps {
  problems: LabProblem[];
  activeLabId: string;
  onSelectLab: (labId: string) => void;
  labAttempts: Record<string, LabAttemptState>;
  onCodeChange: (labId: string, code: string) => void;
  onResult: (labId: string, res: LabRunResult) => void;
  onResetLab: (labId: string) => void;
}

type ViewTab = 'workspace' | 'statement' | 'code';

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function difficultyBadgeClass(difficulty: LabDifficulty): string {
  if (difficulty === 'Core') {
    return 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/60 dark:text-emerald-300';
  }
  if (difficulty === 'Intermediate') {
    return 'border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-900/60 dark:bg-amber-950/60 dark:text-amber-300';
  }
  return 'border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-900/60 dark:bg-rose-950/60 dark:text-rose-300';
}

export const LabPracticalView: React.FC<LabPracticalViewProps> = ({
  problems,
  activeLabId,
  onSelectLab,
  labAttempts,
  onCodeChange,
  onResult,
  onResetLab,
}) => {
  const [viewTab, setViewTab] = useState<ViewTab>('workspace');
  const [showHints, setShowHints] = useState(false);
  const [timerRunning, setTimerRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(90 * 60);

  const activeProblem = problems.find((p) => p.id === activeLabId) ?? problems[0];
  const activeAttempt: LabAttemptState = labAttempts[activeProblem.id] ?? {
    code: '',
    solved: false,
  };

  useEffect(() => {
    setShowHints(false);
  }, [activeProblem.id]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const solvedCount = problems.filter((p) => labAttempts[p.id]?.solved).length;

  const handleReset = () => {
    setTimerRunning(false);
    setSecondsLeft(90 * 60);
    onResetLab(activeProblem.id);
  };

  return (
    <div className="flex flex-col items-start gap-6 lg:flex-row">
      {/* Left Sticky Sidebar Card matching DevTrack */}
      <aside className="w-full shrink-0 rounded-2xl border border-neutral-200 bg-white p-3.5 lg:sticky lg:top-6 lg:w-[272px] dark:border-neutral-800 dark:bg-neutral-900">
        <div className="mb-2.5 px-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
          LAB PROBLEMS ({solvedCount}/{problems.length} SOLVED)
        </div>
        <nav className="space-y-1">
          {problems.map((p) => {
            const isActive = p.id === activeProblem.id;
            const att = labAttempts[p.id];
            const res = att?.lastResult;

            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectLab(p.id)}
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
                    {p.id}
                  </span>
                  <span className="truncate">{p.shortTitle}</span>
                </span>

                {res && res.totalCount > 0 ? (
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      att?.solved
                        ? 'bg-emerald-600 text-white'
                        : res.passedCount > 0
                        ? 'bg-amber-500 text-white'
                        : 'bg-rose-600 text-white'
                    }`}
                  >
                    {res.passedCount}/{res.totalCount}
                  </span>
                ) : (
                  <span
                    className={`shrink-0 rounded-full px-1.5 py-0.5 text-[9px] font-medium ${
                      isActive
                        ? 'bg-white/15 text-neutral-200 dark:bg-neutral-900/10 dark:text-neutral-700'
                        : 'bg-neutral-100 text-neutral-400 dark:bg-neutral-800 dark:text-neutral-500'
                    }`}
                  >
                    {p.difficulty === 'Intermediate' ? 'Med' : p.difficulty}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="mt-4 rounded-xl border border-neutral-200 bg-neutral-50/70 p-3 dark:border-neutral-800 dark:bg-neutral-950/60">
          <div className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
            Reference Baseline
          </div>
          <div className="mt-1 text-[11px] leading-relaxed text-neutral-600 dark:text-neutral-400">
            Modeled on <code className="font-mono">Final_Exam_Dejos.ipynb</code> (Stockholm DFT) &amp; Berkeley Ch. 24.04 FFT.
          </div>
        </div>
      </aside>

      {/* Right Main Column */}
      <main className="min-w-0 flex-1 space-y-5">
        {/* Top Problem Card */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
          {/* View Tabs & Badges Row */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'workspace', label: 'Workspace (All)' },
                  { id: 'statement', label: 'Problem Statement' },
                  { id: 'code', label: 'Code & Tests' },
                ] as { id: ViewTab; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setViewTab(item.id)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    viewTab === item.id
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                      : 'border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${difficultyBadgeClass(
                  activeProblem.difficulty
                )}`}
              >
                {activeProblem.difficulty}
              </span>
              {activeAttempt.solved && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  Solved
                </span>
              )}
            </div>
          </div>

          <h2 className="text-xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
            <span className="mr-2 font-mono text-base font-semibold text-neutral-400">
              {activeProblem.id}
            </span>
            {activeProblem.title}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
            <MathText text={activeProblem.subtitle} />
          </p>

          {/* Topic Tags */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {activeProblem.topicTags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-[10.5px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Primary Controls Row */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setTimerRunning((r) => !r)}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-800"
            >
              <Clock className="h-3.5 w-3.5" />
              {timerRunning ? `Pause (${formatTimer(secondsLeft)})` : `90m Lab Timer (${formatTimer(secondsLeft)})`}
            </button>
            <button
              type="button"
              onClick={() => setShowHints((h) => !h)}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-800"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              {showHints ? 'Hide Hints' : `Hints (${activeProblem.hints.length} + Starter)`}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-600 transition hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Problem
            </button>
          </div>

          {/* Inset Variation Callout Box matching DevTrack */}
          <div className="mt-5 rounded-xl border border-neutral-200 bg-neutral-50/70 p-4 dark:border-neutral-800 dark:bg-neutral-950/60">
            <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
              HOW THIS VARIES FROM LAST YEAR&apos;S EXAM
            </div>
            <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
              <MathText text={activeProblem.professorTwist} />
            </p>
          </div>

          {/* Collapsible Hints Drawer */}
          {showHints && (
            <div className="mt-3 space-y-4 rounded-xl border border-amber-300 bg-amber-50 p-4 dark:border-amber-800 dark:bg-amber-950">
              <div>
                <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                  <Lightbulb className="h-3.5 w-3.5" />
                  <span>Implementation Hints</span>
                </div>
                <ul className="space-y-1.5 text-xs text-neutral-800 dark:text-neutral-200">
                  {activeProblem.hints.map((h, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="font-mono text-[11px] font-semibold text-amber-700 dark:text-amber-400">
                        {i + 1}.
                      </span>
                      <span>
                        <MathText text={h} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-amber-300 pt-3 dark:border-amber-800">
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-300">
                    Starter Code Template
                  </span>
                  <button
                    type="button"
                    onClick={() => onCodeChange(activeProblem.id, activeProblem.starterCode)}
                    className="rounded-full border border-amber-300 bg-white px-3 py-1 text-[11px] font-medium text-neutral-900 transition hover:bg-amber-100 dark:border-amber-700 dark:bg-neutral-900 dark:text-neutral-100 dark:hover:bg-neutral-800"
                  >
                    Load Starter into Editor
                  </button>
                </div>
                <pre className="max-h-72 overflow-auto rounded-lg border border-amber-300 bg-white p-3 font-mono text-[11.5px] leading-relaxed text-neutral-800 dark:border-amber-800 dark:bg-neutral-900 dark:text-neutral-200">
                  {activeProblem.starterCode}
                </pre>
              </div>
            </div>
          )}
        </div>

        {/* Problem Statement & Specifications */}
        {(viewTab === 'workspace' || viewTab === 'statement') && (
          <div className="space-y-4">
            <div className="rounded-2xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-900">
              <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                PROBLEM STATEMENT
              </div>
              <div className="space-y-2.5 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
                {activeProblem.problemStatement.split('\n\n').map((para, i) => (
                  <p key={i} className="whitespace-pre-line">
                    <MathText text={para} />
                  </p>
                ))}
              </div>

              <div className="mt-5">
                <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                  LABORATORY PROCEDURE
                </div>
                <ol className="space-y-1.5 text-xs text-neutral-700 dark:text-neutral-300">
                  {activeProblem.procedureSteps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-neutral-100 font-mono text-[10px] font-semibold text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">
                        <MathText text={step} />
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Virtual Dataset Card */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                  <Database className="h-3.5 w-3.5 text-neutral-500" />
                  <span>Pre-Loaded Virtual Dataset:</span>
                  <code className="rounded bg-neutral-100 px-1.5 py-0.5 font-mono text-[11px] dark:bg-neutral-800">
                    {activeProblem.dataset.filename}
                  </code>
                </div>
                <span className="text-[11px] text-neutral-500 dark:text-neutral-400">
                  {activeProblem.dataset.samplingInfo}
                </span>
              </div>
              <div className="mb-2 flex flex-wrap gap-1.5">
                {activeProblem.dataset.columns.map((col, idx) => (
                  <span
                    key={col}
                    className="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-[10.5px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400"
                  >
                    col {idx}: {col}
                  </span>
                ))}
              </div>
              <pre className="overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-50 p-3 font-mono text-[11px] leading-relaxed text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300">
                {activeProblem.dataset.previewRows}
              </pre>
            </div>

            {/* Input / Output Format & Constraints */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
                <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                  INPUT FORMAT
                </div>
                <ul className="space-y-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {activeProblem.inputFormat.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-neutral-400" />
                      <span>
                        <MathText text={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
                <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                  OUTPUT FORMAT
                </div>
                <ul className="space-y-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {activeProblem.outputFormat.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-neutral-400" />
                      <span>
                        <MathText text={item} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
              <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                CONSTRAINTS &amp; EDGE CASES
              </div>
              <ul className="space-y-1.5 text-xs leading-relaxed text-neutral-600 dark:text-neutral-400">
                {activeProblem.constraints.map((c, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-neutral-400" />
                    <span>
                      <MathText text={c} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Sample Test Cases */}
            <div className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
              <div className="mb-3 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                <FileCode2 className="h-3.5 w-3.5" />
                <span>Sample Test Cases</span>
              </div>
              <div className="space-y-3">
                {activeProblem.sampleCases.map((sc) => (
                  <div
                    key={sc.id}
                    className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950"
                  >
                    <div className="mb-1 text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                      {sc.label}
                    </div>
                    <div className="mb-2.5 text-[11.5px] text-neutral-500 dark:text-neutral-400">
                      {sc.inputDescription}
                    </div>
                    <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2">
                      <div>
                        <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                          Input
                        </div>
                        <pre className="overflow-x-auto rounded-lg border border-neutral-200 bg-white p-2.5 font-mono text-[11px] text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">
                          {sc.inputCodePreview}
                        </pre>
                      </div>
                      <div>
                        <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                          Expected Output
                        </div>
                        <pre className="overflow-x-auto whitespace-pre-wrap break-words rounded-lg border border-neutral-200 bg-white p-2.5 font-mono text-[11px] text-emerald-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-emerald-300">
                          {sc.expectedOutput}
                        </pre>
                      </div>
                    </div>
                    <div className="mt-2 text-[11px] text-neutral-500 dark:text-neutral-400">
                      <span className="font-semibold text-neutral-600 dark:text-neutral-300">
                        Explanation:{' '}
                      </span>
                      {sc.explanation}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Embedded Code Sandbox & Automated Test Judge */}
        {(viewTab === 'workspace' || viewTab === 'code') && (
          <LabCodeSandbox
            problem={activeProblem}
            code={activeAttempt.code}
            onChange={(newCode) => onCodeChange(activeProblem.id, newCode)}
            lastResult={activeAttempt.lastResult}
            onResult={(res) => onResult(activeProblem.id, res)}
          />
        )}
      </main>
    </div>
  );
};
