import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCustomerBookings } from "../../hooks/useCustomerBookings";
import AvatarUpdate from "../../components/dashboard/AvatarUpdate";
import BookingCard from "../../components/dashboard/BookingCard";
import "./customerdashboard.css";

export default function CustomerDashboard() {
  const { isLoggedIn, user, accessToken } = useAuth();

  const { bookings, loading, error, retryBookings } = useCustomerBookings(
    user?.name,
    accessToken,
  );

  if (!isLoggedIn || !user) {
    return <Navigate to="/login" replace />;
  }

  const initials = user.name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  // Separate upcoming and completed bookings
  const now = new Date();

  const upcomingBookings = bookings
    .filter((booking) => new Date(booking.dateTo) >= now)
    .sort(
      (a, b) => new Date(a.dateFrom).getTime() - new Date(b.dateFrom).getTime(),
    );

  const pastBookings = bookings
    .filter((booking) => new Date(booking.dateTo) < now)
    .sort(
      (a, b) => new Date(b.dateTo).getTime() - new Date(a.dateTo).getTime(),
    );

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
            <div className="card border-0 shadow-sm dashboard-card">
              <div className="card-body p-4">
                <h5 className="card-title fw-bold mb-3">Profile details</h5>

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
                    className="form-control details-form-input"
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
                    className="form-control details-form-input"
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
                    className="form-control details-form-input"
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
                  <h5 className="card-title fw-bold mb-0">Your next escape</h5>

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

                {!loading &&
                  !error &&
                  upcomingBookings.map((booking) => (
                    <BookingCard
                      key={booking.id}
                      booking={booking}
                      status="Upcoming"
                    />
                  ))}
              </div>
            </section>

            {/* Booking History */}
            <section className="card border-0 shadow-sm dashboard-card">
              <div className="card-body p-4">
                <h5 className="card-title fw-bold mb-4">Booking history</h5>

                {!loading && !error && pastBookings.length === 0 && (
                  <p className="text-muted mb-0">
                    You don't have any previous stays.
                  </p>
                )}

                {!loading &&
                  !error &&
                  pastBookings.map((booking) => (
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
    </main>
  );
}
