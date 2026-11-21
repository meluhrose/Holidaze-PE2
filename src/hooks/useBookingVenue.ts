import { useEffect, useState } from "react";
import { getVenueById } from "../api/venues";
import type { Venue } from "../types/venue";

export function useBookingVenue(venueId?: string) {
  const [venue, setVenue] = useState<Venue | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!venueId) {
      return;
    }

    let active = true;

    getVenueById(venueId)
      .then((data) => {
        if (active) {
          setVenue(data);
          setError(null);
        }
      })
      .catch((err) => {
        if (active) {
          setError(
            err instanceof Error
              ? err.message
              : "Could not load venue details.",
          );
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [venueId]);

  return { venue, loading, error };
}
