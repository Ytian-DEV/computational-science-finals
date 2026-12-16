import React, { useState } from 'react';
import { CheckCircle2, XCircle, Play, Loader2, Sparkles } from 'lucide-react';
import { ProgramTracingProblem } from '../types/exam';
import { isTracingCellCorrectLocal } from '../lib/grading';
import { pyodideClient } from '../lib/pyodideClient';
import { MathText } from './MathText';

interface Test3TracingProps {
  problem: ProgramTracingProblem;
  answers: Record<string, string>;
  sympyVerified: Record<string, boolean>;
  onAnswerChange: (cellId: string, val: string) => void;
  onSympyVerify: (verifiedMap: Record<string, boolean>) => void;
  showFeedback: boolean;
}

export const Test3Tracing: React.FC<Test3TracingProps> = ({
  problem,
  answers,
  sympyVerified,
  onAnswerChange,
  onSympyVerify,
  showFeedback,
}) => {
  const [verifyingSympy, setVerifyingSympy] = useState(false);
  const [liveSympyOutputs, setLiveSympyOutputs] = useState<string[] | null>(null);
  const [runningAll, setRunningAll] = useState(false);

  const score = problem.cells.reduce((acc, c) => {
    const ok = isTracingCellCorrectLocal(answers[c.id], c) || sympyVerified[c.id] === true;
    return acc + (ok ? 5 : 0);
  }, 0);

  const handleVerifyWithSympy = async () => {
    setVerifyingSympy(true);
    try {
      const updated: Record<string, boolean> = { ...sympyVerified };
      for (const cell of problem.cells) {
        const raw = answers[cell.id] || '';
        if (isTracingCellCorrectLocal(raw, cell)) {
          updated[cell.id] = true;
        } else if (cell.expectedSympy && raw.trim()) {
          const eq = await pyodideClient.verifySympy(raw, cell.expectedSympy);
          updated[cell.id] = eq;
        }
      }
      onSympyVerify(updated);
    } finally {
      setVerifyingSympy(false);
    }
  };

  const handleRunInSympy = async () => {
    setRunningAll(true);
    try {
      const combined = problem.cells
        .map((c, idx) => {
          const lines = c.code.split('\n');
          const last = lines[lines.length - 1].trim();
          const hasPrint = last.startsWith('print(');
          const body = hasPrint
            ? c.code
            : [...lines.slice(0, -1), `print("CELL_${idx + 1}::", repr(${last}))`].join('\n');
          return body;
        })
        .join('\n');

      const res = await pyodideClient.runCode(combined, ['sympy']);
      const lines = res.stdout.split('\n').filter(Boolean);
      setLiveSympyOutputs(lines);
    } catch (err) {
      setLiveSympyOutputs([err instanceof Error ? err.message : String(err)]);
    } finally {
      setRunningAll(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
              III. Program Tracing (20 pts — 5 pts per cell output)
            </span>
            <h3 className="mt-0.5 text-base font-semibold text-neutral-900 dark:text-neutral-100">
              <MathText text={problem.title} />
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Trace each Jupyter cell&apos;s exact Python / SymPy output. Use Python syntax (e.g.{' '}
              <code className="font-mono">x**4 + x**3 - 3*x</code>) or standard math notation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleVerifyWithSympy}
              disabled={verifyingSympy}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-700 hover:bg-neutral-100 disabled:opacity-60 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
            >
              {verifyingSympy ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Sparkles className="h-3.5 w-3.5" />
              )}
              SymPy Equivalence Check
            </button>
            {showFeedback && (
              <button
                type="button"
                onClick={handleRunInSympy}
                disabled={runningAll}
                className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 px-3.5 py-1 text-xs font-medium text-white hover:bg-neutral-800 disabled:opacity-60 dark:bg-white dark:text-neutral-900"
              >
                {runningAll ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <Play className="h-3 w-3 fill-current" />
                )}
                Execute Cells in SymPy
              </button>
            )}
            {showFeedback && (
              <span className="rounded-full bg-neutral-900 px-3 py-1 text-xs font-semibold text-white dark:bg-white dark:text-neutral-900">
                Score: {score} / {problem.cells.length * 5} pts
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-neutral-200 bg-neutral-50 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-950">
          <div className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
            <MathText text={problem.formulaHintLabel} />
          </div>
          <div className="mt-1 text-sm text-neutral-900 dark:text-neutral-100">
            <MathText text={problem.formulaHintLatex} block />
          </div>
        </div>
      </div>

      {/* Jupyter Notebook 2-Column Table matching Image 2 */}
      <div className="overflow-hidden rounded-2xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900">
        {problem.cells.map((cell, idx) => {
          const userVal = answers[cell.id] ?? '';
          const ok = isTracingCellCorrectLocal(userVal, cell) || sympyVerified[cell.id] === true;

          return (
            <div
              key={cell.id}
              className={`border-b border-neutral-200 last:border-b-0 dark:border-neutral-800 ${
                idx % 2 === 1 ? 'bg-neutral-50/40 dark:bg-neutral-950/30' : ''
              }`}
            >
              {/* [In] Row */}
              <div className="grid grid-cols-1 border-b border-neutral-100 md:grid-cols-[88px_1fr] dark:border-neutral-800/80">
                <div className="border-b border-neutral-100 px-4 py-3 font-mono text-xs font-semibold text-neutral-500 md:border-b-0 md:border-r dark:border-neutral-800">
                  In [{cell.cellNumber}]:
                </div>
                <pre className="overflow-x-auto px-4 py-3 font-mono text-xs leading-relaxed text-neutral-900 dark:text-neutral-100">
                  {cell.code}
                </pre>
              </div>

              {/* [Out] Row */}
              <div className="grid grid-cols-1 md:grid-cols-[88px_1fr]">
                <div className="border-b border-neutral-100 px-4 py-3 font-mono text-xs font-semibold text-neutral-500 md:border-b-0 md:border-r dark:border-neutral-800">
                  Out[{cell.cellNumber}]:
                </div>
                <div className="p-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={userVal}
                      onChange={(e) => onAnswerChange(cell.id, e.target.value)}
                      placeholder={
                        cell.isNumeric
                          ? 'Enter decimal rounded to 5 places (e.g. 0.34658)'
                          : 'Trace exact Python / SymPy expression output...'
                      }
                      className={`code-blank flex-1 rounded-xl border px-3.5 py-2 font-mono text-xs outline-none transition ${
                        showFeedback
                          ? ok
                            ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-200'
                            : 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-600 dark:bg-rose-950/50 dark:text-rose-200'
                          : sympyVerified[cell.id]
                          ? 'border-emerald-400 bg-emerald-50/40 dark:border-emerald-700'
                          : 'border-neutral-300 bg-white focus:border-neutral-900 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-white'
                      }`}
                    />
                    {showFeedback && (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                          ok
                            ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                            : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                        }`}
                      >
                        {ok ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" /> 5/5 pts
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3.5 w-3.5" /> 0/5 pts
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  {showFeedback && (
                    <div className="mt-2.5 rounded-xl border border-neutral-200 bg-neutral-50 px-3.5 py-2.5 text-xs dark:border-neutral-800 dark:bg-neutral-950">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-neutral-700 dark:text-neutral-300">
                          Expected Output:
                        </span>
                        <code className="rounded bg-white px-2 py-0.5 font-mono text-emerald-700 shadow-sm dark:bg-neutral-900 dark:text-emerald-300">
                          {cell.expectedDisplay}
                        </code>
                        {cell.expectedLatex && (
                          <span className="text-neutral-800 dark:text-neutral-200">
                            (<MathText text={`$${cell.expectedLatex}$`} />)
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-neutral-600 dark:text-neutral-400">
                        <MathText text={cell.explanation} />
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {liveSympyOutputs && (
        <div className="rounded-2xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-neutral-500">
            Live SymPy Execution Output (Pyodide)
          </div>
          <pre className="overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-50 p-3 font-mono text-xs text-neutral-800 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200">
            {liveSympyOutputs.join('\n')}
          </pre>
        </div>
      )}
    </div>
  );
};
