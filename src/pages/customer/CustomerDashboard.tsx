import { useState, useRef } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { cancelBooking } from "../../api/bookings";
import { categoriseBookings } from "../../utils/categoriseBookings";
import { useCustomerBookings } from "../../hooks/useCustomerBookings";
import AvatarUpdate from "../../components/dashboard/AvatarUpdate";
import BookingCard from "../../components/dashboard/BookingCard";
import "./customerdashboard.css";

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

  // Categorize bookings
  const visibleBookings = bookings.filter(
    (booking) => !cancelledBookingIds.includes(booking.id),
  );

  const { upcomingBookings, completedBookings } =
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

  // Generate user initials
  const initials = user.name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <main className="flex-grow-1 py-5 dashboard-main">
      <div className="container">
        {/* Dashboard Header */}
        <div className="mb-5">
          <h1 className="fw-bold mb-2 dashboard-title">Customer dashboard</h1>
          <p className="dashboard-subtitle">
            Manage your profile, upcoming stays and booking history.
          </p>
        </div>

        <div className="row g-4">
          {/* Left Column - Profile */}
          <div className="col-12 col-lg-3">
            {/* User Card */}
            <div className="card border-0 shadow-sm mb-4 dashboard-card">
              <div className="card-body p-4">
                <div className="mb-4">
                  <div className="profile-avatar-wrapper">
                    {user.avatar?.url ? (
                      <img
                        src={user.avatar.url}
                        alt={user.avatar.alt || "Profile avatar"}
                        className="profile-avatar"
                      />
                    ) : (
                      <div className="profile-avatar-placeholder">
                        {initials}
                      </div>
                    )}

                    <AvatarUpdate />
                  </div>
                </div>

                <h4 className="mb-1 fw-bold">{user.name}</h4>
                <p className="text-muted small mb-0">{user.email}</p>
              </div>
            </div>

            {/* Profile Details Card */}
            <div className="card border-0 border-1 shadow-sm dashboard-card">
              <div className="card-body p-4">
                <h3 className="card-title fw-bold mb-3">Profile details</h3>

                <div className="mb-3">
                  <label
                    htmlFor="profile-name"
                    className="form-label details-form-label"
                  >
                    Username
                  </label>
                  <input
                    id="profile-name"
                    type="text"
                    className="form-control details-form-input booking-input"
                    value={user.name}
                    readOnly
                  />
                </div>

                <div className="mb-3">
                  <label
                    htmlFor="profile-email"
                    className="form-label details-form-label"
                  >
                    E-mail
                  </label>
                  <input
                    id="profile-email"
                    type="email"
                    className="form-control details-form-input booking-input"
                    value={user.email}
                    readOnly
                  />
                </div>

                <div className="mb-4">
                  <label
                    htmlFor="profile-phone"
                    className="form-label details-form-label"
                  >
                    Phone number
                  </label>
                  <input
                    id="profile-phone"
                    type="tel"
                    className="form-control details-form-input booking-input"
                    placeholder="Not provided"
                    readOnly
                  />
                </div>

                {/* Profile editing will be implemented later */}
                <button
                  type="button"
                  className="primary-accent-btn w-100 fw-bold"
                  disabled
                >
                  Edit profile
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Bookings */}
          <div className="col-12 col-lg-9">
            {/* Your Next Escape */}
            <section className="card border-0 shadow-sm mb-4 dashboard-card">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h2 className="card-title fw-bold mb-0">Your next escape</h2>

                  {upcomingBookings.length > 0 && (
                    <span className="badge-upcoming">Upcoming</span>
                  )}
                </div>

                {loading && (
                  <p className="text-muted" role="status">
                    Loading your bookings...
                  </p>
                )}

                {error && (
                  <div className="alert alert-danger" role="alert">
                    <p className="mb-2">{error}</p>
                    <button
                      type="button"
                      className="btn btn-outline-danger btn-sm"
                      onClick={retryBookings}
                    >
                      Try again
                    </button>
                  </div>
                )}
                {!loading && !error && upcomingBookings.length === 0 && (
                  <p className="text-muted mb-0">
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
              </div>
            </section>

            {/* Booking History */}
            <section className="card border-0 shadow-sm dashboard-card">
              <div className="card-body p-4">
                <h2 className="card-title fw-bold mb-4">Booking history</h2>
                {!loading && !error && completedBookings.length === 0 && (
                  <p className="text-muted mb-0">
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
              </div>
            </section>
          </div>
        </div>
      </div>

      {bookingToCancel && (
        <div className="cancel-modal-overlay">
          <div
            className="cancel-modal"
            tabIndex={-1}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-modal-title"
            aria-describedby="cancel-modal-description"
          >
            <div className="cancel-modal-header">
              <h2 id="cancel-modal-title">Cancel booking?</h2>
              <button
                type="button"
                className="cancel-modal-close"
                onClick={() => setBookingToCancel(null)}
                disabled={cancellingBookingId !== null}
                aria-label="Close confirmation"
              >
                &times;
              </button>
            </div>

            <div className="cancel-modal-body">
              <p id="cancel-modal-description">
                Are you sure you want to cancel your booking? This action cannot
                be undone.
              </p>
            </div>

            <div className="cancel-modal-footer">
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
                {cancellingBookingId ? "Cancelling..." : "Yes, cancel booking"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
