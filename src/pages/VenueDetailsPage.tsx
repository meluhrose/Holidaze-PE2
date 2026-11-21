import { useEffect, useState } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import { getVenueById } from "../api/venues";
import type { Venue } from "../types/venue";
import VenueDetails from "../components/venues/VenueDetails";

function VenueDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();

  const [venue, setVenue] = useState<Venue | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const initialCheckIn = searchParams.get("checkIn");
  const initialCheckOut = searchParams.get("checkOut");
  const initialGuests = searchParams.get("guests");

  useEffect(() => {
    async function fetchVenue() {
      if (!id) {
        setError("Venue ID is missing.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        setError(null);
        setVenue(null);

        const data = await getVenueById(id);
        setVenue(data);
      } catch (error) {
        console.error("Error fetching venue:", error);
        setError("Could not load venue. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchVenue();
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading venue...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5 text-center">
        <h2>Something went wrong</h2>
        <p>{error}</p>
        <Link to="/" className="btn btn-primary">
          Back to venues
        </Link>
      </div>
    );
  }

  if (!venue) {
    return (
      <div className="container py-5 text-center">
        <h2>Venue not found</h2>
        <Link to="/venues" className="btn btn-primary">
          Back to venues
        </Link>
      </div>
    );
  }

  return (
    <VenueDetails
      venue={venue}
      initialCheckIn={initialCheckIn}
      initialCheckOut={initialCheckOut}
      initialGuests={initialGuests}
    />
  );
}

export default VenueDetailsPage;
