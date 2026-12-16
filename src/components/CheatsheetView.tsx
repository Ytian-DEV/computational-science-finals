import React from 'react';
import { CHEATSHEET_CARDS } from '../data/cheatsheet';
import { MathText } from './MathText';

export const CheatsheetView: React.FC = () => {
  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900">
        <h2 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
          CSci 143 Finals Formula & Syntax Cheatsheet
        </h2>
        <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
          Aligned with Syllabus Module 4 (SciPy: Special Functions, ODEs, Fourier Transform, Linear Algebra) and Course Outcome 5 (SymPy Symbolic Computation).
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {CHEATSHEET_CARDS.map((card) => (
          <div
            key={card.id}
            className="flex flex-col justify-between rounded-2xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div>
              <span className="inline-block rounded-full border border-neutral-200 px-2.5 py-0.5 text-[11px] font-medium text-neutral-500 dark:border-neutral-700 dark:text-neutral-400">
                {card.module}
              </span>
              <h3 className="mt-2 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                <MathText text={card.title} />
              </h3>
              <p className="mt-1 text-xs text-neutral-500 dark:text-neutral-400">
                <MathText text={card.summary} />
              </p>

              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
                {card.points.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400" />
                    <span>
                      <MathText text={pt} />
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {card.code && (
              <pre className="mt-4 overflow-x-auto rounded-xl border border-neutral-200 bg-neutral-50 p-3 font-mono text-[11.5px] leading-relaxed text-neutral-800 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-200">
                {card.code}
              </pre>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
