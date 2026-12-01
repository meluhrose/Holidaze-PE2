import { useEffect, useState } from "react";
import { fetchAllVenues } from "../utils/fetchAllVenues";
import type { Venue } from "../types/venue";

let pendingRequest: Promise<Venue[]> | null = null;

function loadVenues(): Promise<Venue[]> {
  if (!pendingRequest) {
    pendingRequest = fetchAllVenues().finally(() => {
      pendingRequest = null;
    });
  }
  return pendingRequest;
}

export function useVenues() {
  const [venues, setVenues] = useState<Venue[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);
  const [refreshCount, setRefreshCount] = useState(0);

  useEffect(() => {
    let isActive = true;

    async function fetchVenues() {
      setLoading(true);
      setError(null);

      try {
        const allVenues = await loadVenues();

        if (isActive) setVenues(allVenues);
      } catch (err) {
        if (isActive) {
          setError(
            err instanceof Error ? err : new Error("Failed to fetch venues."),
          );
        }
      } finally {
        if (isActive) setLoading(false);
      }
    }

    fetchVenues();

    return () => {
      isActive = false;
    };
  }, [refreshCount]);

  return {
    venues,
    loading,
    error,
    refresh: () => setRefreshCount((c) => c + 1),
  };
}
