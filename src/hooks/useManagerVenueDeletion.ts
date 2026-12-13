import { useState } from "react";
import type { Venue } from "../types/venue";
import { useDeleteVenue } from "./useDeleteVenue";

export function useManagerVenueDeletion(
  removeVenue: (venueId: string) => void,
) {
  const { isDeleting, deleteError, handleDelete, clearDeleteError } =
    useDeleteVenue();

  const [venueToDelete, setVenueToDelete] = useState<Venue | null>(null);
  const [successMessage, setSuccessMessage] = useState("");

  // Open delete confirmation modal
  function openDeleteModal(venue: Venue) {
    clearDeleteError();
    setSuccessMessage("");
    setVenueToDelete(venue);
  }

  // Close delete confirmation modal
  function closeDeleteModal() {
    if (isDeleting) return;

    clearDeleteError();
    setVenueToDelete(null);
  }

  // Confirm delete venue
  async function handleConfirmDeletion() {
    if (!venueToDelete) return;

    const success = await handleDelete(venueToDelete);

    if (success) {
      removeVenue(venueToDelete.id);
      setVenueToDelete(null);
      setSuccessMessage("Venue successfully deleted.");
    }
  }

  function clearSuccessMessage() {
    setSuccessMessage("");
  }

  return {
    isDeleting,
    deleteError,
    venueToDelete,
    successMessage,
    openDeleteModal,
    closeDeleteModal,
    handleConfirmDeletion,
    clearSuccessMessage,
  };
}
