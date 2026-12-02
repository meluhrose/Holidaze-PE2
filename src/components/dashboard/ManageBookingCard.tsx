interface ManagerBookingCardProps {
  booking: {
    id: string;
    venueName: string;
    dateFrom: string;
    dateTo: string;
    guests: number;
    pricePerNight: number;
    customer?: {
      name: string;
      avatar?: {
        url: string;
        alt?: string;
      };
    };
  };
}

export default function ManagerBookingCard({
  booking,
}: ManagerBookingCardProps) {
  const checkIn = new Date(booking.dateFrom);
  const checkOut = new Date(booking.dateTo);

  const today = new Date().toISOString().slice(0, 10);
  const checkInDate = booking.dateFrom.slice(0, 10);
  const checkOutDate = booking.dateTo.slice(0, 10);

  const nights = Math.max(
    0,
    Math.round(
      (checkOut.getTime() - checkIn.getTime()) / (1000 * 60 * 60 * 24),
    ),
  );

  const totalPrice = nights * booking.pricePerNight;

  const status =
    today >= checkOutDate
      ? "Completed"
      : today >= checkInDate
        ? "Checked in"
        : "Upcoming";

  const guestName = booking.customer?.name || "Guest";
  const guestAvatar = booking.customer?.avatar;

  const initials = guestName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const formattedCheckIn = checkIn.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    timeZone: "UTC",
  });

  return (
    <article className="manager-booking-card bg-white border rounded-3 p-3">
      <div className="d-flex flex-column flex-lg-row align-items-lg-center gap-3">
        {/* Guest information */}
        <div className="d-flex align-items-center gap-3 flex-grow-1">
          <div className="manager-guest-avatar d-flex align-items-center justify-content-center rounded-circle overflow-hidden flex-shrink-0 fw-bold">
            {guestAvatar?.url ? (
              <img
                src={guestAvatar.url}
                alt={guestAvatar.alt || `${guestName}'s avatar`}
                className="w-100 h-100 object-fit-cover"
              />
            ) : (
              <span>{initials}</span>
            )}
          </div>

          <div className="manager-booking-info flex-grow-1">
            <h3 className="manager-booking-title fw-bold mb-1">{guestName}</h3>

            <p className="small text-body-secondary mb-0">
              {booking.venueName} · {nights} {nights === 1 ? "night" : "nights"}
            </p>

            <p className="small text-body-secondary mb-0">
              {booking.guests} {booking.guests === 1 ? "guest" : "guests"}
            </p>
          </div>
        </div>

        {/* Booking price, dates and status */}
        <div className="manager-booking-summary d-flex flex-wrap align-items-center justify-content-between gap-3">
          {/* Price and dates */}
          <div className="text-start text-lg-end">
            <p className="fw-bold mb-1">${totalPrice.toFixed(2)}</p>

            <p className="small text-body-secondary mb-0">
              Check-in {formattedCheckIn}
            </p>

            <p className="small text-body-secondary mb-0">
              Check-out{" "}
              {checkOut.toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                timeZone: "UTC",
              })}
            </p>
          </div>

          {/* Booking status */}
          <span
            className={`badge manager-booking-status rounded-pill ${
              status === "Completed" ? "status-completed" : "status-active"
            }`}
          >
            {status}
          </span>
        </div>
      </div>
    </article>
  );
}
