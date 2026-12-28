export interface TimelineItem {
  time: string;
  title: string;
  detail?: string;
}

export interface ItineraryDay {
  day: 1 | 2 | 3 | 4;
  date: string;
  weekday: string;
  title: string;
  photo: string;
  route: string;
  routeQuery: string;
  distance: string;
  driveTime: string;
  departure: string;
  timeline: TimelineItem[];
  notes: string[];
  destinations: string[]; // destination ids
  mapsUrl: string;
}

const DAY1_MAPS =
  'https://www.google.com/maps/dir/Mysuru/Spicewoods+Resort+Meppadi+Wayanad/';

export const ITINERARY: ItineraryDay[] = [
  {
    day: 1,
    date: '30 December 2026',
    weekday: 'Wednesday',
    title: 'The Journey Begins',
    photo:
      'https://images.pexels.com/photos/16837564/pexels-photo-16837564.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    route: 'Mysore → Gundlupet → Bandipur → Muthanga → Sulthan Bathery → Meppadi → Resort',
    routeQuery: 'Mysuru to De Spicewoods Resort Meppadi via Sulthan Bathery',
    distance: '160 km',
    driveTime: '3 hr 24 min (excluding stops)',
    departure: '8:00–8:30 AM from Mysore',
    timeline: [
      { time: '08:00–08:30 AM', title: 'Depart Mysore', detail: 'Start early to beat holiday traffic' },
      { time: '10:00 AM', title: 'Breakfast / rest stop', detail: 'If required, near Gundlupet or Muthanga' },
      { time: '12:00–01:30 PM', title: 'Expected resort arrival' },
      { time: '01:30 PM', title: 'Lunch at the resort' },
      { time: '02:30 PM', title: 'Check-in and rest' },
      { time: '04:00–06:00 PM', title: 'Resort leisure', detail: 'Explore the property, relax with the family' },
      { time: '07:30 PM', title: 'Dinner' },
    ],
    notes: [
      'Avoid travelling through the Bandipur forest stretch during its night traffic restriction.',
      'Keep this day free of sightseeing — the journey itself is the day.',
      'Allow extra time for holiday traffic around New Year week.',
    ],
    destinations: [],
    mapsUrl: DAY1_MAPS,
  },
  {
    day: 2,
    date: '31 December 2026',
    weekday: 'Thursday',
    title: "Heritage, Nature and New Year's Eve",
    photo:
      'https://images.pexels.com/photos/13431339/pexels-photo-13431339.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    route: 'Resort → Edakkal Caves → Phantom Rock → Karapuzha Dam → Nellarachal → Poopoli → Resort',
    routeQuery: 'Edakkal Caves to Phantom Rock to Karapuzha Dam to Nellarachal to Ambalavayal',
    distance: 'Full-day loop (see live ETA on the map)',
    driveTime: 'Short hops between stops',
    departure: '7:45 AM from the resort',
    timeline: [
      { time: '06:30 AM', title: 'Wake up' },
      { time: '07:00 AM', title: 'Breakfast' },
      { time: '07:45 AM', title: 'Leave resort' },
      { time: '08:30–10:30 AM', title: 'Edakkal Caves', detail: 'Steep climb — split into trekking and childcare groups' },
      { time: '10:45–11:30 AM', title: 'Phantom Rock', detail: 'Photos and a short scenic walk' },
      { time: '12:00–01:00 PM', title: 'Lunch', detail: 'Near Ambalavayal' },
      { time: '01:30–03:15 PM', title: 'Karapuzha Dam & Adventure Park', detail: 'Reservoir views, garden, children\'s play area' },
      { time: '03:45–05:15 PM', title: 'Nellarachal Viewpoint', detail: 'Sunset over the Karapuzha reservoir' },
      { time: '05:15 PM onwards', title: "Travel to Poopoli — New Year's Eve festival", detail: 'Return to resort per group energy and event schedule' },
    ],
    notes: [
      'Big day — start early and keep the morning tight.',
      'At Edakkal, split into trekking adults and family-support adults.',
      'The infant should not undertake the Edakkal climb.',
      "Poopoli timings and tickets are unverified — check closer to the date.",
    ],
    destinations: ['edakkal-caves', 'phantom-rock', 'karapuzha-dam', 'nellarachal'],
    mapsUrl: DAY1_MAPS.replace(
      'Mysuru/Spicewoods',
      'Edakkal+Caves/Phantom+Rock+Wayanad/Karapuzha+Dam/Nellarachal/Ambalavayal/Spicewoods'
    ).replace('Mysuru/Spicewoods+Resort+Meppadi+Wayanad/', ''),
  },
  {
    day: 3,
    date: '1 January 2027',
    weekday: 'Friday',
    title: 'Waterfalls, Tea Gardens and Mountain Adventures',
    photo:
      'https://images.pexels.com/photos/27728559/pexels-photo-27728559.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    route: 'Resort → Tea Garden Viewpoint → Soochipara → Attamala → 900 Kandi → Resort',
    routeQuery: 'Tea Garden Viewpoint Meppadi to Soochipara Falls to Attamala to 900 Kandi',
    distance: 'Approx. 67 km',
    driveTime: 'Approx. 2 hr 14 min driving (excluding stops)',
    departure: '8:00 AM from the resort',
    timeline: [
      { time: '07:00 AM', title: 'Wake up' },
      { time: '07:30 AM', title: 'Breakfast' },
      { time: '08:00 AM', title: 'Leave resort' },
      { time: '08:30–09:00 AM', title: 'Tea Garden Viewpoint', detail: 'Quick scenic photography stop' },
      { time: '09:30–11:30 AM', title: 'Soochipara Waterfalls', detail: 'Steep, possibly slippery trek — trekking group only' },
      { time: '12:00–01:00 PM', title: 'Lunch' },
      { time: '01:30–02:30 PM', title: 'Attamala Viewpoint', detail: 'Tea scenery, mountain views, glass bridge if operational' },
      { time: '03:00–04:30 PM', title: '900 Kandi Eco Park', detail: 'Jeep safari, glass bridge, forest views' },
      { time: '05:30–06:00 PM', title: 'Return to resort' },
      { time: '07:30 PM', title: 'Dinner' },
    ],
    notes: [
      'Soochipara trek may be steep and slippery — adults who trek, others stay with children and infant.',
      'Check current access restrictions for Soochipara.',
      'Confirm 900 Kandi age restrictions and activity availability.',
    ],
    destinations: ['tea-garden-viewpoint', 'soochipara-falls', 'attamala', 'kandi-900'],
    mapsUrl:
      'https://www.google.com/maps/dir/Tea+Garden+View+Point+Meppadi/Soochipara+Falls/Attamala+View+Point/900+Kandi+Wayanad/',
  },
  {
    day: 4,
    date: '2 January 2027',
    weekday: 'Saturday',
    title: 'A Relaxed Journey Home',
    photo:
      'https://images.pexels.com/photos/15955777/pexels-photo-15955777.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    route: 'Resort → Pookode Lake → Mysore',
    routeQuery: 'De Spicewoods Resort Meppadi to Pookode Lake to Mysuru',
    distance: '174 km total',
    driveTime: 'Approx. 4 hours excluding breaks',
    departure: '8:00 AM check-out',
    timeline: [
      { time: '07:00 AM', title: 'Breakfast' },
      { time: '08:00 AM', title: 'Check-out and departure' },
      { time: '09:00–10:15 AM', title: 'Pookode Lake (optional)', detail: 'Boating subject to availability, lakeside walk' },
      { time: '10:30 AM', title: 'Depart towards Mysore' },
      { time: '12:30 PM', title: 'Lunch break' },
      { time: '02:30–03:30 PM', title: 'Expected Mysore arrival' },
    ],
    notes: [
      'Pookode Lake is optional — mark it as skipped for an earlier return home.',
      'Boating is subject to availability.',
      'Bandipur night restrictions apply again — be through the forest stretch well before dusk.',
    ],
    destinations: ['pookode-lake'],
    mapsUrl:
      'https://www.google.com/maps/dir/Pookode+Lake+Wayanad/Mysuru/',
  },
];
