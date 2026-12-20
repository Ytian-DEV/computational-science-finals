import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  XCircle,
  Play,
  RotateCcw,
  Eye,
  Copy,
  Check,
  Terminal,
  Loader2,
  ChevronDown,
  ChevronRight,
  AlertTriangle,
  ShieldCheck,
  Image as ImageIcon,
} from 'lucide-react';
import { pyodideClient, PyodideStatus } from '../lib/pyodideClient';
import { LabProblem, LabRunResult, LabTestCaseResult } from '../types/lab';

interface LabCodeSandboxProps {
  problem: LabProblem;
  code: string;
  onChange: (newCode: string) => void;
  lastResult?: LabRunResult;
  onResult: (res: LabRunResult) => void;
}

type TestFilter = 'all' | 'failed' | 'visible' | 'edge';

export const LabCodeSandbox: React.FC<LabCodeSandboxProps> = ({
  problem,
  code,
  onChange,
  lastResult,
  onResult,
}) => {
  const [status, setStatus] = useState<PyodideStatus>(pyodideClient.getStatus().status);
  const [statusDetail, setStatusDetail] = useState<string>(pyodideClient.getStatus().detail);
  const [running, setRunning] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [copied, setCopied] = useState(false);
  const [filter, setFilter] = useState<TestFilter>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    return pyodideClient.subscribe((st, detail) => {
      setStatus(st);
      setStatusDetail(detail);
    });
  }, []);

  // Reset UI toggles when switching problems
  useEffect(() => {
    setShowSolution(false);
    setFilter('all');
    if (lastResult?.tests) {
      const autoExpand: Record<string, boolean> = {};
      lastResult.tests.forEach((t) => {
        if (!t.passed) autoExpand[t.id] = true;
      });
      setExpandedIds(autoExpand);
    } else {
      setExpandedIds({});
    }
  }, [problem.id]);

  const handleRun = async () => {
    setRunning(true);
    try {
      const res = await pyodideClient.runLabTests(
        code,
        problem.packages,
        problem.dataset.setupCode,
        problem.testHarnessCode
      );
      const tests: LabTestCaseResult[] = res.tests || [];
      const passedCount = tests.filter((t) => t.passed).length;
      const visible = tests.filter((t) => t.category === 'visible');
      const edge = tests.filter((t) => t.category === 'edge');

      const runResult: LabRunResult = {
        stdout: res.stdout,
        stderr: res.stderr,
        plots: res.plots || [],
        tests,
        passedCount,
        totalCount: tests.length,
        visiblePassed: visible.filter((t) => t.passed).length,
        visibleTotal: visible.length,
        edgePassed: edge.filter((t) => t.passed).length,
        edgeTotal: edge.length,
        runtimeOk: res.runtimeOk,
        ranAt: Date.now(),
      };

      const autoExpand: Record<string, boolean> = {};
      tests.forEach((t) => {
        if (!t.passed) autoExpand[t.id] = true;
      });
      setExpandedIds(autoExpand);
      if (passedCount < tests.length) {
        setFilter('all');
      }
      onResult(runResult);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      const errResult: LabRunResult = {
        stdout: '',
        stderr: msg,
        plots: [],
        tests: [],
        passedCount: 0,
        totalCount: 6,
        visiblePassed: 0,
        visibleTotal: 3,
        edgePassed: 0,
        edgeTotal: 3,
        runtimeOk: false,
        ranAt: Date.now(),
      };
      onResult(errResult);
    } finally {
      setRunning(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API may be unavailable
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

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const lineCount = Math.max(12, code.split('\n').length);

  const filteredTests = (lastResult?.tests ?? []).filter((t) => {
    if (filter === 'failed') return !t.passed;
    if (filter === 'visible') return t.category === 'visible';
    if (filter === 'edge') return t.category === 'edge';
    return true;
  });

  const allPassed =
    lastResult && lastResult.totalCount > 0 && lastResult.passedCount === lastResult.totalCount;

  return (
    <div className="space-y-4">
      {/* Embedded Code Editor Card */}
      <div className="rounded-2xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
        {/* Toolbar Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 px-4 py-2.5 dark:border-neutral-800">
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 font-mono text-xs font-semibold text-neutral-800 dark:text-neutral-200">
              <Terminal className="h-3.5 w-3.5" />
              <span>{problem.functionName}()</span>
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
                ? 'Loading SciPy...'
                : status === 'running'
                ? 'Checking tests...'
                : status === 'error'
                ? 'Runtime error'
                : 'Python 3.12 Ready'}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
            >
              {copied ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
              {copied ? 'Copied' : 'Copy'}
            </button>
            <button
              type="button"
              onClick={() => onChange(problem.starterCode)}
              className="inline-flex items-center gap-1 rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
            >
              <RotateCcw className="h-3 w-3" />
              Reset
            </button>
            <button
              type="button"
              onClick={() => setShowSolution((s) => !s)}
              className="inline-flex items-center gap-1 rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
            >
              <Eye className="h-3 w-3" />
              {showSolution ? 'Hide Solution' : 'Solution'}
            </button>
            <button
              type="button"
              onClick={handleRun}
              disabled={running}
              className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 px-4 py-1.5 text-xs font-semibold text-white transition hover:bg-neutral-800 disabled:opacity-60 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
            >
              {running ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Play className="h-3.5 w-3.5 fill-current" />
              )}
              Run &amp; Check Tests
            </button>
          </div>
        </div>

        {/* Code Editor Area */}
        <div className="relative flex max-h-[520px] overflow-auto bg-neutral-50/70 dark:bg-neutral-950/60">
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
            rows={Math.max(14, code.split('\n').length + 1)}
            className="code-editor w-full min-w-0 resize-y bg-transparent px-3.5 py-3 font-mono text-[12.5px] leading-6 text-neutral-900 outline-none dark:text-neutral-100"
            placeholder="# Paste or write your Python solution here... (Ctrl+Enter to run & check tests)"
          />
        </div>

        {/* Footer tip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-neutral-200 px-4 py-2 text-[11px] text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
          <span>
            Dataset <code className="font-mono text-neutral-700 dark:text-neutral-300">{problem.dataset.filename}</code> is auto-loaded in the working directory.
          </span>
          <span className="font-mono">Ctrl+Enter to Run &amp; Check • Tab = 4 spaces</span>
        </div>

        {/* Reference Solution Drawer */}
        {showSolution && (
          <div className="border-t border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
                Reference Solution ({problem.id})
              </span>
              <button
                type="button"
                onClick={() => onChange(problem.referenceSolution)}
                className="rounded-full border border-neutral-300 bg-white px-3 py-1 text-[11px] font-medium text-neutral-800 transition hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-200 dark:hover:bg-neutral-800"
              >
                Load into Editor
              </button>
            </div>
            <pre className="max-h-96 overflow-auto rounded-xl border border-neutral-200 bg-white p-3.5 font-mono text-xs leading-relaxed text-neutral-800 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-200">
              {problem.referenceSolution}
            </pre>
          </div>
        )}
      </div>

      {/* Automated Test-Case Judge Panel */}
      {lastResult && (
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
          {/* Verdict Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-neutral-200 pb-4 dark:border-neutral-800">
            <div className="flex items-center gap-3">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full ${
                  allPassed
                    ? 'bg-emerald-600 text-white'
                    : lastResult.passedCount > 0
                    ? 'bg-amber-500 text-white'
                    : 'bg-rose-600 text-white'
                }`}
              >
                {allPassed ? (
                  <ShieldCheck className="h-5 w-5" />
                ) : (
                  <AlertTriangle className="h-5 w-5" />
                )}
              </div>
              <div>
                <div className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  {allPassed
                    ? `All ${lastResult.totalCount} Tests Passed`
                    : `${lastResult.passedCount} / ${lastResult.totalCount} Passed • ${
                        lastResult.totalCount - lastResult.passedCount
                      } Failed`}
                </div>
                <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-neutral-500 dark:text-neutral-400">
                  <span className="font-mono">
                    Visible Samples: {lastResult.visiblePassed}/{lastResult.visibleTotal}
                  </span>
                  <span>•</span>
                  <span className="font-mono">
                    Edge Cases: {lastResult.edgePassed}/{lastResult.edgeTotal}
                  </span>
                </div>
              </div>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: 'all', label: `All (${lastResult.totalCount})` },
                  {
                    id: 'failed',
                    label: `Failed (${lastResult.totalCount - lastResult.passedCount})`,
                  },
                  { id: 'visible', label: `Visible (${lastResult.visibleTotal})` },
                  { id: 'edge', label: `Edge Cases (${lastResult.edgeTotal})` },
                ] as { id: TestFilter; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition ${
                    filter === item.id
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                      : 'border border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-100 dark:border-neutral-700 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Test Case Rows */}
          {lastResult.tests.length > 0 ? (
            <div className="mt-4 space-y-2.5">
              {filteredTests.length === 0 ? (
                <div className="rounded-xl border border-dashed border-neutral-200 py-6 text-center text-xs text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">
                  No test cases match this filter.
                </div>
              ) : (
                filteredTests.map((tc) => {
                  const isOpen = Boolean(expandedIds[tc.id]);
                  return (
                    <div
                      key={tc.id}
                      className={`overflow-hidden rounded-xl border transition ${
                        tc.passed
                          ? 'border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900'
                          : 'border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleExpand(tc.id)}
                        className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          {tc.passed ? (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <XCircle className="h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400" />
                          )}
                          <span className="truncate text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                            {tc.name}
                          </span>
                          <span
                            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium ${
                              tc.category === 'visible'
                                ? 'bg-neutral-200 text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200'
                                : 'bg-amber-500 text-white dark:bg-amber-600 dark:text-white'
                            }`}
                          >
                            {tc.category === 'visible' ? 'Sample' : 'Edge Case'}
                          </span>
                        </div>

                        <div className="flex shrink-0 items-center gap-2.5">
                          <span className="font-mono text-[10px] text-neutral-400">
                            {tc.durationMs.toFixed(1)} ms
                          </span>
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase ${
                              tc.passed
                                ? 'bg-emerald-600 text-white'
                                : 'bg-rose-600 text-white'
                            }`}
                          >
                            {tc.passed ? 'Pass' : 'Fail'}
                          </span>
                          {isOpen ? (
                            <ChevronDown className="h-3.5 w-3.5 text-neutral-400" />
                          ) : (
                            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
                          )}
                        </div>
                      </button>

                      {isOpen && (
                        <div className="space-y-3 border-t border-neutral-200 bg-white px-4 py-3 text-xs dark:border-neutral-800 dark:bg-neutral-950">
                          <div>
                            <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                              Input Scenario
                            </div>
                            <div className="font-mono text-[11.5px] text-neutral-700 dark:text-neutral-300">
                              {tc.inputSummary}
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                            <div className="rounded-lg border border-emerald-300 bg-emerald-50 p-2.5 dark:border-emerald-800 dark:bg-emerald-950">
                              <div className="mb-1 text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                                Expected Output
                              </div>
                              <pre className="whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-neutral-800 dark:text-neutral-200">
                                {tc.expected}
                              </pre>
                            </div>
                            <div
                              className={`rounded-lg border p-2.5 ${
                                tc.passed
                                  ? 'border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900'
                                  : 'border-rose-300 bg-rose-50 dark:border-rose-800 dark:bg-rose-950'
                              }`}
                            >
                              <div
                                className={`mb-1 text-[10px] font-semibold uppercase tracking-wider ${
                                  tc.passed
                                    ? 'text-neutral-500 dark:text-neutral-400'
                                    : 'text-rose-700 dark:text-rose-400'
                                }`}
                              >
                                Actual Output
                              </div>
                              <pre className="whitespace-pre-wrap break-words font-mono text-[11px] leading-relaxed text-neutral-800 dark:text-neutral-200">
                                {tc.actual}
                              </pre>
                            </div>
                          </div>

                          {tc.detail && (
                            <p className="text-[11.5px] text-neutral-500 dark:text-neutral-400">
                              {tc.detail}
                            </p>
                          )}

                          {tc.error && (
                            <pre className="overflow-x-auto rounded-lg border border-rose-300 bg-rose-50 p-2.5 font-mono text-[11px] text-rose-900 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-200">
                              {tc.error}
                            </pre>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          ) : (
            <div className="mt-4 rounded-xl border border-rose-300 bg-rose-50 p-3 text-xs text-rose-900 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-200">
              Tests could not execute. Check the console error below.
            </div>
          )}

          {/* Console stdout / stderr */}
          {(lastResult.stdout || lastResult.stderr) && (
            <div className="mt-5 space-y-2.5 border-t border-neutral-200 pt-4 dark:border-neutral-800">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                Console Output
              </div>
              {lastResult.stderr && (
                <pre className="max-h-56 overflow-auto rounded-xl border border-rose-300 bg-rose-50 p-3 font-mono text-[11.5px] text-rose-900 dark:border-rose-800 dark:bg-rose-950 dark:text-rose-200">
                  {lastResult.stderr}
                </pre>
              )}
              {lastResult.stdout && (
                <pre className="max-h-56 overflow-auto rounded-xl border border-neutral-200 bg-neutral-50 p-3 font-mono text-[11.5px] text-neutral-800 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200">
                  {lastResult.stdout}
                </pre>
              )}
            </div>
          )}

          {/* Generated Matplotlib Figures */}
          {lastResult.plots && lastResult.plots.length > 0 && (
            <div className="mt-5 space-y-2.5 border-t border-neutral-200 pt-4 dark:border-neutral-800">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-neutral-400">
                <ImageIcon className="h-3.5 w-3.5" />
                <span>Generated Matplotlib Figures ({lastResult.plots.length})</span>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {lastResult.plots.map((b64, i) => (
                  <div
                    key={i}
                    className="overflow-hidden rounded-xl border border-neutral-200 bg-white p-2 dark:border-neutral-800"
                  >
                    <img
                      src={`data:image/png;base64,${b64}`}
                      alt={`Matplotlib figure ${i + 1}`}
                      className="mx-auto max-h-[560px] w-auto rounded-lg"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
