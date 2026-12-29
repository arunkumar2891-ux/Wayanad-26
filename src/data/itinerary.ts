import { MYSORE, RESORT, getDestination, mapsRouteUrl } from './destinations';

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
  distance: string;
  driveTime: string;
  departure: string;
  timeline: TimelineItem[];
  notes: string[];
  destinations: string[]; // destination ids
  mapsLinks: { label: string; url: string }[];
}

function stopQuery(id: string): string {
  const dest = getDestination(id);
  if (!dest) throw new Error(`Unknown destination id: ${id}`);
  return dest.mapsQuery;
}

const ROUTE_LABEL = 'Google Maps route';

export const ITINERARY: ItineraryDay[] = [
  {
    day: 1,
    date: '30 December 2026',
    weekday: 'Wednesday',
    title: 'The Journey Begins',
    photo:
      'https://images.pexels.com/photos/16837564/pexels-photo-16837564.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    route: 'Mysore → Gundlupet → Bandipur → Muthanga → Sulthan Bathery → Meppadi → Resort',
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
    mapsLinks: [{ label: ROUTE_LABEL, url: mapsRouteUrl(MYSORE.mapsQuery, RESORT.mapsQuery) }],
  },
  {
    day: 2,
    date: '31 December 2026',
    weekday: 'Thursday',
    title: "Heritage, Nature and an Optional New Year's Eve",
    photo:
      'https://images.pexels.com/photos/13431339/pexels-photo-13431339.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    route: 'Resort → Edakkal Caves → Phantom Rock → Karapuzha Dam → Nellarachal → Resort',
    distance: 'Full-day loop (see live ETA on the map)',
    driveTime: 'Google Maps estimates for each leg are in the timeline',
    departure: '7:30 AM from the resort; back by 6:50 PM (planning target), 7:00 PM at the latest',
    timeline: [
      { time: '06:15 AM', title: 'Wake up' },
      { time: '06:45 AM', title: 'Breakfast' },
      { time: '07:30 AM', title: 'Depart De Spicewoods Resorts', detail: 'Moved 15 minutes earlier than before.' },
      { time: '08:20–08:35 AM', title: 'Arrive Edakkal Caves', detail: 'Google Maps estimate 50–65 minutes from the resort; 8:35 AM is the worst case. Confirm the Edakkal opening time before travel.' },
      { time: '08:35–10:35 AM', title: 'Edakkal Caves', detail: 'Visit about 2 hours, unchanged. Steep climb — split into trekking and childcare groups' },
      { time: '10:35–10:55 AM', title: 'Drive to Phantom Rock', detail: 'Google Maps estimate 18 minutes, plus a short allowance.' },
      { time: '10:55–11:40 AM', title: 'Phantom Rock', detail: 'Visit about 45 minutes, unchanged. Photos and a short scenic walk' },
      { time: '11:40 AM–12:00 PM', title: 'Drive towards lunch near Ambalavayal', detail: 'Travel allowance — an estimate, not a verified drive time.' },
      { time: '12:00–01:00 PM', title: 'Lunch', detail: 'Near Ambalavayal' },
      { time: '01:00–01:30 PM', title: 'Drive to Karapuzha Dam', detail: 'Travel allowance. Google Maps estimates 22 minutes from Phantom Rock; the lunch stop is not fixed, so this leg is not verified.' },
      { time: '01:30–03:15 PM', title: 'Karapuzha Dam & Adventure Park', detail: 'Visit about 1 hour 45 minutes, unchanged. Reservoir views, garden, children\'s play area' },
      { time: '03:15–04:30 PM', title: 'Contingency / spare time', detail: 'A buffer for delays, not an additional sightseeing stop. Use it only if the day has slipped, or as rest.' },
      { time: '04:30–05:00 PM', title: 'Drive to Nellarachal', detail: 'Google Maps estimate 30 minutes.' },
      { time: '05:00–06:10 PM', title: 'Nellarachal Viewpoint', detail: 'Visit 70 minutes, reduced from 75. Golden hour and the sun low over the reservoir. 6:10 PM is the mandatory latest departure. Sunset is approximately 6:13 PM, calculated for Wayanad rather than taken from a published table.' },
      { time: '06:10–06:50 PM', title: 'Return to resort', detail: 'Planning target based on a 40-minute Google Maps estimate, not a guarantee. Dusk on hill roads, with the infant on board.' },
      { time: '07:00 PM', title: 'Absolute return deadline', detail: 'Confirmed family deadline: back at the resort by 7:00 PM at the latest. Poopoli is not part of this timed plan.' },
    ],
    notes: [
      'Big day — start early and keep the morning tight.',
      'The resort departure moved 15 minutes earlier, to 7:30 AM.',
      'Edakkal, Phantom Rock and Karapuzha visit durations are unchanged. Nellarachal is reduced from 75 to 70 minutes.',
      'The 3:15–4:30 PM period is a contingency buffer, not an additional sightseeing stop.',
      '6:10 PM is the mandatory latest departure from Nellarachal.',
      'The 6:50 PM return is a planning target based on a 40-minute Google Maps estimate, not a guarantee. The 7:00 PM deadline is absolute.',
      'The final moments of sunset (approximately 6:13 PM) may be missed to protect the return deadline.',
      'If road conditions or delays threaten the return deadline, leave Nellarachal earlier.',
      'Edakkal opening time must be confirmed before travel.',
      'At Edakkal, split into trekking adults and family-support adults.',
      'The infant should not undertake the Edakkal climb.',
      'Drive legs are Google Maps estimates for typical conditions or travel allowances, not guaranteed times; allow for holiday traffic.',
      "Poopoli stays optional and not confirmed. It is not on this day's timed route and has no time in this plan. Skip it. No midnight countdown and no late stay.",
    ],
    destinations: ['edakkal-caves', 'phantom-rock', 'karapuzha-dam', 'nellarachal'],
    mapsLinks: [
      {
        label: ROUTE_LABEL,
        url: mapsRouteUrl(
          RESORT.mapsQuery,
          RESORT.mapsQuery,
          ['edakkal-caves', 'phantom-rock', 'karapuzha-dam', 'nellarachal'].map(stopQuery)
        ),
      },
    ],
  },
  {
    day: 3,
    date: '1 January 2027',
    weekday: 'Friday',
    title: 'Waterfalls, Tea Gardens and Mountain Adventures',
    photo:
      'https://images.pexels.com/photos/27728559/pexels-photo-27728559.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    route: 'Tempo Traveller: Resort → Tea Garden Viewpoint → Soochipara → Kalladi jeep base → Resort. Separate jeep: Kalladi base → 900 Kandi → Kalladi base.',
    distance: 'Approx. 35 km by Tempo Traveller (jeep not included)',
    driveTime: 'Approx. 1 hr 21 min by Tempo Traveller (excluding stops and jeep)',
    departure: '8:30 AM from the resort; back by 7:00 PM at the latest',
    timeline: [
      { time: '07:00 AM', title: 'Wake up' },
      { time: '07:30 AM', title: 'Breakfast' },
      { time: '08:30 AM', title: 'Leave resort' },
      { time: '09:00–09:30 AM', title: 'Tea Garden Viewpoint', detail: 'Scheduled visit about 30 minutes. Quick scenic photography stop. The 8:30–9:00 gap before it is a travel allowance — an estimate, not a verified drive time.' },
      { time: '09:30–10:00 AM', title: 'Drive to Soochipara', detail: 'Travel allowance — an estimate, not a verified drive time.' },
      { time: '10:00 AM–12:00 PM', title: 'Soochipara Waterfalls', detail: 'Scheduled visit about 2 hours. Steep, possibly slippery trek — trekking group only; others stay with the children and infant.' },
      { time: '12:00–12:30 PM', title: 'Drive to lunch', detail: 'Travel allowance — an estimate, not a verified drive time.' },
      { time: '12:30–01:30 PM', title: 'Lunch', detail: 'Scheduled about 1 hour' },
      { time: '01:30–03:30 PM', title: 'Tempo Traveller to Kalladi jeep base, then jeep to 900 Kandi', detail: 'Drive and spare time — an estimate. Jeep departure and waiting times are not confirmed; expect holiday queues.' },
      { time: '03:30–05:00 PM', title: '900 Kandi Eco Park', detail: 'Scheduled visit about 1.5 hours, kept in full. Glass bridge and forest views. The return jeep transfer is separate and not yet timed.' },
      { time: '05:00–06:15 PM', title: 'Jeep back to Kalladi, then Tempo Traveller to resort', detail: 'About 6:15 PM is a planning target, not a guaranteed return: jeep departure and waiting times are not confirmed. The 7:00 PM deadline still applies.' },
      { time: '07:00 PM', title: 'Return deadline', detail: 'Confirmed family deadline: back at the resort by 7:00 PM at the latest.' },
      { time: '07:30 PM', title: 'Dinner' },
    ],
    notes: [
      'Soochipara trek may be steep and slippery — adults who trek, others stay with children and infant.',
      'Check current access restrictions for Soochipara.',
      '900 Kandi: the Tempo Traveller stops at the Kalladi jeep base. Arrange two private jeeps together at the counter; day-trippers cannot book online in advance. Expect holiday queues on 1 January.',
      'The rough off-road journey is strongly cautioned against for very young children and infants. Confirm infant participation and safety arrangements directly with the operator. The infant is not required to go.',
      'Visit times are scheduled; every drive gap is a travel allowance and an estimate, not a verified drive time. Google Maps showed about 35 km and about 1 hr 21 min of Tempo Traveller driving for the loop via the jeep base, not including the jeep, when checked on 28 December 2026; check again on the day. Be back at the resort by 7:00 PM at the latest.',
    ],
    destinations: ['tea-garden-viewpoint', 'soochipara-falls', 'kandi-900'],
    mapsLinks: [
      {
        label: ROUTE_LABEL,
        url: mapsRouteUrl(
          RESORT.mapsQuery,
          RESORT.mapsQuery,
          ['tea-garden-viewpoint', 'soochipara-falls', 'kandi-900'].map(stopQuery)
        ),
      },
    ],
  },
  {
    day: 4,
    date: '2 January 2027',
    weekday: 'Saturday',
    title: 'A Relaxed Journey Home',
    photo:
      'https://images.pexels.com/photos/15955777/pexels-photo-15955777.jpeg?auto=compress&cs=tinysrgb&h=650&w=940',
    route: 'Resort → Pookode Lake (optional) → Mysore',
    distance: 'Option A (via Pookode): approx. 170 km. Option B (direct): approx. 146 km',
    driveTime: 'Approx. 4 hours excluding breaks',
    departure: 'Check-out at the resort; depart towards Mysore approximately 10:30 AM',
    timeline: [
      { time: '07:00 AM', title: 'Breakfast', detail: 'At the resort' },
      { time: '08:00 AM', title: 'Check-out at the resort', detail: 'Check-out only — this is not the departure for Mysore' },
      { time: '09:00–10:15 AM', title: 'Pookode Lake (optional)', detail: 'Approximately 9:00–10:15 AM. Boating subject to availability, lakeside walk' },
      { time: '10:30 AM', title: 'Depart towards Mysore', detail: 'Approximately 10:30 AM, after the optional Pookode visit' },
      { time: '12:30 PM', title: 'Lunch break', detail: 'En route. About 45 minutes.' },
      { time: '04:00–05:35 PM', title: 'Mysore arrival — direct (planning estimate)', detail: 'If Pookode is skipped and the group leaves at 10:30 AM. Includes a 45-minute lunch and a traffic cushion; not a guaranteed arrival time. Leaving earlier, after the 8:00 AM check-out, is possible.' },
      { time: '04:25–06:00 PM', title: 'Mysore arrival — via Pookode (planning estimate)', detail: 'Includes a 45-minute lunch and a traffic cushion; not a guaranteed arrival time.' },
    ],
    notes: [
      'Check-out at the resort comes first. The optional Pookode Lake visit follows; departure towards Mysore is approximately 10:30 AM.',
      'Pookode Lake is optional. If it is skipped, the group can leave for Mysore earlier, any time after the 8:00 AM check-out.',
      'Option A: Resort → Pookode Lake → Mysore. Option B (skip Pookode): Resort → Mysore directly. Each has its own Google Maps link.',
      'Boating is subject to availability.',
      'Bandipur night restrictions apply again — be through the forest stretch well before dusk.',
    ],
    destinations: ['pookode-lake'],
    mapsLinks: [
      {
        label: 'Route via Pookode Lake (optional)',
        url: mapsRouteUrl(RESORT.mapsQuery, MYSORE.mapsQuery, [stopQuery('pookode-lake')]),
      },
      {
        label: 'Direct route to Mysuru (skip Pookode)',
        url: mapsRouteUrl(RESORT.mapsQuery, MYSORE.mapsQuery),
      },
    ],
  },
];
