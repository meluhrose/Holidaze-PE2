import { useState } from "react";
import type { Booking } from "../types/venue";
import type {
  BookingDetails,
  GuestDetails,
  UseBookingFormProps,
} from "../types/booking";
import {
  validateBookingDetails,
  type BookingValidationErrors,
} from "../utils/bookingValidation";
import {
  validateGuestDetails,
  type GuestValidationErrors,
} from "../utils/guestValidation";


export function useBookingForm({ initialStay }: UseBookingFormProps) {
  const [stayDetails, setStayDetails] =
    useState<BookingDetails | null>(initialStay);

  const [guestDetails, setGuestDetails] = useState<GuestDetails>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
  });

  const [validationErrors, setValidationErrors] =
    useState<BookingValidationErrors>({});

  const [guestValidationErrors, setGuestValidationErrors] =
    useState<GuestValidationErrors>({});

  const currentStay = stayDetails ?? initialStay;

  function handleStayChange(details: BookingDetails) {
    setStayDetails(details);
    setValidationErrors({});
  }

  function handleGuestChange(details: GuestDetails) {
    setGuestDetails(details);
    setGuestValidationErrors({});
  }

  function validateForm(
    maxGuests: number,
    bookings: Booking[],
    availabilityLoading: boolean,
    availabilityError: string | null
  ) {
    if (!currentStay) return false;

    const guestErrors = validateGuestDetails(guestDetails);

    const stayErrors = validateBookingDetails(
      currentStay,
      maxGuests,
      bookings
    );

    if (availabilityLoading || availabilityError) {
      stayErrors.availability = availabilityError
        ? "Could not verify availability. Please try again."
        : "Checking availability. Please wait.";
    }

    setGuestValidationErrors(guestErrors);
    setValidationErrors(stayErrors);

    return (
      Object.keys(guestErrors).length === 0 &&
      Object.keys(stayErrors).length === 0
    );
  }

  return {
    currentStay,
    guestDetails,
    validationErrors,
    guestValidationErrors,
    handleStayChange,
    handleGuestChange,
    validateForm,
    setValidationErrors,
  };
}
