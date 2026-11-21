import { useCallback, useEffect, useState } from "react";
import { getCustomerBookings } from "../api/bookings";
import type { CustomerBooking } from "../types/booking";

interface BookingState {
  bookings: CustomerBooking[];
  error: string | null;
  loading: boolean;
}

export function useCustomerBookings(
  name: string | undefined,
  accessToken: string | null,
) {
  const [state, setState] = useState<BookingState>({
    bookings: [],
    error: null,
    loading: false,
  });

  const [retryCount, setRetryCount] = useState(0);

  const retryBookings = useCallback(() => {
    setRetryCount((count) => count + 1);
  }, []);

  useEffect(() => {
    if (!name || !accessToken) return;

    const controller = new AbortController();

    async function fetchBookings() {
      try {
        const data = await getCustomerBookings(
          name!,
          accessToken!,
          controller.signal,
        );

        if (!controller.signal.aborted) {
          setState({
            bookings: data,
            loading: false,
            error: null,
          });
        }
      } catch (err) {
        if (controller.signal.aborted) return;

        setState({
          bookings: [],
          loading: false,
          error:
            err instanceof Error
              ? err.message
              : "Unable to load your bookings.",
        });
      }
    }

    void fetchBookings();

    return () => controller.abort();
  }, [name, accessToken, retryCount]);

  const isAuthenticated = Boolean(name && accessToken);

  return {
    bookings: isAuthenticated ? state.bookings : [],
    loading: isAuthenticated ? state.loading : false,
    error: isAuthenticated ? state.error : null,
    retryBookings,
  };
}
