import { Menu, Search } from 'lucide-react';
import { BrandMark } from './Icons';

interface TopBarProps {
  activePageId: string;
  onNavigate: (pageId: string) => void;
  onOpenSearch: () => void;
  onOpenMobileMenu: () => void;
}

const TOP_LINKS = [
  { id: 'welcome', label: 'அறிமுகம்' },
  { id: 'vowels-consonants', label: 'எழுத்து' },
  { id: 'punarchi-intro', label: 'புணர்ச்சி' },
  { id: 'tirukkural-lab', label: 'திருக்குறள்' },
  { id: 'purananuru-lab', label: 'புறநானூறு' },
];

export function TopBar({
  activePageId,
  onNavigate,
  onOpenSearch,
  onOpenMobileMenu,
}: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-14 w-full border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="பக்கப் பட்டியலைத் திறக்கவும்"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[var(--text-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)] transition-colors lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('welcome')}
            className="inline-flex items-center gap-2.5 text-[17px] font-bold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm"
          >
            <BrandMark className="h-6 w-6 shrink-0" />
            <span>கடுகு</span>
          </button>
        </div>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="முக்கிய இணைப்புகள்"
          className="hidden md:flex items-center gap-6 text-[14px] font-medium text-[var(--text-secondary)]"
        >
          {TOP_LINKS.map((link) => {
            const isActive = activePageId === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavigate(link.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] rounded-sm ${
                  isActive
                    ? 'text-[var(--accent)]'
                    : 'hover:text-[var(--text-primary)]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (Search) */}
        <button
          type="button"
          onClick={onOpenSearch}
          className="inline-flex items-center gap-2 rounded-md border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3.5 py-2 text-[13px] font-medium text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        >
          <Search className="h-3.5 w-3.5 shrink-0" />
          <span>தேடுக</span>
        </button>
      </div>
    </header>
  );
}
