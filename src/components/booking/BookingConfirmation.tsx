
import { Link } from "react-router-dom";
import type { Venue } from "../../types/venue";
import type { BookingDetails } from "../../types/booking";
import type { GuestDetails } from "./GuestDetailsForm";
import StaySummaryCard from "./StaySummaryCard";
import "./BookingConfirmation.css";

interface BookingConfirmationProps {
  venue: Venue;
  stayDetails: BookingDetails;
  guestDetails: GuestDetails;
}

export default function BookingConfirmation({
  venue,
  stayDetails,
  guestDetails,
}: BookingConfirmationProps) {
  const total = venue.price * Math.max(
    0,
    Math.round(
      (new Date(`${stayDetails.checkOut}T00:00:00`).getTime() -
        new Date(`${stayDetails.checkIn}T00:00:00`).getTime()) /
        86_400_000
    )
  );

  return (
    <div className="row g-4 mt-2">
      {/* Left column */}
      <div className="col-12 col-lg-6 order-2 order-lg-1">
        <div className="d-flex flex-column gap-3">

          {/* Success message */}
          <section className="booking-card bg-white border rounded-4 p-4 text-center">
            <div className="booking-success-icon d-flex align-items-center justify-content-center rounded-circle mx-auto mb-3">
              ✓
            </div>

            <h2 className="booking-section-title mb-0">
              {guestDetails.firstName}, your booking is confirmed!
            </h2>
          </section>

          {/* Booking at a glance */}
          <section className="booking-card bg-white border rounded-4 p-4">
            <h2 className="booking-section-title mb-3">
              Your booking at a glance
            </h2>

            <div className="d-flex justify-content-between gap-3 mb-3">
              <span>Guest</span>
              <strong className="text-end">
                {guestDetails.firstName} {guestDetails.lastName}
              </strong>
            </div>

            <div className="d-flex justify-content-between gap-3">
              <span>Contact email</span>
              <strong className="text-end">
                {guestDetails.email}
              </strong>
            </div>

            <hr className="my-3" />

            <div className="d-flex justify-content-between gap-3">
              <span>Total price</span>
              <strong className="text-end">
                ${total.toFixed(2)}
              </strong>
            </div>
          </section>

          {/* Navigation buttons */}
          <div className="d-flex flex-wrap gap-3">
            <Link
              to="/customerdashboard"
              className="btn primary-accent-btn rounded-pill px-4 py-2"
            >
              View my bookings
            </Link>

            <Link
              to="/venues"
              className="btn secondary-btn rounded-pill px-4 py-2"
            >
              Keep exploring
            </Link>
          </div>
        </div>
      </div>

      {/* Right column: Reuse stay summary */}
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
