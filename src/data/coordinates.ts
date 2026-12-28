import { DESTINATIONS, POOPOLI, RESORT, MYSORE } from './destinations';

/**
 * Approximate map-pin coordinates for positioning markers on the Leaflet map.
 * These are ONLY for the in-app map display. Navigation always uses the
 * verified place-name Google Maps links (mapsNavUrl / mapsDirectionsUrl).
 */
export const RESORT_COORD: [number, number] = [11.2456, 76.0846]; // Meppadi area
export const MYSORE_COORD: [number, number] = [12.2958, 76.6394];

export const POOPOLI_COORD: [number, number] = [11.5895, 76.2085]; // Ambalavayal area

export const DAY_COLORS: Record<1 | 2 | 3 | 4, string> = {
  1: '#D8A65A',
  2: '#47765A',
  3: '#8A9A5B',
  4: '#BCA578',
};

export const MARKERS: {
  id: string;
  name: string;
  day: 1 | 2 | 3 | 4;
  coord: [number, number];
  kind: 'resort' | 'start' | 'attraction' | 'event';
}[] = [
  { id: 'mysore', name: MYSORE.name, day: 1, coord: MYSORE_COORD, kind: 'start' },
  { id: 'resort', name: RESORT.name, day: 1, coord: RESORT_COORD, kind: 'resort' },
  ...DESTINATIONS.map((d) => {
    const coords: Record<string, [number, number]> = {
      'edakkal-caves': [11.5831, 76.2279],
      'phantom-rock': [11.5988, 76.2397],
      'karapuzha-dam': [11.6328, 76.1224],
      nellarachal: [11.6109, 76.1455],
      'tea-garden-viewpoint': [11.2295, 76.0617],
      'soochipara-falls': [11.2345, 76.0462],
      attamala: [11.2153, 76.0353],
      'kandi-900': [11.2465, 76.0283],
      'pookode-lake': [11.2952, 75.9902],
    };
    return {
      id: d.id,
      name: d.name,
      day: d.day,
      coord: coords[d.id] ?? RESORT_COORD,
      kind: 'attraction' as const,
    };
  }),
  { id: 'poopoli', name: POOPOLI.name, day: 2, coord: POOPOLI_COORD, kind: 'event' },
];
