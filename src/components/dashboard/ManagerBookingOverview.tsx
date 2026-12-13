import type { Venue } from "../../types/venue";
import { categoriseBookings } from "../../utils/categoriseBookings";
import DashboardCard from "./DashboardCard";
import DashboardError from "./DashboardError";
import ManagerBookingSection from "./ManagerBookingSection";

interface ManagerBookingOverviewProps {
  venues: Venue[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

export default function ManagerBookingOverview({
  venues,
  loading,
  error,
  onRetry,
}: ManagerBookingOverviewProps) {
  // Retrieve bookings from all managed venues
  const managedBookings = venues.flatMap((venue) =>
    (venue.bookings ?? []).map((booking) => ({
      ...booking,
      venueId: venue.id,
      venueName: venue.name,
      pricePerNight: venue.price,
    })),
  );

  // Categorise and sort bookings
  const { currentBookings, upcomingBookings, completedBookings } =
    categoriseBookings(managedBookings);

  return (
    <DashboardCard title="Booking overview">
      {loading ? (
        <p className="text-body-secondary mb-0" role="status">
          Loading your venue bookings...
        </p>
      ) : error ? (
        <DashboardError error={error} onRetry={onRetry} />
      ) : managedBookings.length === 0 ? (
        <p className="text-body-secondary mb-0">
          No bookings have been made for your venues yet.
        </p>
      ) : (
        <div className="d-flex flex-column gap-4">
          {currentBookings.length > 0 && (
            <ManagerBookingSection
              title="Current bookings"
              id="current-bookings-title"
              bookings={currentBookings}
              emptyMessage="There are no current bookings."
            />
          )}

          <ManagerBookingSection
            title="Upcoming bookings"
            id="upcoming-bookings-title"
            bookings={upcomingBookings}
            emptyMessage="There are no upcoming bookings."
          />

          <ManagerBookingSection
            title="Completed bookings"
            id="completed-bookings-title"
            bookings={completedBookings}
            emptyMessage="There are no completed bookings."
            className="border-top pt-4"
          />
        </div>
      )}
    </DashboardCard>
  );
}
