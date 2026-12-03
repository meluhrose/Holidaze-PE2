import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import type { Venue } from "../../types/venue";

import BookingPanel from "../booking/BookingPanel";
import VenueManagementPanel from "./VenueManagementPanel";
import { removeHTML } from "../../utils/removeHtml";
import { optimiseImage } from "../../utils/optimiseImage";

interface VenueDetailsProps {
  venue: Venue;
  initialCheckIn: string | null;
  initialCheckOut: string | null;
  initialGuests: string | null;
}

function VenueDetails({
  venue,
  initialCheckIn,
  initialCheckOut,
  initialGuests,
}: VenueDetailsProps) {
  const { isLoggedIn, user, accessToken } = useAuth();

  const isVenueOwner =
    isLoggedIn &&
    Boolean(accessToken) &&
    user?.venueManager === true &&
    Boolean(user?.name) &&
    venue.owner?.name === user?.name;

  const [activeImage, setActiveImage] = useState(0);
  const images = venue.media ?? [];
  const selectedImage = images[activeImage] ?? images[0];

  const amenities = [
    { label: "WiFi", available: venue.meta.wifi },
    { label: "Free parking", available: venue.meta.parking },
    { label: "Breakfast", available: venue.meta.breakfast },
    { label: "Pet friendly", available: venue.meta.pets },
  ].filter((amenity) => amenity.available);

  return (
    <main className="venue-detail-main container pt-4 pb-4 flex-grow-1">
      <Link
        to="/venues"
        className="link-accent d-inline-flex align-items-center gap-1 mb-3"
      >
        <i className="bi bi-arrow-left" aria-hidden="true" />
        Back to venues
      </Link>

      <div className="row g-4 g-lg-5">
        <div className="col-12 col-md-8">
          <section className="venue-gallery" aria-label="Venue photos">
            {selectedImage ? (
              <>
                <img
                  className="venue-gallery__main img-fluid w-100 object-fit-cover d-block"
                  src={optimiseImage(selectedImage.url, 1400)}
                  alt={selectedImage.alt || venue.name}
                  loading="eager"
                  fetchPriority="high"
                />

                {images.length > 1 && (
                  <div className="venue-gallery__thumbnails d-flex gap-2 mt-2 overflow-x-auto">
                    {images.map((image, index) => (
                      <button
                        key={`${image.url}-${index}`}
                        type="button"
                        className={`venue-gallery__thumbnail flex-shrink-0 p-0 overflow-hidden ${
                          index === activeImage ? "is-active" : ""
                        }`}
                        aria-label={`Show photo ${index + 1}`}
                        aria-pressed={index === activeImage}
                        onClick={() => setActiveImage(index)}
                      >
                        <img
                          className="w-100 h-100 object-fit-cover"
                          src={optimiseImage(image.url, 150)}
                          alt={image.alt || `${venue.name} photo ${index + 1}`}
                          loading="lazy"
                          decoding="async"
                          fetchPriority="low"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="venue-gallery__placeholder w-100 d-flex align-items-center justify-content-center text-center">
                No photos available
              </div>
            )}
          </section>

          <section className="venue-intro">
            <h1 className="venue-title fw-bold mb-1">{venue.name}</h1>

            <p className="venue-location d-flex flex-wrap align-items-center gap-1 mb-0">
              <i
                className="venue-location__pin bi bi-geo-alt"
                aria-hidden="true"
              />

              {[venue.location?.city, venue.location?.country]
                .filter(Boolean)
                .join(", ") || "Location not provided"}

              <span aria-hidden="true"> · </span>
              <span>
                <i className="bi bi-star-fill me-1" aria-hidden="true" />
                <span className="visually-hidden">Rating </span>
                {venue.rating}
                <span className="visually-hidden"> out of 5</span>
              </span>
            </p>

            <p className="venue-price d-flex align-items-baseline gap-2">
              <strong className="venue-price-amount">${venue.price}</strong>
              <span>/ night</span>
            </p>

            <h2 className="venue-subtitle mb-1">A slower pace awaits</h2>

            <p className="venue-meta">
              Entire venue · Up to {venue.maxGuests} guests
            </p>

            <p className="venue-description mb-0">
              {removeHTML(venue.description)}
            </p>
          </section>

          <section
            className="venue-amenities border-top border-bottom"
            aria-labelledby="amenities-title"
          >
            <h2 id="amenities-title" className="mb-0">
              Amenities
            </h2>

            {amenities.length > 0 ? (
              <ul className="row row-cols-2 g-2 list-unstyled mt-2 mb-0">
                {amenities.map((amenity) => (
                  <li
                    className="amenity col d-flex align-items-center gap-2"
                    key={amenity.label}
                  >
                    <i className="bi bi-check-lg" aria-hidden="true" />
                    {amenity.label}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="venue-meta">No amenities listed.</p>
            )}
          </section>
        </div>

        <div className="col-12 col-md-4">
          {isVenueOwner ? (
            <VenueManagementPanel venue={venue} />
          ) : (
            <BookingPanel
              venue={venue}
              initialCheckIn={initialCheckIn}
              initialCheckOut={initialCheckOut}
              initialGuests={initialGuests}
            />
          )}
        </div>
      </div>
    </main>
  );
}

export default VenueDetails;
