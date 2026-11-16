import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getVenueBookings } from "../api/venues";
import { createBooking } from "../api/bookings";
import { stayIsFree } from "../utils/bookingUtils";
import type { Venue, Booking } from "../types/venue";

interface UseCreateBookingProps {
  venue: Venue;
  checkIn: string;
  checkOut: string;
  guests: number;
  dateError: string;
  nights: number;
  loading: boolean;
  error: string | null;
  setBookings: React.Dispatch<React.SetStateAction<Booking[]>>;
  setCheckIn: React.Dispatch<React.SetStateAction<string>>;
  setCheckOut: React.Dispatch<React.SetStateAction<string>>;
  retryBookings: () => void;
}

export function useCreateBooking({
  venue,
  checkIn,
  checkOut,
  guests,
  dateError,
  nights,
  loading,
  error,
  setBookings,
  setCheckIn,
  setCheckOut,
  retryBookings,
}: UseCreateBookingProps) {
  const { user, accessToken, isLoggedIn } = useAuth();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingSuccess, setBookingSuccess] = useState<string | null>(null);

  async function handleBooking() {
    setBookingError(null);
    setBookingSuccess(null);

    // Check authentication
    if (!isLoggedIn || !user || !accessToken) {
      setBookingError("Please log in to make a booking.");
      return;
    }

    // Only customers can book
    if (user.venueManager) {
      setBookingError("Venue managers cannot create bookings.");
      return;
    }

    // Validate dates
    if (!checkIn || !checkOut || dateError || nights <= 0) {
      setBookingError("Please select valid booking dates.");
      return;
    }

    // Validate guests
    if (
      !Number.isInteger(guests) ||
      guests < 1 ||
      guests > venue.maxGuests
    ) {
      setBookingError("Invalid number of guests.");
      return;
    }

    if (loading || error || isSubmitting) {
      setBookingError("Booking is currently unavailable.");
      return;
    }

    setIsSubmitting(true);

    try {
      // Fetch latest bookings
      const latestBookings = await getVenueBookings(venue.id);
      setBookings(latestBookings);

      if (!stayIsFree(checkIn, checkOut, latestBookings)) {
        setBookingError(
          "These dates are no longer available. Please select another date range."
        );
        return;
      }

      // Submit booking
      await createBooking(
        {
          dateFrom: checkIn,
          dateTo: checkOut,
          guests,
          venueId: venue.id,
        },
        accessToken
      );

      setBookingSuccess("Your booking was successfully created!");

      // Clear dates
      setCheckIn("");
      setCheckOut("");

      // Refresh availability
      retryBookings();
    } catch (err) {
      console.error("Booking error:", err);

      setBookingError(
        err instanceof Error
          ? err.message
          : "Something went wrong while creating your booking."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return {
    handleBooking,
    isSubmitting,
    bookingError,
    bookingSuccess,
  };
}