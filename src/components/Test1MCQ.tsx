import React from 'react';
import { CheckCircle2, XCircle, HelpCircle } from 'lucide-react';
import { ChoiceKey, McqQuestion } from '../types/exam';
import { MathText } from './MathText';

interface Test1MCQProps {
  questions: McqQuestion[];
  answers: Record<string, ChoiceKey>;
  onSelect: (questionId: string, choice: ChoiceKey) => void;
  showFeedback: boolean;
}

export const Test1MCQ: React.FC<Test1MCQProps> = ({
  questions,
  answers,
  onSelect,
  showFeedback,
}) => {
  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
  const correctCount = questions.filter((q) => answers[q.id] === q.answer).length;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-neutral-200 bg-white px-5 py-3.5 dark:border-neutral-800 dark:bg-neutral-900">
        <div>
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            I. Multiple Choice (15 pts — 1 pt per item)
          </h3>
          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Strict exam rules: select the single best capital letter choice (A, B, C, or D).
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-medium">
          <span className="rounded-full bg-neutral-100 px-3 py-1 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
            Answered: {answeredCount}/{questions.length}
          </span>
          {showFeedback && (
            <span className="rounded-full bg-neutral-900 px-3 py-1 text-white dark:bg-white dark:text-neutral-900">
              Score: {correctCount}/{questions.length}
            </span>
          )}
        </div>
      </div>

      {questions.map((q) => {
        const selected = answers[q.id];
        const isCorrect = selected === q.answer;

        return (
          <div
            key={q.id}
            className="rounded-2xl border border-neutral-200 bg-white p-5 transition dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div className="mb-3 flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-neutral-100 font-mono text-xs font-semibold text-neutral-800 dark:bg-neutral-800 dark:text-neutral-200">
                  {q.number}
                </span>
                <div className="text-sm font-medium leading-relaxed text-neutral-900 dark:text-neutral-100">
                  <MathText text={q.prompt} />
                </div>
              </div>
              <span className="shrink-0 rounded-full border border-neutral-200 px-2.5 py-0.5 text-[11px] font-medium text-neutral-500 dark:border-neutral-700 dark:text-neutral-400">
                {q.topic}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              {q.choices.map((ch) => {
                const isSelected = selected === ch.key;
                const isRightChoice = ch.key === q.answer;

                let btnClass =
                  'border-neutral-200 bg-neutral-50/50 text-neutral-800 hover:border-neutral-400 hover:bg-neutral-100/70 dark:border-neutral-800 dark:bg-neutral-950/50 dark:text-neutral-200 dark:hover:border-neutral-600';

                if (showFeedback) {
                  if (isRightChoice) {
                    btnClass =
                      'border-emerald-500 bg-emerald-50 text-emerald-900 dark:border-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-200';
                  } else if (isSelected && !isRightChoice) {
                    btnClass =
                      'border-rose-400 bg-rose-50 text-rose-900 dark:border-rose-700 dark:bg-rose-950/40 dark:text-rose-200';
                  }
                } else if (isSelected) {
                  btnClass =
                    'border-neutral-900 bg-neutral-900 text-white dark:border-white dark:bg-white dark:text-neutral-900';
                }

                return (
                  <button
                    key={ch.key}
                    type="button"
                    onClick={() => onSelect(q.id, ch.key)}
                    className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-left text-xs transition ${btnClass}`}
                  >
                    <span
                      className={`inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold ${
                        !showFeedback && isSelected
                          ? 'bg-white/20 text-white dark:bg-neutral-900/20 dark:text-neutral-900'
                          : 'bg-white text-neutral-700 shadow-sm dark:bg-neutral-800 dark:text-neutral-200'
                      }`}
                    >
                      {ch.key}
                    </span>
                    <span className="leading-snug">
                      <MathText text={ch.text} />
                    </span>
                  </button>
                );
              })}
            </div>

            {showFeedback && (
              <div
                className={`mt-3 flex items-start gap-2 rounded-xl border px-3.5 py-2.5 text-xs ${
                  isCorrect
                    ? 'border-emerald-200 bg-emerald-50/60 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                    : selected
                    ? 'border-rose-200 bg-rose-50/60 text-rose-900 dark:border-rose-900/60 dark:bg-rose-950/30 dark:text-rose-200'
                    : 'border-amber-200 bg-amber-50/60 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200'
                }`}
              >
                {isCorrect ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                ) : selected ? (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                ) : (
                  <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                )}
                <div>
                  <span className="font-semibold">
                    {isCorrect
                      ? 'Correct.'
                      : selected
                      ? `Incorrect (You answered ${selected}; Answer: ${q.answer}).`
                      : `Unanswered (Answer: ${q.answer}).`}
                  </span>{' '}
                  <MathText text={q.explanation} />
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
