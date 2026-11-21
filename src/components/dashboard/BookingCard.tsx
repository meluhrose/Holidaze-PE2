import { Link } from "react-router-dom";
import type { CustomerBooking } from "../../types/booking";
import "./BookingCard.css";

interface BookingCardProps {
  booking: CustomerBooking;
  status: "Upcoming" | "Completed";
}

export default function BookingCard({ booking, status }: BookingCardProps) {
  const venue = booking.venue;

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "long",
      year: "numeric",
      timeZone: "UTC",
    });

  const checkIn = formatDate(booking.dateFrom);
  const checkOut = formatDate(booking.dateTo);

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
            {checkIn} – {checkOut} · {booking.guests} guests
          </p>

          {venue && (
            <p className="customer-booking-price fw-bold mb-2">
              ${totalPrice.toFixed(2)}
            </p>
          )}

          {venue && (
            <Link to={`/venues/${venue.id}`} className="btn secondary-btn ">
              View booking
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
