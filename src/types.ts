export type ThemeKey =
  | 'biru-healing'
  | 'biru-traveloka'
  | 'diamond-minecraft'
  | 'emerald-sultan'
  | 'royal-violet'
  | 'midnight-gold';

export type SearchCategory = 'pesawat' | 'hotel' | 'xperience' | 'jet' | 'yacht' | 'kereta';

export type SeatMapMode = 'pesawat' | 'kereta' | 'jet' | 'yacht';

export type MainTab = 'awal' | 'jasa' | 'pesanan' | 'simpan' | 'akun';

export type AppScreen =
  | 'home'
  | 'results'
  | 'checkout'
  | 'payment'
  | 'eticket'
  | 'jasa-checkout'
  | 'jasa-payment'
  | 'contract';

export type PaymentGroup = 'qris' | 'ewallet' | 'bank' | 'wallet' | 'card';

export interface PaymentMethodOption {
  id: string;
  group: PaymentGroup;
  name: string;
  shortName: string;
  subtitle: string;
  ctaLabel: string;
  badgeColor: string;
}

export interface ThemeOption {
  id: ThemeKey;
  name: string;
  swatch: string;
  accentSwatch: string;
  desc: string;
}

export interface CityOption {
  code: string;
  name: string;
  country: string;
  airport: string;
  terminalDepart: string;
  terminalArrive: string;
  region: 'indonesia' | 'internasional';
  tagline: string;
  isPopular?: boolean;
}

export interface SearchParams {
  category: SearchCategory;
  originCode: string;
  destinationCode: string;
  date: string;
  passengers: number;
  preferredSeat?: string;
}

export interface SeatItem {
  id: string;
  row: number;
  col: 'A' | 'B' | 'C' | 'D';
  positionLabel: string;
  cabinNote: string;
  occupied: boolean;
}

export interface TravelListing {
  id: string;
  category: SearchCategory;
  providerName: string;
  providerCode: string;
  flightNumber: string;
  aircraftType: string;
  originTerminal: string;
  destinationTerminal: string;
  transitDetail: string;
  cabinBaggage: string;
  checkedBaggage: string;
  mealNote: string;
  comedyNote: string;
  arrivalDayOffset: number;
  providerColor: string;
  title: string;
  subtitle: string;
  originCode: string;
  destinationCode: string;
  departTime: string;
  arriveTime: string;
  duration: string;
  transitLabel: string;
  baggage: string;
  cabinClass: string;
  priceMiliar: number;
  promoTag: string;
  guaranteeTag: string;
  facilities: string[];
  image?: string;
}

export interface AddonOption {
  id: string;
  name: string;
  description: string;
  priceMiliar: number;
}

export interface PromoBannerItem {
  id: string;
  category: SearchCategory;
  categoryLabel: string;
  kicker: string;
  title: string;
  subtitle: string;
  code: string;
  badgeText: string;
  image: string;
}

export interface JasaSultanItem {
  id: string;
  name: string;
  personName: string;
  companyName: string;
  companyReg: string;
  category: string;
  experience: string;
  rating: string;
  description: string;
  highlights: string[];
  serviceScope: string[];
  priceMiliar: number;
  unitLabel: string;
  accentColor: string;
}

export interface SavedPlan {
  id: string;
  name: string;
  destination: string;
  note: string;
  createdAt: string;
}

export interface SavedItem {
  id: string;
  title: string;
  subtitle: string;
  location: string;
  priceMiliar: number;
  category: SearchCategory | 'jasa';
  image?: string;
  listingId?: string;
  savedAt: string;
}

export interface BookingDetailItem {
  label: string;
  value: string;
}

export interface BookingTicket {
  id: string;
  bookingCode: string;
  flightNumber: string;
  aircraftType: string;
  originTerminal: string;
  destinationTerminal: string;
  passengerName: string;
  email: string;
  phone: string;
  address?: string;
  category: SearchCategory;
  providerName: string;
  providerCode: string;
  title: string;
  originCode: string;
  originName: string;
  destinationCode: string;
  destinationName: string;
  departTime: string;
  arriveTime: string;
  duration: string;
  travelDate: string;
  passengers: number;
  seat: string;
  gate: string;
  cabinClass: string;
  addons: string[];
  customDetails?: BookingDetailItem[];
  agentNote: string;
  basePriceMiliar: number;
  addonsPriceMiliar: number;
  totalPriceMiliar: number;
  paymentMethod: string;
  createdAt: string;
  isNewBooking?: boolean;
}

export interface ServiceContract {
  id: string;
  contractNumber: string;
  clientName: string;
  email: string;
  phone: string;
  address?: string;
  jasaId: string;
  serviceName: string;
  personName: string;
  companyName: string;
  companyReg: string;
  serviceCategory: string;
  assignmentLocation: string;
  startDate: string;
  durationDays: number;
  specialInstructions: string;
  serviceScope: string[];
  addons: string[];
  agentBriefing: string;
  basePriceMiliar: number;
  addonsPriceMiliar: number;
  totalPriceMiliar: number;
  paymentMethod: string;
  createdAt: string;
  isNewBooking?: boolean;
}

export interface AppSettings {
  profileName: string;
  autoVipCall: boolean;
  vipSoundEnabled: boolean;
}

