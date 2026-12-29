import {
  BedDouble,
  Bus,
  CalendarDays,
  CloudSun,
  Compass,
  Hospital,
  Info,
  Navigation,
  Phone,
  ShieldCheck,
  Users,
  MapPin,
} from 'lucide-react';
import { RESORT, MYSORE, mapsDirectionsUrl } from '@/data/destinations';
import { Photo } from '@/components/Shared';
import { PageShell } from '@/components/Navigation';

/**
 * National / state emergency numbers — official India-wide and Kerala helplines.
 * No hospital-specific phone numbers are listed (they would need individual
 * verification); nearby facilities are given as searchable names instead.
 */
const EMERGENCY_CONTACTS = [
  { service: 'All-in-one emergency (police, fire, ambulance)', number: '112', note: 'India-wide, 24×7, from any phone' },
  { service: 'Police', number: '100', note: 'Traditional police line' },
  { service: 'Ambulance (Kerala Kanivu 108)', number: '108', note: 'Free government ambulance' },
  { service: 'Fire & Rescue', number: '101', note: 'Kerala Fire & Rescue Services' },
  { service: 'Kerala Tourism helpline', number: '1800-425-4747', note: '24×7 tourist support' },
  { service: 'Tourist helpline (national)', number: '1363', note: 'Ministry of Tourism, multilingual' },
  { service: 'Women in distress', number: '1091', note: 'Availability can vary by location' },
];

const MEDICAL = [
  { name: 'Community Health Centre, Meppadi', note: 'Closest facility to the resort — basic care' },
  { name: 'Wayanad Institute of Medical Sciences (WIMS), Meppadi', note: 'Full hospital, ~15 minutes from the resort' },
  { name: 'District Hospital, Kalpetta', note: 'Major government hospital, ~30 minutes' },
  { name: 'Taluk Hospital, Sulthan Bathery', note: 'En route while sightseeing Day 2' },
];

const REMINDERS = [
  'Bandipur forest stretch has night traffic restrictions — be through it well before dusk on both travel days.',
  'Carry ID proofs for every traveller, including children.',
  'Download offline Google Maps for Wayanad — mobile signal drops in forest and estate areas.',
  'Keep the infant\'s car seat fitted for every drive, however short.',
  'Carry cash — many estate-area shops and toll booths may not accept cards.',
  'Poopoli is an optional New Year\'s Eve plan and is not confirmed. If considering it, check event timings and tickets, and confirm Soochipara / 900 Kandi access rules, a day before.',
];

const WEATHER = [
  { label: 'Daytime', value: '24–30°C', detail: 'Pleasant on the hills; sun can be strong at viewpoints' },
  { label: 'Evenings / nights', value: '12–18°C', detail: 'Genuinely chilly in Meppadi — jackets for everyone' },
  { label: 'Rain', value: 'Possible drizzle', detail: 'December–January is largely dry, but carry umbrellas' },
];

export function InfoPage() {
  return (
    <PageShell>
      <div className="py-4">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">
          <Info className="h-4 w-4" /> The Essentials
        </p>
        <h1 className="section-title mt-1">Travel Information</h1>
        <p className="mt-1 text-sm text-charcoal/60 dark:text-ivory/60">
          Everything the whole group should know before and during the trip.
        </p>
      </div>

      {/* Quick facts */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { icon: BedDouble, label: 'Accommodation', value: 'De Spicewoods Resorts', sub: RESORT.area },
          { icon: Bus, label: 'Transport', value: 'Tempo Traveller', sub: 'One vehicle for the whole group' },
          { icon: Users, label: 'Group', value: '8 + 4', sub: 'Adults + children' },
          { icon: CalendarDays, label: 'Dates', value: '30 Dec – 2 Jan', sub: '2026 – 2027' },
        ].map((f) => {
          const Icon = f.icon;
          return (
            <div key={f.label} className="card p-4 sm:p-5">
              <Icon className="h-5 w-5 text-gold-dark" />
              <p className="mt-2 text-[0.65rem] font-semibold uppercase tracking-wider text-charcoal/50 dark:text-ivory/50">{f.label}</p>
              <p className="mt-0.5 font-serif text-sm font-bold text-forest dark:text-ivory sm:text-base">{f.value}</p>
              <p className="text-[0.7rem] text-charcoal/55 dark:text-ivory/55">{f.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Navigation cards */}
      <section className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="card overflow-hidden">
          <Photo src={RESORT.photos[0]} alt={RESORT.name} className="aspect-[3/1] w-full" />
          <div className="p-5">
            <h2 className="font-serif text-lg font-semibold text-forest dark:text-ivory">Resort Navigation</h2>
            <p className="mt-1 text-sm text-charcoal/65 dark:text-ivory/65">{RESORT.name}, {RESORT.area}</p>
            <a href={mapsDirectionsUrl(RESORT.mapsQuery)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 w-full">
              <Navigation className="h-4 w-4" /> Navigate to resort
            </a>
          </div>
        </div>
        <div className="card overflow-hidden">
          <Photo src="https://images.pexels.com/photos/16837564/pexels-photo-16837564.jpeg?auto=compress&cs=tinysrgb&h=650&w=940" alt="Mysore" className="aspect-[3/1] w-full" />
          <div className="p-5">
            <h2 className="font-serif text-lg font-semibold text-forest dark:text-ivory">Mysore Navigation</h2>
            <p className="mt-1 text-sm text-charcoal/65 dark:text-ivory/65">Home base and start / end point of the journey</p>
            <a href={mapsDirectionsUrl(MYSORE.mapsQuery)} target="_blank" rel="noopener noreferrer" className="btn-primary mt-4 w-full">
              <Navigation className="h-4 w-4" /> Navigate to Mysore
            </a>
          </div>
        </div>
      </section>

      {/* Emergency */}
      <section className="mt-10">
        <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-forest dark:text-ivory">
          <Phone className="h-5 w-5 text-gold-dark" /> Emergency Contacts
        </h2>
        <p className="mt-1 text-xs text-charcoal/55 dark:text-ivory/55">
          Official national and Kerala helplines. Save 112 in every adult's phone before departure.
        </p>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {EMERGENCY_CONTACTS.map((c) => (
            <a
              key={c.number + c.service}
              href={`tel:${c.number}`}
              className="card group flex items-center justify-between gap-3 p-4 transition-shadow hover:shadow-card-hover"
            >
              <div>
                <p className="text-sm font-semibold text-forest dark:text-ivory">{c.service}</p>
                <p className="text-xs text-charcoal/55 dark:text-ivory/55">{c.note}</p>
              </div>
              <span className="font-serif text-lg font-bold text-gold-dark group-hover:underline">{c.number}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Medical */}
      <section className="mt-10">
        <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-forest dark:text-ivory">
          <Hospital className="h-5 w-5 text-gold-dark" /> Nearby Medical Facilities
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {MEDICAL.map((m) => (
            <div key={m.name} className="card p-4">
              <p className="flex items-start gap-2 text-sm font-semibold text-forest dark:text-ivory">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" /> {m.name}
              </p>
              <p className="mt-1 pl-6 text-xs text-charcoal/55 dark:text-ivory/55">{m.note}</p>
            </div>
          ))}
        </div>
        <p className="mt-2 text-[0.7rem] text-charcoal/45 dark:text-ivory/45">
          Facility names are provided for search on Google Maps; hours and services should be confirmed locally. In any
          emergency dial 112 first.
        </p>
      </section>

      {/* Weather */}
      <section className="mt-10">
        <h2 className="flex items-center gap-2 font-serif text-2xl font-semibold text-forest dark:text-ivory">
          <CloudSun className="h-5 w-5 text-gold-dark" /> Weather in Late December
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {WEATHER.map((w) => (
            <div key={w.label} className="card p-5">
              <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-charcoal/50 dark:text-ivory/50">{w.label}</p>
              <p className="mt-1 font-serif text-xl font-bold text-forest dark:text-ivory">{w.value}</p>
              <p className="mt-1 text-xs text-charcoal/55 dark:text-ivory/55">{w.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Reminders + road safety */}
      <section className="mt-10 mb-6 grid gap-4 lg:grid-cols-2">
        <div className="card p-6">
          <h2 className="flex items-center gap-2 font-serif text-xl font-semibold text-forest dark:text-ivory">
            <Compass className="h-5 w-5 text-gold-dark" /> Important Travel Reminders
          </h2>
          <ul className="mt-4 space-y-2.5">
            {REMINDERS.map((r, i) => (
              <li key={i} className="text-sm leading-relaxed text-charcoal/70 dark:text-ivory/70">• {r}</li>
            ))}
          </ul>
        </div>
        <div className="card p-6">
          <h2 className="flex items-center gap-2 font-serif text-xl font-semibold text-forest dark:text-ivory">
            <ShieldCheck className="h-5 w-5 text-gold-dark" /> Road Safety
          </h2>
          <ul className="mt-4 space-y-2.5">
            {[
              'Seat belts for adults, car seats for children — every ride, every time.',
              'The Bandipur–Muthanga stretch is wildlife territory: no honking, no speeding, no stopping.',
              'Hill roads near Meppadi are narrow with blind curves — keep to a safe speed after rain.',
              'Start early each day; driving Kerala hill roads after dark is best avoided with children.',
              'Tempo Traveller luggage: keep the aisle clear and heavier bags below.',
            ].map((r, i) => (
              <li key={i} className="text-sm leading-relaxed text-charcoal/70 dark:text-ivory/70">• {r}</li>
            ))}
          </ul>
        </div>
      </section>
    </PageShell>
  );
}
