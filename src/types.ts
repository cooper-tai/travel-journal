export interface Place {
  id: string;
  name: string;
  regionGroup: string;
  category: string;
  tags: string[];
  lat: number | null;
  lng: number | null;
  mapUrl: string | null;
  notes: string;
  status: string;
}

export interface PlacesData {
  version: string;
  updatedAt: string;
  source: {
    myMapsId: string;
    myMapsUrl: string;
  };
  regionGroups: { id: string; title: string; count: number }[];
  places: Place[];
}

export interface FlightBooking {
  id: string;
  direction: 'outbound' | 'inbound';
  airline: string;
  flightNumber: string;
  pnr: string;
  ticketNumber: string;
  cabin: string;
  status: string;
  date: string;
  departure: { airport: string; city: string; time: string };
  arrival: { airport: string; city: string; time: string };
}

export interface TrainBooking {
  id: string;
  reservationNumber: string;
  trainName: string;
  date: string;
  direction: 'outbound' | 'inbound';
  departure: { station: string; time: string };
  arrival: { station: string; time: string };
  seatClass: string;
  seats: string;
  passengers: string;
  totalFareJpy: number;
  paymentMethod: string;
  bookedAt: string;
  notes: string;
}

export interface HotelBooking {
  id: string;
  placeId: string;
  name: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  area: string;
}

export interface BookingsData {
  version: string;
  updatedAt: string;
  travelers: { adults: number; children: number; note: string };
  flights: FlightBooking[];
  trains: TrainBooking[];
  hotels: HotelBooking[];
}

export interface ItinerarySlot {
  period: string;
  time: string;
  type: 'flight' | 'train' | 'transit' | 'spot' | 'food' | 'shop' | 'hotel' | 'backup';
  title: string;
  placeId?: string;
  backupPlaceIds?: string[];
  bookingId?: string;
  notes?: string;
}

export interface ItineraryDay {
  day: number;
  date: string;
  weekday: string;
  title: string;
  baseArea: string;
  regionGroups: string[];
  hotelId: string | null;
  bookingRefs: string[];
  slots: ItinerarySlot[];
}

export interface ItineraryData {
  version: string;
  updatedAt: string;
  tripTitle: string;
  dateRange: { start: string; end: string };
  days: ItineraryDay[];
}

export interface ReferenceItem {
  id: string;
  platform: 'facebook' | 'threads' | 'blog' | 'gmaps';
  url: string;
  parsed: boolean;
  parseStatus: 'parsed' | 'unavailable' | 'pending';
  parsedAt: string;
  category: string;
  region: string;
  tags: string[];
  title: string;
  author: string;
  summary: string;
  extractedPlaces: { name: string; area?: string; address?: string; hours?: string; notes?: string }[];
}

export interface ReferencesData {
  version: string;
  updatedAt: string;
  sourceTitle: string;
  dedupeNote: string;
  categories: string[];
  references: ReferenceItem[];
}

export interface CouponItem {
  id: string;
  store: string;
  category: string;
  discount: string;
  summary: string;
  validUntil: string;
  imagePath: string;
  notes: string;
}

export interface CouponsData {
  version: string;
  updatedAt: string;
  sourceUrl?: string;
  categories: string[];
  coupons: CouponItem[];
}

export interface ChecklistItem {
  id: string;
  label: string;
  note?: string;
}

export interface ChecklistGroup {
  id: string;
  title: string;
  items: ChecklistItem[];
}

export interface ChecklistData {
  version: string;
  updatedAt: string;
  groups: ChecklistGroup[];
}
