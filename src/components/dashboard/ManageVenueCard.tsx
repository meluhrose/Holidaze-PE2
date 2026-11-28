import { useNavigate } from "react-router-dom";
import type { Venue } from "../../types/venue";

interface ManagerVenueCardProps {
  venue: Venue;
  isManaging: boolean;
  onDelete: (venue: Venue) => void;
}

export default function ManagerVenueCard({
  venue,
  isManaging,
  onDelete,
}: ManagerVenueCardProps) {
  const navigate = useNavigate();

  return (
    <article className="manager-venue-card py-3">
      <div className="d-flex flex-wrap align-items-center gap-3">
        {venue.media?.[0]?.url ? (
          <img
            src={venue.media[0].url}
            alt={venue.media[0].alt || venue.name}
            className="manager-venue-image object-fit-cover"
            loading="eager"
          />
        ) : (
          <div className="manager-venue-image d-flex align-items-center justify-content-center">
            <i className="bi bi-house" aria-hidden="true" />
          </div>
        )}

        {/* Venue information */}
        <div className="flex-grow-1">
          <h3 className="manager-venue-title mb-1">{venue.name}</h3>

          <p className="manager-venue-detail mb-1">
            {venue.location?.city || "Location not specified"}
            {" · "}
            {venue.maxGuests} guests
          </p>

          <span className="venue-rating-badge d-inline-flex align-items-center gap-1">
            <i className="bi bi-star-fill" aria-hidden="true" />
            {venue.rating.toFixed(1)}
          </span>
        </div>

        {!isManaging && (
          <button
            type="button"
            className="btn secondary-btn"
            onClick={() => navigate(`/venues/${venue.id}`)}
          >
            View
          </button>
        )}

        {isManaging && (
          <div className="d-flex flex-wrap gap-2">
            <button
              type="button"
              className="btn secondary-btn"
              onClick={() => navigate(`/edit-venue/${venue.id}`)}
            >
              Edit venue
            </button>

            <button
              type="button"
              className="btn delete-btn"
              onClick={() => onDelete(venue)}
            >
              Delete venue
            </button>
          </div>
        )}
      </div>
    </article>
  );
}
