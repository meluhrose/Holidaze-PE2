import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./customerdashboard.css";

export default function CustomerDashboard() {
  const { isLoggedIn, user } = useAuth();

  if (!isLoggedIn || !user) {
    return <Navigate to="/login" replace />;
  }

  const initials = user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <main className="flex-grow-1 py-5 dashboard-main">
      <div className="container">
        {/* Dashboard Header */}
        <div className="mb-5">
          <h1 className="fw-bold mb-2 dashboard-title">Customer dashboard</h1>
          <p className="dashboard-subtitle">Manage your profile, upcoming stays and booking history.</p>
        </div>
        <div className="row g-4">
          {/* Left Column - Profile & Details */}
          <div className="col-lg-3">
            {/* User Card */}
            <div className="card border-0 shadow-sm mb-4 dashboard-card">
              <div className="card-body p-4">
                <div className="mb-4">
                  <div className="avatar-circle">
                    {user.avatar?.url ? (
                      <img 
                        src={user.avatar.url} 
                        alt={user.avatar.alt || `${user.name}'s avatar`} 
                        className="avatar-image"
                      />
                    ) : (
                      <span className="avatar-initials">{initials}</span>
                    )}
                  </div>
                  <h4 className="mb-1 fw-bold">{user.name}</h4>
                  <p className="text-muted small mb-1">{user.email}</p>
                  <p className="text-muted small">Member since 2023</p>
                </div>
              </div>
            </div>

            {/* Profile Details Card */}
            <div className="card border-0 shadow-sm dashboard-card">
              <div className="card-body p-4">
                <h5 className="card-title fw-bold mb-3">Profile details</h5>
                
                <div className="mb-3">
                  <label className="form-label details-form-label">Full name</label>
                  <input 
                    type="text" 
                    className="form-control details-form-input" 
                    value={user.name}
                    readOnly
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label details-form-label">E-mail</label>
                  <input 
                    type="email" 
                    className="form-control details-form-input" 
                    value={user.email}
                    readOnly
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label details-form-label">Phone number</label>
                  <input 
                    type="tel" 
                    className="form-control details-form-input" 
                    placeholder="+1 (555) 012-3456"
                  />
                </div>

                <button className="primary-accent-btn w-100 fw-bold">
                  Save changes
                </button>
              </div>
            </div>
          </div>

          {/* Right Column - Bookings */}
          <div className="col-lg-9">
            {/* Your Next Escape */}
            <div className="card border-0 shadow-sm mb-4 dashboard-card">
              <div className="card-body p-4">
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <h5 className="card-title fw-bold mb-0">Your next escape</h5>
                  <span className="badge-upcoming">Upcoming</span>
                </div>

                <div className="row align-items-center">
                  <div className="col-md-4 mb-3 mb-md-0">
                    <img 
                      src="assets/oceanic-resort.jpg" 
                      alt="Oceanic Resort" 
                      className="img-fluid rounded booking-image" 
                    />
                  </div>
                  <div className="col-md-8">
                    <h6 className="fw-bold mb-1">Oceanic Resort</h6>
                    <p className="small text-muted mb-2">Outdoor suite · Room 2 · Malibu, California</p>
                    <p className="small text-muted mb-2">07–04 December 2020 · 2 guests</p>
                    <h5 className="fw-bold price-text mb-3">$200.00</h5>
                    <button className="secondary-btn">View booking</button>
                  </div>
                </div>
              </div>
            </div>

            {/* Booking History */}
            <div className="card border-0 shadow-sm dashboard-card">
              <div className="card-body p-4">
                <h5 className="card-title fw-bold mb-4">Booking history</h5>
                
                {/* Booking Item 1 */}
                <div className="booking-item mb-4 pb-4">
                  <div className="d-flex align-items-center justify-content-between">
                    <div className="d-flex align-items-center">
                      <p className="booking-image">+++</p>
                      <div>
                        <h6 className="fw-bold mb-1">Ocean View Room</h6>
                        <p className="small text-muted mb-1">Beachfront Resort · Miami, USA</p>
                        <p className="small text-muted">16–29 Aug 2020 · 2 guests</p>
                      </div>
                    </div>
                    <div className="text-end">
                      <h6 className="fw-bold mb-2">$420.00</h6>
                      <span className="badge-status">Completed</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}