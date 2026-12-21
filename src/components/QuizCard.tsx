import { useState } from 'react';
import { Check, X } from 'lucide-react';
import type { QuizQuestion } from '../types/docs';

interface QuizCardProps {
  quiz: QuizQuestion;
}

export function QuizCard({ quiz }: QuizCardProps) {
  const [selected, setSelected] = useState<number | null>(null);

  const isAnswered = selected !== null;
  const isCorrect = selected === quiz.correctIndex;

  return (
    <section className="my-7 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
      <div className="text-[12px] font-semibold text-[var(--accent)]">
        சிறிய சுய பரிசோதனை
      </div>
      <h3 className="mt-1.5 text-[16px] font-semibold leading-relaxed text-[var(--text-primary)]">
        {quiz.question}
      </h3>

      <div className="mt-4 space-y-2.5">
        {quiz.options.map((option, idx) => {
          const isPicked = selected === idx;
          const isRightOption = idx === quiz.correctIndex;

          let optionStyle =
            'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--border-strong)]';

          if (isAnswered) {
            if (isRightOption) {
              optionStyle =
                'border-emerald-600/50 bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100';
            } else if (isPicked && !isCorrect) {
              optionStyle =
                'border-rose-600/50 bg-rose-50 text-rose-950 dark:bg-rose-950/40 dark:text-rose-100';
            } else {
              optionStyle =
                'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)]';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => setSelected(idx)}
              className={`flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-[14.5px] transition-colors ${optionStyle}`}
            >
              <span>{option}</span>
              {isAnswered && isRightOption && (
                <Check className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
              )}
              {isAnswered && isPicked && !isCorrect && (
                <X className="h-4 w-4 shrink-0 text-rose-700 dark:text-rose-400" />
              )}
            </button>
          );
        })}
      </div>

      {isAnswered && (
        <div className="mt-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-3.5 text-[13.5px] leading-[1.75] text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">
            {isCorrect ? 'மிகச் சரியான பதில்! ' : 'பரவாயில்லை, தெரிந்துகொள்வோம்: '}
          </span>
          {quiz.explanation}
        </div>
      )}
    </section>
  );
}
