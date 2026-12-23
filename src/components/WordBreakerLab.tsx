import { useState } from 'react';
import { WORD_BREAKER_EXAMPLES } from '../data/wordBreakerData';

type CategoryFilter = 'அனைத்தும்' | 'திருக்குறள்' | 'புறநானூறு' | 'சங்க இலக்கியம்' | 'பொது';
const FILTERS: CategoryFilter[] = ['அனைத்தும்', 'திருக்குறள்', 'புறநானூறு', 'சங்க இலக்கியம்', 'பொது'];

export function WordBreakerLab() {
  const [filter, setFilter] = useState<CategoryFilter>('அனைத்தும்');
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({
    'wb-1': true,
    'wb-5': true,
  });

  const filtered =
    filter === 'அனைத்தும்'
      ? WORD_BREAKER_EXAMPLES
      : WORD_BREAKER_EXAMPLES.filter((item) => item.category === filter);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const revealAll = () => {
    const next: Record<string, boolean> = {};
    for (const item of filtered) next[item.id] = true;
    setRevealedIds((prev) => ({ ...prev, ...next }));
  };

  const hideAll = () => {
    const next: Record<string, boolean> = { ...revealedIds };
    for (const item of filtered) next[item.id] = false;
    setRevealedIds(next);
  };

  return (
    <div className="my-6 space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
          {FILTERS.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-md px-3 py-1.5 text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                filter === tab
                  ? 'bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-xs'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={revealAll}
            className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-[12.5px] font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0"
          >
            எல்லாவற்றையும் பிரி
          </button>
          <button
            type="button"
            onClick={hideAll}
            className="rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1.5 text-[12.5px] font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0"
          >
            மறை
          </button>
        </div>
      </div>

      {/* Cards */}
      <div className="grid gap-3.5 sm:grid-cols-2">
        {filtered.map((item) => {
          const isOpen = !!revealedIds[item.id];
          return (
            <div
              key={item.id}
              className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--border-strong)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-[11.5px] text-[var(--text-muted)]">
                    {item.category}
                  </div>
                  <div className="mt-1 font-tamil-serif text-[20px] font-semibold text-[var(--text-primary)]">
                    {item.joined}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleReveal(item.id)}
                  className={`rounded-md px-3 py-1.5 text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isOpen
                      ? 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      : 'bg-[var(--accent)] text-white hover:bg-[var(--accent-hover)]'
                  }`}
                >
                  {isOpen ? 'மூடு' : 'பிரித்துப் பார்'}
                </button>
              </div>

              {isOpen ? (
                <div className="mt-4 pt-3.5 border-t border-[var(--border-hairline)] space-y-2.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {item.parts.map((part, idx) => (
                      <span key={idx} className="inline-flex items-center gap-1.5">
                        {idx > 0 && (
                          <span className="font-tamil-mono text-[13px] text-[var(--text-muted)]">
                            +
                          </span>
                        )}
                        <span className="rounded-md bg-[var(--accent-soft)] border border-[var(--accent-border)] px-2.5 py-1 text-[13.5px] font-semibold text-[var(--accent)]">
                          {part.text}
                        </span>
                      </span>
                    ))}
                  </div>
                  <div className="text-[13px] text-[var(--text-primary)]">
                    <span className="font-semibold">பொருள்: </span>
                    {item.meaning}
                  </div>
                  <p className="text-[12.5px] leading-[1.7] text-[var(--text-secondary)]">
                    {item.rule}
                  </p>
                </div>
              ) : (
                <p className="mt-3 text-[12.5px] text-[var(--text-muted)]">
                  முதலில் மனதில் பிரித்துப் பார்த்துவிட்டு, பிறகு பொத்தானை அழுத்துங்கள்.
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
