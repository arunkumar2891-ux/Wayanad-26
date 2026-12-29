import { Map, Mountain, Users, Baby, CalendarDays, ChevronRight, Star } from 'lucide-react';
import { Countdown, Photo, TRIP_START } from '@/components/Shared';
import { PageShell, type PageId } from '@/components/Navigation';
import { RESORT, POOPOLI, mapsDirectionsUrl } from '@/data/destinations';

const HERO_PHOTOS = [
  'https://images.pexels.com/photos/39503242/pexels-photo-39503242.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/28243353/pexels-photo-28243353.jpeg?auto=compress&cs=tinysrgb&w=1920',
  'https://images.pexels.com/photos/35668982/pexels-photo-35668982.jpeg?auto=compress&cs=tinysrgb&w=1920',
];

const STATS = [
  { icon: Users, label: 'Families', value: '4', detail: 'Together under one roof' },
  { icon: Mountain, label: 'Adults', value: '8', detail: 'Trekking + support crews' },
  { icon: Baby, label: 'Children', value: '4', detail: 'Ages 3 months to 6 years' },
  { icon: CalendarDays, label: 'Duration', value: '4D/3N', detail: '30 Dec – 2 Jan' },
];

export function HomePage({ onNavigate }: { onNavigate: (p: PageId) => void }) {
  return (
    <>
      {/* Hero */}
      <section className="relative flex min-h-[92vh] items-center justify-center overflow-hidden text-ivory">
        <div className="absolute inset-0">
          <Photo
            src={HERO_PHOTOS[0]}
            alt="Mist-covered Wayanad mountains and tea plantations"
            className="h-full w-full"
          />
          <div className="absolute inset-0 bg-mist-gradient" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 py-24 text-center sm:px-6">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.35em] text-gold-light sm:text-sm">
            Four Families · One Journey · Countless Memories
          </p>
          <h1 className="font-serif text-5xl font-bold leading-[1.05] tracking-tight text-balance sm:text-7xl md:text-8xl">
            WAYANAD 2027
          </h1>
          <p className="mt-3 font-serif text-xl italic text-ivory/90 sm:text-2xl">Our Family Escape</p>

          <div className="mt-6 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-full border border-white/25 bg-forest-900/50 px-5 py-2 text-sm font-medium backdrop-blur">
            <span>30 December 2026 – 2 January 2027</span>
            <span className="hidden h-1 w-1 rounded-full bg-gold sm:block" />
            <span className="text-ivory/85">{RESORT.name}, {RESORT.area}</span>
          </div>

          <div className="mt-8">
            <Countdown />
          </div>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button onClick={() => onNavigate('itinerary')} className="btn-primary bg-gold text-forest-950 hover:bg-gold-dark hover:shadow-card-hover">
              Explore Our Itinerary <ChevronRight className="h-4 w-4" />
            </button>
            <button onClick={() => onNavigate('map')} className="btn-secondary border-ivory/40 text-ivory hover:border-ivory hover:bg-ivory/10">
              <Map className="h-4 w-4" /> Open Travel Map
            </button>
          </div>
        </div>

        {/* subtle bottom fade into page */}
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-ivory to-transparent dark:from-charcoal" />
      </section>

      <PageShell wide>
        {/* Stat cards */}
        <section className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {STATS.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="card p-5 sm:p-6">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-forest/10 text-forest dark:bg-gold/15 dark:text-gold">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="mt-4 font-serif text-3xl font-bold text-forest dark:text-ivory">{s.value}</p>
                <p className="text-sm font-semibold uppercase tracking-wider text-charcoal/60 dark:text-ivory/60">{s.label}</p>
                <p className="mt-1 text-xs text-charcoal/50 dark:text-ivory/50">{s.detail}</p>
              </div>
            );
          })}
        </section>

        {/* Trip highlights */}
        <section className="mt-12 md:mt-16">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">Trip Highlights</p>
              <h2 className="section-title mt-1">Moments waiting for you</h2>
            </div>
            <button
              onClick={() => onNavigate('destinations')}
              className="hidden items-center gap-1 text-sm font-semibold text-forest hover:text-gold-dark dark:text-gold sm:inline-flex"
            >
              All destinations <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { img: HERO_PHOTOS[1], title: "Optional: New Year's Eve at Poopoli", sub: 'OPTIONAL — NOT CONFIRMED. Flower festival details if the group decides to attend', page: 'newyear' as PageId },
              { img: 'https://images.pexels.com/photos/27728559/pexels-photo-27728559.jpeg?auto=compress&cs=tinysrgb&h=650&w=940', title: 'Soochipara Waterfalls', sub: 'A forest trek to a three-tiered cascade', page: 'destinations' as PageId },
              { img: HERO_PHOTOS[2], title: 'Sunset at Nellarachal', sub: 'Golden hour over the Karapuzha reservoir', page: 'destinations' as PageId },
            ].map((h) => (
              <button key={h.title} onClick={() => onNavigate(h.page)} className="group relative overflow-hidden rounded-2xl text-left shadow-card transition-shadow hover:shadow-card-hover">
                <Photo src={h.img} alt={h.title} className="aspect-[4/5] w-full sm:aspect-[3/2] lg:aspect-[4/5]" />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <Star className="mb-2 h-4 w-4 text-gold" />
                  <h3 className="font-serif text-xl font-semibold text-ivory">{h.title}</h3>
                  <p className="mt-0.5 text-sm text-ivory/75">{h.sub}</p>
                </div>
                <ChevronRight className="absolute right-4 top-4 h-5 w-5 text-ivory/70 opacity-0 transition-opacity group-hover:opacity-100" />
              </button>
            ))}
          </div>
        </section>

        {/* New year banner */}
        <section className="mt-12 md:mt-16">
          <button
            onClick={() => onNavigate('newyear')}
            className="group relative block w-full overflow-hidden rounded-2xl text-left shadow-card"
          >
            <Photo src={POOPOLI.photo} alt="Poopoli festival" className="aspect-[2/1] w-full" />
            <div className="absolute inset-0 bg-gradient-to-r from-forest-950/90 via-forest-950/60 to-transparent" />
            <div className="absolute inset-0 flex flex-col justify-center p-6 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold-light">31 December · Optional — Not confirmed</p>
              <h2 className="mt-2 max-w-md font-serif text-3xl font-bold text-ivory sm:text-4xl">
                Optional New Year's Eve plan: Poopoli
              </h2>
              <p className="mt-2 max-w-md text-sm text-ivory/80 sm:text-base">
                OPTIONAL New Year's Eve plan — NOT CONFIRMED. Flower shows, food streets and evening entertainment — details to be verified closer to the date.
              </p>
              <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-forest-950">
                View optional event details <ChevronRight className="h-4 w-4" />
              </span>
            </div>
          </button>
        </section>

        {/* Getting there */}
        <section className="mt-12 mb-6 md:mt-16">
          <div className="card flex flex-col items-start justify-between gap-5 p-6 sm:p-8 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">The Journey</p>
              <h2 className="mt-1 font-serif text-2xl font-semibold text-forest dark:text-ivory">
                Mysuru → {RESORT.name}
              </h2>
              <p className="mt-1.5 max-w-lg text-sm text-charcoal/70 dark:text-ivory/70">
                160 km through Bandipur and Muthanga — roughly 3 hr 24 min of driving before stops, departing Mysore at 8:00 AM on 30 December.
              </p>
            </div>
            <a
              href={mapsDirectionsUrl(RESORT.mapsQuery)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary shrink-0"
            >
              <Map className="h-4 w-4" /> Navigate to Resort
            </a>
          </div>
          <p className="mt-4 text-center text-xs text-charcoal/40 dark:text-ivory/40">
            Trip begins {TRIP_START.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })} · Created for our family WhatsApp group
          </p>
        </section>
      </PageShell>
    </>
  );
}
