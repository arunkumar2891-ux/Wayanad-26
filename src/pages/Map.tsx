import { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Navigation, Clock, TriangleAlert, Info, MapPin } from 'lucide-react';
import { MARKERS, DAY_COLORS, RESORT_COORD, ROUTE_LINES, routePositions } from '@/data/coordinates';
import { DESTINATIONS, KANDI_BASE, RESORT, POOPOLI, MYSORE, mapsDirectionsUrl } from '@/data/destinations';
import { ITINERARY } from '@/data/itinerary';
import { Photo } from '@/components/Shared';
import { PageShell } from '@/components/Navigation';
import { cn } from '@/lib/utils';

function markerIcon(color: string, kind: string) {
  const glyph = kind === 'resort' ? '★' : kind === 'event' ? '✦' : kind === 'start' ? '⌂' : kind === 'transfer' ? '⇄' : '●';
  return L.divIcon({
    className: '',
    html: `<div style="display:flex;align-items:center;justify-content:center;width:44px;height:44px;cursor:pointer"><div style="display:flex;align-items:center;justify-content:center;width:30px;height:30px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:${color};border:2px solid #F5F0E6;box-shadow:0 2px 6px rgba(0,0,0,.35)"><span style="transform:rotate(45deg);color:#183D32;font-size:12px;font-weight:700">${glyph}</span></div></div>`,
    iconSize: [44, 44],
    iconAnchor: [22, 37],
    popupAnchor: [0, -37],
  });
}

function FitBounds({ coords }: { coords: [number, number][] }) {
  const map = useMap();
  useEffect(() => {
    if (coords.length > 1) {
      map.fitBounds(L.latLngBounds(coords).pad(0.18));
    } else if (coords.length === 1) {
      map.setView(coords[0], 13);
    }
  }, [coords, map]);
  return null;
}

const ROUTES = ROUTE_LINES.map((r) => ({ ...r, positions: routePositions(r.stops) }));

const DAY4_LINKS = ITINERARY.find((d) => d.day === 4)?.mapsLinks ?? [];

function MapPopupContent({ id }: { id: string }) {
  if (id === 'resort') {
    return (
      <div className="space-y-2">
        <Photo src={RESORT.photos[0]} alt={RESORT.name} className="h-28 w-full rounded-lg" />
        <p className="font-serif text-sm font-bold text-forest">★ {RESORT.name}</p>
        <p className="text-xs text-charcoal/70">{RESORT.area} — home base for the whole trip.</p>
        <a href={mapsDirectionsUrl(RESORT.mapsQuery)} target="_blank" rel="noopener noreferrer" className="btn-primary w-full px-3 py-2 text-xs">
          <Navigation className="h-3.5 w-3.5" /> Navigate
        </a>
      </div>
    );
  }
  if (id === 'poopoli') {
    return (
      <div className="space-y-2">
        <Photo src={POOPOLI.photo} alt={POOPOLI.name} className="h-28 w-full rounded-lg" />
        <p className="font-serif text-sm font-bold text-forest">✦ {POOPOLI.name}</p>
        <p className="text-xs text-charcoal/70">Optional New Year's Eve plan — not confirmed. Flower festival at {POOPOLI.venue}, 31 December 2026.</p>
        <p className="rounded-md bg-gold/15 px-2 py-1 text-[0.65rem] font-semibold text-gold-dark">OPTIONAL — NOT CONFIRMED · timings & tickets unverified — check poopoli.in</p>
        <a href={mapsDirectionsUrl(POOPOLI.mapsQuery)} target="_blank" rel="noopener noreferrer" className="btn-primary w-full px-3 py-2 text-xs">
          <Navigation className="h-3.5 w-3.5" /> Navigate
        </a>
      </div>
    );
  }
  if (id === 'mysore') {
    return (
      <div className="space-y-2">
        <p className="font-serif text-sm font-bold text-forest">⌂ {MYSORE.name}</p>
        <p className="text-xs text-charcoal/70">Day 1 departure point — 8:00 AM, 30 December 2026.</p>
        <a href={mapsDirectionsUrl(MYSORE.mapsQuery)} target="_blank" rel="noopener noreferrer" className="btn-primary w-full px-3 py-2 text-xs">
          <Navigation className="h-3.5 w-3.5" /> Navigate
        </a>
      </div>
    );
  }
  if (id === KANDI_BASE.id) {
    return (
      <div className="space-y-2">
        <p className="font-serif text-sm font-bold text-forest">⇄ {KANDI_BASE.name}</p>
        <p className="text-xs text-charcoal/70">
          {KANDI_BASE.role}: the Tempo Traveller stops here; a separate off-road jeep goes to 900 Kandi and back.
        </p>
        <ul className="space-y-1 text-[0.65rem] text-charcoal/60">
          <li>• Separate off-road jeeps each way. Two private jeeps are needed for 8 adults and 4 children (including the infant).</li>
          <li>• Booked offline at the counter; no online advance booking. Expect queues on 1 January.</li>
          <li>• The rough off-road journey is strongly cautioned against for very young children and infants. Confirm infant participation and safety arrangements directly with the operator. The infant is not required to go.</li>
        </ul>
        <a href={mapsDirectionsUrl(KANDI_BASE.mapsQuery)} target="_blank" rel="noopener noreferrer" className="btn-primary w-full px-3 py-2 text-xs">
          <Navigation className="h-3.5 w-3.5" /> Navigate
        </a>
        <p className="text-[0.65rem] text-charcoal/60">
          {KANDI_BASE.address}. Plus Code {KANDI_BASE.plusCode} ({KANDI_BASE.coordinates}).
        </p>
      </div>
    );
  }
  const dest = DESTINATIONS.find((d) => d.id === id);
  if (!dest) return null;
  return (
    <div className="space-y-2">
      <Photo src={dest.photos[0]} alt={dest.name} className="h-28 w-full rounded-lg" />
      <p className="font-serif text-sm font-bold text-forest">{dest.name}</p>
      <p className="text-xs text-charcoal/70">{dest.description}</p>
      <p className="flex items-center gap-1 text-[0.7rem] font-medium text-gold-dark">
        <Clock className="h-3 w-3" /> {dest.duration} · {dest.difficulty}
      </p>
      {dest.safetyNotes.length > 0 && (
        <p className="flex gap-1 text-[0.65rem] text-charcoal/60">
          <TriangleAlert className="mt-0.5 h-3 w-3 shrink-0 text-gold-dark" /> {dest.safetyNotes[0]}
        </p>
      )}
      <a href={mapsDirectionsUrl(dest.mapsQuery)} target="_blank" rel="noopener noreferrer" className="btn-primary w-full px-3 py-2 text-xs">
        <Navigation className="h-3.5 w-3.5" /> {dest.access?.mapsLabel ?? 'Navigate'}
      </a>
    </div>
  );
}

type Filter = 0 | 1 | 2 | 3 | 4; // 0 = all days

export function MapPage() {
  const [filter, setFilter] = useState<Filter>(0);

  const visibleMarkers = useMemo(
    () =>
      MARKERS.filter((m) => {
        if (filter === 0 || m.day === filter) return true;
        if (m.id === 'resort' && (filter === 2 || filter === 3 || filter === 4)) return true;
        if (m.id === 'mysore' && filter === 4) return true;
        return false;
      }),
    [filter]
  );

  const bounds = useMemo<[number, number][]>(
    () => visibleMarkers.map((m) => m.coord),
    [visibleMarkers]
  );

  return (
    <PageShell wide>
      <div className="py-4">
        <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] text-gold-dark">
          <MapPin className="h-4 w-4" /> Every stop, one map
        </p>
        <h1 className="section-title mt-1">Interactive Travel Map</h1>
        <p className="mt-1 text-sm text-charcoal/60 dark:text-ivory/60">
          Filter by day, tap a marker for details, and navigate straight from the popup.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 no-print">
        {([0, 1, 2, 3, 4] as Filter[]).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              'rounded-full border px-4 py-2 text-xs font-semibold transition-colors',
              filter === f
                ? 'border-forest bg-forest text-ivory dark:border-gold dark:bg-gold dark:text-forest-950'
                : 'border-forest/20 text-charcoal/70 hover:border-forest dark:border-white/20 dark:text-ivory/70'
            )}
          >
            {f === 0 ? 'ALL DAYS' : `DAY ${f}`}
            {f !== 0 && (
              <span
                className="ml-2 inline-block h-2 w-2 rounded-full align-middle"
                style={{ background: DAY_COLORS[f as 1 | 2 | 3 | 4] }}
              />
            )}
          </button>
        ))}
      </div>

      {(filter === 0 || filter === 4) && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-gold/40 bg-gold/10 p-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
          <div className="text-xs leading-relaxed text-charcoal/75 dark:text-ivory/75">
            <p>
              Day 4 has two routes. Solid line, Option A: De Spicewoods Resorts → Pookode Lake → Mysuru, only if the
              group chooses to visit Pookode Lake. Dashed line, Option B: skip Pookode Lake and travel directly from De
              Spicewoods Resorts to Mysuru.
            </p>
            <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1">
              {DAY4_LINKS.map((l) => (
                <a
                  key={l.url}
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-forest underline hover:text-gold-dark dark:text-gold"
                >
                  {l.label}
                </a>
              ))}
            </p>
          </div>
        </div>
      )}

      {(filter === 0 || filter === 3) && (
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-gold/40 bg-gold/10 p-4">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
          <p className="text-xs leading-relaxed text-charcoal/75 dark:text-ivory/75">
            Day 3: the solid line is the Tempo Traveller route, which goes to the Kalladi jeep base (⇄), not up to 900
            Kandi. The dotted line is the separate off-road jeep transfer to 900 Kandi and back to Kalladi. Lines are
            schematic, not the road itself.
          </p>
        </div>
      )}

      <div className="mt-4 overflow-hidden rounded-2xl shadow-card">
        <MapContainer
          center={RESORT_COORD}
          zoom={9}
          scrollWheelZoom={false}
          style={{ height: '70vh', minHeight: 420 }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <FitBounds coords={bounds} />
          {ROUTES.filter((r) => filter === 0 || r.day === filter).map((r) => (
            <Polyline
              key={r.id}
              positions={r.positions}
              pathOptions={{
                color: DAY_COLORS[r.day],
                weight: filter === 0 ? 3 : 4,
                opacity: filter === 0 ? 0.45 : 0.75,
                dashArray: r.jeep ? '2 8' : r.alternate ? '8 8' : undefined,
              }}
            />
          ))}
          {visibleMarkers.map((m) => (
            <Marker key={m.id} position={m.coord} icon={markerIcon(DAY_COLORS[m.day], m.kind)}>
              <Popup maxWidth={240} maxHeight={m.id === KANDI_BASE.id ? 380 : 260} autoPanPaddingTopLeft={[56, 16]} autoPanPaddingBottomRight={[16, 96]}>
                <div style={{ width: '100%' }}>
                  <MapPopupContent id={m.id} />
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-gold/40 bg-gold/10 p-4">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark" />
        <p className="text-xs leading-relaxed text-charcoal/75 dark:text-ivory/75">
          Marker positions are approximate for map display only, not for navigation. Route distance and ETA may change
          according to live traffic and road conditions — always confirm with Google Maps before setting out.
          Navigation buttons open Google Maps searches by place name, so check that the destination Google shows is the
          right place before you set off.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 no-print">
        {([1, 2, 3, 4] as const).map((d) => (
          <div key={d} className="flex items-center gap-2 rounded-xl bg-forest/5 px-3 py-2.5 dark:bg-white/5">
            <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: DAY_COLORS[d] }} />
            <span className="text-xs font-medium text-charcoal/70 dark:text-ivory/70">
              Day {d} stops
            </span>
          </div>
        ))}
      </div>
    </PageShell>
  );
}
