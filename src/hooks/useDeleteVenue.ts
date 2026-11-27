import { useRef, useState } from "react";
import { useAuth } from "../context/AuthContext";
import type { Venue } from "../types/venue";
import { deleteVenue } from "../api/venues";

export function useDeleteVenue() {
  const { user, accessToken, isLoggedIn } = useAuth();

  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const deletionProgress = useRef(false);

  async function handleDelete(venue: Venue): Promise<boolean> {

    if (deletionProgress.current) return false;

    setDeleteError("");

    if (!isLoggedIn || !accessToken || !user) {
      setDeleteError("You must be logged in to delete a venue.");
      return false;
    }

    // Verify venue manager permissions
    if (!user.venueManager) {
      setDeleteError("Only venue managers can delete venues.");
      return false;
    }

    if (venue.owner?.name !== user.name) {
      setDeleteError("You do not have permission to delete this venue.");
      return false;
    }

    deletionProgress.current = true;
    setIsDeleting(true);

    try {
      await deleteVenue(venue.id, accessToken);

      return true;
    } catch (err) {
      setDeleteError(
        err instanceof Error
          ? err.message
          : "An unexpected error occurred while deleting the venue.",
      );

      return false;
    } finally {
      setIsDeleting(false);
      deletionProgress.current = false;
    }
  }

  // Clear previous deletion errors
  function clearDeleteError() {
    setDeleteError("");
  }

  return {
    isDeleting,
    deleteError,
    handleDelete,
    clearDeleteError,
    deletionProgress,
  };
}
