import { KANDI_BASE, type AccessInfo } from '@/data/destinations';
import { useEffect, useState } from 'react';
import { Compass, Moon, Star } from 'lucide-react';

export const TRIP_START = new Date('2026-12-30T05:30:00+05:30');
export const TRIP_END = new Date('2027-01-02T18:30:00+05:30');

function getRemaining(): { days: number; hours: number; minutes: number; seconds: number; started: boolean; ended: boolean } {
  const now = Date.now();
  const diff = TRIP_START.getTime() - now;
  const endDiff = TRIP_END.getTime() - now;
  if (diff <= 0) {
    if (endDiff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, started: true, ended: true };
    return { days: 0, hours: 0, minutes: 0, seconds: 0, started: true, ended: false };
  }
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
    started: false,
    ended: false,
  };
}

export function useCountdown() {
  const [remaining, setRemaining] = useState(getRemaining);
  useEffect(() => {
    const t = setInterval(() => setRemaining(getRemaining()), 1000);
    return () => clearInterval(t);
  }, []);
  return remaining;
}

export function Countdown() {
  const { days, hours, minutes, seconds, started, ended } = useCountdown();

  if (started && !ended) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-forest-900/70 px-5 py-2.5 backdrop-blur">
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-gold" />
        </span>
        <span className="font-serif text-base font-semibold text-gold-light">The trip is on — enjoy every moment!</span>
      </div>
    );
  }
  if (ended) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-forest-900/70 px-5 py-2.5 backdrop-blur">
        <Moon className="h-4 w-4 text-gold" />
        <span className="font-serif text-base font-semibold text-gold-light">What a journey it was.</span>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Minutes', value: minutes },
    { label: 'Seconds', value: seconds },
  ];
  return (
    <div className="flex items-stretch justify-center gap-2 sm:gap-3">
      {units.map((u) => (
        <div
          key={u.label}
          className="flex min-w-[4.25rem] flex-col items-center rounded-xl border border-white/20 bg-forest-900/60 px-3 py-2.5 backdrop-blur sm:min-w-[5rem] sm:px-4"
        >
          <span className="font-serif text-2xl font-bold tabular-nums text-ivory sm:text-3xl">
            {String(u.value).padStart(2, '0')}
          </span>
          <span className="text-[0.65rem] font-medium uppercase tracking-widest text-ivory/70">{u.label}</span>
        </div>
      ))}
    </div>
  );
}

export function CountdownInline() {
  const { days, started } = useCountdown();
  return started ? null : (
    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-gold">
      <Compass className="h-4 w-4" /> {days} {days === 1 ? 'day' : 'days'} to go
    </span>
  );
}

/** Image with skeleton shimmer + automatic fallback on error. */
export function Photo({
  src,
  alt,
  className,
  fallbackClass = 'bg-gradient-to-br from-forest-700 to-forest-900',
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackClass?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className={`${className} ${fallbackClass} flex items-center justify-center`} aria-label={alt}>
        <Star className="h-8 w-8 text-ivory/40" />
      </div>
    );
  }
  return (
    <div className={`relative ${className}`}>
      {!loaded && <div className={`absolute inset-0 ${fallbackClass} animate-pulse`} />}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        onError={() => setError(true)}
        className={`h-full w-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
}

export function AccessDetails({ access }: { access: AccessInfo }) {
  return (
    <div className="space-y-2 rounded-lg border border-gold/40 bg-gold/10 p-3 text-xs text-charcoal/75 dark:text-ivory/75">
      <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-gold-dark">Getting there</p>
      <ul className="space-y-1">
        {access.legs.map((leg) => (
          <li key={leg.title}>
            <span className="font-semibold">{leg.title}:</span> {leg.detail}
          </li>
        ))}
      </ul>
      <p>
        <span className="font-semibold">Boarding point:</span> {KANDI_BASE.name}, {KANDI_BASE.address}. Plus Code{' '}
        {KANDI_BASE.plusCode} ({KANDI_BASE.coordinates}).
      </p>
      <ul className="space-y-1">
        {access.notes.map((note) => (
          <li key={note}>• {note}</li>
        ))}
      </ul>
    </div>
  );
}
