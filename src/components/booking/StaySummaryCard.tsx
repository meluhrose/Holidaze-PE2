import type { StaySummaryCardProps } from "../../types/booking";
import { parseDate, formatDate } from "../../utils/bookingUtils";

export default function StaySummaryCard({
  venue,
  checkIn,
  checkOut,
  guests,
}: StaySummaryCardProps) {
  // Calculate number of nights
  const nights =
    checkIn && checkOut
      ? Math.round(
          (parseDate(checkOut).getTime() - parseDate(checkIn).getTime()) /
            86_400_000,
        )
      : null;

  const total = nights === null ? null : venue.price * nights;

  // Venue information
  const venueImage = venue.media?.[0];

  const location = [venue.location?.city, venue.location?.country]
    .filter(Boolean)
    .join(", ");

  return (
    <aside className="card booking-card stay-summary-card w-100 rounded-4 p-3 p-md-4">
      <h2 className="booking-section-title fw-bold mb-3">Your stay</h2>

      {venueImage && (
        <img
          src={venueImage.url}
          alt={venueImage.alt || venue.name}
          className="stay-summary-image w-100 object-fit-cover rounded-3"
        />
      )}

      {/* Venue information */}
      <div className="mt-3">
        <h3 className="stay-summary-venue-title fw-bold mb-2">{venue.name}</h3>

        {location && (
          <p className="d-flex align-items-center gap-2 small text-body-secondary mb-0">
            <i
              className="venue-location__pin bi bi-geo-alt flex-shrink-0"
              aria-hidden="true"
            />
            <span>{location}</span>
          </p>
        )}
      </div>

      <hr className="my-3 my-md-4" />

      {/* Booking details */}
      <div className="d-flex flex-column gap-3">
        <div className="d-flex flex-wrap justify-content-between gap-2">
          <span>Check-in</span>

          <strong className="text-end ms-auto">
            {checkIn ? formatDate(checkIn) : "Not selected"}
          </strong>
        </div>

        <div className="d-flex flex-wrap justify-content-between gap-2">
          <span>Check-out</span>

          <strong className="text-end ms-auto">
            {checkOut ? formatDate(checkOut) : "Not selected"}
          </strong>
        </div>

        <div className="d-flex flex-wrap justify-content-between gap-2">
          <span>Stay</span>

          <strong className="text-end ms-auto">
            {nights === null
              ? "Dates not selected"
              : `${nights} ${nights === 1 ? "night" : "nights"}`}{" "}
            · {guests} {guests === 1 ? "guest" : "guests"}
          </strong>
        </div>
      </div>

      <hr className="my-3 my-md-4" />

      {/* Price breakdown */}
      <div className="d-flex flex-wrap justify-content-between gap-2">
        <span>
          {nights === null
            ? "Select dates for pricing"
            : `$${venue.price} × ${nights} ${nights === 1 ? "night" : "nights"}`}
        </span>

        <strong className="text-end ms-auto">
          {total === null ? "—" : `$${total.toFixed(2)}`}
        </strong>
      </div>

      <hr className="my-3 my-md-4" />

      {/* Total */}
      <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
        <strong>Total</strong>

        <strong className="stay-summary-total-amount text-end ms-auto">
          {total === null ? "—" : `$${total.toFixed(2)}`}
        </strong>
      </div>
    </aside>
  );
}
