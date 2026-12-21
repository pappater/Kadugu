/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { DocRenderer } from './components/DocRenderer';
import { SearchModal } from './components/SearchModal';
import { Sidebar } from './components/Sidebar';
import { TableOfContents } from './components/TableOfContents';
import { TopBar } from './components/TopBar';
import {
  ALL_PAGES,
  getAdjacentPages,
  getPageById,
  getPageToc,
} from './data/docsIndex';

const STORAGE_READ_KEY = 'kadugu_read_pages_v1';
const STORAGE_THEME_KEY = 'kadugu_theme_v1';

function getInitialPageId(): string {
  const hash = window.location.hash.replace(/^#/, '').trim();
  if (hash && ALL_PAGES.some((p) => p.id === hash)) {
    return hash;
  }
  return ALL_PAGES[0].id;
}

function getInitialReadIds(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_READ_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.filter((id): id is string => typeof id === 'string');
    }
    return [];
  } catch {
    return [];
  }
}

function getInitialTheme(): 'light' | 'dark' {
  try {
    const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // Ignore storage read errors
  }
  return 'light';
}

export default function App() {
  const [activePageId, setActivePageId] = useState<string>(getInitialPageId);
  const [readPageIds, setReadPageIds] = useState<string[]>(getInitialReadIds);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTocId, setActiveTocId] = useState<string | null>(null);

  const activePage = useMemo(() => getPageById(activePageId), [activePageId]);
  const tocItems = useMemo(() => getPageToc(activePage), [activePage]);
  const { prev: prevPage, next: nextPage } = useMemo(
    () => getAdjacentPages(activePage.id),
    [activePage.id]
  );

  const isCurrentRead = readPageIds.includes(activePage.id);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // Ignore storage write errors
    }
  }, [theme]);

  // Persist reading progress
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_READ_KEY, JSON.stringify(readPageIds));
    } catch {
      // Ignore storage write errors
    }
  }, [readPageIds]);

  // Sync browser hash navigation
  useEffect(() => {
    const onHashChange = () => {
      const id = window.location.hash.replace(/^#/, '').trim();
      if (id && ALL_PAGES.some((p) => p.id === id)) {
        setActivePageId(id);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global Cmd/Ctrl+K shortcut for search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Track active section heading in TOC while scrolling
  useEffect(() => {
    if (tocItems.length === 0) {
      setActiveTocId(null);
      return;
    }
    setActiveTocId(tocItems[0].id);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          setActiveTocId(visible[0].target.id);
        }
      },
      { rootMargin: '-88px 0px -65% 0px', threshold: 0.1 }
    );

    const elements = tocItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [tocItems, activePage.id]);

  const navigateTo = (pageId: string) => {
    setActivePageId(pageId);
    if (window.location.hash !== `#${pageId}`) {
      window.history.pushState(null, '', `#${pageId}`);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const toggleCurrentRead = () => {
    setReadPageIds((prev) =>
      prev.includes(activePage.id)
        ? prev.filter((id) => id !== activePage.id)
        : [...prev, activePage.id]
    );
  };

  const resetProgress = () => {
    setReadPageIds([]);
  };

  const jumpToHeading = (headingId: string) => {
    const el = document.getElementById(headingId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveTocId(headingId);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <TopBar
        activePageId={activePage.id}
        onNavigate={navigateTo}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenMobileMenu={() => setMobileMenuOpen(true)}
      />

      <div className="mx-auto flex w-full max-w-[1440px]">
        <Sidebar
          activePageId={activePage.id}
          readPageIds={readPageIds}
          theme={theme}
          mobileOpen={mobileMenuOpen}
          onCloseMobile={() => setMobileMenuOpen(false)}
          onNavigate={navigateTo}
          onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
          onResetProgress={resetProgress}
        />

        <main className="min-w-0 flex-1 bg-[var(--bg-surface)] lg:border-r lg:border-[var(--border-hairline)]">
          <article
            key={activePage.id}
            className="animate-doc-enter mx-auto max-w-[780px] px-5 py-8 sm:px-10 sm:py-12"
          >
            {/* Unboxed Breadcrumb & Metadata */}
            <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[var(--text-muted)]">
              <span className="font-medium text-[var(--accent)]">
                {activePage.groupTitle}
              </span>
              <span aria-hidden="true">/</span>
              <span>{activePage.shortTitle}</span>
              <span aria-hidden="true">·</span>
              <span>{activePage.readTime}</span>
            </div>

            {/* Page Title & Lead */}
            <header className="mt-3 pb-7 border-b border-[var(--border-hairline)]">
              <h1 className="text-[28px] sm:text-[34px] font-bold leading-[1.32] tracking-tight text-[var(--text-primary)] [text-wrap:balance]">
                {activePage.title}
              </h1>
              <p className="mt-3 text-[16px] leading-[1.8] text-[var(--text-secondary)]">
                {activePage.description}
              </p>
            </header>

            {/* Body Content */}
            <div className="pt-7">
              <DocRenderer blocks={activePage.blocks} onNavigate={navigateTo} />
            </div>

            {/* Mark Complete Action */}
            <div className="mt-10 pt-6 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={toggleCurrentRead}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-[13.5px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isCurrentRead
                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--accent)]'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent)]'
                }`}
              >
                <Check className="h-4 w-4 shrink-0" />
                <span>
                  {isCurrentRead
                    ? 'கற்றுக்கொண்டேன் (சேமிக்கப்பட்டது)'
                    : 'இந்தப் பாடத்தைக் கற்றுக்கொண்டேன்'}
                </span>
              </button>

              <span className="text-[12.5px] text-[var(--text-muted)] tabular-nums">
                முன்னேற்றம்: {readPageIds.length} / {ALL_PAGES.length} பாடங்கள்
              </span>
            </div>

            {/* Prev / Next Navigation Cards */}
            <nav
              aria-label="அடுத்த மற்றும் முந்தைய பாடங்கள்"
              className="mt-6 grid gap-3 sm:grid-cols-2"
            >
              {prevPage ? (
                <button
                  type="button"
                  onClick={() => navigateTo(prevPage.id)}
                  className="group flex flex-col items-start rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 text-left transition-colors hover:border-[var(--accent)]"
                >
                  <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--text-muted)]">
                    <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                    முந்தைய பாடம்
                  </span>
                  <span className="mt-1 text-[14.5px] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                    {prevPage.shortTitle}
                  </span>
                </button>
              ) : (
                <div className="hidden sm:block" />
              )}

              {nextPage ? (
                <button
                  type="button"
                  onClick={() => navigateTo(nextPage.id)}
                  className="group flex flex-col items-end rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 text-right transition-colors hover:border-[var(--accent)]"
                >
                  <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--text-muted)]">
                    அடுத்த பாடம்
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                  <span className="mt-1 text-[14.5px] font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)]">
                    {nextPage.shortTitle}
                  </span>
                </button>
              ) : (
                <div className="hidden sm:block" />
              )}
            </nav>

            {/* Quiet Footer */}
            <footer className="mt-14 border-t border-[var(--border-hairline)] pt-6 flex flex-wrap items-center justify-between gap-3 text-[12.5px] text-[var(--text-muted)]">
              <span>கடுகு · பயம் இல்லாமல் சங்கத் தமிழ் கற்போம்</span>
              <span>அனைத்து உள்ளடக்கங்களும் தமிழில்</span>
            </footer>
          </article>
        </main>

        <TableOfContents
          items={tocItems}
          activeId={activeTocId}
          onSelect={jumpToHeading}
          onNavigatePage={navigateTo}
        />
      </div>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigateTo}
      />
    </div>
  );
}
