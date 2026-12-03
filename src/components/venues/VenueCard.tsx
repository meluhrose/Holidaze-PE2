import { Link, useSearchParams } from "react-router-dom";
import type { Venue } from "../../types/venue";
import { isValidImageUrl } from "../../utils/validateVenue";
import { removeHTML } from "../../utils/removeHtml";
import { optimiseImage } from "../../utils/optimiseImage";

interface VenueCardProps {
  venue: Venue;
  priority?: boolean;
}

function formatLocation(venue: Venue) {
  return [venue.location?.city, venue.location?.country]
    .filter(Boolean)
    .join(", ");
}

export default function VenueCard({ venue, priority = false }: VenueCardProps) {
  const image = venue.media?.[0];
  const isValidImage = image && isValidImageUrl(image.url);
  const [searchParams] = useSearchParams();
  const query = searchParams.toString();

  return (
    <Link
      to={`/venues/${venue.id}${query ? `?${query}` : ""}`}
      className="venue-card card h-100 overflow-hidden text-decoration-none"
    >
      <div className="venue-card__image position-relative overflow-hidden">
        {isValidImage && (
          <img
            className="card-img-top w-100 h-100 object-fit-cover"
            src={optimiseImage(image.url, 600)}
            srcSet={
              new URL(image.url).hostname === "images.unsplash.com"
                ? `
          ${optimiseImage(image.url, 400)} 400w,
          ${optimiseImage(image.url, 600)} 600w,
          ${optimiseImage(image.url, 800)} 800w`
                : undefined
            }
            sizes="(min-width: 992px) 25vw, (min-width: 576px) 50vw, 100vw"
            alt={image.alt || venue.name}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
          />
        )}

        <span className="venue-card__rating position-absolute top-0 end-0 m-2 px-2 rounded-pill d-inline-flex align-items-center gap-1 fw-bold">
          <i className="bi bi-star-fill venue-card__star" aria-hidden="true" />
          {venue.rating}
        </span>
      </div>

      <div className="card-body d-flex flex-column">
        <h2 className="card-title m-0 fw-bold">{venue.name}</h2>

        <p className="venue-card__location my-1">{formatLocation(venue)}</p>

        <p className="venue-card__description m-0 overflow-hidden">
          {removeHTML(venue.description)}
        </p>

        <p className="venue-card__price mt-auto pt-3 mb-0 text-end">
          <strong>${venue.price}</strong>
          <span className="ms-1">/night</span>
        </p>
      </div>
    </Link>
  );
}
