import type { Booking, Venue } from "./venue";
import type { BookingValidationErrors } from "../utils/bookingValidation";
import type { GuestValidationErrors } from "../utils/guestValidation";

//Manager Booking
export interface ManagerBooking {
  id: string;
  venueId: string;
  venueName: string;
  dateFrom: string;
  dateTo: string;
  guests: number;
  pricePerNight: number;
  customer?: {
    name: string;
    avatar?: {
      url: string;
      alt?: string;
    };
  };
}

// Customer Booking
export interface CustomerBooking {
  id: string;
  dateFrom: string;
  dateTo: string;
  guests: number;
  created?: string;
  updated?: string;
  venue?: Venue;
}

// Response structure for customer bookings API
export interface CustomerBookingResponse {
  data: CustomerBooking[];
  meta?: {
    isLastPage: boolean;
    nextPage: number | null;
  };
}

// Props for the booking panel component
export interface BookingPanelProps {
  venue: Venue;
  initialCheckIn: string | null;
  initialCheckOut: string | null;
  initialGuests: string | null;
}

// Data sent to the API
export interface CreateBookingData {
  dateFrom: string;
  dateTo: string;
  guests: number;
  venueId: string;
}

// Booking returned from the API
export interface BookingResponse {
  id: string;
  dateFrom: string;
  dateTo: string;
  guests: number;
  created: string;
  updated: string;
}

// Booking form dates and guests
export interface BookingDetails {
  checkIn: string;
  checkOut: string;
  guests: number;
}

// Props for the booking form hook
export interface UseBookingFormProps {
  initialStay: BookingDetails | null;
}

// Props for the booking submission hook
export interface UseBookingSubmissionProps {
  venue: Venue | null;
  currentStay: BookingDetails | null;
  isLoggedIn: boolean;
  isVenueManager: boolean;
  accessToken: string | null;
  setBookings: (bookings: Booking[]) => void;
  retryBookings: () => void;
  setValidationErrors: (errors: BookingValidationErrors) => void;
}

// Props for the booking confirmation component
export interface BookingConfirmationProps {
  venue: Venue;
  stayDetails: BookingDetails;
  guestDetails: GuestDetails;
}

// Props for the guest details data
export interface GuestDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialRequests: string;
}

// Props for the guest details form component
export interface GuestDetailsFormProps {
  details: GuestDetails;
  onChange: (details: GuestDetails) => void;
  validationErrors: GuestValidationErrors;
}

// Props for the stay summary card component
export interface StaySummaryCardProps {
  venue: Venue;
  checkIn: string;
  checkOut: string;
  guests: number;
}

// Props for the booking summary component
export interface BookingSummaryProps {
  checkIn: string;
  checkOut: string;
  nights: number;
  price: number;
}

// Props for the stay details form component
export interface StayDetailsFormProps {
  checkIn: string;
  checkOut: string;
  guests: number;
  maxGuests: number;
  bookings: Booking[];
  availabilityLoading: boolean;
  availabilityError: string | null;
  onRetryAvailability: () => void;
  onCheckInChange: (value: string) => void;
  onCheckOutChange: (value: string) => void;
  onGuestsChange: (value: number) => void;
  validationErrors: BookingValidationErrors;
}

// Props for the booking step one component
export interface BookingStepOneProps {
  venue: Venue;
  stayDetails: BookingDetails;
  guestDetails: GuestDetails;
  bookings: Booking[];
  availabilityLoading: boolean;
  availabilityError: string | null;
  onRetryAvailability: () => void;
  onStayChange: (details: BookingDetails) => void;
  onGuestChange: (details: GuestDetails) => void;
  onContinue: () => void;
  validationErrors: BookingValidationErrors;
  guestValidationErrors: GuestValidationErrors;
}
