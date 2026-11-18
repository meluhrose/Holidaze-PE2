import { useEffect, useState } from "react";
import { getVenueBookings } from "../api/venues";
import type { Booking } from "../types/venue";

export function useVenueAvailability(venueId: string) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    
    if (!venueId) return;

    getVenueBookings(venueId)
      .then((data) => {
        
        if (!active) return;

        setBookings(data);
        setError(null);
      })
      .catch(() => {
        if (!active) return;

        setError("Could not load availability.");
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, [venueId, attempt]);
  
  function retryBookings() {
    setLoading(true);
    setError(null);
    setAttempt((previous) => previous + 1);
  }

  return {
    bookings,
    setBookings,
    loading,
    error,
    retryBookings,
  };
}
