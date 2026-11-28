import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getManagerVenues } from "../api/venues";
import type { Venue } from "../types/venue";

export function useManagerVenues() {
  const { user, accessToken, isLoggedIn } = useAuth();

  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const name = user?.name;
  const isVenueManager = user?.venueManager === true;

  useEffect(() => {
    let cancelled = false;

    async function fetchManagerVenues() {
      if (!isLoggedIn || !isVenueManager || !name || !accessToken) {
        setVenues([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setError("");
      setVenues([]);

      try {
        const data = await getManagerVenues(name, accessToken);

        const ownedVenues = data.filter((venue) => venue.owner?.name === name);

        if (!cancelled) {
          setVenues(ownedVenues);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Failed to retrieve your venues.",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchManagerVenues();

    return () => {
      cancelled = true;
    };
  }, [name, accessToken, isLoggedIn, isVenueManager, retryCount]);

  function retryVenues() {
    setRetryCount((previous) => previous + 1);
  }

  function removeVenue(venueId: string) {
    setVenues((previous) => previous.filter((venue) => venue.id !== venueId));
  }

  return {
    venues,
    loading,
    error,
    retryVenues,
    removeVenue,
  };
}
