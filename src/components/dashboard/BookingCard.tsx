import { Link } from "react-router-dom";
import type { CustomerBooking } from "../../types/booking";
import { formatBookingDates } from "../../utils/formatBookingDates";

interface BookingCardProps {
  booking: CustomerBooking;
  status: "Current" | "Upcoming" | "Completed";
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

  const canCancel = status === "Upcoming" && checkInDate > today;
  const statusBadge = `badge-${status.toLowerCase()}`;

  // Compact layout for completed bookings
  if (status === "Completed") {
    return (
      <article className="customer-booking-card">
        <div className="booking-history-row d-flex flex-wrap align-items-center gap-3">
          {/* Venue image */}
          {venue?.media?.[0]?.url ? (
            <img
              src={venue.media[0].url}
              alt={venue.media[0].alt || venue.name}
              decoding="async"
              className="booking-history-image rounded-2 object-fit-cover flex-shrink-0"
            />
          ) : (
            <div className="booking-history-image booking-history-placeholder rounded-2 flex-shrink-0 d-flex align-items-center justify-content-center">
              <i className="bi bi-house" aria-hidden="true" />
            </div>
          )}

          {/* Booking information */}
          <div className="customer-booking-details flex-grow-1">
            <h3 className="booking-history-name fw-bold mb-1">
              {venue?.name ?? "Venue unavailable"}
            </h3>

            {location && (
              <p className="small text-body-secondary mb-1">{location}</p>
            )}

            <p className="small text-body-secondary mb-0">
              {formatBookingDates(booking.dateFrom, booking.dateTo)} ·{" "}
              {booking.guests} {booking.guests === 1 ? "guest" : "guests"}
            </p>
          </div>

          {/* Price and booking status */}
          <div className="booking-history-summary d-flex d-sm-block align-items-center justify-content-between gap-2 text-end flex-shrink-0">
            {venue && (
              <p className="booking-history-price fw-bold mb-0 mb-sm-1">
                ${totalPrice.toFixed(2)}
              </p>
            )}

            <span className={`badge ${statusBadge} rounded-pill`}>
              {status}
            </span>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="customer-booking-card">
      <div className="d-flex align-items-start gap-2 gap-sm-3">
        {/* Venue image */}
        {venue?.media?.[0]?.url ? (
          <img
            src={venue.media[0].url}
            alt={venue.media[0].alt || venue.name}
            loading="lazy"
            decoding="async"
            className="customer-booking-image flex-shrink-0 object-fit-cover rounded-2 d-block"
          />
        ) : (
          <div className="customer-booking-image-placeholder flex-shrink-0 rounded-2 d-flex align-items-center justify-content-center small text-body-secondary">
            No image
          </div>
        )}

        {/* Booking information */}
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
          <h3 className="customer-booking-name fw-bold mb-0">
            {venue?.name ?? "Venue unavailable"}
          </h3>

          <span className={`badge ${statusBadge} rounded-pill`}>{status}</span>
        </div>

        {location && (
          <p className="small text-body-secondary mb-1">{location}</p>
        )}

        <p className="small mb-2">
          {formatBookingDates(booking.dateFrom, booking.dateTo)} ·{" "}
          {booking.guests} guests
        </p>

        {venue && (
          <p className="customer-booking-price fw-bold mb-2">
            ${totalPrice.toFixed(2)}
          </p>
        )}

        {/* Booking actions */}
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
              aria-busy={isCancelling}
            >
              {isCancelling ? "Cancelling..." : "Cancel booking"}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
