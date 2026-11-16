
import type { Venue } from "../../types/venue";
import type { BookingDetails } from "../../types/booking";

import StaySummaryCard from "./StaySummaryCard";

interface BookingStepTwoProps {
  venue: Venue;
  stayDetails: BookingDetails;
  onBack: () => void;
}

export default function BookingStepTwo({
  venue,
  stayDetails,
  onBack,
}: BookingStepTwoProps) {
  return (
    <section className="booking-page-card mt-4">
      <h2>Review & payment</h2>

      <p>
        Review your booking details before confirming.
      </p>

      <StaySummaryCard
        venue={venue}
        checkIn={stayDetails.checkIn}
        checkOut={stayDetails.checkOut}
        guests={stayDetails.guests}
      />

      <div className="booking-page-actions mt-4">
        <button
          type="button"
          className="booking-back-btn"
          onClick={onBack}
        >
          ← Back to details
        </button>

        <button
          type="button"
          className="primary-accent-btn"
          disabled
        >
          Confirm booking
        </button>
      </div>

      <p className="text-muted small mt-3">
        Booking submission will be connected to the API
        in the next step.
      </p>
    </section>
  );
}
