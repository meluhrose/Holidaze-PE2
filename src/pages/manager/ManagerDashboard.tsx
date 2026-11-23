import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import DashboardLayout from "../../components/dashboard/DashBoardLayout";
import DashboardCard from "../../components/dashboard/DashboardCard";
import "../../components/dashboard/dashboard.css";
export default function ManagerDashboard() {
  const { isLoggedIn, user } = useAuth();

  if (!isLoggedIn || !user) {
    return <Navigate to="/login" replace />;
  }

  if (!user.venueManager) {
    return <Navigate to="/customerdashboard" replace />;
  }

  return (
    <DashboardLayout
      title="Venue manager dashboard"
      subtitle="Manage your properties, bookings and performance from one place."
      action={
        <button
          type="button"
          onClick={() => (window.location.href = "/create-venue")}
          className="btn primary-accent-btn"
        >
          + Add venue
        </button>
      }
    >
      {/* Venue Overview */}
      <DashboardCard
        title="Venue overview"
        className="mb-4"
        action={
          <button type="button" className="secondary-btn">
            Manage all
          </button>
        }
      >
        <p className="text-muted mb-0">Your managed venues will appear here.</p>
      </DashboardCard>

      {/* Booking Overview */}
      <DashboardCard title="Booking overview">
        <p className="text-muted mb-0">Your venue bookings will appear here.</p>
      </DashboardCard>
    </DashboardLayout>
  );
}
