export interface ChecklistItem {
  id: string;
  label: string;
  done: boolean;
}

export interface ChecklistCategory {
  id: string;
  name: string;
  items: ChecklistItem[];
}

export const DEFAULT_CHECKLIST: ChecklistCategory[] = [
  {
    id: 'documents',
    name: 'Travel Documents',
    items: [
      { id: 'doc-id', label: 'ID proofs (Aadhaar / Passport / Driving licence)', done: false },
      { id: 'doc-hotel', label: 'Hotel booking confirmation', done: false },
      { id: 'doc-tickets', label: 'Event tickets (Poopoli) — only if attending; not confirmed', done: false },
      { id: 'doc-vehicle', label: 'Vehicle details (Tempo Traveller)', done: false },
    ],
  },
  {
    id: 'kandi',
    name: '900 Kandi Jeep (1 January)',
    items: [
      { id: 'kandi-jeeps', label: 'Confirm two private jeeps and their availability at the Kalladi counter (offline booking only)', done: false },
      { id: 'kandi-wait', label: 'Ask about the waiting time and expect queues on 1 January', done: false },
      { id: 'kandi-infant', label: 'The rough off-road journey is strongly cautioned against for very young children and infants. Confirm infant participation and safety arrangements directly with the operator. The infant is not required to go.', done: false },
    ],
  },
  {
    id: 'infant',
    name: 'Infant Essentials',
    items: [
      { id: 'inf-diapers', label: 'Diapers', done: false },
      { id: 'inf-wipes', label: 'Baby wipes', done: false },
      { id: 'inf-feeding', label: 'Feeding supplies', done: false },
      { id: 'inf-clothing', label: 'Extra clothing', done: false },
      { id: 'inf-blankets', label: 'Blankets', done: false },
      { id: 'inf-carrier', label: 'Baby carrier', done: false },
      { id: 'inf-carseat', label: 'Infant car seat', done: false },
    ],
  },
  {
    id: 'children',
    name: "Children's Essentials",
    items: [
      { id: 'ch-shoes', label: 'Comfortable shoes', done: false },
      { id: 'ch-jackets', label: 'Jackets', done: false },
      { id: 'ch-bottles', label: 'Water bottles', done: false },
      { id: 'ch-snacks', label: 'Snacks', done: false },
      { id: 'ch-clothes', label: 'Extra clothes', done: false },
      { id: 'ch-caps', label: 'Caps', done: false },
    ],
  },
  {
    id: 'adults',
    name: 'Adult Essentials',
    items: [
      { id: 'ad-shoes', label: 'Comfortable shoes', done: false },
      { id: 'ad-jackets', label: 'Jackets', done: false },
      { id: 'ad-sunglasses', label: 'Sunglasses', done: false },
      { id: 'ad-powerbank', label: 'Power banks', done: false },
      { id: 'ad-camera', label: 'Camera equipment', done: false },
    ],
  },
  {
    id: 'travel',
    name: 'Travel Essentials',
    items: [
      { id: 'tr-firstaid', label: 'First-aid kit', done: false },
      { id: 'tr-medicines', label: 'Basic medicines', done: false },
      { id: 'tr-chargers', label: 'Charging cables', done: false },
      { id: 'tr-offline', label: 'Offline maps', done: false },
      { id: 'tr-umbrella', label: 'Umbrellas', done: false },
    ],
  },
];

/**
 * Brings a saved checklist up to date with the default one. Only default categories that are
 * missing (by id) are added, next to their default neighbours; saved ticks, edits, deleted items
 * and custom items are never touched. Running it again on its own output changes nothing.
 */
export function migrateChecklist(stored: unknown): ChecklistCategory[] {
  if (!Array.isArray(stored)) return DEFAULT_CHECKLIST;
  const saved = stored.filter(
    (c): c is ChecklistCategory =>
      !!c && typeof c === 'object' && typeof c.id === 'string' && Array.isArray(c.items)
  );
  const result = [...saved];
  DEFAULT_CHECKLIST.forEach((cat, i) => {
    if (result.some((c) => c.id === cat.id)) return;
    let at = 0;
    for (let j = i - 1; j >= 0; j--) {
      const prev = result.findIndex((c) => c.id === DEFAULT_CHECKLIST[j].id);
      if (prev !== -1) {
        at = prev + 1;
        break;
      }
    }
    result.splice(at, 0, JSON.parse(JSON.stringify(cat)) as ChecklistCategory);
  });
  return result;
}
