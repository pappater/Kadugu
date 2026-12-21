import { useState } from 'react';
import { CLASSIC_VERSES } from '../data/classicVerses';

interface VerseBreakdownCardProps {
  verseId: string;
}

type ViewMode = 'split' | 'spoken' | 'summary';

export function VerseBreakdownCard({ verseId }: VerseBreakdownCardProps) {
  const verse = CLASSIC_VERSES.find((v) => v.id === verseId);
  const [selectedWordIndex, setSelectedWordIndex] = useState<number>(0);
  const [viewMode, setViewMode] = useState<ViewMode>('split');

  if (!verse) return null;

  const activeWord = verse.words[selectedWordIndex] ?? verse.words[0];

  return (
    <section className="my-7 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
      {/* Header metadata bar (unboxed, clean separators) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-5 py-3">
        <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--accent)]">{verse.collection}</span>
          <span aria-hidden="true">·</span>
          <span>{verse.reference}</span>
          <span aria-hidden="true">·</span>
          <span>{verse.author}</span>
        </div>

        {/* Interactive segmented toggle */}
        <div className="inline-flex items-center rounded-lg bg-[var(--bg-surface)] p-0.5 border border-[var(--border-hairline)]">
          <button
            type="button"
            onClick={() => setViewMode('split')}
            className={`rounded-md px-2.5 py-1 text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors ${
              viewMode === 'split'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            சொல் பிரிப்பு
          </button>
          <button
            type="button"
            onClick={() => setViewMode('spoken')}
            className={`rounded-md px-2.5 py-1 text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors ${
              viewMode === 'spoken'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            பேச்சுத் தமிழில்
          </button>
          <button
            type="button"
            onClick={() => setViewMode('summary')}
            className={`rounded-md px-2.5 py-1 text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors ${
              viewMode === 'summary'
                ? 'bg-[var(--accent)] text-white'
                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            ஒரே வரியில்
          </button>
        </div>
      </div>

      {/* Classic Verse Display */}
      <div className="px-5 py-6 sm:px-7">
        <div className="font-tamil-serif text-[20px] sm:text-[22px] font-semibold leading-[1.85] text-[var(--text-primary)]">
          {verse.lines.map((line, i) => (
            <div key={i}>{line}</div>
          ))}
        </div>

        {/* Mode Content */}
        {viewMode === 'split' && (
          <div className="mt-6">
            <div className="text-[12px] font-medium text-[var(--text-muted)] mb-2.5">
              கீழே உள்ள எந்தவொரு சொல்லையும் தொட்டுப் பாருங்கள்:
            </div>
            <div className="flex flex-wrap gap-2">
              {verse.words.map((token, idx) => {
                const isSelected = idx === selectedWordIndex;
                return (
                  <button
                    key={`${token.form}-${idx}`}
                    type="button"
                    onClick={() => setSelectedWordIndex(idx)}
                    className={`rounded-lg border px-3 py-2 text-[14px] font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                      isSelected
                        ? 'border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]'
                        : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {token.form}
                  </button>
                );
              })}
            </div>

            {/* Active Word Inspector */}
            {activeWord && (
              <div className="mt-4 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-[16px] font-bold text-[var(--text-primary)]">
                    {activeWord.form}
                    {activeWord.split && (
                      <span className="ml-2.5 font-tamil-mono text-[13.5px] font-medium text-[var(--accent)]">
                        = {activeWord.split}
                      </span>
                    )}
                  </div>
                  <span className="text-[12px] text-[var(--text-muted)]">
                    {activeWord.grammar}
                  </span>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-3 text-[13.5px]">
                  <div>
                    <div className="text-[11.5px] text-[var(--text-muted)]">வேர்ச்சொல்</div>
                    <div className="mt-0.5 font-medium text-[var(--text-primary)]">
                      {activeWord.root}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11.5px] text-[var(--text-muted)]">இலக்கியப் பொருள்</div>
                    <div className="mt-0.5 font-medium text-[var(--text-primary)]">
                      {activeWord.meaning}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11.5px] text-[var(--text-muted)]">பேச்சுத் தமிழில்</div>
                    <div className="mt-0.5 font-medium text-[var(--accent)]">
                      “{activeWord.spoken}”
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {viewMode === 'spoken' && (
          <div className="mt-5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5">
            <div className="text-[12px] font-semibold text-[var(--accent)] mb-1.5">
              நாம் தினமும் பேசும் தமிழில் இதன் அர்த்தம்
            </div>
            <p className="text-[15.5px] leading-[1.85] text-[var(--text-primary)]">
              {verse.spokenTranslation}
            </p>
          </div>
        )}

        {viewMode === 'summary' && (
          <div className="mt-5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 sm:p-5">
            <div className="text-[12px] font-semibold text-[var(--accent)] mb-1.5">
              ஒரே வரிச் சாரம்
            </div>
            <p className="text-[16px] font-medium leading-[1.75] text-[var(--text-primary)]">
              {verse.summary}
            </p>
          </div>
        )}

        {/* Quiet Grammar Hint Footer */}
        <div className="mt-4 pt-3.5 border-t border-[var(--border-hairline)] text-[13px] leading-[1.75] text-[var(--text-secondary)]">
          <span className="font-semibold text-[var(--text-primary)]">இலக்கணக் குறிப்பு: </span>
          {verse.grammarHint}
        </div>
      </div>
    </section>
  );
}
