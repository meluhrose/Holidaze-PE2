import { formatDate } from "../../utils/bookingUtils";
import type { BookingSummaryProps } from "../../types/booking";

export default function BookingSummary({
  checkIn,
  checkOut,
  nights,
  price,
}: BookingSummaryProps) {
  const total = price * nights;

  return (
    <>
      <p className="booking-summary">
        {nights > 0
          ? `Selected: ${formatDate(checkIn)} – ${formatDate(checkOut)} · ${nights} ${nights === 1 ? "night" : "nights"}`
          : "Select check-in and check-out dates"}
      </p>

      {nights > 0 && (
        <div className="booking-total border-top pt-2">
          <div className="d-flex justify-content-between align-items-center gap-2 mb-2">
            <span>
              ${price} × {nights} {nights === 1 ? "night" : "nights"}
            </span>

            <strong>${total.toFixed(2)}</strong>
          </div>

          <div className="d-flex justify-content-between align-items-center gap-2">
            <span className="fw-semibold">Total</span>

            <strong className="booking-total__amount">
              ${total.toFixed(2)}
            </strong>
          </div>

          <p className="booking-note">
            Available for your dates. No charge yet.
          </p>
        </div>
      )}
    </>
  );
}
