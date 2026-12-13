import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useManagerVenues } from "../../hooks/useManagerVenue";
import { useManagerVenueDeletion } from "../../hooks/useManagerVenueDeletion";

import DashboardLayout from "../../components/dashboard/DashBoardLayout";
import ManagerVenueOverview from "../../components/dashboard/ManagerVenueOverview";
import ManagerBookingOverview from "../../components/dashboard/ManagerBookingOverview";
import DeleteVenueModal from "../../components/venues/DeleteVenueModal";

export default function ManagerDashboard() {
  const { isLoggedIn, user, accessToken } = useAuth();
  const navigate = useNavigate();

  const { venues, loading, error, retryVenues, removeVenue } =
    useManagerVenues();

  const {
    isDeleting,
    deleteError,
    venueToDelete,
    successMessage,
    openDeleteModal,
    closeDeleteModal,
    handleConfirmDeletion,
    clearSuccessMessage,
  } = useManagerVenueDeletion(removeVenue);

  // Verify authentication
  if (!isLoggedIn || !user || !accessToken) {
    return <Navigate to="/login" replace />;
  }

  // Verify venue manager permissions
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
          onClick={() => navigate("/create-venue")}
          className="btn primary-accent-btn"
        >
          + Add venue
        </button>
      }
    >
      {/* Success message */}
      {successMessage && (
        <div className="alert alert-success alert-dismissible" role="status">
          {successMessage}

          <button
            type="button"
            className="btn-close"
            aria-label="Dismiss success message"
            onClick={clearSuccessMessage}
          />
        </div>
      )}

      {/* Venue Overview */}
      <ManagerVenueOverview
        venues={venues}
        loading={loading}
        error={error}
        isDeleting={isDeleting}
        onRetry={retryVenues}
        onDelete={openDeleteModal}
      />

      {/* Booking Overview */}
      <ManagerBookingOverview
        venues={venues}
        loading={loading}
        error={error}
        onRetry={retryVenues}
      />

      {/* Delete venue confirmation modal */}
      {venueToDelete && (
        <DeleteVenueModal
          venueName={venueToDelete.name}
          isDeleting={isDeleting}
          deleteError={deleteError}
          onConfirm={handleConfirmDeletion}
          onCancel={closeDeleteModal}
        />
      )}
    </DashboardLayout>
  );
}
