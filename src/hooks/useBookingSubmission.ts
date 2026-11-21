import { useRef, useState } from "react";
import { BookingStatusUnknownError, createBooking } from "../api/bookings";
import { getVenueBookings } from "../api/venues";
import type { Booking } from "../types/venue";
import type { BookingResponse, UseBookingSubmissionProps } from "../types/booking";
import { validateBookingDetails } from "../utils/bookingValidation";

export function useBookingSubmission({
  venue,
  currentStay,
  isLoggedIn,
  isVenueManager,
  accessToken,
  setBookings,
  retryBookings,
  setValidationErrors,
}: UseBookingSubmissionProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const submittingRef = useRef(false);

  const [confirmedBooking, setConfirmedBooking] =
    useState<BookingResponse | null>(null);

  const [confirmationError, setConfirmationError] =
    useState<string | null>(null);

  const [bookingStatusUnknown, setBookingStatusUnknown] =
    useState(false);

  async function submitBooking(): Promise<boolean> {
    if (
      submittingRef.current ||
      confirmedBooking ||
      bookingStatusUnknown
    ) {
      return false;
    }

    if (!isLoggedIn || !accessToken) {
      setConfirmationError(
        "Please log in to complete your booking."
      );
      return false;
    }

    if (isVenueManager) {
      setConfirmationError(
        "Venue managers cannot create bookings."
      );
      return false;
    }

    if (!venue || !currentStay) {
      setConfirmationError(
        "Booking information is missing."
      );
      return false;
    }

    submittingRef.current = true;
    setIsSubmitting(true);
    setConfirmationError(null);

    try {
      let latestBookings: Booking[];

      try {
        latestBookings = await getVenueBookings(venue.id);
      } catch (error) {
        throw new Error(
          "Could not verify availability. Please try again.",
          { cause: error }
        );
      }

      setBookings(latestBookings);

      const stayErrors = validateBookingDetails(
        currentStay,
        venue.maxGuests,
        latestBookings
      );

      if (Object.keys(stayErrors).length > 0) {
        setValidationErrors(stayErrors);
        setConfirmationError(
          stayErrors.availability ||
            "Your booking details are no longer valid. Please go back and review your stay."
        );
        return false;
      }

      const createdBooking = await createBooking(
        {
          dateFrom: currentStay.checkIn,
          dateTo: currentStay.checkOut,
          guests: currentStay.guests,
          venueId: venue.id,
        },
        accessToken
      );

      setConfirmedBooking(createdBooking);

      // Refresh separately: a refresh error must not
      // turn a successful booking into a failed submission.
      try {
        await Promise.resolve(retryBookings());
      } catch (error) {
        console.error("Could not refresh bookings:", error);
      }

      return true;
    } catch (error) {
      console.error("Booking error:", error);

      if (error instanceof BookingStatusUnknownError) {
        setBookingStatusUnknown(true);
      }

      setConfirmationError(
        error instanceof Error
          ? error.message
          : "Something went wrong while creating your booking."
      );

      return false;
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  return {
    isSubmitting,
    confirmedBooking,
    confirmationError,
    bookingStatusUnknown,
    submitBooking,
  };
}
