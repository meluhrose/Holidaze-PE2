import { Link } from "react-router-dom";
import type { BookingStepOneProps } from "../../types/booking";

import GuestDetailsForm from "./GuestDetailsForm";
import StaySummaryCard from "./StaySummaryCard";
import StayDetailsForm from "./StayDetailForm";

export default function BookingStepOne({
  venue,
  stayDetails,
  guestDetails,
  bookings,
  availabilityLoading,
  availabilityError,
  onRetryAvailability,
  onStayChange,
  onGuestChange,
  onContinue,
  validationErrors,
  guestValidationErrors,
}: BookingStepOneProps) {
  return (
    <div className="row g-4 mt-2">
      {/* Left column: Forms */}
      <div className="col-12 col-lg-6 order-2 order-lg-1">
        <div className="d-flex flex-column gap-3">
          <StayDetailsForm
            checkIn={stayDetails.checkIn}
            checkOut={stayDetails.checkOut}
            guests={stayDetails.guests}
            maxGuests={venue.maxGuests}
            bookings={bookings}
            availabilityLoading={availabilityLoading}
            availabilityError={availabilityError}
            onRetryAvailability={onRetryAvailability}
            onCheckInChange={(value: string) =>
              onStayChange({ ...stayDetails, checkIn: value })
            }
            onCheckOutChange={(value: string) =>
              onStayChange({ ...stayDetails, checkOut: value })
            }
            onGuestsChange={(value: number) =>
              onStayChange({ ...stayDetails, guests: value })
            }
            validationErrors={validationErrors}
          />

          <GuestDetailsForm
            details={guestDetails}
            onChange={onGuestChange}
            validationErrors={guestValidationErrors}
          />

          {/* Navigation buttons */}
          <div className="d-flex justify-content-between align-items-center gap-3 mt-3">
            <Link
              to={`/venues/${venue.id}`}
              className="booking-back-btn"
            >
              ← Back to venue
            </Link>

            <button
              type="button"
              className="btn primary-accent-btn px-4 py-2"
              onClick={onContinue}
            >
              Continue to review →
            </button>
          </div>
        </div>
      </div>

      {/* Right column: Stay summary */}
      <div className="col-12 col-lg-6 order-1 order-lg-2">
        <StaySummaryCard
          venue={venue}
          checkIn={stayDetails.checkIn}
          checkOut={stayDetails.checkOut}
          guests={stayDetails.guests}
        />
      </div>
    </div>
  );
}
