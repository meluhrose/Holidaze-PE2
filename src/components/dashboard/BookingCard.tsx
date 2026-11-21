import { Link } from "react-router-dom";
import type { CustomerBooking } from "../../types/booking";
import "./BookingCard.css";

interface BookingCardProps {
  booking: CustomerBooking;
  status: "Upcoming" | "Completed";
  onCancel?: (bookingId: string) => void;
  isCancelling?: boolean;
}

export default function BookingCard({
  booking,
  status,
  onCancel,
  isCancelling = false,
}: BookingCardProps) {
  const venue = booking.venue;

  const nights = Math.max(
    0,
    Math.round(
      (new Date(booking.dateTo).getTime() -
        new Date(booking.dateFrom).getTime()) /
        (1000 * 60 * 60 * 24),
    ),
  );

  const totalPrice = (venue?.price ?? 0) * nights;

  const location = [venue?.location?.city, venue?.location?.country]
    .filter(Boolean)
    .join(", ");

  // Only future bookings can be cancelled
  const today = new Date().toISOString().slice(0, 10);
  const checkInDate = booking.dateFrom.slice(0, 10);
  const checkOutDate = booking.dateTo.slice(0, 10);

  const canCancel = status === "Upcoming" && checkInDate > today;

  return (
    <article className="customer-booking-card">
      <span
        className={`d-none ${
          status === "Upcoming" ? "status-upcoming" : "status-completed"
        }`}
      >
        {status}
      </span>

      <div className="d-flex align-items-start gap-2 gap-sm-3">
        {venue?.media?.[0]?.url ? (
          <img
            src={venue.media[0].url}
            alt={venue.media[0].alt || venue.name}
            className="customer-booking-image flex-shrink-0"
          />
        ) : (
          <div className="customer-booking-image-placeholder flex-shrink-0 d-flex align-items-center justify-content-center">
            No image
          </div>
        )}

        <div className="customer-booking-details flex-grow-1">
          <h3 className="customer-booking-name fw-bold mb-1">
            {venue?.name ?? "Venue unavailable"}
          </h3>

          {location && (
            <p className="customer-booking-location mb-1">{location}</p>
          )}

          <p className="customer-booking-dates mb-2">
            {checkInDate} – {checkOutDate} · {booking.guests} guests
          </p>

          {venue && (
            <p className="customer-booking-price fw-bold mb-2">
              ${totalPrice.toFixed(2)}
            </p>
          )}

          <div className="d-flex flex-wrap gap-2">
            {venue && (
              <Link to={`/venues/${venue.id}`} className="btn secondary-btn">
                View booking
              </Link>
            )}

            {canCancel && onCancel && (
              <button
                type="button"
                className="btn delete-btn"
                onClick={() => onCancel(booking.id)}
                disabled={isCancelling}
              >
                {isCancelling ? "Cancelling..." : "Cancel booking"}
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
