import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useManagerVenues } from "../../hooks/useManagerVenue";
import { useDeleteVenue } from "../../hooks/useDeleteVenue";

import type { Venue } from "../../types/venue";

import DashboardLayout from "../../components/dashboard/DashBoardLayout";
import DashboardCard from "../../components/dashboard/DashboardCard";
import ManagerVenueCard from "../../components/dashboard/ManageVenueCard";
import DeleteVenueModal from "../../components/venues/DeleteVenueModal";
import ManagerBookingCard from "../../components/dashboard/ManageBookingCard";

export default function ManagerDashboard() {
  const { isLoggedIn, user, accessToken } = useAuth();
  const navigate = useNavigate();

  const { venues, loading, error, retryVenues, removeVenue } =
    useManagerVenues();
  const managedBookings = venues
    .flatMap((venue) =>
      (venue.bookings ?? []).map((booking) => ({
        ...booking,
        venueId: venue.id,
        venueName: venue.name,
        pricePerNight: venue.price,
      })),
    )
    .sort(
      (first, second) =>
        new Date(first.dateFrom).getTime() -
        new Date(second.dateFrom).getTime(),
    );

  const { isDeleting, deleteError, handleDelete, clearDeleteError } =
    useDeleteVenue();

  const [isManagingVenues, setIsManagingVenues] = useState(false);
  const [venueToDelete, setVenueToDelete] = useState<Venue | null>(null);
  const [successMessage, setSuccessMessage] = useState("");

  // Open deletion confirmation modal
  function openDeleteModal(venue: Venue) {
    clearDeleteError();
    setSuccessMessage("");
    setVenueToDelete(venue);
  }

  // Close deletion confirmation modal
  function closeDeleteModal() {
    if (isDeleting) return;

    clearDeleteError();
    setVenueToDelete(null);
  }

  // Confirm venue deletion
  async function handleConfirmDeletion() {
    if (!venueToDelete) return;

    const success = await handleDelete(venueToDelete);

    if (success) {
      removeVenue(venueToDelete.id);
      setVenueToDelete(null);
      setSuccessMessage("Venue successfully deleted.");
    }
  }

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
            onClick={() => setSuccessMessage("")}
          />
        </div>
      )}

      {/* Venue Overview */}
      <DashboardCard
        title="Venue overview"
        className="mb-4"
        action={
          <button
            type="button"
            className="btn secondary-btn"
            disabled={loading || venues.length === 0 || isDeleting}
            aria-pressed={isManagingVenues}
            onClick={() => setIsManagingVenues((previous) => !previous)}
          >
            {isManagingVenues ? "Done" : "Manage all"}
          </button>
        }
      >
        {/* Loading state */}
        {loading && (
          <div className="text-center py-4" role="status">
            <div className="spinner-border" aria-hidden="true" />
            <p className="text-body-secondary mt-2 mb-0">
              Loading your venues...
            </p>
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="alert alert-danger mb-0" role="alert">
            <p>{error}</p>

            <button
              type="button"
              className="btn secondary-btn"
              onClick={retryVenues}
            >
              Try again
            </button>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && venues.length === 0 && (
          <div className="text-center py-4">
            <i className="bi bi-house-door fs-2" aria-hidden="true" />

            <h3 className="fs-6 mt-3 mb-2 fw-semibold">No venues yet</h3>

            <p className="text-body-secondary">
              Create your first venue to start welcoming guests.
            </p>

            <button
              type="button"
              className="btn primary-accent-btn"
              onClick={() => navigate("/create-venue")}
            >
              + Add venue
            </button>
          </div>
        )}

        {/* Managed venues */}
        {!loading && !error && venues.length > 0 && (
          <div className="d-flex flex-column">
            {venues.map((venue) => (
              <ManagerVenueCard
                key={venue.id}
                venue={venue}
                isManaging={isManagingVenues}
                onDelete={openDeleteModal}
              />
            ))}
          </div>
        )}
      </DashboardCard>
      {/* Booking Overview */}
      <DashboardCard title="Booking overview">
        {/* Loading state */}
        {loading && (
          <p className="text-body-secondary mb-0" role="status">
            Loading your venue bookings...
          </p>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="alert alert-danger mb-0" role="alert">
            <p>{error}</p>

            <button
              type="button"
              className="btn secondary-btn"
              onClick={retryVenues}
            >
              Try again
            </button>
          </div>
        )}

        {/* Empty state */}
        {!loading && !error && managedBookings.length === 0 && (
          <p className="text-body-secondary mb-0">
            No bookings have been made for your venues yet.
          </p>
        )}

        {/* Managed bookings */}
        {!loading && !error && managedBookings.length > 0 && (
          <div className="d-flex flex-column gap-3">
            {managedBookings.map((booking) => (
              <ManagerBookingCard
                key={`${booking.venueId}-${booking.id}`}
                booking={booking}
              />
            ))}
          </div>
        )}
      </DashboardCard>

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
