
import { useState } from "react";
import { useParams, useLocation, Navigate } from "react-router-dom";

import { useBookingVenue } from "../hooks/useBookingVenue";

import type { BookingDetails } from "../types/booking";
import type { GuestDetails } from "../components/booking/GuestDetailsForm";

import BookingProgress from "../components/booking/BookingProgress";
import BookingStepOne from "../components/booking/BookingStepOne";
import BookingStepTwo from "../components/booking/BookingStepTwo";

import "./BookingPage.css";

export function BookingPage() {
  const { venueId } = useParams<{ venueId: string }>();
  const location = useLocation();

  // Fetch the selected venue
  const { venue, loading, error } = useBookingVenue(venueId);

  // Current booking step
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Booking information passed from BookingPanel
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

  // Use updated details or the original booking details
  const currentStay = stayDetails ?? bookingDetails;

  // Redirect if booking details are missing
  if (!venueId || !currentStay) {
    return <Navigate to="/venues" replace />;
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
          Complete your booking for {venue.name}
        </h1>

        <BookingProgress currentStep={step} />

        {/* Step 1: Guest and stay details */}
        {step === 1 && (
          <BookingStepOne
            venue={venue}
            stayDetails={currentStay}
            guestDetails={guestDetails}
            onStayChange={setStayDetails}
            onGuestChange={setGuestDetails}
            onContinue={() => setStep(2)}
          />
        )}

        {/* Step 2: Review and payment */}
        {step === 2 && (
          <BookingStepTwo
            venue={venue}
            stayDetails={currentStay}
            guestDetails={guestDetails}
            onBack={() => setStep(1)}
            onConfirm={() => setStep(3)}
          />
        )}

        {/* Step 3: Booking confirmation */}
        {step === 3 && (
          <section className="booking-page-card booking-card bg-white border rounded-3 p-3 p-md-4">
            <h2>Booking confirmation</h2>
            <p>
              Your booking confirmation will appear here
              after a successful reservation.
            </p>
          </section>
        )}
      </div>
    </main>
  );
}
