import { useState } from "react";
import { useParams, useLocation, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useBookingVenue } from "../hooks/useBookingVenue";
import { useVenueAvailability } from "../hooks/useVenueAvailability";
import { createBooking } from "../api/bookings";
import { getVenueBookings } from "../api/venues";
import { stayIsFree } from "../utils/bookingUtils";

import type { BookingDetails } from "../types/booking";
import type { GuestDetails } from "../components/booking/GuestDetailsForm";
import {
  validateBookingDetails,
  type BookingValidationErrors,
} from "../utils/bookingValidation";
import {
  validateGuestDetails,
  type GuestValidationErrors,
} from "../utils/guestValidation";

import BookingProgress from "../components/booking/BookingProgress";
import BookingStepOne from "../components/booking/BookingStepOne";
import BookingStepTwo from "../components/booking/BookingStepTwo";
import BookingConfirmation from "../components/booking/BookingConfirmation";

import "./BookingPage.css";

export function BookingPage() {
  const { venueId } = useParams<{ venueId: string }>();
  const { isLoggedIn, user, accessToken } = useAuth();
  const location = useLocation();

  // Fetch selected venue
  const { venue, loading, error } = useBookingVenue(venueId);

  // Fetch existing venue bookings
  const {
    bookings,
    setBookings,
    loading: availabilityLoading,
    error: availabilityError,
    retryBookings,
  } = useVenueAvailability(venueId ?? "");

  // Current booking step
  const [step, setStep] = useState<1 | 2 | 3>(1);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmationError, setConfirmationError] = useState<string | null>(null);

  // Original booking details from BookingPanel
  const bookingDetails = location.state as BookingDetails | null;

  // Updated stay information
  const [stayDetails, setStayDetails] =
    useState<BookingDetails | null>(null);

  // Guest contact information
  const [guestDetails, setGuestDetails] = useState<GuestDetails>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    specialRequests: "",
  });

  // Stay validation errors
  const [validationErrors, setValidationErrors] =
    useState<BookingValidationErrors>({});

  // Guest validation errors
  const [guestValidationErrors, setGuestValidationErrors] =
    useState<GuestValidationErrors>({});

  // Use updated details or original details
  const currentStay = stayDetails ?? bookingDetails;

  // Update stay details and clear previous errors
  const handleStayChange = (details: BookingDetails) => {
    setStayDetails(details);
    setValidationErrors({});
  };

  // Update guest details and clear previous errors
  const handleGuestChange = (details: GuestDetails) => {
    setGuestDetails(details);
    setGuestValidationErrors({});
  };

  // Validate both forms before continuing to Step 2

const handleContinue = () => {
  if (!isLoggedIn || !venue || !currentStay) return;

  // Validate guest contact information
  const guestErrors = validateGuestDetails(guestDetails);

  // Validate stay details
  const stayErrors = validateBookingDetails(
    currentStay,
    venue.maxGuests,
    bookings
  );

  // Do not continue until availability is verified
  if (availabilityLoading || availabilityError) {
    stayErrors.availability = availabilityError
      ? "Could not verify availability. Please try again."
      : "Checking availability. Please wait.";
  }

  setGuestValidationErrors(guestErrors);
  setValidationErrors(stayErrors);

  const hasGuestErrors = Object.keys(guestErrors).length > 0;
  const hasStayErrors = Object.keys(stayErrors).length > 0;

  if (hasGuestErrors || hasStayErrors) return;

  setStep(2);
};

const handleConfirm = async () => {
  if (!venue || !currentStay || !isLoggedIn || !user || !accessToken) {
    setConfirmationError("Please log in to complete this booking.");
    return;
  }

  if (user.venueManager) {
    setConfirmationError("Venue managers cannot create bookings.");
    return;
  }

  setConfirmationError(null);
  setIsSubmitting(true);

  try {
    const latestBookings = await getVenueBookings(venue.id);
    setBookings(latestBookings);

    if (!stayIsFree(currentStay.checkIn, currentStay.checkOut, latestBookings)) {
      setConfirmationError(
        "These dates are no longer available. Please go back and select another date range."
      );
      return;
    }

    await createBooking(
      {
        dateFrom: currentStay.checkIn,
        dateTo: currentStay.checkOut,
        guests: currentStay.guests,
        venueId: venue.id,
      },
      accessToken
    );

    retryBookings();
    setStep(3);
  } catch (err) {
    console.error("Booking error:", err);
    setConfirmationError(
      err instanceof Error
        ? err.message
        : "Something went wrong while creating your booking."
    );
  } finally {
    setIsSubmitting(false);
  }
};

  // Redirect if booking details are missing
  if (!venueId || !currentStay) {
    return <Navigate to="/venues" replace />;
  }

  // Prevent non-logged-in users from accessing booking details
  if (!isLoggedIn) {
    return (
      <Navigate
        to={`/venues/${venueId}`}
        replace
      />
    );
  }

  // Loading state
  if (loading) {
    return (
      <p className="text-center py-5">
        Loading your stay...
      </p>
    );
  }

  // Error state
  if (error || !venue) {
    return (
      <p className="text-center py-5" role="alert">
        {error || "Venue not found."}
      </p>
    );
  }

  return (
    <main className="booking-page flex-grow-1">
      <div className="container py-5">
        <h1 className="booking-page-title mb-4">
          {step === 1
            ? `Complete your booking for ${venue.name}`
            : step === 2
              ? "Review and payment"
              : "Your booking confirmation"}
        </h1>

        <BookingProgress currentStep={step} />

        {/* Availability request error */}
        {step === 1 && availabilityError && (
          <div className="alert alert-danger mt-4" role="alert">
            <p className="mb-2">{availabilityError}</p>

            <button
              type="button"
              className="btn btn-outline-danger btn-sm"
              onClick={retryBookings}
              disabled={availabilityLoading}
            >
              Retry availability check
            </button>
          </div>
        )}

        {/* Step 1: Guest and stay details */}
        {step === 1 && (
          <BookingStepOne
            venue={venue}
            stayDetails={currentStay}
            guestDetails={guestDetails}
            bookings={bookings}
            availabilityLoading={availabilityLoading}
            availabilityError={availabilityError}
            onRetryAvailability={retryBookings}
            onStayChange={handleStayChange}
            onGuestChange={handleGuestChange}
            onContinue={handleContinue}
            validationErrors={validationErrors}
            guestValidationErrors={guestValidationErrors}
          />
        )}

        {/* Step 2: Review and payment */}
        {step === 2 && currentStay && (
          <>
            {confirmationError && (
              <div className="alert alert-danger mt-4" role="alert">
                {confirmationError}
              </div>
            )}
            <BookingStepTwo
              venue={venue}
              stayDetails={currentStay}
              guestDetails={guestDetails}
              availabilityLoading={availabilityLoading}
              availabilityError={availabilityError}
              onRetryAvailability={retryBookings}
              onBack={() => setStep(1)}
              onConfirm={handleConfirm}
              canConfirm={!availabilityLoading && !availabilityError}
              isSubmitting={isSubmitting}
            />
          </>
        )}

        {/* Step 3: Booking confirmation */}
        {step === 3 && (
          <BookingConfirmation
            venue={venue}
            stayDetails={currentStay}
            guestDetails={guestDetails}
          />
        )}
      </div>
    </main>
  );
}
