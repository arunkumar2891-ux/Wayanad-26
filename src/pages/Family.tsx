import { CheckSquare, Baby, ChevronDown, Footprints, HeartHandshake, ShieldAlert, Users } from 'lucide-react';
import { useState } from 'react';
import { PageShell } from '@/components/Navigation';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { cn } from '@/lib/utils';

const ADULTS = Array.from({ length: 8 }, (_, i) => ({
  id: `adult-${i + 1}`,
  name: `Adult ${i + 1}`,
}));

const CHILDREN = [
  { id: 'child-1', label: 'Child 1', age: '6 years' },
  { id: 'child-2', label: 'Child 2', age: '5 years' },
  { id: 'child-3', label: 'Child 3', age: '3 years' },
  { id: 'child-4', label: 'Child 4', age: '3 months (infant)' },
];

type Assignments = Record<string, 'A' | 'B'>;

const TREK_SPOTS = [
  {
    id: 'edakkal',
    name: 'Edakkal Caves',
    detail: 'Steep climb with numerous steps. The infant must not undertake this climb.',
  },
  {
    id: 'soochipara',
    name: 'Soochipara Waterfalls',
    detail: 'Trek may be steep and slippery. Confirm current access restrictions before the trek.',
  },
];

export function FamilyPage() {
  const [assignments, setAssignments] = useLocalStorage<Assignments>('trek-assignments', {});
  const [openSpot, setOpenSpot] = useState<string | null>('edakkal');

  const assign = (spot: string, adult: string, group: 'A' | 'B') =>
    setAssignments((prev) => ({ ...prev, [`${spot}:${adult}`]: group }));

  return (
    <PageShell>
      <div className="py-4">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">
          <Users className="h-4 w-4" /> Who's Who
        </p>
        <h1 className="section-title mt-1">Our Family Adventure Groups</h1>
        <p className="mt-1 text-sm text-charcoal/60 dark:text-ivory/60">
          12 travellers, 4 families — and a plan for who treks and who holds the fort.
        </p>
      </div>

      {/* Group overview */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[
          { icon: Users, value: '4', label: 'Families' },
          { icon: Users, value: '8', label: 'Adults' },
          { icon: HeartHandshake, value: '4', label: 'Children' },
          { icon: Baby, value: '1', label: 'Infant (3 months)' },
        ].map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="card p-4 text-center sm:p-5">
              <Icon className="mx-auto h-5 w-5 text-gold-dark" />
              <p className="mt-2 font-serif text-3xl font-bold text-forest dark:text-ivory">{s.value}</p>
              <p className="text-xs font-medium uppercase tracking-wider text-charcoal/55 dark:text-ivory/55">{s.label}</p>
            </div>
          );
        })}
      </div>

      {/* Children */}
      <section className="mt-10">
        <h2 className="font-serif text-2xl font-semibold text-forest dark:text-ivory">The Junior Explorers</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {CHILDREN.map((c) => (
            <div key={c.id} className="card p-4">
              <Baby className="h-5 w-5 text-gold-dark" />
              <p className="mt-2 font-serif text-base font-semibold text-forest dark:text-ivory">{c.label}</p>
              <p className="text-xs text-charcoal/55 dark:text-ivory/55">{c.age}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Trekking coordination */}
      <section className="mt-12">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-forest dark:text-ivory">Trekking Coordination</h2>
            <p className="mt-1 text-sm text-charcoal/60 dark:text-ivory/60">
              For Edakkal and Soochipara the group splits in two. Assign each adult to a group — choices save on this device.
            </p>
          </div>
          <CheckSquare className="hidden h-8 w-8 shrink-0 text-gold-dark sm:block" />
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="card p-5">
            <p className="flex items-center gap-2 font-serif text-base font-semibold text-forest dark:text-ivory">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-forest text-ivory"><Footprints className="h-4 w-4" /></span>
              Group A — Trekking Adults
            </p>
            <p className="mt-1.5 text-xs text-charcoal/60 dark:text-ivory/60">
              Taking on the climb or waterfall trek.
            </p>
          </div>
          <div className="card p-5">
            <p className="flex items-center gap-2 font-serif text-base font-semibold text-forest dark:text-ivory">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-forest-950"><HeartHandshake className="h-4 w-4" /></span>
              Group B — Family Support
            </p>
            <p className="mt-1.5 text-xs text-charcoal/60 dark:text-ivory/60">
              Staying with the younger children and the infant.
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {TREK_SPOTS.map((spot) => {
            const open = openSpot === spot.id;
            const aCount = ADULTS.filter((a) => assignments[`${spot.id}:${a.id}`] === 'A').length;
            const bCount = ADULTS.filter((a) => assignments[`${spot.id}:${a.id}`] === 'B').length;
            return (
              <div key={spot.id} className="card overflow-hidden">
                <button
                  onClick={() => setOpenSpot(open ? null : spot.id)}
                  className="flex w-full items-center justify-between gap-3 p-5 text-left"
                  aria-expanded={open}
                >
                  <div>
                    <p className="font-serif text-lg font-semibold text-forest dark:text-ivory">{spot.name}</p>
                    <p className="mt-0.5 text-xs text-charcoal/55 dark:text-ivory/55">
                      Group A: {aCount} · Group B: {bCount}
                    </p>
                  </div>
                  <ChevronDown className={cn('h-5 w-5 text-forest transition-transform dark:text-ivory', open && 'rotate-180')} />
                </button>

                {open && (
                  <div className="border-t border-forest/10 p-5 dark:border-white/10">
                    <p className="mb-4 flex items-start gap-2 rounded-lg border border-gold/40 bg-gold/10 p-3 text-xs leading-relaxed text-charcoal/75 dark:text-ivory/75">
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
                      {spot.detail} Never leave children unattended. The infant should not be taken on strenuous or slippery waterfall trails.
                    </p>

                    <div className="grid gap-2 sm:grid-cols-2">
                      {ADULTS.map((adult) => {
                        const current = assignments[`${spot.id}:${adult.id}`];
                        return (
                          <div key={adult.id} className="flex items-center justify-between gap-2 rounded-xl border border-forest/10 p-3 dark:border-white/10">
                            <span className="text-sm font-medium text-charcoal/80 dark:text-ivory/80">{adult.name}</span>
                            <span className="flex overflow-hidden rounded-full border border-forest/20 dark:border-white/20">
                              {(['A', 'B'] as const).map((g) => (
                                <button
                                  key={g}
                                  onClick={() => assign(spot.id, adult.id, g)}
                                  className={cn(
                                    'px-3 py-1 text-xs font-semibold transition-colors',
                                    current === g
                                      ? g === 'A'
                                        ? 'bg-forest text-ivory'
                                        : 'bg-gold text-forest-950'
                                      : 'text-charcoal/50 hover:bg-forest/5 dark:text-ivory/50 dark:hover:bg-white/10'
                                  )}
                                  aria-pressed={current === g}
                                >
                                  {g === 'A' ? 'Trek' : 'Support'}
                                </button>
                              ))}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="card mt-4 p-5">
          <p className="font-serif text-lg font-semibold text-forest dark:text-ivory">900 Kandi jeep excursion — 1 January</p>
          <p className="mt-0.5 text-xs text-charcoal/55 dark:text-ivory/55">
            Separate from the Soochipara trek. The Tempo Traveller stops at the Kalladi jeep base.
          </p>
          <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-charcoal/75 dark:text-ivory/75">
            <li>• The onward and return journeys use separate off-road jeeps.</li>
            <li>• Two private jeeps are needed for 8 adults and 4 children (including the infant).</li>
            <li>• Day-trip jeep booking is offline, at the counter. Online advance booking is unavailable. Expect queues on 1 January.</li>
            <li>• Confirm infant participation and safety arrangements directly with the operator.</li>
          </ul>
          <p className="mt-3 flex items-start gap-2 rounded-lg border border-gold/40 bg-gold/10 p-3 text-xs leading-relaxed text-charcoal/75 dark:text-ivory/75">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
            The rough off-road journey is strongly cautioned against for very young children and infants. The infant is not
            required to go, and nobody has to join the jeep excursion. Decide who goes after speaking to the operator.
          </p>
        </div>
      </section>
    </PageShell>
  );
}
