import React, { useEffect, useState } from 'react';
import { CheckCircle2, Play, RotateCcw, Eye, Terminal, Loader2, XCircle, AlertTriangle } from 'lucide-react';
import { pyodideClient, PyodideStatus } from '../lib/pyodideClient';
import { CodingLabRunResult } from '../types/exam';

interface PythonRunnerBoxProps {
  code: string;
  onChange: (newCode: string) => void;
  packages?: string[];
  verifyCode?: string;
  starterCode?: string;
  referenceSolution?: string;
  lastResult?: CodingLabRunResult;
  onResult?: (res: CodingLabRunResult) => void;
  title?: string;
  maxPoints?: number;
  compact?: boolean;
}

export const PythonRunnerBox: React.FC<PythonRunnerBoxProps> = ({
  code,
  onChange,
  packages = ['numpy', 'matplotlib'],
  verifyCode = '',
  starterCode,
  referenceSolution,
  lastResult,
  onResult,
  title = 'In-House Python Coding Box',
  maxPoints = 30,
  compact = false,
}) => {
  const [status, setStatus] = useState<PyodideStatus>(pyodideClient.getStatus().status);
  const [statusDetail, setStatusDetail] = useState<string>(pyodideClient.getStatus().detail);
  const [running, setRunning] = useState(false);
  const [localResult, setLocalResult] = useState<CodingLabRunResult | undefined>(lastResult);
  const [showSolution, setShowSolution] = useState(false);

  useEffect(() => {
    setLocalResult(lastResult);
  }, [lastResult]);

  useEffect(() => {
    return pyodideClient.subscribe((st, detail) => {
      setStatus(st);
      setStatusDetail(detail);
    });
  }, []);

  const handleRun = async () => {
    setRunning(true);
    try {
      const res = await pyodideClient.runCode(code, packages, verifyCode);
      const earned = res.checks.reduce((acc, c) => acc + (c.points || 0), 0);
      const totalMax = res.checks.length > 0
        ? res.checks.reduce((acc, c) => acc + (c.maxPoints || 0), 0)
        : maxPoints;

      const runResult: CodingLabRunResult = {
        stdout: res.stdout,
        stderr: res.stderr,
        plots: res.plots,
        checks: res.checks,
        score: earned,
        maxScore: totalMax,
        ranAt: Date.now(),
      };
      setLocalResult(runResult);
      onResult?.(runResult);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const errResult: CodingLabRunResult = {
        stdout: '',
        stderr: msg,
        plots: [],
        checks: [],
        score: 0,
        maxScore: maxPoints,
        ranAt: Date.now(),
      };
      setLocalResult(errResult);
      onResult?.(errResult);
    } finally {
      setRunning(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      if (!running) handleRun();
      return;
    }
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.currentTarget;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      const updated = code.substring(0, start) + '    ' + code.substring(end);
      onChange(updated);
      requestAnimationFrame(() => {
        el.selectionStart = el.selectionEnd = start + 4;
      });
    }
  };

  const lineCount = Math.max(8, code.split('\n').length);

  return (
    <div className="rounded-2xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
      {/* Header bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 px-4 py-2.5 dark:border-neutral-800">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-neutral-800 dark:text-neutral-200">
            <Terminal className="h-3.5 w-3.5" />
            <span>[In]</span>
            <span className="font-sans text-neutral-600 dark:text-neutral-400">• {title}</span>
          </div>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
              status === 'ready'
                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                : status === 'loading' || status === 'running'
                ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                : status === 'error'
                ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                : 'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'
            }`}
            title={statusDetail}
          >
            {(status === 'loading' || status === 'running') && (
              <Loader2 className="h-2.5 w-2.5 animate-spin" />
            )}
            {status === 'idle'
              ? 'Pyodide ready on run'
              : status === 'loading'
              ? 'Loading Python...'
              : status === 'running'
              ? 'Running...'
              : status === 'error'
              ? 'Runtime error'
              : 'Python 3.12 Ready'}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {starterCode !== undefined && (
            <button
              type="button"
              onClick={() => {
                onChange(starterCode);
              }}
              className="inline-flex items-center gap-1 rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
          )}
          {referenceSolution && (
            <button
              type="button"
              onClick={() => setShowSolution((s) => !s)}
              className="inline-flex items-center gap-1 rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
            >
              <Eye className="h-3 w-3" />
              {showSolution ? 'Hide Solution' : 'Solution'}
            </button>
          )}
          <button
            type="button"
            onClick={handleRun}
            disabled={running}
            className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 px-3.5 py-1 text-xs font-medium text-white transition hover:bg-neutral-800 disabled:opacity-60 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
          >
            {running ? <Loader2 className="h-3 w-3 animate-spin" /> : <Play className="h-3 w-3 fill-current" />}
            {verifyCode ? 'Run & Verify' : 'Run Python'}
          </button>
        </div>
      </div>

      {/* Code editor area */}
      <div className="relative flex bg-neutral-50/70 dark:bg-neutral-950/60">
        <div
          aria-hidden="true"
          className="select-none border-r border-neutral-200 bg-neutral-100/70 px-3 py-3 text-right font-mono text-[12px] leading-6 text-neutral-400 dark:border-neutral-800 dark:bg-neutral-900/60"
        >
          {Array.from({ length: lineCount }, (_, idx) => (
            <div key={idx}>{idx + 1}</div>
          ))}
        </div>
        <textarea
          value={code}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          rows={compact ? Math.min(18, Math.max(8, code.split('\n').length + 1)) : Math.max(14, code.split('\n').length + 2)}
          className="code-editor w-full resize-y bg-transparent px-3.5 py-3 font-mono text-[12.5px] leading-6 text-neutral-900 outline-none dark:text-neutral-100"
          placeholder="# Write Python code here... (Ctrl+Enter to run)"
        />
      </div>

      {/* Reference solution drawer */}
      {showSolution && referenceSolution && (
        <div className="border-t border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
              Reference Solution
            </span>
            <button
              type="button"
              onClick={() => onChange(referenceSolution)}
              className="rounded-full border border-neutral-300 bg-white px-2.5 py-0.5 text-[11px] font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200"
            >
              Load into Editor
            </button>
          </div>
          <pre className="overflow-x-auto rounded-lg border border-neutral-200 bg-white p-3 font-mono text-xs leading-relaxed text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">
            {referenceSolution}
          </pre>
        </div>
      )}

      {/* Output & Verification area */}
      {localResult && (
        <div className="border-t border-neutral-200 p-4 dark:border-neutral-800">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-500">
              [Out] Execution Output
            </span>
            {localResult.checks.length > 0 && (
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                  localResult.score === localResult.maxScore
                    ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : localResult.score > 0
                    ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                    : 'bg-rose-50 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                }`}
              >
                Verified Score: {localResult.score} / {localResult.maxScore} pts
              </span>
            )}
          </div>

          {localResult.stderr && (
            <pre className="mb-3 overflow-x-auto rounded-xl border border-rose-200 bg-rose-50/70 p-3 font-mono text-xs text-rose-800 dark:border-rose-900/60 dark:bg-rose-950/40 dark:text-rose-300">
              {localResult.stderr}
            </pre>
          )}

          {localResult.stdout && (
            <pre className="mb-3 overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-50 p-3 font-mono text-xs text-neutral-800 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200">
              {localResult.stdout}
            </pre>
          )}

          {!localResult.stdout && !localResult.stderr && localResult.plots.length === 0 && (
            <p className="mb-3 text-xs text-neutral-400 italic">No printed text output.</p>
          )}

          {localResult.plots.length > 0 && (
            <div className="mb-3 space-y-2.5">
              {localResult.plots.map((b64, idx) => (
                <div
                  key={idx}
                  className="overflow-hidden rounded-xl border border-neutral-200 bg-white p-2 dark:border-neutral-800"
                >
                  <img
                    src={`data:image/png;base64,${b64}`}
                    alt={`Matplotlib Output ${idx + 1}`}
                    className="mx-auto max-w-full rounded"
                  />
                </div>
              ))}
            </div>
          )}

          {localResult.checks.length > 0 && (
            <div className="space-y-1.5 rounded-xl border border-neutral-200 bg-neutral-50/70 p-3 dark:border-neutral-800 dark:bg-neutral-950/60">
              <div className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                Automated Output Verification
              </div>
              {localResult.checks.map((chk, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between gap-3 rounded-lg bg-white px-3 py-2 text-xs shadow-sm dark:bg-neutral-900"
                >
                  <div className="flex items-start gap-2">
                    {chk.passed ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-rose-500" />
                    )}
                    <div>
                      <div className="font-medium text-neutral-800 dark:text-neutral-200">
                        {chk.label}
                      </div>
                      <div className="text-[11px] text-neutral-500 dark:text-neutral-400">
                        {chk.detail}
                      </div>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] font-semibold text-neutral-700 dark:text-neutral-300">
                    {chk.points}/{chk.maxPoints}
                  </span>
                </div>
              ))}
            </div>
          )}

          {status === 'loading' && (
            <div className="mt-2 flex items-center gap-1.5 text-xs text-neutral-500">
              <AlertTriangle className="h-3.5 w-3.5" />
              <span>{statusDetail}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
