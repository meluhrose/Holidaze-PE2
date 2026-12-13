import { useState, useRef } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { cancelBooking } from "../../api/bookings";
import { categoriseBookings } from "../../utils/categoriseBookings";
import { useCustomerBookings } from "../../hooks/useCustomerBookings";
import BookingCard from "../../components/dashboard/BookingCard";
import DashboardLayout from "../../components/dashboard/DashBoardLayout";
import DashboardCard from "../../components/dashboard/DashboardCard";

export default function CustomerDashboard() {
  const { isLoggedIn, user, accessToken } = useAuth();

  const [cancellingBookingId, setCancellingBookingId] = useState<string | null>(
    null,
  );

  const [cancellationError, setCancellationError] = useState<string | null>(
    null,
  );

  const [bookingToCancel, setBookingToCancel] = useState<string | null>(null);

  const [cancelledBookingIds, setCancelledBookingIds] = useState<string[]>([]);

  const [cancellationSuccess, setCancellationSuccess] = useState<string | null>(
    null,
  );

  const cancellationInProgress = useRef(false);

  const { bookings, loading, error, retryBookings } = useCustomerBookings(
    user?.name,
    accessToken,
  );

  const visibleBookings = bookings.filter(
    (booking) => !cancelledBookingIds.includes(booking.id),
  );

  const { currentBookings, upcomingBookings, completedBookings } =
    categoriseBookings(visibleBookings);

  function handleCancelBooking(bookingId: string) {
    if (cancellationInProgress.current) return;

    const booking = upcomingBookings.find((item) => item.id === bookingId);

    const today = new Date().toISOString().slice(0, 10);

    if (!booking || booking.dateFrom.slice(0, 10) <= today) {
      setCancellationError("This booking can no longer be cancelled.");
      return;
    }

    setCancellationError(null);
    setCancellationSuccess(null);
    setBookingToCancel(bookingId);
  }

  // Confirm booking cancellation
  async function handleConfirmCancellation() {
    if (!bookingToCancel || cancellationInProgress.current) return;

    if (!accessToken) {
      setCancellationError("You must be logged in to cancel a booking.");
      setBookingToCancel(null);
      return;
    }

    const booking = upcomingBookings.find(
      (item) => item.id === bookingToCancel,
    );

    const today = new Date().toISOString().slice(0, 10);

    if (!booking || booking.dateFrom.slice(0, 10) <= today) {
      setCancellationError("This booking can no longer be cancelled.");
      setBookingToCancel(null);
      return;
    }

    const bookingId = bookingToCancel;

    cancellationInProgress.current = true;
    setCancellingBookingId(bookingId);
    setCancellationError(null);

    try {
      await cancelBooking(bookingId, accessToken);

      setCancelledBookingIds((previous) => [...previous, bookingId]);

      setCancellationSuccess("Your booking has been cancelled successfully.");

      setBookingToCancel(null);
      retryBookings();
    } catch (err) {
      setCancellationError(
        err instanceof Error
          ? err.message
          : "Unable to cancel your booking. Please try again.",
      );

      setBookingToCancel(null);
    } finally {
      cancellationInProgress.current = false;
      setCancellingBookingId(null);
    }
  }

  // Redirect unauthenticated users
  if (!isLoggedIn || !user) {
    return <Navigate to="/login" replace />;
  }
  return (
    <>
      <DashboardLayout
        title="Customer dashboard"
        subtitle="Manage your profile, current stays, upcoming bookings and booking history."
      >
        {/* Current Bookings */}
        {!loading && !error && currentBookings.length > 0 && (
          <DashboardCard title="Your current stay" className="mb-4">
            {currentBookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                status="Current"
              />
            ))}
          </DashboardCard>
        )}

        {/* Your Next Escape */}
        <DashboardCard title="Your next escape" className="mb-4">
          {loading && (
            <p className="text-body-secondary mb-0" role="status">
              Loading your bookings...
            </p>
          )}

          {error && (
            <div className="alert alert-danger" role="alert">
              <p className="mb-2">{error}</p>

              <button
                type="button"
                className="btn secondary-btn"
                onClick={retryBookings}
              >
                Try again
              </button>
            </div>
          )}

          {!loading && !error && upcomingBookings.length === 0 && (
            <p className="text-body-secondary mb-0">
              You don't have any upcoming bookings.
            </p>
          )}

          {cancellationSuccess && (
            <div className="alert alert-success" role="status">
              {cancellationSuccess}
            </div>
          )}

          {cancellationError && (
            <div className="alert alert-danger" role="alert">
              {cancellationError}
            </div>
          )}

          {!loading &&
            !error &&
            upcomingBookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                status="Upcoming"
                onCancel={handleCancelBooking}
                isCancelling={cancellingBookingId === booking.id}
              />
            ))}
        </DashboardCard>

        {/* Booking History */}
        <DashboardCard title="Booking history">
          {!loading && !error && completedBookings.length === 0 && (
            <p className="text-body-secondary mb-0">
              You don't have any previous stays.
            </p>
          )}

          {!loading &&
            !error &&
            completedBookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                status="Completed"
              />
            ))}
        </DashboardCard>
      </DashboardLayout>

      {/* Keep your existing Cancellation Confirmation Modal here */}

      {/* Cancellation Confirmation Modal */}
      {bookingToCancel && (
        <div
          className="modal d-block bg-dark bg-opacity-50"
          tabIndex={-1}
          role="dialog"
          aria-modal="true"
          aria-labelledby="cancel-modal-title"
          aria-describedby="cancel-modal-description"
          aria-busy={cancellingBookingId !== null}
        >
          <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content confirmation-modal">
              <div className="modal-header">
                <h2 id="cancel-modal-title" className="modal-title">
                  Cancel booking?
                </h2>

                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setBookingToCancel(null)}
                  disabled={cancellingBookingId !== null}
                  aria-label="Close confirmation"
                />
              </div>

              <div className="modal-body">
                <p id="cancel-modal-description" className="mb-0">
                  Are you sure you want to cancel your booking? This action
                  cannot be undone.
                </p>
              </div>

              <div className="modal-footer flex-column flex-sm-row align-items-stretch gap-2">
                <button
                  type="button"
                  className="btn secondary-btn"
                  onClick={() => setBookingToCancel(null)}
                  disabled={cancellingBookingId !== null}
                >
                  Keep booking
                </button>

                <button
                  type="button"
                  className="btn delete-btn"
                  onClick={handleConfirmCancellation}
                  disabled={cancellingBookingId !== null}
                >
                  {cancellingBookingId !== null
                    ? "Cancelling..."
                    : "Yes, cancel booking"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
