/* Booking */

export interface Booking {
  id: string;
  dateFrom: string;
  dateTo: string;
  guests: number;
}

/* Reusable Venue Types */

export interface VenueMedia {
  url: string;
  alt: string;
}

export interface VenueAmenities {
  wifi: boolean;
  parking: boolean;
  breakfast: boolean;
  pets: boolean;
}

export interface VenueLocation {
  city: string;
  country: string;
  address: string;
  zipCode: string;
  continent: string;
}

/* Venue */

export interface Venue {
  id: string;
  name: string;
  description: string;
  price: number;
  media: VenueMedia[];
  maxGuests: number;
  rating: number;
  image: string;
  created: string;
  updated: string;
  meta: VenueAmenities;
  location: VenueLocation;
  bookings?: Booking[];
  owner?: VenueOwner;
}

/* Venue Owner for a Venue */

export interface VenueOwner {
  name: string;
  email: string;
  bio?: string | null;
  avatar?: VenueMedia;
  banner?: VenueMedia;
  owner?: VenueOwner;
}

/* Venue API Response */

export interface PaginationMeta {
  isFirstPage: boolean;
  isLastPage: boolean;
  currentPage: number;
  previousPage: number | null;
  nextPage: number | null;
  pageCount: number;
}

export interface VenueResponse {
  data: Venue[];
  meta: PaginationMeta;
}

/* Create Venue API Request */

export interface CreateVenueData {
  name: string;
  description: string;
  price: number;
  maxGuests: number;
  media: VenueMedia[];
  meta: VenueAmenities;
  location: Pick<VenueLocation, "city" | "country">;
}

/* Update Venue API Request */
export type UpdateVenueData = Partial<CreateVenueData>;

/* Create Venue Form State */

export interface CreateVenueFormData {
  name: string;
  description: string;
  price: string;
  maxGuests: string;
  images: string[];
  amenities: VenueAmenities;
  city: string;
  country: string;
}

/* Create Venue Validation Errors */

export interface CreateVenueErrors {
  name?: string;
  description?: string;
  price?: string;
  maxGuests?: string;
  images?: string;
  city?: string;
  country?: string;
}
