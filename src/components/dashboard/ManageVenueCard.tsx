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
    <article className="border-bottom py-3">
      <div className="d-flex flex-wrap align-items-center gap-3">
        {venue.media?.[0]?.url ? (
          <img
            src={venue.media[0].url}
            alt={venue.media[0].alt || venue.name}
            className="manager-venue-image object-fit-cover flex-shrink-0 rounded-3"
            loading="eager"
          />
        ) : (
          <div className="manager-venue-image flex-shrink-0 rounded-3 d-flex align-items-center justify-content-center">
            <i className="bi bi-house" aria-hidden="true" />
          </div>
        )}

        {/* Venue information */}
        <div className="flex-grow-1">
          <h3 className="manager-venue-title fw-bold mb-1">{venue.name}</h3>

          <p className="small text-body-secondary mb-1">
            {venue.location?.city || "Location not specified"}
            {" · "}
            {venue.maxGuests} guests
          </p>

          <span className="badge venue-rating-badge rounded-pill d-inline-flex align-items-center gap-1">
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
