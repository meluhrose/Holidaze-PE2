import { useEffect, useRef, useState } from "react";
import { useVenueAvailability } from "./useVenueAvailability";
import {
  parseDate,
  toInputValue,
  isNightBooked,
  stayIsFree,
} from "../utils/bookingUtils";
import type { BookingPanelProps } from "../types/booking";

const DOUBLE_CLICK_DELAY = 200;

export function useBookingPanel({
  venue,
  initialCheckIn,
  initialCheckOut,
  initialGuests,
}: BookingPanelProps) {
  const [checkIn, setCheckIn] = useState(initialCheckIn || "");
  const [checkOut, setCheckOut] = useState(initialCheckOut || "");

  const [guests, setGuests] = useState(() => {
    const initial = Number(initialGuests ?? 2);

    return Number.isInteger(initial) && initial >= 1
      ? Math.min(initial, venue.maxGuests)
      : Math.min(2, venue.maxGuests);
  });

  const { bookings, loading, error, retryBookings } =
    useVenueAvailability(venue.id);

  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const todayValue = toInputValue(new Date());

  const nights =
    checkIn && checkOut
      ? Math.round(
          (parseDate(checkOut).getTime() -
            parseDate(checkIn).getTime()) /
            86_400_000
        )
      : 0;

  function getDateError() {
    if (checkIn && checkIn < todayValue) {
      return "Check-in cannot be in the past.";
    }

    if (checkOut && checkOut < todayValue) {
      return "Check-out cannot be in the past.";
    }

    if (checkIn && isNightBooked(checkIn, bookings)) {
      return "Check-in date is already booked.";
    }

    if (checkIn && checkOut) {
      if (checkOut <= checkIn) {
        return "Check-out must be after check-in.";
      }

      if (!stayIsFree(checkIn, checkOut, bookings)) {
        return "Those dates overlap an existing booking.";
      }
    }

    return "";
  }

  const dateError = getDateError();

  const canBook =
    Boolean(checkIn && checkOut) &&
    nights > 0 &&
    !dateError &&
    !loading &&
    !error &&
    Number.isInteger(guests) &&
    guests >= 1 &&
    guests <= venue.maxGuests;

  function handleCheckInChange(value: string) {
    setCheckIn(value);

    if (checkOut && value && checkOut <= value) {
      setCheckOut("");
    }
  }

  function handleDateSelect(value: string) {
    if (value === checkIn) {
      setCheckIn("");
      setCheckOut("");
      return;
    }

    if (value === checkOut) {
      setCheckOut("");
      return;
    }

    if (!checkIn || checkOut || value < checkIn) {
      setCheckIn(value);
      setCheckOut("");
      return;
    }

    setCheckOut(value);
  }

  function cancelPendingClick() {
    if (clickTimer.current !== null) {
      clearTimeout(clickTimer.current);
      clickTimer.current = null;
    }
  }

  function handleClickDate(value: string) {
    cancelPendingClick();

    clickTimer.current = setTimeout(() => {
      handleDateSelect(value);
      clickTimer.current = null;
    }, DOUBLE_CLICK_DELAY);
  }

  function handleDoubleClickDate(value: string) {
    cancelPendingClick();

    // Double-click clears the selected date.
    if (value === checkIn) {
      setCheckIn("");
      setCheckOut("");
    } else if (value === checkOut) {
      setCheckOut("");
    }
  }

  useEffect(() => {
    return () => {
      if (clickTimer.current !== null) {
        clearTimeout(clickTimer.current);
      }
    };
  }, []);

  return {
    checkIn,
    checkOut,
    guests,
    setGuests,
    bookings,
    loading,
    error,
    retryBookings,
    nights,
    todayValue,
    dateError,
    canBook,
    handleCheckInChange,
    handleDateSelect,
    handleClickDate,
    handleDoubleClickDate,
  };
}
