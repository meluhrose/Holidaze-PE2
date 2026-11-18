import { useEffect, useState, useRef } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { Venue } from "../../types/venue";
import { useAuth } from "../../context/AuthContext";
import { useVenueAvailability } from "../../hooks/useVenueAvailability";
import { parseDate, toInputValue, isNightBooked, stayIsFree } from "../../utils/bookingUtils";
import AvailabilityCalendar from "../booking/AvailabilityCalendar";
import BookingSummary from "./BookingSummary";
import "./BookingPanel.css";

const DOUBLE_CLICK_DELAY = 200;

interface BookingPanelProps {
  venue: Venue;
  initialCheckIn: string | null;
  initialCheckOut: string | null;
  initialGuests: string | null;
}

function BookingPanel({ venue, initialCheckIn, initialCheckOut, initialGuests }: BookingPanelProps) {
  const { isLoggedIn } = useAuth();
  const [loginError, setLoginError] = useState("");
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState(initialCheckIn || "");
  const [checkOut, setCheckOut] = useState(initialCheckOut || "");
  const [guests, setGuests] = useState(
    initialGuests ? Math.min(Number(initialGuests), venue.maxGuests) : Math.min(2, venue.maxGuests)
  );
  const { bookings, loading, error, retryBookings } = useVenueAvailability(venue.id);

  const nights =
    checkIn && checkOut
      ? Math.round((parseDate(checkOut).getTime() - parseDate(checkIn).getTime()) / 86_400_000)
      : 0;

  const todayValue = toInputValue(new Date());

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
    guests <= venue.maxGuests;;

  function handleCheckInChange(value: string) {
    setCheckIn(value);
    if (checkOut && value && checkOut <= value) setCheckOut("");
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

  const clickTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function cancelPendingClick() {
    if (clickTimer.current) {
      clearTimeout(clickTimer.current);
      clickTimer.current = null;
    }
  }
  useEffect(() => {
    return () => {
      if (clickTimer.current !== null) {
        clearTimeout(clickTimer.current);
      }
    };
  }, []);
  

  function handleClickDate(value: string) {
    cancelPendingClick();
    clickTimer.current = setTimeout(() => {
      handleDateSelect(value);
      clickTimer.current = null;
    }, DOUBLE_CLICK_DELAY);
  }

  
function handleContinueToBooking() {
  // Check authentication first
  if (!isLoggedIn) {
    setLoginError("Only logged-in users can book a venue.");
    return;
  }

  // Check booking details
  if (!canBook) return;

  setLoginError("");

  navigate(`/booking/${venue.id}`, {
    state: {
      checkIn,
      checkOut,
      guests,
    },
  });
}

  return (
    <aside className="booking-panel" aria-label="Book this venue">
      <h2>Make it your next escape</h2>

      <div className="row g-2">
        <div className="col-6">
          <label className="booking-label form-label" htmlFor="check-in">
            Check-in
          </label>
          <input
            id="check-in"
            className="booking-input form-control"
            type="date"
            min={todayValue}
            value={checkIn}
            onChange={(event) => handleCheckInChange(event.target.value)}
          />
        </div>
        <div className="col-6">
          <label className="booking-label form-label" htmlFor="check-out">
            Check-out
          </label>
          <input
            id="check-out"
            className="booking-input form-control"
            type="date"
            min={checkIn || todayValue}
            value={checkOut}
            onChange={(event) => handleDateSelect(event.target.value)}
          />
        </div>
      </div>

      {dateError && (
        <p className="booking-error" role="alert">
          {dateError}
        </p>
      )}

      <div className="booking-field mt-3">
        <label className="booking-label form-label" htmlFor="guests">
          Guests
        </label>
        <select
          id="guests"
          className="booking-input form-select"
          value={guests}
          onChange={(event) => setGuests(Number(event.target.value))}
        >
          {Array.from({ length: venue.maxGuests }, (_, index) => index + 1).map((number) => (
            <option key={number} value={number}>
              {number} {number === 1 ? "adult" : "adults"}
            </option>
          ))}
        </select>
      </div>

      <AvailabilityCalendar
        bookings={bookings}
        loading={loading}
        error={error}
        onRetry={retryBookings}
        checkIn={checkIn}
        checkOut={checkOut}
        onDateSelect={handleClickDate}
        onDateDoubleClick={handleDateSelect}
      />

      <BookingSummary checkIn={checkIn} checkOut={checkOut} nights={nights} price={venue.price} />

<button
  type="button"
  className={`booking-submit btn w-100 ${
          canBook || !isLoggedIn ? "primary-accent-btn" : "disabled-btn"
  }`}
  onClick={handleContinueToBooking}
        disabled={isLoggedIn && !canBook}
>
  Book now
</button>

{loginError && (
  <p className="booking-error mt-3" role="alert">
    {loginError}{" "}
    <Link
      to="/login"
      state={{
        from: `/booking/${venue.id}`,
        bookingDetails: {
          checkIn,
          checkOut,
          guests,
        },
      }}
    >
      Click here to log in.
    </Link>
  </p>
)}
</aside>
);
}

export default BookingPanel;
