import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import type { Venue } from "../../types/venue";
import { useVenueAvailability } from "../../hooks/useVenueAvailability";
import { useCreateBooking } from "../../hooks/UseCreateBooking";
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
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState(initialCheckIn || "");
  const [checkOut, setCheckOut] = useState(initialCheckOut || "");
  const [guests, setGuests] = useState(
    initialGuests ? Math.min(Number(initialGuests), venue.maxGuests) : Math.min(2, venue.maxGuests)
  );
  const { bookings, setBookings, loading, error, retryBookings } = useVenueAvailability(venue.id);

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
    guests <= venue.maxGuests;

  const { isSubmitting, bookingError, bookingSuccess } = useCreateBooking({
    venue,
    checkIn,
    checkOut,
    guests,
    nights,
    dateError,
    loading,
    error,
    setBookings,
    setCheckIn,
    setCheckOut,
    retryBookings,
  });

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

  function handleClickDate(value: string) {
    cancelPendingClick();
    clickTimer.current = setTimeout(() => {
      handleDateSelect(value);
      clickTimer.current = null;
    }, DOUBLE_CLICK_DELAY);
  }

  function handleDateDoubleClick(value: string) {
    cancelPendingClick();

    if (value === checkIn || value === checkOut) {
      setCheckIn("");
      setCheckOut("");
      return;
    }

    handleDateSelect(value);
  }

  useEffect(() => () => cancelPendingClick(), []);

  function handleContinueToBooking() {
    if (!canBook) return;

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
        onDateDoubleClick={handleDateDoubleClick}
      />

      <BookingSummary checkIn={checkIn} checkOut={checkOut} nights={nights} price={venue.price} />

      <button
        type="button"
        className={`booking-submit btn w-100 ${canBook ? "primary-accent-btn" : "disabled-btn"}`}
        onClick={handleContinueToBooking}
        disabled={!canBook || isSubmitting}>
        {isSubmitting ? "Creating booking..." : "Book now"}
      </button>

      {bookingError && (
        <p className="booking-error mt-3" role="alert">
          {bookingError}
          {bookingError === "Please log in to make a booking." && (
            <>
              {" "}
              <Link to="/login">Log in here</Link>
            </>
          )}
        </p>
      )}

      {bookingSuccess && <p className="booking-success mt-3" role="status">
        {bookingSuccess}
      </p>}
    </aside>
  );
}

export default BookingPanel;