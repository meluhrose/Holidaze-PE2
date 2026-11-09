import type { Venue } from "../../types/venue";

interface VenueDetailsProps {
  venue: Venue;
}

function VenueDetails({ venue }: VenueDetailsProps) {
    const image = venue.media?.[0];

    return (
        <main className="container py-4">

            {/* Venue Image */}
            <div className="image-container">
                {image?.url ? (
                    <img src={image.url} alt={image.alt || venue.name} className="img-fluid mb-4" />
                ) : (
                    <p>No image available</p>
                )}
            </div>

            {/* Venue Details */}
            <div className="venue-details">
            <h1>{venue.name}</h1>
            <p>Location: {venue.location.city}, {venue.location.country}</p>
            <p>Rating: {venue.rating}</p>
            <p>{venue.description}</p>
            <p>Price: {venue.price} NOK / night</p>
            <p>Max Guests: {venue.maxGuests}</p>
            </div>

            <div className="venue-amenities">
                <h2>Amenities</h2>
                <ul>
                    {venue.meta.wifi ? <li>WiFi</li> : null}
                    {venue.meta.parking ? <li>Parking</li> : null}
                    {venue.meta.breakfast ? <li>Breakfast</li> : null}
                    {venue.meta.pets ? <li>Pets</li> : null}
                </ul>
            </div>

            <div className="booking-section">
                <h2>Make it your next escape</h2>
                <p>Check in availability coming soon</p>
            </div>
        </main>
    )
}

export default VenueDetails;