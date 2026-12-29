import { useState } from 'react';
import {
  Bookmark,
  ChevronDown,
  Clock,
  Mountain,
  MapPin,
  Baby,
  Navigation,
  Sun,
  Star,
} from 'lucide-react';
import { DESTINATIONS, mapsDirectionsUrl, type Destination } from '@/data/destinations';
import { AccessDetails, Photo } from '@/components/Shared';
import { PageShell } from '@/components/Navigation';
import { useBookmarks } from '@/hooks/useLocalStorage';
import { cn } from '@/lib/utils';

const DIFFICULTY_STYLES: Record<Destination['difficulty'], string> = {
  Easy: 'bg-emerald-100 text-emerald-800',
  Moderate: 'bg-sand-light text-charcoal',
  Strenuous: 'bg-gold text-charcoal',
};

function DestinationCard({
  dest,
  bookmarked,
  onToggleBookmark,
}: {
  dest: Destination;
  bookmarked: boolean;
  onToggleBookmark: () => void;
}) {
  const [open, setOpen] = useState(false);
  const [photoIdx, setPhotoIdx] = useState(0);

  return (
    <article
      className={cn(
        'card group overflow-hidden transition-shadow hover:shadow-card-hover',
        bookmarked && 'ring-2 ring-gold'
      )}
    >
      <div className="relative">
        <button onClick={() => setOpen((o) => !o)} className="block w-full text-left" aria-expanded={open}>
          <Photo src={dest.photos[photoIdx]} alt={dest.name} className="aspect-[4/3] w-full" />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/75 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-forest/80 px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-ivory backdrop-blur">
                {dest.day ? `Day ${dest.day}` : 'Not in plan'}
              </span>
              <span className={cn('rounded-full px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-wider', DIFFICULTY_STYLES[dest.difficulty])}>
                {dest.difficulty}
              </span>
            </div>
            <h3 className="mt-2 font-serif text-xl font-bold text-ivory">{dest.name}</h3>
            <p className="flex items-center gap-1 text-xs text-ivory/80">
              <MapPin className="h-3 w-3" /> {dest.location}
            </p>
          </div>
        </button>

        <button
          onClick={onToggleBookmark}
          className={cn(
            'absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full backdrop-blur transition-colors',
            bookmarked ? 'bg-gold text-forest-950' : 'bg-forest-950/50 text-ivory hover:bg-forest-950/70'
          )}
          aria-label={bookmarked ? 'Remove bookmark' : 'Bookmark destination'}
          aria-pressed={bookmarked}
        >
          <Bookmark className={cn('h-4 w-4', bookmarked && 'fill-current')} />
        </button>

        {dest.photos.length > 1 && (
          <div className="absolute bottom-3 right-3 flex gap-1.5">
            {dest.photos.map((_, i) => (
              <button
                key={i}
                onClick={(e) => {
                  e.stopPropagation();
                  setPhotoIdx(i);
                }}
                className={cn(
                  'h-2 rounded-full transition-all',
                  i === photoIdx ? 'w-6 bg-gold' : 'w-2 bg-ivory/60 hover:bg-ivory'
                )}
                aria-label={`Photo ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="p-5">
        <p className="text-sm leading-relaxed text-charcoal/75 dark:text-ivory/75">
          {open ? dest.description : `${dest.description.slice(0, 120)}…`}
        </p>

        {open && (
          <div className="mt-4 space-y-3 text-sm">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-lg bg-forest/5 p-2.5 dark:bg-white/5">
                <p className="flex items-center gap-1 text-[0.65rem] font-semibold uppercase tracking-wider text-charcoal/50 dark:text-ivory/50">
                  <Clock className="h-3 w-3" /> Visit duration
                </p>
                <p className="mt-0.5 text-xs font-medium text-charcoal/80 dark:text-ivory/80">{dest.duration}</p>
              </div>
              <div className="rounded-lg bg-forest/5 p-2.5 dark:bg-white/5">
                <p className="flex items-center gap-1 text-[0.65rem] font-semibold uppercase tracking-wider text-charcoal/50 dark:text-ivory/50">
                  <Sun className="h-3 w-3" /> Best time
                </p>
                <p className="mt-0.5 text-xs font-medium text-charcoal/80 dark:text-ivory/80">{dest.bestTime}</p>
              </div>
              <div className="rounded-lg bg-forest/5 p-2.5 dark:bg-white/5">
                <p className="flex items-center gap-1 text-[0.65rem] font-semibold uppercase tracking-wider text-charcoal/50 dark:text-ivory/50">
                  <Mountain className="h-3 w-3" /> Difficulty
                </p>
                <p className="mt-0.5 text-xs font-medium text-charcoal/80 dark:text-ivory/80">{dest.difficulty}</p>
              </div>
              <div className="rounded-lg bg-forest/5 p-2.5 dark:bg-white/5">
                <p className="flex items-center gap-1 text-[0.65rem] font-semibold uppercase tracking-wider text-charcoal/50 dark:text-ivory/50">
                  <Baby className="h-3 w-3" /> Infants
                </p>
                <p className="mt-0.5 text-xs font-medium text-charcoal/80 dark:text-ivory/80">{dest.infantSuitability}</p>
              </div>
            </div>

            <p className="text-xs text-charcoal/65 dark:text-ivory/65">
              <span className="font-semibold">Children:</span> {dest.childSuitability}
            </p>

            {dest.activities && (
              <div className="flex flex-wrap gap-1.5">
                {dest.activities.map((a) => (
                  <span key={a} className="rounded-full bg-gold/15 px-2.5 py-1 text-[0.7rem] font-medium text-gold-dark">
                    {a}
                  </span>
                ))}
              </div>
            )}

            {dest.access && <AccessDetails access={dest.access} />}

            {dest.safetyNotes.length > 0 && (
              <div className="rounded-lg border border-gold/40 bg-gold/10 p-3">
                <p className="mb-1 text-[0.65rem] font-semibold uppercase tracking-wider text-gold-dark">Safety notes</p>
                <ul className="space-y-1">
                  {dest.safetyNotes.map((n, i) => (
                    <li key={i} className="text-xs text-charcoal/70 dark:text-ivory/70">• {n}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        <div className="mt-4 flex items-center justify-between gap-2">
          <button
            onClick={() => setOpen((o) => !o)}
            className="inline-flex items-center gap-1 text-xs font-semibold text-forest hover:text-gold-dark dark:text-gold"
          >
            {open ? 'Show less' : 'Read more'}
            <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', open && 'rotate-180')} />
          </button>
          <a
            href={mapsDirectionsUrl(dest.mapsQuery)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2 text-xs font-semibold text-ivory transition-colors hover:bg-forest-700 dark:bg-gold dark:text-forest-950"
          >
            <Navigation className="h-3.5 w-3.5" /> {dest.access?.mapsLabel ?? 'Directions'}
          </a>
        </div>
      </div>
    </article>
  );
}

export function DestinationsPage() {
  const { bookmarks, toggleBookmark } = useBookmarks();
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);

  const list = showBookmarkedOnly ? DESTINATIONS.filter((d) => bookmarks.includes(d.id)) : DESTINATIONS;

  return (
    <PageShell wide>
      <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">
            <Star className="h-4 w-4" /> Destination Explorer
          </p>
          <h1 className="section-title mt-1">Every Place We'll See</h1>
          <p className="mt-1 text-sm text-charcoal/60 dark:text-ivory/60">
            Eight planned stops across four days, plus one place not in the plan — tap a card to open full details.
          </p>
        </div>
        <button
          onClick={() => setShowBookmarkedOnly((s) => !s)}
          className={cn(
            'inline-flex w-fit items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors',
            showBookmarkedOnly
              ? 'border-gold bg-gold text-forest-950'
              : 'border-forest/20 text-charcoal/70 hover:border-forest dark:border-white/20 dark:text-ivory/70'
          )}
        >
          <Bookmark className={cn('h-3.5 w-3.5', showBookmarkedOnly && 'fill-current')} />
          {showBookmarkedOnly ? 'Showing saved' : `Saved (${bookmarks.length})`}
        </button>
      </div>

      {list.length === 0 ? (
        <div className="card mt-6 p-10 text-center">
          <Bookmark className="mx-auto h-8 w-8 text-forest/30 dark:text-ivory/30" />
          <p className="mt-3 text-sm text-charcoal/60 dark:text-ivory/60">
            No saved destinations yet — tap the bookmark icon on any card to save it here.
          </p>
        </div>
      ) : (
        <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((d) => (
            <DestinationCard
              key={d.id}
              dest={d}
              bookmarked={bookmarks.includes(d.id)}
              onToggleBookmark={() => toggleBookmark(d.id)}
            />
          ))}
        </div>
      )}
    </PageShell>
  );
}
