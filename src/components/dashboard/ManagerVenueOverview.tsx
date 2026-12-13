import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Venue } from "../../types/venue";
import DashboardCard from "./DashboardCard";
import DashboardError from "./DashboardError";
import ManagerVenueCard from "./ManageVenueCard";

interface ManagerVenueOverviewProps {
  venues: Venue[];
  loading: boolean;
  error: string | null;
  isDeleting: boolean;
  onRetry: () => void;
  onDelete: (venue: Venue) => void;
}

export default function ManagerVenueOverview({
  venues,
  loading,
  error,
  isDeleting,
  onRetry,
  onDelete,
}: ManagerVenueOverviewProps) {
  const navigate = useNavigate();
  const [isManagingVenues, setIsManagingVenues] = useState(false);

  return (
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
      {loading ? (
        <div className="text-center py-4" role="status">
          <div className="spinner-border" aria-hidden="true" />

          <p className="text-body-secondary mt-2 mb-0">
            Loading your venues...
          </p>
        </div>
      ) : error ? (
        <DashboardError error={error} onRetry={onRetry} />
      ) : venues.length === 0 ? (
        <div className="text-center py-4">
          <i className="bi bi-house-door fs-2" aria-hidden="true" />

          <h3 className="fs-6 mt-3 mb-2 fw-semibold">
            No venues yet
          </h3>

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
      ) : (
        <div className="d-flex flex-column">
          {venues.map((venue) => (
            <ManagerVenueCard
              key={venue.id}
              venue={venue}
              isManaging={isManagingVenues}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </DashboardCard>
  );
}