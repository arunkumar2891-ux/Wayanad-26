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
      { id: 'doc-tickets', label: 'Event tickets (Poopoli)', done: false },
      { id: 'doc-vehicle', label: 'Vehicle details (Tempo Traveller)', done: false },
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
