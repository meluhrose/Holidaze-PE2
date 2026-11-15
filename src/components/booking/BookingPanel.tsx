import { useEffect, useState, useRef } from "react";
import { getVenueBookings } from "../../api/venues";
import type { Booking, Venue } from "../../types/venue";
import AvailabilityCalendar from "../booking/AvailabilityCalendar";
import "./BookingPanel.css";

interface BookingPanelProps {
  venue: Venue;
  initialCheckIn: string | null;
  initialCheckOut: string | null;
  initialGuests: string | null;
}

function parseDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function toInputValue(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function toRanges(bookings: Booking[]) {
  return bookings.map((booking) => ({
    from: booking.dateFrom.slice(0, 10),
    to: booking.dateTo.slice(0, 10),
  }));
}

function isNightBooked(value: string, bookings: Booking[]) {
  return toRanges(bookings).some(
    (range) => range.from <= value && value < range.to,
  );
}

function stayIsFree(checkIn: string, checkOut: string, bookings: Booking[]) {
  return !toRanges(bookings).some(
    (range) => range.from < checkOut && range.to > checkIn,
  );
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parseDate(value));
}

function BookingPanel({ venue, initialCheckIn, initialCheckOut, initialGuests }: BookingPanelProps) {
  // const initialCheckIn = searchParams.get("checkIn") || "";
  // const initialCheckOut = searchParams.get("checkOut") || "";
  // const initialGuests = searchParams.get("guests") || ""; 
  const [checkIn, setCheckIn] = useState(initialCheckIn || "");
  const [checkOut, setCheckOut] = useState(initialCheckOut || "");
  const [guests, setGuests] = useState(initialGuests ? Math.min(Number(initialGuests), venue.maxGuests) : Math.min(2, venue.maxGuests));
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let isActive = true;

    getVenueBookings(venue.id)
      .then((data) => {
        if (!isActive) return;
        setBookings(data);
        setError(null);
      })
      .catch((err) => {
        console.error("Error fetching bookings:", err);
        if (isActive) setError("Could not load availability.");
      })
      .finally(() => {
        if (isActive) setLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, [venue.id, attempt]);

  function retryBookings() {
    setLoading(true);
    setError(null);
    setAttempt((count) => count + 1);
  }

  // const [guests, setGuests] = useState(() =>
  //   initialGuests ? Math.min(Number(initialGuests), venue.maxGuests) : Math.min(2, venue.maxGuests),
  // );

  const nights =
    checkIn && checkOut
      ? Math.round(
          (parseDate(checkOut).getTime() -
            parseDate(checkIn).getTime()) /
            86_400_000,
        )
      : 0;

  const total = venue.price * nights;
  const todayValue = toInputValue(new Date());

  function getDateError() {
    if (checkIn && checkIn < todayValue) return "Check-in cannot be in the past.";
    if (checkIn && isNightBooked(checkIn, bookings)) {
      return "Check-in date is already booked.";
    }
    if (checkIn && checkOut) {
      if (checkOut <= checkIn) return "Check-out must be after check-in.";
      if (!stayIsFree(checkIn, checkOut, bookings)) {
        return "Those dates overlap an existing booking.";
      }
    }
    return "";
  }

  const dateError = getDateError();
  const canBook =
    Boolean(checkIn && checkOut) && nights > 0 && !dateError && !loading;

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

    if(!checkIn || checkOut || value < checkIn) {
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

  // Delay single clicks so a double-click can cancel them
  function handleClickDate(value: string) {
    cancelPendingClick();
    clickTimer.current = setTimeout(() => {
      handleDateSelect(value);
      clickTimer.current = null;
    }, 200);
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

  useEffect(() => cancelPendingClick, []);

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
            onChange={(event) => setCheckOut(event.target.value)}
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
          {Array.from(
            { length: venue.maxGuests },
            (_, index) => index + 1,
          ).map((number) => (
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

      <p className="booking-summary">
        {nights > 0
          ? `Selected: ${formatDate(checkIn)} – ${formatDate(
              checkOut,
            )} · ${nights} ${
              nights === 1 ? "night" : "nights"
            }`
          : "Select check-in and check-out dates"}
      </p>

      {nights > 0 && (
        <div className="booking-total">
          <span>
            ${venue.price} × {nights}{" "}
            {nights === 1 ? "night" : "nights"}
          </span>

          <strong>${total.toFixed(2)}</strong>

          <span className="booking-total__label">Total</span>

          <strong className="booking-total__amount">
            ${total.toFixed(2)}
          </strong>
          <p className="booking-note">
        Available for your dates. No charge yet.
      </p>
        </div>
      )}

      <button
        type="button"
        className={`booking-submit btn w-100 ${
          canBook ? "primary-accent-btn" : "disabled-btn"
        }`}
        disabled={!canBook}
      >
        Book now
      </button>
    </aside>
  );
}

export default BookingPanel;