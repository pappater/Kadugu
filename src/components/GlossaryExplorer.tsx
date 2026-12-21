import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { GLOSSARY_ENTRIES } from '../data/glossaryData';

type GlossaryCategory = 'அனைத்தும்' | 'இயற்கை' | 'மனிதர்' | 'வீரம்' | 'உணர்வு' | 'செயல்' | 'அறம்';
const CATEGORIES: GlossaryCategory[] = ['அனைத்தும்', 'மனிதர்', 'இயற்கை', 'உணர்வு', 'செயல்', 'வீரம்', 'அறம்'];

export function GlossaryExplorer() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<GlossaryCategory>('அனைத்தும்');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ENTRIES.filter((entry) => {
      if (category !== 'அனைத்தும்' && entry.category !== category) return false;
      if (!q) return true;
      return (
        entry.word.toLowerCase().includes(q) ||
        entry.meaning.toLowerCase().includes(q) ||
        entry.example.toLowerCase().includes(q)
      );
    });
  }, [query, category]);

  return (
    <div className="my-6 space-y-4">
      {/* Search + Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--text-muted)]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="சொல்லைத் தேடுங்கள் (உதா: கேளிர், களிறு, யானை, அம்மா)..."
            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-2.5 pl-10 pr-4 text-[14px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-md px-3 py-1.5 text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                category === cat
                  ? 'bg-[var(--accent)] text-white'
                  : 'bg-[var(--bg-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Count */}
      <div className="text-[12.5px] text-[var(--text-muted)] tabular-nums">
        காட்டப்படும் சொற்கள்: {results.length} / {GLOSSARY_ENTRIES.length}
      </div>

      {/* Clean Table */}
      <div className="overflow-x-auto rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <table className="w-full text-left border-collapse text-[14px]">
          <thead>
            <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[12.5px] font-semibold text-[var(--text-secondary)]">
              <th className="px-4 py-3 whitespace-nowrap">சங்கச் சொல்</th>
              <th className="px-4 py-3 whitespace-nowrap">எளிய பொருள்</th>
              <th className="px-4 py-3">எடுத்துக்காட்டு வரி</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-hairline)]">
            {results.map((entry) => (
              <tr key={entry.word} className="hover:bg-[var(--bg-canvas)] transition-colors">
                <td className="px-4 py-3.5 align-top whitespace-nowrap">
                  <div className="font-semibold text-[var(--accent)]">{entry.word}</div>
                  <div className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">{entry.category}</div>
                </td>
                <td className="px-4 py-3.5 align-top font-medium text-[var(--text-primary)]">
                  {entry.meaning}
                </td>
                <td className="px-4 py-3.5 align-top">
                  <div className="font-tamil-serif text-[13.5px] text-[var(--text-primary)]">
                    “{entry.example}”
                  </div>
                  <div className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">
                    {entry.source}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {results.length === 0 && (
          <div className="py-10 text-center text-[14px] text-[var(--text-muted)]">
            இந்தத் தேடலுக்குப் பொருந்தும் சொல் கிடைக்கவில்லை.
          </div>
        )}
      </div>
    </div>
  );
}
