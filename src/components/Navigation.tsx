import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  CalendarRange,
  CheckSquare,
  Home,
  ListChecks,
  Map,
  Moon,
  Mountain,
  PartyPopper,
  Share2,
  Sun,
  Info,
  Ellipsis,
} from 'lucide-react';
import { useTheme } from '@/hooks/useLocalStorage';
import { cn } from '@/lib/utils';

export type PageId =
  | 'home'
  | 'itinerary'
  | 'map'
  | 'destinations'
  | 'newyear'
  | 'checklist'
  | 'family'
  | 'info';

export const PAGES: { id: PageId; label: string; short: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', short: 'Home', icon: Home },
  { id: 'itinerary', label: 'Itinerary', short: 'Days', icon: CalendarRange },
  { id: 'map', label: 'Interactive Map', short: 'Map', icon: Map },
  { id: 'destinations', label: 'Destinations', short: 'Places', icon: Mountain },
  { id: 'newyear', label: "New Year's Eve", short: 'NYE', icon: PartyPopper },
  { id: 'checklist', label: 'Checklist', short: 'Packing', icon: ListChecks },
  { id: 'family', label: 'Family Guide', short: 'Family', icon: CheckSquare },
  { id: 'info', label: 'Travel Info', short: 'Info', icon: Info },
];

export function shareItinerary() {
  const text =
    'WAYANAD 2027 – Our Family Escape. Four families, one journey! 30 Dec 2026 – 2 Jan 2027 at De Spicewoods Resorts, Meppadi. Open the trip planner to see the full itinerary, map and checklists.';
  const url = window.location.href;
  if (navigator.share) {
    navigator.share({ title: 'Wayanad 2027 – Our Family Escape', text, url }).catch(() => {});
  } else {
    navigator.clipboard
      .writeText(`${text} ${url}`)
      .then(() => alert('Trip link copied to clipboard!'))
      .catch(() => alert('Could not copy — please copy the address bar link.'));
  }
}

export function TopBar({ page, onNavigate }: { page: PageId; onNavigate: (p: PageId) => void }) {
  const { theme, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-40 border-b border-forest/10 bg-ivory/90 backdrop-blur-md dark:bg-charcoal/90 dark:border-white/10 no-print">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 text-left"
          aria-label="Go to home"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-forest text-ivory">
            <Mountain className="h-4.5 w-4.5" />
          </span>
          <span className="leading-tight">
            <span className="block font-serif text-base font-bold tracking-wide text-forest dark:text-ivory">
              WAYANAD 2027
            </span>
            <span className="block text-[0.65rem] font-medium uppercase tracking-[0.18em] text-gold-dark">
              Our Family Escape
            </span>
          </span>
        </button>

        <nav className="hidden items-center gap-1 lg:flex">
          {PAGES.filter((p) => p.id !== 'home').map((p) => (
            <button
              key={p.id}
              onClick={() => onNavigate(p.id)}
              className={cn(
                'rounded-full px-3.5 py-2 text-[0.8rem] font-medium transition-colors',
                page === p.id
                  ? 'bg-forest text-ivory'
                  : 'text-charcoal/80 hover:bg-forest/10 hover:text-forest dark:text-ivory/80 dark:hover:bg-white/10 dark:hover:text-ivory'
              )}
            >
              {p.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            onClick={shareItinerary}
            className="flex h-9 w-9 items-center justify-center rounded-full text-forest transition-colors hover:bg-forest/10 dark:text-ivory dark:hover:bg-white/10"
            aria-label="Share itinerary"
            title="Share itinerary"
          >
            <Share2 className="h-4.5 w-4.5" />
          </button>
          <button
            onClick={toggle}
            className="flex h-9 w-9 items-center justify-center rounded-full text-forest transition-colors hover:bg-forest/10 dark:text-ivory dark:hover:bg-white/10"
            aria-label="Toggle dark mode"
            title="Toggle theme"
          >
            {theme === 'dark' ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>
    </header>
  );
}

const MOBILE_PRIMARY: PageId[] = ['home', 'itinerary', 'map', 'destinations', 'checklist'];
const MOBILE_MORE: PageId[] = ['family', 'info', 'newyear'];

export function BottomNav({ page, onNavigate }: { page: PageId; onNavigate: (p: PageId) => void }) {
  const [moreOpen, setMoreOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const primary = PAGES.filter((p) => MOBILE_PRIMARY.includes(p.id));
  const more = MOBILE_MORE.map((id) => PAGES.find((p) => p.id === id)!);
  const moreActive = MOBILE_MORE.includes(page);

  useEffect(() => {
    if (!moreOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMoreOpen(false);
    const onPointer = (e: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointer);
    };
  }, [moreOpen]);

  const itemClass = (active: boolean) =>
    cn(
      'flex min-h-[3.25rem] flex-col items-center justify-center gap-0.5 py-2 text-[0.6rem] font-medium uppercase tracking-wide transition-colors',
      active ? 'text-forest dark:text-gold' : 'text-charcoal/50 dark:text-ivory/50'
    );

  return (
    <nav
      aria-label="Main"
      ref={rootRef}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-forest/10 bg-ivory/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md dark:bg-charcoal/95 dark:border-white/10 no-print lg:hidden"
    >
      {moreOpen && (
        <div
          id="more-menu"
          className="absolute bottom-full right-2 mb-2 w-60 max-w-[calc(100vw-1rem)] overflow-hidden rounded-2xl border border-forest/10 bg-ivory shadow-card-hover dark:border-white/10 dark:bg-charcoal"
        >
          {more.map((p) => {
            const Icon = p.icon;
            const active = page === p.id;
            return (
              <button
                key={p.id}
                onClick={() => {
                  setMoreOpen(false);
                  onNavigate(p.id);
                }}
                aria-current={active ? 'page' : undefined}
                className={cn(
                  'flex min-h-[3rem] w-full items-center gap-3 px-4 py-3 text-left text-sm font-semibold transition-colors',
                  active
                    ? 'bg-forest text-ivory dark:bg-gold dark:text-forest-950'
                    : 'text-forest hover:bg-forest/10 dark:text-ivory dark:hover:bg-white/10'
                )}
              >
                <Icon className="h-5 w-5 shrink-0" />
                {p.label}
              </button>
            );
          })}
        </div>
      )}
      <div className="grid grid-cols-6">
        {primary.map((p) => {
          const Icon = p.icon;
          const active = page === p.id;
          return (
            <button
              key={p.id}
              onClick={() => {
                setMoreOpen(false);
                onNavigate(p.id);
              }}
              className={itemClass(active)}
              aria-current={active ? 'page' : undefined}
            >
              <Icon className={cn('h-5 w-5', active && 'scale-110')} />
              {p.short}
            </button>
          );
        })}
        <button
          onClick={() => setMoreOpen((o) => !o)}
          className={itemClass(moreActive || moreOpen)}
          aria-expanded={moreOpen}
          aria-controls="more-menu"
          aria-haspopup="true"
          aria-label="More: Family Guide, Travel Info, New Year's Eve"
        >
          <Ellipsis className={cn('h-5 w-5', moreActive && 'scale-110')} />
          More
        </button>
      </div>
    </nav>
  );
}

export function PageShell({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <main className={cn('mx-auto w-full px-4 pb-24 pt-6 sm:px-6 lg:pb-12', wide ? 'max-w-7xl' : 'max-w-6xl')}>
      {children}
    </main>
  );
}
