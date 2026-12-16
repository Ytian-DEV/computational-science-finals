import React, { useMemo, useState } from 'react';
import { CheckCircle2, XCircle, Lightbulb, Play, Code2 } from 'lucide-react';
import {
  CodeAnalysisProblem,
  CodingLabProblem,
  CodingLabRunResult,
} from '../types/exam';
import { buildFilledCode, isBlankCorrect } from '../lib/grading';
import { MathText } from './MathText';
import { TargetPlotPreview } from './TargetPlotPreview';
import { PythonRunnerBox } from './PythonRunnerBox';

interface Test2AProps {
  problem: CodeAnalysisProblem;
  blanks: Record<string, string>;
  onBlankChange: (blankId: string, val: string) => void;
  showFeedback: boolean;
  onVerifiedScore?: (pts: number) => void;
}

export const Test2ACodeAnalysis: React.FC<Test2AProps> = ({
  problem,
  blanks,
  onBlankChange,
  showFeedback,
  onVerifiedScore,
}) => {
  const [showRunner, setShowRunner] = useState(false);
  const [showHints, setShowHints] = useState(false);
  const [customCode, setCustomCode] = useState<string | null>(null);
  const [runnerResult, setRunnerResult] = useState<CodingLabRunResult | undefined>(undefined);

  const filledCode = useMemo(
    () => buildFilledCode(problem.codeTemplate, blanks, problem.blanks),
    [problem.codeTemplate, blanks, problem.blanks]
  );

  const blankScore = useMemo(
    () => problem.blanks.reduce((acc, b) => acc + (isBlankCorrect(blanks[b.id], b) ? 2 : 0), 0),
    [problem.blanks, blanks]
  );

  // Split template into segments around {{b1}}..{{b10}}
  const templateParts = useMemo(() => {
    return problem.codeTemplate.split(/(\{\{b\d+\}\})/g);
  }, [problem.codeTemplate]);

  const blankMap = useMemo(() => {
    const map: Record<string, (typeof problem.blanks)[number]> = {};
    problem.blanks.forEach((b) => {
      map[b.id] = b;
    });
    return map;
  }, [problem.blanks]);

  return (
    <div className="space-y-4">
      {/* Header & Problem Statement */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
        <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
              II-A. Code Analysis (20 pts — 10 blanks × 2 pts)
            </span>
            <h3 className="mt-0.5 text-base font-semibold text-neutral-900 dark:text-neutral-100">
              <MathText text={problem.title} />
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              <MathText text={problem.subtitle} />
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowHints((s) => !s)}
              className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              {showHints ? 'Hide Hints' : 'Hints'}
            </button>
            <button
              type="button"
              onClick={() => {
                setCustomCode(filledCode);
                setShowRunner((s) => !s);
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-neutral-900 px-3.5 py-1 text-xs font-medium text-white hover:bg-neutral-800 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-200"
            >
              <Play className="h-3 w-3 fill-current" />
              {showRunner ? 'Hide Python Sandbox' : 'Test Filled Code in Python'}
            </button>
          </div>
        </div>

        <p className="mb-3 text-sm leading-relaxed text-neutral-700 dark:text-neutral-300">
          <MathText text={problem.description} />
        </p>

        <div className="mb-3 rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 dark:border-neutral-800 dark:bg-neutral-950">
          <div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
            Governing Equations & Parameters
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {problem.equations.map((eq, idx) => (
              <div key={idx} className="text-sm text-neutral-900 dark:text-neutral-100">
                <MathText text={`$${eq}$`} />
              </div>
            ))}
          </div>
          <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-400">
            <MathText text={problem.parametersNote} />
          </p>
        </div>

        <TargetPlotPreview
          spec={problem.plotSpec}
          caption="Target [Out] graph that your completed Code Analysis script must produce."
        />
      </div>

      {/* Interactive Jupyter [In] Fill-in-the-Blank Cell */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 font-mono text-xs font-semibold text-neutral-700 dark:text-neutral-300">
            <Code2 className="h-4 w-4" />
            <span>[In] Complete the 10 Blanks Below</span>
          </div>
          {showFeedback && (
            <span className="rounded-full bg-neutral-900 px-3 py-1 text-xs font-semibold text-white dark:bg-white dark:text-neutral-900">
              Blanks Score: {blankScore} / {problem.blanks.length * 2} pts
            </span>
          )}
        </div>

        <div className="overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-50 p-4 font-mono text-[12.5px] leading-8 text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100">
          <pre className="whitespace-pre-wrap break-words font-mono">
            {templateParts.map((part, idx) => {
              const match = part.match(/^\{\{(b\d+)\}\}$/);
              if (!match) return <React.Fragment key={idx}>{part}</React.Fragment>;
              const blankId = match[1];
              const def = blankMap[blankId];
              if (!def) return null;
              const val = blanks[blankId] ?? '';
              const correct = isBlankCorrect(val, def);

              let ring =
                'border-neutral-400 bg-white text-neutral-900 focus:border-neutral-900 dark:border-neutral-600 dark:bg-neutral-900 dark:text-neutral-100 dark:focus:border-white';
              if (showFeedback) {
                ring = correct
                  ? 'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-200'
                  : 'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-600 dark:bg-rose-950/60 dark:text-rose-200';
              }

              const widthCh = Math.max(12, Math.min(34, Math.max(val.length, def.acceptedAnswers[0]?.length || 12) + 3));

              return (
                <span key={idx} className="inline-flex items-center gap-1 align-middle">
                  <span className="rounded bg-neutral-200 px-1 text-[10px] font-bold text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                    {def.label}
                  </span>
                  <input
                    type="text"
                    value={val}
                    onChange={(e) => onBlankChange(blankId, e.target.value)}
                    aria-label={`Blank ${def.label}`}
                    style={{ width: `${widthCh}ch` }}
                    className={`code-blank inline-block rounded-md border px-2 py-0.5 font-mono text-xs leading-5 outline-none transition ${ring}`}
                  />
                </span>
              );
            })}
          </pre>
        </div>

        {/* Hints or Answer Key Review */}
        {(showHints || showFeedback) && (
          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {problem.blanks.map((b) => {
              const val = blanks[b.id];
              const ok = isBlankCorrect(val, b);
              return (
                <div
                  key={b.id}
                  className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-3 text-xs dark:border-neutral-800 dark:bg-neutral-950/60"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-semibold text-neutral-800 dark:text-neutral-200">
                      Blank {b.label}
                    </span>
                    {showFeedback && (
                      <span className="inline-flex items-center gap-1 font-medium">
                        {ok ? (
                          <span className="inline-flex items-center gap-1 text-emerald-600">
                            <CheckCircle2 className="h-3.5 w-3.5" /> +2 pts
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-rose-600">
                            <XCircle className="h-3.5 w-3.5" /> 0/2
                          </span>
                        )}
                      </span>
                    )}
                  </div>
                  {showHints && (
                    <p className="mt-1 text-[11px] text-neutral-500 dark:text-neutral-400">
                      Hint: {b.hint}
                    </p>
                  )}
                  {showFeedback && !ok && (
                    <p className="mt-1 font-mono text-[11px] text-emerald-700 dark:text-emerald-300">
                      Expected: {b.acceptedAnswers[0]}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Live Pyodide Runner for Test II-A */}
      {showRunner && (
        <PythonRunnerBox
          title="Test II-A Live Verification Sandbox"
          code={customCode ?? filledCode}
          onChange={(c) => setCustomCode(c)}
          packages={problem.packages}
          verifyCode={problem.verifyCode}
          starterCode={filledCode}
          referenceSolution={problem.solutionCode}
          lastResult={runnerResult}
          maxPoints={20}
          onResult={(res) => {
            setRunnerResult(res);
            if (res.score > 0 && onVerifiedScore) {
              onVerifiedScore(res.score);
            }
          }}
          compact
        />
      )}
    </div>
  );
};

interface Test2BProps {
  problem: CodingLabProblem;
  code: string;
  onCodeChange: (code: string) => void;
  lastResult?: CodingLabRunResult;
  onResult: (res: CodingLabRunResult) => void;
}

export const Test2BCodingLab: React.FC<Test2BProps> = ({
  problem,
  code,
  onCodeChange,
  lastResult,
  onResult,
}) => {
  const [showHints, setShowHints] = useState(false);

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
        <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-neutral-500">
              II-B. Programming on Paper → Live Coding Box (30 pts)
            </span>
            <h3 className="mt-0.5 text-base font-semibold text-neutral-900 dark:text-neutral-100">
              <MathText text={problem.title} />
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              <MathText text={problem.subtitle} />
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowHints((s) => !s)}
            className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 px-3 py-1 text-xs font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-800"
          >
            <Lightbulb className="h-3.5 w-3.5" />
            {showHints ? 'Hide Hints' : 'Show Hints'}
          </button>
        </div>

        <div className="mb-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950">
          <div className="mb-2 text-center text-base text-neutral-900 dark:text-neutral-100">
            <MathText text={problem.equation} block />
          </div>
          <div className="mt-3 space-y-1 text-xs text-neutral-700 dark:text-neutral-300">
            {problem.parameterSpecs.map((spec, idx) => (
              <div key={idx}>
                <MathText text={spec} />
              </div>
            ))}
          </div>
          <div className="mt-3 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-[11px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
            <span className="font-semibold text-neutral-800 dark:text-neutral-200">
              Required Variables for Auto-Grader:
            </span>{' '}
            <code className="font-mono">{problem.expectedVariables}</code>
          </div>
        </div>

        {showHints && (
          <div className="mb-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/30 dark:text-amber-200">
            <div className="mb-1 font-semibold">Implementation Hints</div>
            <ul className="list-disc space-y-1 pl-4">
              {problem.hints.map((h, i) => (
                <li key={i}>
                  <MathText text={h} />
                </li>
              ))}
            </ul>
          </div>
        )}

        <TargetPlotPreview
          spec={problem.plotSpec}
          caption="Target [Out] time-domain signal & FFT spectrum. Click Run & Verify below to test your code and compare outputs."
        />
      </div>

      <PythonRunnerBox
        title="Test II-B Coding Box (Auto-Graded / 30 pts)"
        code={code}
        onChange={onCodeChange}
        packages={problem.packages}
        verifyCode={problem.verifyCode}
        starterCode={problem.starterCode}
        referenceSolution={problem.referenceSolution}
        lastResult={lastResult}
        onResult={onResult}
        maxPoints={30}
      />
    </div>
  );
};
