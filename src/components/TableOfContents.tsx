import type { DocTocItem } from '../types/docs';

interface TableOfContentsProps {
  items: DocTocItem[];
  activeId: string | null;
  onSelect: (id: string) => void;
  onNavigatePage: (pageId: string) => void;
}

export function TableOfContents({
  items,
  activeId,
  onSelect,
  onNavigatePage,
}: TableOfContentsProps) {
  return (
    <aside className="hidden xl:block w-[228px] shrink-0">
      <div className="sticky top-14 max-h-[calc(100vh-3.5rem)] overflow-y-auto docs-scroll px-5 py-10">
        {items.length > 0 && (
          <div>
            <h2 className="text-[12px] font-semibold text-[var(--text-primary)]">
              இந்தப் பக்கத்தில்
            </h2>
            <ul className="mt-3 space-y-2 border-t border-[var(--border-hairline)] pt-3">
              {items.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelect(item.id)}
                      className={`block w-full text-left text-[12.5px] leading-relaxed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm ${
                        item.level === 3 ? 'pl-3' : ''
                      } ${
                        isActive
                          ? 'font-semibold text-[var(--accent)]'
                          : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {item.title}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        )}

        <div className={items.length > 0 ? 'mt-8 pt-6 border-t border-[var(--border-hairline)]' : ''}>
          <h2 className="text-[12px] font-semibold text-[var(--text-primary)]">
            விரைவுக் கருவிகள்
          </h2>
          <div className="mt-3 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => onNavigatePage('word-breaker-page')}
              className="text-left text-[12.5px] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              சொல் பிரிப்புப் பலகை →
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('sangam-books')}
              className="text-left text-[12.5px] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              சங்க நூல்கள் வழிகாட்டி →
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('glossary')}
              className="text-left text-[12.5px] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              சங்கச் சொல் அகராதி →
            </button>
            <button
              type="button"
              onClick={() => onNavigatePage('tirukkural-lab')}
              className="text-left text-[12.5px] text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              திருக்குறள் பயிற்சி →
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
