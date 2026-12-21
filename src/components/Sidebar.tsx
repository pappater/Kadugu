import { useState } from 'react';
import { Check, ChevronDown, Moon, RotateCcw, Sun, X } from 'lucide-react';
import { ALL_PAGES, NAV_GROUPS } from '../data/docsIndex';

interface SidebarProps {
  activePageId: string;
  readPageIds: string[];
  theme: 'light' | 'dark';
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onNavigate: (pageId: string) => void;
  onToggleTheme: () => void;
  onResetProgress: () => void;
}

export function Sidebar({
  activePageId,
  readPageIds,
  theme,
  mobileOpen,
  onCloseMobile,
  onNavigate,
  onToggleTheme,
  onResetProgress,
}: SidebarProps) {
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const totalCount = ALL_PAGES.length;
  const readCount = readPageIds.length;
  const progressPercent = Math.round((readCount / totalCount) * 100);

  const toggleGroup = (groupId: string) => {
    setCollapsedGroups((prev) => ({
      ...prev,
      [groupId]: !prev[groupId],
    }));
  };

  const handleSelect = (pageId: string) => {
    onNavigate(pageId);
    onCloseMobile();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[var(--bg-canvas)]">
      {/* Reading progress summary */}
      <div className="border-b border-[var(--border-hairline)] px-4 py-3.5">
        <div className="flex items-center justify-between text-[12px] text-[var(--text-secondary)]">
          <span>படித்த முன்னேற்றம்</span>
          <span className="font-tamil-mono tabular-nums text-[var(--text-primary)] font-medium">
            {readCount}/{totalCount}
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-subtle)]">
          <div
            className="h-full rounded-full bg-[var(--accent)] transition-all duration-200"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Collapsible Chapter Tree */}
      <nav
        aria-label="இலக்கணப் பாடப் பட்டியல்"
        className="docs-scroll flex-1 overflow-y-auto px-3 py-4 space-y-5"
      >
        {NAV_GROUPS.map((group) => {
          const isCollapsed = !!collapsedGroups[group.id];
          return (
            <div key={group.id}>
              <button
                type="button"
                onClick={() => toggleGroup(group.id)}
                className="flex w-full items-center justify-between px-2 py-1 text-left text-[12px] font-semibold tracking-wide text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                <span className="truncate">{group.title}</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-transform duration-150 ${
                    isCollapsed ? '-rotate-90' : ''
                  }`}
                />
              </button>

              {!isCollapsed && (
                <ul className="mt-1.5 space-y-0.5">
                  {group.pages.map((page) => {
                    const isActive = activePageId === page.id;
                    const isRead = readPageIds.includes(page.id);
                    return (
                      <li key={page.id}>
                        <button
                          type="button"
                          onClick={() => handleSelect(page.id)}
                          className={`flex w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left text-[13.5px] leading-snug transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ${
                            isActive
                              ? 'bg-[var(--accent-soft)] font-semibold text-[var(--accent)]'
                              : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <span className="truncate">{page.shortTitle}</span>
                          {isRead && (
                            <Check
                              className="h-3.5 w-3.5 shrink-0 text-[var(--accent)]"
                              aria-label="படிக்கப்பட்டது"
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          );
        })}
      </nav>

      {/* Bottom utilities: Theme Toggle & Progress Reset */}
      <div className="border-t border-[var(--border-hairline)] p-3 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onToggleTheme}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-[12.5px] font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0"
        >
          {theme === 'light' ? (
            <>
              <Moon className="h-3.5 w-3.5" />
              <span>இருள் தோற்றம்</span>
            </>
          ) : (
            <>
              <Sun className="h-3.5 w-3.5" />
              <span>வெளிச்சம்</span>
            </>
          )}
        </button>

        {readCount > 0 && (
          <button
            type="button"
            onClick={onResetProgress}
            title="முன்னேற்றத்தை மீட்டமை"
            aria-label="முன்னேற்றத்தை மீட்டமை"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-[272px] shrink-0 border-r border-[var(--border-hairline)] sticky top-14 h-[calc(100vh-3.5rem)]">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/45 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex w-[82vw] max-w-[300px] flex-col border-r border-[var(--border-hairline)] bg-[var(--bg-canvas)] shadow-xl">
            <div className="flex h-14 items-center justify-between border-b border-[var(--border-hairline)] px-4">
              <span className="text-[14px] font-semibold text-[var(--text-primary)]">
                பாடப் பட்டியல்
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="மூடுக"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="flex-1 overflow-hidden">{sidebarContent}</div>
          </aside>
        </div>
      )}
    </>
  );
}
