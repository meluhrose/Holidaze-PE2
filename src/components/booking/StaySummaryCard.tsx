import type { StaySummaryCardProps } from "../../types/booking";
import { parseDate, formatDate } from "../../utils/bookingUtils";
import LocationIcon from "../../assets/images/icons/location-icon.svg";
import "./StaySummaryCard.css";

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

  // Calculate total price
  const total = nights === null ? null : venue.price * nights;

  // Venue information
  const venueImage = venue.media?.[0];

  const location = [venue.location?.city, venue.location?.country]
    .filter(Boolean)
    .join(", ");

  return (
    <aside className="stay-summary-card bg-white border rounded-4 p-4">
      <h2 className="booking-section-title mb-3">Your stay</h2>

      {/* Venue image */}
      {venueImage && (
        <img
          src={venueImage.url}
          alt={venueImage.alt || venue.name}
          className="stay-summary-image img-fluid w-100 rounded-3"
        />
      )}

      {/* Venue information */}
      <div className="mt-3">
        <h3 className="stay-summary-venue-title mb-2">{venue.name}</h3>

        {location && (
          <p className="d-flex align-items-center gap-2 small text-secondary mb-0">
            <img
              src={LocationIcon}
              alt=""
              aria-hidden="true"
              className="location-icon"
            />
            <span>{location}</span>
          </p>
        )}
      </div>

      <hr className="my-4" />

      {/* Booking details */}
      <div className="d-flex flex-column gap-3">
        <div className="d-flex justify-content-between gap-3">
          <span>Check-in</span>
          <strong className="text-end">
            {checkIn ? formatDate(checkIn) : "Not selected"}
          </strong>
        </div>

        <div className="d-flex justify-content-between gap-3">
          <span>Check-out</span>
          <strong className="text-end">
            {checkOut ? formatDate(checkOut) : "Not selected"}
          </strong>
        </div>

        <div className="d-flex justify-content-between gap-3">
          <span>Stay</span>
          <strong className="text-end">
            {nights === null
              ? "Dates not selected"
              : `${nights} ${nights === 1 ? "night" : "nights"}`}{" "}
            · {guests} {guests === 1 ? "guest" : "guests"}
          </strong>
        </div>
      </div>

      <hr className="my-4" />

      {/* Price breakdown */}
      <div className="d-flex justify-content-between gap-3">
        <span>
          {nights === null
            ? "Select dates for pricing"
            : `$${venue.price} × ${nights} ${nights === 1 ? "night" : "nights"}`}
        </span>

        <strong className="text-end">
          {total === null ? "—" : `$${total.toFixed(2)}`}
        </strong>
      </div>

      <hr className="my-4" />

      {/* Total */}
      <div className="d-flex justify-content-between align-items-center gap-3">
        <strong>Total</strong>
        <strong className="stay-summary-total-amount">
          {total === null ? "—" : `$${total.toFixed(2)}`}
        </strong>
      </div>
    </aside>
  );
}
