import { formatDate } from "../../utils/bookingUtils";

interface BookingSummaryProps {
  checkIn: string;
  checkOut: string;
  nights: number;
  price: number;
}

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
          ? `Selected: ${formatDate(checkIn)} – ${formatDate(checkOut)}
             · ${nights} ${nights === 1 ? "night" : "nights"}`
          : "Select check-in and check-out dates"}
      </p>

      {nights > 0 && (
        <div className="booking-total">
          <span>
            ${price} × {nights} {nights === 1 ? "night" : "nights"}
          </span>

          <strong>${total.toFixed(2)}</strong>

          <span className="booking-total__label">Total</span>

          <strong className="booking-total__amount">
            ${total.toFixed(2)}
          </strong>

          <p className="booking-note">
            Available for your dates. No charge yet.
          </p>
        </div>
      )}
    </>
  );
}