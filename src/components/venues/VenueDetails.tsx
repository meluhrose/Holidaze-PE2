import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import LocationIcon from "../../assets/images/icons/location-icon.svg";
import { Link } from "react-router-dom";
import type { Venue } from "../../types/venue";
import BookingPanel from "../booking/BookingPanel";
import VenueManagementPanel from "./VenueManagementPanel";
import { removeHTML } from "../../utils/removeHtml";
import "../venues/VenueDetail.css";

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
    <main className="venue-detail-main container py-4 flex-grow-1">
      <Link to="/venues" className="link-accent d-inline-block mb-3">
        &larr; Back to venues
      </Link>
      <div className="row g-4 g-lg-5">
        <div className="col-12 col-md-8">
          <section className="venue-gallery" aria-label="Venue photos">
            {selectedImage ? (
              <>
                <img
                  className="venue-gallery__main img-fluid w-100"
                  src={selectedImage.url}
                  alt={selectedImage.alt || venue.name}
                />
                {images.length > 1 && (
                  <div className="venue-gallery__thumbnails d-flex gap-2 mt-2">
                    {images.map((image, index) => (
                      <button
                        key={`${image.url}-${index}`}
                        type="button"
                        className={`venue-gallery__thumbnail ${
                          index === activeImage ? "is-active" : ""
                        }`}
                        aria-label={`Show photo ${index + 1}`}
                        aria-pressed={index === activeImage}
                        onClick={() => setActiveImage(index)}
                      >
                        <img
                          src={image.url}
                          alt={image.alt || `${venue.name} photo ${index + 1}`}
                        />
                      </button>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <div className="venue-gallery__placeholder">
                No photos available
              </div>
            )}
          </section>

          <section className="venue-intro">
            <h1 className="venue-title">{venue.name}</h1>
            <p className="venue-location">
              <img
                className="location-icon"
                src={LocationIcon}
                alt="location icon"
              />
              {[venue.location?.city, venue.location?.country]
                .filter(Boolean)
                .join(", ") || "Location not provided"}
              <span aria-hidden="true"> · </span>
              <span aria-label={`Rating ${venue.rating} out of 5`}>
                ★ {venue.rating}
              </span>
            </p>

            <p className="venue-price">
              <strong className="venue-price-amount">${venue.price}</strong>
              <span>/ night</span>
            </p>

            <h2 className="venue-subtitle">A slower pace awaits</h2>
            <p className="venue-meta">
              Entire venue · Up to {venue.maxGuests} guests
            </p>
            <p className="venue-description">{removeHTML(venue.description)}</p>
          </section>

          <section
            className="venue-amenities"
            aria-labelledby="amenities-title"
          >
            <h2 id="amenities-title">Amenities</h2>
            {amenities.length > 0 ? (
              <ul className="row row-cols-2 g-2 list-unstyled mt-2 mb-0">
                {amenities.map((amenity) => (
                  <li className="amenity col" key={amenity.label}>
                    <span aria-hidden="true">✓</span>
                    {amenity.label}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="venue-meta">No amenities listed.</p>
            )}
          </section>
        </div>
        {/* Booking or Venue Management Panel */}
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
