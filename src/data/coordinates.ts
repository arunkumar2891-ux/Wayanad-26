import { DESTINATIONS, KANDI_BASE, POOPOLI, RESORT, MYSORE } from './destinations';

/**
 * Map-pin coordinates for the in-app Leaflet map. They are ONLY for map display, are approximate,
 * and are never used for navigation: Google Maps links are place-name searches (see destinations.ts).
 *
 * This file is the single source of truth. Markers and route lines both read from PLACE_COORDS, and
 * routes are defined as ordered lists of place ids (ROUTE_LINES), so a pin and its route point can
 * never drift apart. A place with no coordinate is omitted (with a development warning), never
 * silently moved to the resort.
 *
 * Confidence: high = two or more consistent references within about 50 m; medium = one listing or
 * feature, or references within about 150 m; low = uncertain, see the note.
 */
export type LatLng = [number, number];
export type Confidence = 'high' | 'medium' | 'low';

export interface PlaceCoord {
  coord: LatLng;
  confidence: Confidence;
  source: string;
}

export const PLACE_COORDS: Record<string, PlaceCoord> = {
  mysore: {
    coord: [12.2958, 76.6394],
    confidence: 'medium',
    source: 'Unchanged. City-level pin for the Mysuru starting point, not a street address.',
  },
  resort: {
    coord: [11.580278, 76.115666],
    confidence: 'low',
    source:
      'Place listing for "Spicewoods", Kallumala Road, Manivayal 673577 (exa.ai/library/place/l2zdpmqv665). ' +
      'Consistent with OpenStreetMap: Manivayal library about 450 m south, Manivayal-Kallumala stream about 325 m away, ' +
      'reverse lookup gives Kappamkolly, Vythiri, postcode 673577. Not verified as the building or entrance. ' +
      'The previous pin (11.2456, 76.0846) reverse-geocodes to Kalariparam, Malappuram district, about 37 km away.',
  },
  'edakkal-caves': {
    coord: [11.62668, 76.23548],
    confidence: 'high',
    source:
      'OpenStreetMap cave entrance (mapcarta.com/39705982, plus code 7J3RJ6GP+M5). Google-style listing 11.626841, 76.234269 ' +
      'and Wikivoyage 11.6258, 76.2356 agree within about 150 m. This is the cave; visitors park at the base and walk about 1 km.',
  },
  'phantom-rock': {
    coord: [11.63663, 76.20461],
    confidence: 'high',
    source:
      'Wikipedia/Wikidata 11.636634, 76.204608 and the Google-style listing 11.636545, 76.204627 (plus code J6P3+JV6) agree within 10 m.',
  },
  'karapuzha-dam': {
    coord: [11.61829, 76.16783],
    confidence: 'medium',
    source:
      'Listing for "Karapuzha Dam, Adventure Park & Garden", Kakkavayal - Karapuzha Road (park entrance area). ' +
      'The dam wall in OpenStreetMap is about 0.6 km east (11.6181, 76.1740).',
  },
  nellarachal: {
    coord: [11.60094, 76.17819],
    confidence: 'high',
    source:
      'OpenStreetMap "Nellarachal View Point" node 14243888601 (plus code 7J3RJ52H+97). Google-style listing ' +
      '11.601145, 76.177143 is about 115 m away.',
  },
  'tea-garden-viewpoint': {
    coord: [11.540088, 76.136422],
    confidence: 'medium',
    source:
      'Decoded centre of Plus Code G4RP+2HM (7J3RG4RP+2HM), supplied by the user. A listing with the same Plus Code is 11 m away.',
  },
  // Approximate map-display coordinate based on OpenStreetMap references. Not for navigation.
  'soochipara-falls': {
    coord: [11.50818, 76.15761],
    confidence: 'low',
    source:
      'Kept as supplied. Wikipedia (11.51222, 76.16306) and a listing (11.511536, 76.163786) place the falls themselves ' +
      'about 0.75 km north-east, so this pin may represent the access point rather than the falls.',
  },
  'kandi-900': {
    coord: [11.50203, 76.11041],
    confidence: 'medium',
    source:
      'Listing for "900 kandi eco park" (Kalladi, Meppadi). The glass-bridge listing (plus code G436+39, 11.502688, 76.110937) ' +
      'is about 90 m away. Reached by jeep from the Kalladi base (kandi-base).',
  },
  'kandi-base': {
    coord: [11.51031, 76.13194],
    confidence: 'high',
    source:
      'Jeep boarding point supplied by the user (plus code G46J+4QH). The Google Maps listing for it is within 5 m.',
  },
  // Approximate map-display coordinate based on OpenStreetMap references. Not for navigation.
  'pookode-lake': {
    coord: [11.54029, 76.02718],
    confidence: 'medium',
    source:
      'Kept as supplied. Google-style listing (11.540677, 76.027079) and the boating-area gauge (11.540831, 76.027299) are within about 60 m; ' +
      'the lake centre in Wikipedia is about 220 m north.',
  },
  poopoli: {
    coord: [11.61579, 76.21424],
    confidence: 'medium',
    source:
      'RARS Ambalavayal, venue of Poopoli 2027 per The Hindu (27 Dec 2026): listing 11.61579, 76.214236, Wikimapia 11°36\'54"N 76°12\'46"E. ' +
      'The previous pin (11.5895, 76.2085) was about 3 km south-west.',
  },
};

export const RESORT_COORD: LatLng = PLACE_COORDS.resort.coord;

export const DAY_COLORS: Record<1 | 2 | 3 | 4, string> = {
  1: '#D8A65A',
  2: '#47765A',
  3: '#8A9A5B',
  4: '#BCA578',
};

export function getCoord(id: string): LatLng | undefined {
  const place = PLACE_COORDS[id];
  if (!place && import.meta.env.DEV) {
    console.warn(`[map] No coordinate defined for "${id}"; it is omitted from the map.`);
  }
  return place?.coord;
}

export interface MapMarker {
  id: string;
  name: string;
  day: 1 | 2 | 3 | 4;
  coord: LatLng;
  kind: 'resort' | 'start' | 'attraction' | 'event' | 'transfer';
}

const MARKER_DEFS: Omit<MapMarker, 'coord'>[] = [
  { id: 'mysore', name: MYSORE.name, day: 1, kind: 'start' },
  { id: 'resort', name: RESORT.name, day: 1, kind: 'resort' },
  ...DESTINATIONS.flatMap((d) => (d.day ? [{ id: d.id, name: d.name, day: d.day, kind: 'attraction' as const }] : [])),
  { id: 'poopoli', name: POOPOLI.name, day: 2, kind: 'event' },
  { id: KANDI_BASE.id, name: KANDI_BASE.name, day: 3, kind: 'transfer' },
];

export const MARKERS: MapMarker[] = MARKER_DEFS.flatMap((def) => {
  const coord = getCoord(def.id);
  return coord ? [{ ...def, coord }] : [];
});

export interface RouteLine {
  id: string;
  day: 1 | 2 | 3 | 4;
  label: string;
  /** Drawn dashed so it is distinct from the day's main route. */
  alternate?: boolean;
  /** Off-road jeep transfer, not part of the group vehicle's road route. Drawn dotted. */
  jeep?: boolean;
  /** Ordered place ids. Poopoli is deliberately not part of any timed route. */
  stops: string[];
}

export const ROUTE_LINES: RouteLine[] = [
  { id: 'day1', day: 1, label: 'Mysuru → De Spicewoods Resorts', stops: ['mysore', 'resort'] },
  {
    id: 'day2',
    day: 2,
    label: 'De Spicewoods Resorts → Edakkal Caves → Phantom Rock → Karapuzha Dam → Nellarachal Viewpoint → De Spicewoods Resorts',
    stops: ['resort', 'edakkal-caves', 'phantom-rock', 'karapuzha-dam', 'nellarachal', 'resort'],
  },
  {
    id: 'day3',
    day: 3,
    label: 'Tempo Traveller: De Spicewoods Resorts → Tea Garden Viewpoint → Soochipara Falls → Kalladi jeep base → De Spicewoods Resorts',
    stops: ['resort', 'tea-garden-viewpoint', 'soochipara-falls', 'kandi-base', 'resort'],
  },
  {
    id: 'day3-jeep',
    day: 3,
    label: 'Off-road jeep: Kalladi jeep base → 900 Kandi → Kalladi jeep base',
    jeep: true,
    stops: ['kandi-base', 'kandi-900', 'kandi-base'],
  },
  {
    id: 'day4-pookode',
    day: 4,
    label: 'Option A — via Pookode Lake (optional)',
    stops: ['resort', 'pookode-lake', 'mysore'],
  },
  {
    id: 'day4-direct',
    day: 4,
    label: 'Option B — skip Pookode, direct to Mysuru',
    alternate: true,
    stops: ['resort', 'mysore'],
  },
];

export function routePositions(stops: string[]): LatLng[] {
  return stops.flatMap((id) => {
    const coord = getCoord(id);
    return coord ? [coord] : [];
  });
}
