import { CalendarDays, Clock, ExternalLink, MapPin, Navigation, PartyPopper, ShieldAlert, Sparkles, Ticket } from 'lucide-react';
import { POOPOLI, mapsDirectionsUrl } from '@/data/destinations';
import { Photo } from '@/components/Shared';
import { PageShell } from '@/components/Navigation';

function UnverifiedBadge({ label }: { label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-gold/50 bg-gold/15 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-gold-dark">
      <ShieldAlert className="h-3 w-3" /> {label}
    </span>
  );
}

const PROGRAMME = [
  { icon: Sparkles, title: 'Mentalist show', note: 'Advertised entertainment — timing unconfirmed' },
  { icon: PartyPopper, title: 'Dance performances', note: 'Advertised entertainment — timing unconfirmed' },
  { icon: Sparkles, title: 'Flower exhibition', note: 'The signature Poopoli attraction' },
  { icon: Ticket, title: 'Food street', note: 'Local stalls and festival food' },
];

export function NewYearPage() {
  return (
    <PageShell>
      <div className="py-4 text-center">
        <p className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-gold-dark">
          <PartyPopper className="h-4 w-4" /> 31 December 2026 · Optional — Not confirmed
        </p>
        <h1 className="section-title mt-2">Optional New Year's Eve plan: Poopoli</h1>
        <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-charcoal/65 dark:text-ivory/65">
          OPTIONAL New Year's Eve plan — NOT CONFIRMED. Wayanad's flagship New Year flower festival at Ambalavayal.
          The group has not decided whether to attend.
        </p>
      </div>

      <div className="card overflow-hidden">
        <Photo src={POOPOLI.photos[0]} alt="Poopoli festival lights and flowers" className="aspect-[16/9] w-full sm:aspect-[21/9]" />
        <div className="grid gap-6 p-6 sm:p-8 md:grid-cols-2">
          <div className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl bg-forest/5 p-3.5 dark:bg-white/5">
                <p className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-wider text-charcoal/50 dark:text-ivory/50">
                  <CalendarDays className="h-3.5 w-3.5" /> Date
                </p>
                <p className="mt-1 text-sm font-semibold text-forest dark:text-ivory">31 December 2026, evening</p>
              </div>
              <div className="rounded-xl bg-forest/5 p-3.5 dark:bg-white/5">
                <p className="flex items-center gap-1.5 text-[0.65rem] font-semibold uppercase tracking-wider text-charcoal/50 dark:text-ivory/50">
                  <MapPin className="h-3.5 w-3.5" /> Venue
                </p>
                <p className="mt-1 text-sm font-semibold text-forest dark:text-ivory">{POOPOLI.venue}</p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-charcoal/75 dark:text-ivory/75">
              Poopoli is Wayanad's celebrated flower show and New Year festival — exhibition gardens, a food street,
              cultural performances and special New Year's Eve entertainment. This is an optional plan, not a confirmed
              part of the trip. It is not part of the timed plan: the group must be back at the resort by 7:00 PM.
            </p>

            <div className="rounded-xl border border-gold/40 bg-gold/10 p-4">
              <p className="flex items-center gap-2 text-xs font-semibold text-gold-dark">
                <ShieldAlert className="h-4 w-4" /> Verification required
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-charcoal/70 dark:text-ivory/70">
                Event timings, ticket prices, the countdown programme and fireworks details are <strong>not yet
                confirmed</strong> and have not been invented here. Verify on the official website or local sources
                closer to the date before finalising plans.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={mapsDirectionsUrl(POOPOLI.mapsQuery)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary flex-1 sm:flex-none"
              >
                <Navigation className="h-4 w-4" /> Directions
              </a>
              <a
                href={POOPOLI.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary flex-1 sm:flex-none"
              >
                <ExternalLink className="h-4 w-4" /> Official website
              </a>
            </div>
            <p className="text-[0.7rem] text-charcoal/45 dark:text-ivory/45">
              The official site is the only authoritative source for tickets — we link to it rather than to any
              booking page invented for this planner.
            </p>
          </div>

          <div>
            <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-charcoal/50 dark:text-ivory/50">
              Advertised New Year's Eve programme
            </p>
            <div className="mt-3 space-y-3">
              {PROGRAMME.map((p) => {
                const Icon = p.icon;
                return (
                  <div key={p.title} className="flex items-start gap-3 rounded-xl border border-forest/10 p-3.5 dark:border-white/10">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold-dark">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-forest dark:text-ivory">{p.title}</p>
                      <p className="text-xs text-charcoal/55 dark:text-ivory/55">{p.note}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-forest/5 p-4 dark:bg-white/5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
              <p className="text-xs leading-relaxed text-charcoal/70 dark:text-ivory/70">
                The 7:00 PM resort-return deadline still applies. The Nellarachal viewpoint stop already uses the time up to
                6:10 PM, so there is no room for Poopoli on the timed plan. Skip it if the deadline cannot be met.
                Attendance is optional and not confirmed.
              </p>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {POOPOLI.photos.slice(1).map((p, i) => (
                <Photo key={i} src={p} alt="Poopoli festival" className="aspect-square w-full rounded-lg" />
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-forest/10 px-6 py-4 dark:border-white/10 sm:px-8">
          <UnverifiedBadge label="Optional — not confirmed" />
          <span className="ml-2"><UnverifiedBadge label="Timings unverified" /></span>
          <span className="ml-2"><UnverifiedBadge label="Ticket prices unverified" /></span>
          <span className="ml-2"><UnverifiedBadge label="Fireworks unconfirmed" /></span>
        </div>
      </div>
    </PageShell>
  );
}
