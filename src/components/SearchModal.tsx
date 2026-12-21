import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { ALL_PAGES, extractPageSearchText } from '../data/docsIndex';
import { GLOSSARY_ENTRIES } from '../data/glossaryData';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (pageId: string) => void;
}

const INDEXED_PAGES = ALL_PAGES.map((page) => ({
  page,
  haystack: extractPageSearchText(page),
}));

export function SearchModal({ open, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      const timer = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  const trimmed = query.trim().toLowerCase();

  const pageMatches = useMemo(() => {
    if (!trimmed) return ALL_PAGES.slice(0, 6);
    return INDEXED_PAGES.filter((entry) => entry.haystack.includes(trimmed))
      .map((entry) => entry.page)
      .slice(0, 8);
  }, [trimmed]);

  const glossaryMatches = useMemo(() => {
    if (!trimmed) return [];
    return GLOSSARY_ENTRIES.filter(
      (item) =>
        item.word.toLowerCase().includes(trimmed) ||
        item.meaning.toLowerCase().includes(trimmed)
    ).slice(0, 5);
  }, [trimmed]);

  if (!open) return null;

  const handleSelectPage = (pageId: string) => {
    onNavigate(pageId);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 px-4 pt-[12vh] backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="ஆவணத் தேடல்"
    >
      <div
        className="w-full max-w-[600px] overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Input Row */}
        <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
          <Search className="h-4.5 w-4.5 shrink-0 text-[var(--text-muted)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="பாடம் அல்லது சொல்லைத் தேடுங்கள் (உதா: புணர்ச்சி, வேற்றுமை, களிறு)..."
            className="w-full bg-transparent text-[15px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="மூடுக"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[var(--text-muted)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results */}
        <div className="docs-scroll max-h-[60vh] overflow-y-auto p-3 space-y-4">
          {pageMatches.length > 0 && (
            <div>
              <div className="px-2 pb-1.5 text-[11.5px] font-semibold text-[var(--text-muted)]">
                {trimmed ? 'பொருந்தும் பாடங்கள்' : 'பரிந்துரைக்கப்படும் பாடங்கள்'}
              </div>
              <div className="space-y-1">
                {pageMatches.map((page) => (
                  <button
                    key={page.id}
                    type="button"
                    onClick={() => handleSelectPage(page.id)}
                    className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left hover:bg-[var(--bg-subtle)] transition-colors group"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[14px] font-medium text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                        <BookOpen className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] group-hover:text-[var(--accent)]" />
                        <span className="truncate">{page.title}</span>
                      </div>
                      <div className="mt-0.5 pl-5.5 text-[12px] text-[var(--text-muted)] truncate">
                        {page.groupTitle} · {page.description}
                      </div>
                    </div>
                    <ArrowRight className="h-4 w-4 shrink-0 text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {glossaryMatches.length > 0 && (
            <div className="border-t border-[var(--border-hairline)] pt-3">
              <div className="px-2 pb-1.5 text-[11.5px] font-semibold text-[var(--text-muted)]">
                சங்கச் சொல் அகராதி
              </div>
              <div className="space-y-1">
                {glossaryMatches.map((item) => (
                  <button
                    key={item.word}
                    type="button"
                    onClick={() => handleSelectPage('glossary')}
                    className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left hover:bg-[var(--bg-subtle)] transition-colors"
                  >
                    <div>
                      <span className="text-[14px] font-semibold text-[var(--accent)]">
                        {item.word}
                      </span>
                      <span className="mx-2 text-[var(--text-muted)]">—</span>
                      <span className="text-[13.5px] text-[var(--text-primary)]">
                        {item.meaning}
                      </span>
                    </div>
                    <span className="text-[11.5px] text-[var(--text-muted)] whitespace-nowrap shrink-0">
                      {item.source}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {pageMatches.length === 0 && glossaryMatches.length === 0 && (
            <div className="py-10 text-center text-[14px] text-[var(--text-muted)]">
              “{query}” என்ற தேடலுக்குப் பொருத்தமான பாடம் எதுவும் இல்லை. “புணர்ச்சி”, “குறள்” அல்லது “களிறு” எனத் தேடிப் பாருங்கள்.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
