import type { Venue, Booking } from "../../types/venue";
import type { BookingDetails, GuestDetails } from "../../types/booking";

import StaySummaryCard from "./StaySummaryCard";
import AvailabilityCalendar from "./AvailabilityCalendar";
import "../../pages/BookingPage.css"

interface BookingStepTwoProps {
  venue: Venue;
  stayDetails: BookingDetails;
  guestDetails: GuestDetails;
  bookings: Booking[];
  availabilityLoading: boolean;
  availabilityError: string | null;
  onRetryAvailability: () => void;
  onBack: () => void;
  onConfirm: () => void;
  canConfirm: boolean;
  isSubmitting: boolean;
}

export default function BookingStepTwo({
  venue,
  stayDetails,
  guestDetails,
  bookings,
  onBack,
  onConfirm,
  availabilityLoading,
  availabilityError,
  onRetryAvailability,
  canConfirm,
  isSubmitting,
}: BookingStepTwoProps) {
  
  const nights = Math.round(
    (new Date(`${stayDetails.checkOut}T00:00:00`).getTime() -
      new Date(`${stayDetails.checkIn}T00:00:00`).getTime()) /
      86_400_000
  );

  const total = venue.price * nights;

  return (
    <div className="row g-4 mt-2">
      {/* Left column: Guest details */}
      <div className="col-12 col-lg-6">
        <div className="d-flex flex-column gap-4">

          <section className="booking-card bg-white border rounded-4 p-4">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="booking-section-title mb-0">
                Your details
              </h2>

              <button
                type="button"
                className="booking-edit-btn"
                onClick={onBack}
                disabled={isSubmitting}
              >
                Edit
              </button>
            </div>

            <div className="row g-3">
              {/* Contact information */}
              <div className="col-12 col-md-6">
                <p className="fw-semibold mb-1">
                  {guestDetails.firstName} {guestDetails.lastName}
                </p>

                <p className="small text-secondary mb-0">
                  {guestDetails.email}
                </p>

                <p className="small text-secondary mb-0">
                  {guestDetails.phone}
                </p>
              </div>

              {/* Stay information */}
              <div className="col-12 col-md-6">
                <p className="fw-semibold mb-1">
                  {venue.name}
                </p>

                <p className="small text-secondary mb-0">
                  {stayDetails.checkIn} – {stayDetails.checkOut}
                </p>

                <p className="small text-secondary mb-0">
                  {nights} {nights === 1 ? "night" : "nights"} ·{" "}
                  {stayDetails.guests}{" "}
                  {stayDetails.guests === 1 ? "guest" : "guests"}
                </p>
              </div>
            </div>

            <hr className="my-3" />

            <p className="small text-secondary mb-0">
              Special request:{" "}
              {guestDetails.specialRequests.trim() || "None"}
            </p>
          </section>

          {/* Confirmation action */}
          
          <div className="px-3">
            <button
              type="button"
              className="btn primary-accent-btn rounded-pill w-100 py-2"
              onClick={onConfirm}
              disabled={!canConfirm || isSubmitting}
              aria-busy={isSubmitting}>
              {isSubmitting ? "Confirming your booking..." : `Confirm & pay $${total.toFixed(2)}`}
              </button>
            </div>

        </div>
      </div>

      {/* Right column: Calendar and stay summary */}
      <div className="col-12 col-lg-6">
        <div className="d-flex flex-column gap-4">
          <section className="booking-card bg-white border rounded-4 p-4">
            <h2 className="booking-section-title mb-3">
              Your booking dates
            </h2>
            <p className="small text-secondary mb-3">
              Booked dates are highlighted below. You can edit your dates by clicking the Edit button above.
            </p>
            <AvailabilityCalendar
              bookings={bookings}
              checkIn={stayDetails.checkIn}
              checkOut={stayDetails.checkOut}
              onDateSelect={() => {}}
              readOnly
              loading={availabilityLoading}
              error={availabilityError}
              onRetry={onRetryAvailability}
              onDateDoubleClick={() => {}}
            />
          </section>

          <StaySummaryCard
            venue={venue}
            checkIn={stayDetails.checkIn}
            checkOut={stayDetails.checkOut}
            guests={stayDetails.guests}
          />
        </div>
      </div>
    </div>
  );
}
