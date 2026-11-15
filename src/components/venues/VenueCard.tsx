
import { Link, useSearchParams } from "react-router-dom";
import type { Venue } from "../../types/venue";
import "./VenueCard.css";

interface VenueCardProps {
  venue: Venue;
}

function formatLocation(venue: Venue) {
  return [
    venue.location?.city,
    venue.location?.country,
  ]
    .filter(Boolean)
    .join(", ");
}

export default function VenueCard({ venue }: VenueCardProps) {
  const image = venue.media?.[0];
  const [searchParams] = useSearchParams();

  return (
    <Link to={`/venues/${venue.id}?${searchParams.toString()?searchParams.toString():""}`} className="venue-card card h-100">
      <div className="venue-card__image position-relative">
        {image && (
          <img
            className="card-img-top"
            src={image.url}
            alt={image.alt || venue.name}
          />
        )}

        <span className="venue-card__rating position-absolute top-0 end-0 m-2 px-2 rounded-pill">
          ★ {venue.rating}
        </span>
      </div>

      <div className="card-body d-flex flex-column">
        <h2 className="card-title">{venue.name}</h2>

        <p className="venue-card__location">
          {formatLocation(venue)}
        </p>

        <p className="venue-card__description">
          {venue.description}
        </p>

        <p className="venue-card__price mt-auto pt-2 mb-0 text-end">
          <strong>${venue.price}</strong>
          <span>/night</span>
        </p>
      </div>
    </Link>
  );
}
