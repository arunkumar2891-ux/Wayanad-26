export type Difficulty = 'Easy' | 'Moderate' | 'Strenuous';

export interface Destination {
  id: string;
  name: string;
  shortName: string;
  location: string;
  /** Omitted for places that are not part of the trip plan. */
  day?: 1 | 2 | 3 | 4;
  description: string;
  highlight?: string;
  duration: string;
  bestTime: string;
  difficulty: Difficulty;
  childSuitability: string;
  infantSuitability: 'Suitable' | 'With care' | 'Not suitable' | 'Confirm with operator';
  photos: string[];
  mapsQuery: string;
  safetyNotes: string[];
  activities?: string[];
  /** Set when the group vehicle cannot reach the place itself; `mapsQuery` then targets the drop-off point. */
  access?: AccessInfo;
}

export interface AccessInfo {
  mapsLabel: string;
  legs: { title: string; detail: string }[];
  notes: string[];
}

export const KANDI_BASE = {
  id: 'kandi-base',
  name: '900 Kandi Glass Bridge Offroad Safari',
  role: 'Kalladi jeep boarding point',
  address: 'Kalladi–Thollayiram Estate Road, Vellarimala, Kerala 673577',
  plusCode: 'G46J+4QH',
  coordinates: '11.51031, 76.13194',
  mapsQuery: '900 Kandi Glass Bridge Offroad Safari, G46J+4QH, Kalladi - Thollayiram Estate Road, Vellarimala, Kerala 673577',
};

const KANDI_ACCESS: AccessInfo = {
  mapsLabel: 'Directions to Kalladi jeep base',
  legs: [
    { title: '1. Tempo Traveller', detail: 'The road route ends at the Kalladi jeep base. The Tempo Traveller does not go up to 900 Kandi.' },
    { title: '2. Off-road jeep up', detail: 'Separate jeep transfer from the Kalladi base to 900 Kandi.' },
    { title: '3. Jeep back', detail: 'Return jeep transfer to Kalladi, where the group rejoins the Tempo Traveller.' },
  ],
  notes: [
    'Day-trip jeep booking is offline, at the counter.',
    'Online advance booking is unavailable for day-trippers.',
    'Arrange two private jeeps together for this group.',
    'Expect holiday queues on 1 January.',
    'The rough off-road journey is strongly cautioned against for very young children and infants. Confirm infant participation and safety arrangements directly with the operator.',
    'The infant is not required to go. No published minimum-age ban has been confirmed.',
  ],
};

/**
 * Google Maps links are place-name searches built from each `mapsQuery`, used exactly as written
 * (each query carries its own location context). They are never built from GPS coordinates, and
 * a generated URL does not guarantee that Google resolves it to the intended place.
 */
export function mapsDirectionsUrl(query: string): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`;
}

export function mapsRouteUrl(origin: string, destination: string, waypoints: string[] = []): string {
  const params = [
    'api=1',
    `origin=${encodeURIComponent(origin)}`,
    `destination=${encodeURIComponent(destination)}`,
    'travelmode=driving',
  ];
  if (waypoints.length > 0) params.push(`waypoints=${encodeURIComponent(waypoints.join('|'))}`);
  return `https://www.google.com/maps/dir/?${params.join('&')}`;
}

export const RESORT = {
  name: 'De Spicewoods Resorts',
  area: 'Meppadi, Wayanad, Kerala',
  mapsQuery: 'De Spicewoods Resorts, Kallumala Road, Manivayal, Meppadi, Thrikkaipatta part, Wayanad, Kerala 673577',
  photos: [
    'https://images.pexels.com/photos/12414221/pexels-photo-12414221.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/6150696/pexels-photo-6150696.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ],
};

export const MYSORE = {
  name: 'Mysuru (Starting Point)',
  mapsQuery: 'Mysuru, Karnataka, India',
};

export const POOPOLI = {
  name: 'Poopoli 2027 – Optional New Year Flower Show (Not confirmed)',
  venue: 'Ambalavayal, Wayanad, Kerala',
  mapsQuery: 'RARS Flowershow Park, Regional Agricultural Research Station, Ambalavayal, Wayanad, Kerala 673593',
  website: 'https://poopoli.in/',
  photo:
    'https://images.pexels.com/photos/41387261/pexels-photo-41387261.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  photos: [
    'https://images.pexels.com/photos/41387261/pexels-photo-41387261.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/40971662/pexels-photo-40971662.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    'https://images.pexels.com/photos/29291974/pexels-photo-29291974.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
  ],
};

export const DESTINATIONS: Destination[] = [
  {
    id: 'edakkal-caves',
    name: 'Edakkal Caves',
    shortName: 'Edakkal',
    location: 'Ambalavayal, Wayanad',
    day: 2,
    description:
      'A prehistoric rock shelter famous for its ancient petroglyphs — carvings estimated to be thousands of years old — reached by a scenic but steep hill climb with sweeping views of the Western Ghats.',
    highlight: 'Ancient petroglyphs and mountain scenery',
    duration: 'About 2 hours',
    bestTime: 'Early morning, right at opening',
    difficulty: 'Strenuous',
    childSuitability: 'Not for young children — many steep steps. Split into trekking and childcare groups.',
    infantSuitability: 'Not suitable',
    photos: [
      'https://images.pexels.com/photos/13431339/pexels-photo-13431339.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/36149529/pexels-photo-36149529.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/32491309/pexels-photo-32491309.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    mapsQuery: 'Edakkal Caves, Ambalavayal, Wayanad, Kerala',
    safetyNotes: [
      'Steep climb with numerous steps — moderate fitness needed.',
      'Split the group: trekking adults and family-support adults.',
      'The infant must not undertake the climb.',
    ],
  },
  {
    id: 'phantom-rock',
    name: 'Phantom Rock',
    shortName: 'Phantom Rock',
    location: 'Ambalavayal, Wayanad',
    day: 2,
    description:
      'A distinctive skull-shaped natural rock formation, one of Wayanad\'s most photographed landmarks, surrounded by quiet countryside ideal for a short scenic walk.',
    highlight: 'Unique skull-shaped rock formation',
    duration: '30–45 minutes',
    bestTime: 'Late morning for clear photos',
    difficulty: 'Easy',
    childSuitability: 'Suitable with supervision — open rocky areas.',
    infantSuitability: 'With care',
    photos: [
      'https://images.pexels.com/photos/19586867/pexels-photo-19586867.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/37626177/pexels-photo-37626177.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    mapsQuery: 'Phantom Rock, Ambalavayal, Wayanad, Kerala',
    safetyNotes: ['Keep children away from rock edges.', 'Rocky ground — watch footing.'],
  },
  {
    id: 'karapuzha-dam',
    name: 'Karapuzha Dam & Adventure Park',
    shortName: 'Karapuzha Dam',
    location: 'Vythiri, Wayanad',
    day: 2,
    description:
      'One of the largest earth dams in India, set against the green Ambalavayal hills, with a landscaped garden, reservoir views and a children\'s adventure park alongside.',
    highlight: 'Reservoir views and children\'s play area',
    duration: '1.5–2 hours',
    bestTime: 'Early afternoon',
    difficulty: 'Easy',
    childSuitability: 'Excellent — garden and play activities for children.',
    infantSuitability: 'Suitable',
    photos: [
      'https://images.pexels.com/photos/34645211/pexels-photo-34645211.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/15864232/pexels-photo-15864232.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/35444885/pexels-photo-35444885.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    mapsQuery: 'Karapuzha Dam, Adventure Park & Garden, Kakkavayal - Karapuzha Road, Kalpetta, Wayanad, Kerala',
    safetyNotes: ['Supervise children near the water edge and park equipment.', 'Confirm which adventure activities are operating on the day.'],
    activities: ['Reservoir views', 'Garden walk', 'Children\'s play area', 'Optional adventure activities'],
  },
  {
    id: 'nellarachal',
    name: 'Nellarachal Viewpoint',
    shortName: 'Nellarachal',
    location: 'Nellarachal, Wayanad',
    day: 2,
    description:
      'A tranquil viewpoint over the Karapuzha reservoir — the place to be as the sun drops behind the hills, painting the water gold at sunset.',
    highlight: 'Sunset over the Karapuzha reservoir',
    duration: '1–1.5 hours',
    bestTime: 'Late afternoon into sunset',
    difficulty: 'Easy',
    childSuitability: 'Suitable — open space to move around.',
    infantSuitability: 'Suitable',
    photos: [
      'https://images.pexels.com/photos/2378278/pexels-photo-2378278.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/9434329/pexels-photo-9434329.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    mapsQuery: 'Nellarachal View Point, Nellarachal, Wayanad, Kerala',
    safetyNotes: ['Keep children close near the reservoir bank.'],
  },
  {
    id: 'tea-garden-viewpoint',
    name: 'Tea Garden Viewpoint',
    shortName: 'Tea Gardens',
    location: 'Meppadi, Wayanad',
    day: 3,
    description:
      'Endless manicured waves of tea rolling down the hills near Meppadi — a quick, unforgettable photography stop on the way to the waterfalls.',
    highlight: 'Classic Wayanad tea-estate scenery',
    duration: '20–30 minutes',
    bestTime: 'Morning light, before 9 AM',
    difficulty: 'Easy',
    childSuitability: 'Suitable — roadside stop with care.',
    infantSuitability: 'Suitable',
    photos: [
      'https://images.pexels.com/photos/36695891/pexels-photo-36695891.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/28196334/pexels-photo-28196334.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/34130875/pexels-photo-34130875.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    mapsQuery: 'Tea Plantation View Point, G4RP+2HM, Meppadi - Chooralmala Road, Nellimunda, Wayanad, Kerala 673577',
    safetyNotes: ['Roadside stop — park safely and watch children near the road.'],
  },
  {
    id: 'soochipara-falls',
    name: 'Soochipara Waterfalls',
    shortName: 'Soochipara',
    location: 'Meppadi, Wayanad',
    day: 3,
    description:
      'A three-tiered waterfall plunging into a natural pool amid dense forest. Reaching it involves a trek down forested steps — invigorating for trekkers, not for little ones.',
    highlight: 'Trek through forest to a thundering waterfall',
    duration: '1.5–2 hours',
    bestTime: 'Morning, before the crowds',
    difficulty: 'Strenuous',
    childSuitability: 'Trek is steep and slippery — not suitable for young children.',
    infantSuitability: 'Not suitable',
    photos: [
      'https://images.pexels.com/photos/27728559/pexels-photo-27728559.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/247041/pexels-photo-247041.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/34752233/pexels-photo-34752233.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    mapsQuery: 'Soochipara Falls, Vellarimala, Meppadi, Wayanad, Kerala',
    safetyNotes: [
      'Trekking may be steep and slippery.',
      'Interested adults can trek; others stay with the children and infant.',
      'Check current access restrictions before visiting.',
    ],
    activities: ['Waterfall walk', 'Photography'],
  },
  {
    id: 'attamala',
    name: 'Attamala Viewpoint',
    shortName: 'Attamala',
    location: 'Meppadi, Wayanad',
    description:
      'A vantage point wrapped in tea plantations with layered mountain views — and, if operational on the day, a glass bridge for a thrill above the valley.',
    highlight: 'Tea-estate views and optional glass bridge',
    duration: '45–60 minutes',
    bestTime: 'Early afternoon',
    difficulty: 'Easy',
    childSuitability: 'Suitable — supervise on the bridge if open.',
    infantSuitability: 'Suitable',
    photos: [
      'https://images.pexels.com/photos/39503242/pexels-photo-39503242.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/28243353/pexels-photo-28243353.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    mapsQuery: 'Attamala View Point, Vellarimala, Meppadi, Wayanad, Kerala 673577',
    safetyNotes: ['Glass bridge access depends on daily operation and may have age/height rules.'],
    activities: ['Tea plantation scenery', 'Mountain views', 'Glass bridge (if operational)'],
  },
  {
    id: 'kandi-900',
    name: '900 Kandi Eco Park',
    shortName: '900 Kandi',
    location: 'Meppadi, Wayanad',
    day: 3,
    description:
      'A forest eco-park deep in the hills near Meppadi, reached by an exciting jeep safari, with a famous glass bridge, canopy walks and big mountain views.',
    highlight: 'Jeep safari and glass bridge in the forest',
    duration: '1–1.5 hours',
    bestTime: 'Mid-afternoon',
    difficulty: 'Moderate',
    childSuitability: 'The rough off-road journey is strongly cautioned against for very young children and infants. No published minimum-age ban has been confirmed.',
    infantSuitability: 'Confirm with operator',
    photos: [
      'https://images.pexels.com/photos/15456651/pexels-photo-15456651.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/33848481/pexels-photo-33848481.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/14959139/pexels-photo-14959139.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    mapsQuery: KANDI_BASE.mapsQuery,
    access: KANDI_ACCESS,
    safetyNotes: [
      'The rough off-road journey is strongly cautioned against for very young children and infants. Confirm infant participation and safety arrangements directly with the operator.',
      'Confirm activity availability before entry.',
    ],
    activities: ['Jeep safari', 'Glass bridge', 'Forest views', 'Mountain photography'],
  },
  {
    id: 'pookode-lake',
    name: 'Pookode Lake',
    shortName: 'Pookode Lake',
    location: 'Pookode, Wayanad',
    day: 4,
    description:
      'A serene natural freshwater lake shaped like a boomerang, ringed by forested hills — the perfect relaxed farewell stop with boating and a lakeside walk.',
    highlight: 'Boating on a forest-fringed lake',
    duration: '1–1.5 hours',
    bestTime: 'Morning, right at opening',
    difficulty: 'Easy',
    childSuitability: 'Excellent — boating and open lakeside paths.',
    infantSuitability: 'Suitable',
    photos: [
      'https://images.pexels.com/photos/15955777/pexels-photo-15955777.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/19756208/pexels-photo-19756208.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
      'https://images.pexels.com/photos/19756209/pexels-photo-19756209.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    ],
    mapsQuery: 'Pookode Lake Boating Center, Pookode, Wayanad, Kerala',
    safetyNotes: ['Boating is subject to availability on the day.', 'Life jackets for boating are mandatory — including for children.'],
    activities: ['Boating (subject to availability)', 'Lakeside walking', 'Photography'],
  },
];

export function getDestination(id: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.id === id);
}
