import type { ManagerBooking } from "../../types/booking";
import ManagerBookingCard from "./ManageBookingCard";

interface ManagerBookingSectionProps {
  title: string;
  id: string;
  bookings: ManagerBooking[];
  emptyMessage: string;
  className?: string;
}

export default function ManagerBookingSection({
  title,
  id,
  bookings,
  emptyMessage,
  className,
}: ManagerBookingSectionProps) {
  return (
    <section className={className} aria-labelledby={id}>
      <h3 id={id} className="manager-booking-section-title mb-3">
        {title}
      </h3>

      {bookings.length === 0 ? (
        <p className="text-body-secondary mb-0">{emptyMessage}</p>
      ) : (
        <div className="d-flex flex-column gap-3">
          {bookings.map((booking) => (
            <ManagerBookingCard
              key={`${booking.venueId}-${booking.id}`}
              booking={booking}
            />
          ))}
        </div>
      )}
    </section>
  );
}
