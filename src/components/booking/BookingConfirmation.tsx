import { Link } from "react-router-dom";
import type { BookingConfirmationProps } from "../../types/booking";
import StaySummaryCard from "./StaySummaryCard";

export default function BookingConfirmation({
  venue,
  stayDetails,
  guestDetails,
}: BookingConfirmationProps) {
  const total =
    venue.price *
    Math.max(
      0,
      Math.round(
        (new Date(`${stayDetails.checkOut}T00:00:00`).getTime() -
          new Date(`${stayDetails.checkIn}T00:00:00`).getTime()) /
          86_400_000,
      ),
    );

  return (
    <div className="row g-4 mt-2 align-items-start">
      {/* Left column */}
      <div className="col-12 col-lg-6 order-2 order-lg-1">
        <div className="d-flex flex-column gap-3">
          {/* Success message */}
          <section className="card booking-card rounded-4 p-3 p-md-4 text-center">
            <div className="booking-success-icon d-flex align-items-center justify-content-center rounded-circle mx-auto mb-3">
              <i className="bi bi-check-lg" aria-hidden="true" />
            </div>

            <h2 className="booking-section-title fw-bold mb-0">
              {guestDetails.firstName}, your booking is confirmed!
            </h2>
          </section>

          {/* Booking at a glance */}
          <section className="card booking-card rounded-4 p-3 p-md-4">
            <h2 className="booking-section-title fw-bold mb-3">
              Your booking at a glance
            </h2>

            <div className="d-flex flex-wrap justify-content-between gap-2 mb-3">
              <span>Guest</span>

              <strong className="text-end text-break ms-auto">
                {guestDetails.firstName} {guestDetails.lastName}
              </strong>
            </div>

            <div className="d-flex flex-wrap justify-content-between gap-2">
              <span>Contact email</span>

              <strong className="text-end text-break ms-auto">
                {guestDetails.email}
              </strong>
            </div>

            <hr className="my-3" />

            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
              <span>Total price</span>

              <strong className="text-end ms-auto">${total.toFixed(2)}</strong>
            </div>
          </section>

          {/* Navigation buttons */}
          <div className="d-flex flex-column flex-sm-row flex-wrap gap-3">
            <Link to="/customerdashboard" className="btn primary-accent-btn">
              View my bookings
            </Link>

            <Link to="/venues" className="btn secondary-btn">
              Keep exploring
            </Link>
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
