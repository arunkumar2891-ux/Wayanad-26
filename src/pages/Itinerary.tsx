import { useState } from 'react';
import {
  Check,
  ChevronDown,
  Clock,
  Map as MapIcon,
  Navigation,
  Route,
  TriangleAlert,
  CalendarRange,
} from 'lucide-react';
import { ITINERARY, type ItineraryDay } from '@/data/itinerary';
import { DESTINATIONS, mapsDirectionsUrl, POOPOLI } from '@/data/destinations';
import { AccessDetails, Photo } from '@/components/Shared';
import { PageShell, type PageId } from '@/components/Navigation';
import { useVisited } from '@/hooks/useLocalStorage';
import { cn } from '@/lib/utils';

function Timeline({ items }: { items: ItineraryDay['timeline'] }) {
  return (
    <ol className="relative ml-2 border-l-2 border-forest/15 dark:border-white/15">
      {items.map((item, i) => (
        <li key={i} className="mb-5 ml-5 last:mb-0">
          <span className="absolute -left-[0.55rem] mt-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-forest bg-ivory dark:border-gold dark:bg-charcoal">
            <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          </span>
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-dark">{item.time}</p>
          <p className="font-serif text-base font-semibold text-forest dark:text-ivory">{item.title}</p>
          {item.detail && <p className="mt-0.5 text-sm text-charcoal/60 dark:text-ivory/60">{item.detail}</p>}
        </li>
      ))}
    </ol>
  );
}

function DestinationAccordion({ destId }: { destId: string }) {
  const [open, setOpen] = useState(false);
  const dest = DESTINATIONS.find((d) => d.id === destId);
  if (!dest) return null;
  return (
    <div className="overflow-hidden rounded-xl border border-forest/10 dark:border-white/10">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-3 bg-forest/5 p-4 text-left dark:bg-white/5"
        aria-expanded={open}
      >
        <div className="flex items-center gap-3">
          <Photo src={dest.photos[0]} alt={dest.name} className="h-12 w-12 shrink-0 rounded-lg" />
          <div>
            <p className="font-serif text-sm font-semibold text-forest dark:text-ivory">{dest.name}</p>
            <p className="text-xs text-charcoal/55 dark:text-ivory/55">{dest.duration} · {dest.difficulty}</p>
          </div>
        </div>
        <ChevronDown className={cn('h-4 w-4 shrink-0 text-forest transition-transform dark:text-ivory', open && 'rotate-180')} />
      </button>
      {open && (
        <div className="space-y-3 p-4">
          <p className="text-sm leading-relaxed text-charcoal/75 dark:text-ivory/75">{dest.description}</p>
          {dest.highlight && (
            <p className="text-xs font-medium text-gold-dark">Highlight: {dest.highlight}</p>
          )}
          {dest.access && <AccessDetails access={dest.access} />}
          {dest.safetyNotes.length > 0 && (
            <ul className="space-y-1">
              {dest.safetyNotes.map((n, i) => (
                <li key={i} className="flex gap-2 text-xs text-charcoal/70 dark:text-ivory/70">
                  <TriangleAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark" /> {n}
                </li>
              ))}
            </ul>
          )}
          <a
            href={mapsDirectionsUrl(dest.mapsQuery)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest hover:text-gold-dark dark:text-gold"
          >
            <Navigation className="h-3.5 w-3.5" /> {dest.access?.mapsLabel ?? 'Navigate with Google Maps'}
          </a>
        </div>
      )}
    </div>
  );
}

function DayCard({
  day,
  visited,
  onToggleVisited,
  onOpenMap,
}: {
  day: ItineraryDay;
  visited: string[];
  onToggleVisited: (key: string) => void;
  onOpenMap: () => void;
}) {
  const stops = [day.title, ...day.destinations.map((id) => DESTINATIONS.find((d) => d.id === id)!.name)];
  const visitedCount = stops.filter((s) => visited.includes(`${day.day}:${s}`)).length;
  const pct = Math.round((visitedCount / stops.length) * 100);

  return (
    <article className="card overflow-hidden">
      <div className="relative">
        <Photo src={day.photo} alt={day.title} className="aspect-[16/9] w-full sm:aspect-[21/9]" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5 sm:p-7">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-light">
              Day {day.day} · {day.weekday} · {day.date}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-bold text-ivory sm:text-3xl">{day.title}</h3>
          </div>
          <button
            onClick={onOpenMap}
            className="inline-flex items-center gap-1.5 rounded-full bg-ivory/15 px-4 py-2 text-xs font-semibold text-ivory backdrop-blur transition-colors hover:bg-ivory/25"
          >
            <MapIcon className="h-3.5 w-3.5" /> Show on map
          </button>
        </div>
      </div>

      <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-2">
        <div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-forest/5 p-3 dark:bg-white/5">
              <p className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-wider text-charcoal/50 dark:text-ivory/50">
                <Route className="h-3.5 w-3.5" /> Distance
              </p>
              <p className="mt-1 text-sm font-semibold text-forest dark:text-ivory">{day.distance}</p>
            </div>
            <div className="rounded-xl bg-forest/5 p-3 dark:bg-white/5">
              <p className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-wider text-charcoal/50 dark:text-ivory/50">
                <Clock className="h-3.5 w-3.5" /> Drive time
              </p>
              <p className="mt-1 text-sm font-semibold text-forest dark:text-ivory">{day.driveTime}</p>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-charcoal/50 dark:text-ivory/50">Route</p>
            <p className="mt-1 text-sm leading-relaxed text-charcoal/75 dark:text-ivory/75">{day.route}</p>
          </div>

          <div className="mt-4">
            <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-charcoal/50 dark:text-ivory/50">Departure</p>
            <p className="mt-1 text-sm text-charcoal/75 dark:text-ivory/75">{day.departure}</p>
          </div>

          {day.destinations.length > 0 && (
            <div className="mt-4 space-y-2">
              <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-charcoal/50 dark:text-ivory/50">
                Attractions — tap to expand
              </p>
              {day.destinations.map((id) => (
                <DestinationAccordion key={id} destId={id} />
              ))}
            </div>
          )}

          {day.day === 2 && (
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                (document.getElementById('poopoli-anchor') as HTMLAnchorElement)?.scrollIntoView({ behavior: 'smooth' });
                window.dispatchEvent(new CustomEvent('navigate-page', { detail: 'newyear' }));
              }}
              className="mt-3 flex items-center gap-3 rounded-xl border border-gold/40 bg-gold/10 p-3.5 text-left"
            >
              <Photo src={POOPOLI.photo} alt="Poopoli" className="h-12 w-12 shrink-0 rounded-lg" />
              <div>
                <p className="font-serif text-sm font-semibold text-forest dark:text-ivory">Poopoli 2027 — Optional New Year's Eve (not confirmed)</p>
                <p className="text-xs text-charcoal/60 dark:text-ivory/60">OPTIONAL — NOT CONFIRMED · details and official website</p>
              </div>
            </a>
          )}
        </div>

        <div>
          <p className="mb-4 text-[0.65rem] font-semibold uppercase tracking-wider text-charcoal/50 dark:text-ivory/50">
            Timeline
          </p>
          <Timeline items={day.timeline} />
        </div>
      </div>

      <div className="border-t border-forest/10 px-5 py-4 dark:border-white/10 sm:px-7">
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal/50 dark:text-ivory/50">
            <TriangleAlert className="h-3.5 w-3.5 text-gold-dark" /> Important notes
          </p>
          <span className="text-xs font-medium text-charcoal/50 dark:text-ivory/50">{pct}% visited</span>
        </div>
        <ul className="space-y-1.5">
          {day.notes.map((n, i) => (
            <li key={i} className="text-sm text-charcoal/70 dark:text-ivory/70">• {n}</li>
          ))}
        </ul>

        {/* progress tracking */}
        <div className="mt-4">
          <div className="h-2 overflow-hidden rounded-full bg-forest/10 dark:bg-white/10">
            <div className="h-full rounded-full bg-gold-gradient transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {stops.map((s) => {
              const key = `${day.day}:${s}`;
              const done = visited.includes(key);
              return (
                <button
                  key={key}
                  onClick={() => onToggleVisited(key)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors',
                    done
                      ? 'border-transparent bg-forest text-ivory dark:bg-gold dark:text-forest-950'
                      : 'border-forest/20 text-charcoal/70 hover:border-forest dark:border-white/20 dark:text-ivory/70'
                  )}
                >
                  <Check className="h-3 w-3" /> {s === day.title ? 'Day complete' : s}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2 no-print">
          {day.mapsLinks.map((link) => (
            <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="btn-primary px-5 py-2.5 text-xs">
              <Navigation className="h-3.5 w-3.5" /> {link.label}
            </a>
          ))}
          <button onClick={onOpenMap} className="btn-secondary px-5 py-2.5 text-xs">
            <MapIcon className="h-3.5 w-3.5" /> View on trip map
          </button>
        </div>
      </div>
    </article>
  );
}

export function ItineraryPage({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  const [activeDay, setActiveDay] = useState<number | 'all'>(1);
  const { visited, toggleVisited } = useVisited();

  const days = activeDay === 'all' ? ITINERARY : ITINERARY.filter((d) => d.day === activeDay);

  return (
    <PageShell wide>
      <div className="flex flex-col gap-1 py-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">
            <CalendarRange className="h-4 w-4" /> Complete Day-wise Plan
          </p>
          <h1 className="section-title mt-1">The Itinerary</h1>
          <p className="mt-1 text-sm text-charcoal/60 dark:text-ivory/60">
            Four days, three nights — every stop, timing and route for the whole group.
          </p>
        </div>
        <p className="text-xs italic text-charcoal/40 dark:text-ivory/40">
          Tap stops below to track what the group has visited — it saves automatically.
        </p>
      </div>

      <div className="sticky top-[4.1rem] z-30 -mx-4 flex gap-2 overflow-x-auto bg-ivory/95 px-4 py-3 backdrop-blur dark:bg-charcoal/95 no-print sm:-mx-6 sm:px-6">
        {[1, 2, 3, 4, 'all' as const].map((d) => (
          <button
            key={d}
            onClick={() => setActiveDay(d)}
            className={cn(
              'shrink-0 rounded-full border px-4 py-2 text-xs font-semibold transition-colors',
              activeDay === d
                ? 'border-forest bg-forest text-ivory dark:border-gold dark:bg-gold dark:text-forest-950'
                : 'border-forest/20 text-charcoal/70 hover:border-forest dark:border-white/20 dark:text-ivory/70'
            )}
          >
            {d === 'all' ? 'All days' : `Day ${d}`}
          </button>
        ))}
      </div>

      <div className="mt-4 space-y-8">
        {days.map((day) => (
          <DayCard
            key={day.day}
            day={day}
            visited={visited}
            onToggleVisited={toggleVisited}
            onOpenMap={() => onNavigate('map')}
          />
        ))}
      </div>
    </PageShell>
  );
}
