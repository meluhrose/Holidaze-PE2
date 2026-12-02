import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useDeleteVenue } from "../../hooks/useDeleteVenue";

import type { Venue } from "../../types/venue";

import DeleteVenueModal from "./DeleteVenueModal";

interface VenueManagementPanelProps {
  venue: Venue;
}

export default function VenueManagementPanel({
  venue,
}: VenueManagementPanelProps) {
  const navigate = useNavigate();
  const { user, isLoggedIn, accessToken } = useAuth();

  const { isDeleting, deleteError, handleDelete, clearDeleteError } =
    useDeleteVenue();

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Verify venue ownership and permissions
  const isOwner =
    isLoggedIn &&
    Boolean(accessToken) &&
    user?.venueManager === true &&
    venue.owner?.name === user.name;

  // Open deletion confirmation modal
  function openDeleteModal() {
    clearDeleteError();
    setShowDeleteModal(true);
  }

  // Close deletion confirmation modal
  function closeDeleteModal() {
    if (isDeleting) return;

    clearDeleteError();
    setShowDeleteModal(false);
  }

  // Confirm venue deletion
  async function handleConfirmDeletion() {
    const success = await handleDelete(venue);

    if (success) {
      setShowDeleteModal(false);

      navigate("/managerdashboard", {
        replace: true,
        state: {
          successMessage: "Venue successfully deleted.",
        },
      });
    }
  }

  // Prevent unauthorized access
  if (!isOwner) return null;

  return (
    <>
      <aside
        className="venue-management-panel card w-100 p-4 mb-4 sticky-md-top"
        aria-labelledby="venue-management-panel-title"
      >
        {/* Management heading */}
        <h2 id="venue-management-panel-title" className="fw-bold mb-1">
          Manage your venue
        </h2>

        <p className="management-subtitle mb-2">
          Manage your property and bookings.
        </p>

        {/* Ownership badge */}
        <span className="ownership-badge badge rounded-pill align-self-start fw-semibold">
          You own this venue
        </span>

        {/* Management actions */}
        <div className="management-actions d-flex flex-column gap-2 mt-3 mb-4">
          <button
            type="button"
            className="btn primary-accent-btn w-100"
            onClick={() => navigate(`/edit-venue/${venue.id}`)}
          >
            Edit Venue
          </button>

          <button
            type="button"
            className="btn primary-btn w-100"
            onClick={() => navigate(`/managerdashboard`)}
          >
            View Bookings
          </button>
          <hr className="my-2 opacity-100" />

          <button
            type="button"
            className="btn delete-btn w-100"
            onClick={openDeleteModal}
            disabled={isDeleting}
          >
            Delete Venue
          </button>
        </div>
      </aside>

      {/* Delete venue confirmation modal */}
      {showDeleteModal && (
        <DeleteVenueModal
          venueName={venue.name}
          isDeleting={isDeleting}
          deleteError={deleteError}
          onConfirm={handleConfirmDeletion}
          onCancel={closeDeleteModal}
        />
      )}
    </>
  );
}
