import { Link } from "react-router-dom";
import type { Venue } from "../../types/venue";

interface VenueManagementPanelProps {
  venue: Venue;
}

export default function VenueManagementPanel({
  venue,
}: VenueManagementPanelProps) {
  return (
    <aside
      className="venue-management-panel card w-100"
      aria-labelledby="venue-management-panel-title"
    >
      {/* Venue management panel content*/}
      <h2 id="venue-management-panel-title">Manage your venue</h2>
      <p>Manage your property and bookings.</p>

      {/*Ownership badge*/}
      <span className="ownership-badge">You own this venue</span>

      {/*Management actions*/}
      <div className="management-actions d-flex flex-column gap-2">
        <Link
          to={`/venues/${venue.id}/edit`}
          className="btn primary-accent-btn w-100"
        >
          Edit Venue
        </Link>

        <button type="button" className="primary-btn w-100" disabled>
          View Bookings
        </button>

        <hr className="card-divider" />
        <button type="button" className="delete-btn w-100" disabled>
          Delete Venue
        </button>
      </div>
    </aside>
  );
}
