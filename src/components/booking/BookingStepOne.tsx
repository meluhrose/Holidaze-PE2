
import { Link } from "react-router-dom";
import type { Venue, Booking } from "../../types/venue";
import type { BookingDetails } from "../../types/booking";
import type { GuestDetails } from "./GuestDetailsForm";
import type { BookingValidationErrors } from "../../utils/bookingValidation";
import type { GuestValidationErrors } from "../../utils/guestValidation";
import StayDetailsForm from "./StayDetailForm";
import GuestDetailsForm from "./GuestDetailsForm";
import StaySummaryCard from "./StaySummaryCard";

interface BookingStepOneProps {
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
            onCheckInChange={(value) =>
              onStayChange({ ...stayDetails, checkIn: value })
            }
            onCheckOutChange={(value) =>
              onStayChange({ ...stayDetails, checkOut: value })
            }
            onGuestsChange={(value) =>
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
