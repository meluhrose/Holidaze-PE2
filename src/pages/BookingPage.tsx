import { useState } from "react";
import { useParams, useLocation, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useBookingVenue } from "../hooks/useBookingVenue";
import { useVenueAvailability } from "../hooks/useVenueAvailability";
import { useBookingForm } from "../hooks/useBookingForm";
import { useBookingSubmission } from "../hooks/useBookingSubmission";

import type { BookingDetails } from "../types/booking";

import BookingProgress from "../components/booking/BookingProgress";
import BookingStepOne from "../components/booking/BookingStepOne";
import BookingStepTwo from "../components/booking/BookingStepTwo";
import BookingConfirmation from "../components/booking/BookingConfirmation";

import "./BookingPage.css";

export function BookingPage() {
  const { venueId } = useParams<{ venueId: string }>();
  const location = useLocation();
  const { isLoggedIn, user, accessToken } = useAuth();

  const { venue, loading, error } = useBookingVenue(venueId);

  const {
    bookings,
    setBookings,
    loading: availabilityLoading,
    error: availabilityError,
    retryBookings,
  } = useVenueAvailability(venueId ?? "");

  const [step, setStep] = useState<1 | 2 | 3>(1);

  const initialStay = location.state as BookingDetails | null;

  const {
    currentStay,
    guestDetails,
    validationErrors,
    guestValidationErrors,
    handleStayChange,
    handleGuestChange,
    validateForm,
    setValidationErrors,
  } = useBookingForm({ initialStay });

  const {
    isSubmitting,
    confirmedBooking,
    confirmationError,
    bookingStatusUnknown,
    submitBooking,
  } = useBookingSubmission({
    venue,
    currentStay,
    isLoggedIn,
    isVenueManager: Boolean(user?.venueManager),
    accessToken,
    setBookings,
    retryBookings,
    setValidationErrors,
  });

  function handleContinue() {
    if (!isLoggedIn || !venue || !currentStay) return;

    const isValid = validateForm(
      venue.maxGuests,
      bookings,
      availabilityLoading,
      availabilityError
    );

    if (isValid) {
      setStep(2);
    }
  }

  async function handleConfirm() {
    const success = await submitBooking();

    if (success) {
      setStep(3);
    }
  }

  if (!venueId || !currentStay) {
    return <Navigate to="/venues" replace />;
  }

  if (!isLoggedIn) {
    return <Navigate to={`/venues/${venueId}`} replace />;
  }

  if (loading) {
    return (
      <p className="text-center py-5">
        Loading your stay...
      </p>
    );
  }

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

        {step === 1 && availabilityError && (
          <div
            className="alert alert-danger mt-4"
            role="alert"
          >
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

        {step === 2 && (
          <>
            {confirmationError && (
              <div
                className="alert alert-danger mt-4"
                role="alert"
              >
                {confirmationError}
              </div>
            )}

            <BookingStepTwo
              venue={venue}
              stayDetails={currentStay}
              guestDetails={guestDetails}
              bookings={bookings}
              availabilityLoading={availabilityLoading}
              availabilityError={availabilityError}
              onRetryAvailability={retryBookings}
              onBack={() => setStep(1)}
              onConfirm={handleConfirm}
              canConfirm={
                !availabilityLoading &&
                !availabilityError &&
                !bookingStatusUnknown
              }
              isSubmitting={isSubmitting}
            />
          </>
        )}

        {step === 3 && confirmedBooking && (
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
