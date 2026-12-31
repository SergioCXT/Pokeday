import { withBase } from '../utils/seo';
import { ModeId } from '../types/quiz';
import { useI18n } from '../i18n/I18nContext';

interface HeaderProps {
  activeMode: ModeId;
  onSelectMode: (mode: ModeId) => void;
  onOpenHelp: () => void;
}

export function Header({ activeMode, onSelectMode, onOpenHelp }: HeaderProps) {
  const { t } = useI18n();

  const navItems: { id: ModeId; label: string }[] = [
    { id: 'classic', label: t.nav.classic },
    { id: 'silhouette', label: t.nav.silhouette },
    { id: 'trivia', label: t.nav.trivia },
    { id: 'stats', label: t.nav.stats },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#c82323] border-b-[3px] border-[#1c1b18] text-[#fbf8ee]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href={withBase('/')}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
            e.preventDefault();
            onSelectMode('classic');
          }}
          className="text-lg sm:text-xl font-bold tracking-tight text-[#fbf8ee] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4a216] rounded"
          style={{
            fontFamily: 'var(--font-display)',
            textShadow: '2px 2px 0px #1c1b18',
          }}
        >
          POKEDAY
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Game modes"
          className="hidden md:flex items-center gap-7 text-xs font-bold tracking-wide"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {navItems.map((item) => {
            const isActive = activeMode === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectMode(item.id)}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4a216] rounded ${
                  isActive ? 'text-[#f4a216]' : 'text-[#fbf8ee]/90 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[15px] h-[4px] bg-[#f4a216] border-t-2 border-[#1c1b18]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single tactile retro primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenHelp}
            className="retro-btn px-4 py-1.5 text-xs font-bold text-[#1c1b18] bg-[#f4a216] hover:bg-[#ffba3b] rounded-md whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fbf8ee]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {t.nav.howToPlay}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation row */}
      <nav
        aria-label="Mobile game modes"
        className="md:hidden border-t-2 border-[#1c1b18] px-1 flex items-center justify-around bg-[#a91d1d]"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {navItems.map((item) => {
          const isActive = activeMode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectMode(item.id)}
              className={`relative flex-1 py-2.5 text-[10px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                isActive ? 'text-[#f4a216]' : 'text-[#fbf8ee]/85'
              }`}
            >
              {item.label}
              {isActive && (
                <span aria-hidden="true" className="absolute inset-x-2 bottom-0 h-[3px] bg-[#f4a216]" />
              )}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
