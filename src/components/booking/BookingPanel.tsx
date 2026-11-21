import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import type { BookingPanelProps } from "../../types/booking";
import { useAuth } from "../../context/AuthContext";
import { useBookingPanel } from "../../hooks/useBookingPanel";

import AvailabilityCalendar from "../booking/AvailabilityCalendar";
import BookingSummary from "./BookingSummary";

import "./BookingPanel.css";

export default function BookingPanel({
  venue,
  initialCheckIn,
  initialCheckOut,
  initialGuests,
}: BookingPanelProps) {
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const [loginError, setLoginError] = useState("");

  const {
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
  } = useBookingPanel({
    venue,
    initialCheckIn,
    initialCheckOut,
    initialGuests,
  });

  function handleContinueToBooking() {
    if (!isLoggedIn) {
      setLoginError("Only logged-in users can book a venue.");
      return;
    }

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
          <label
            className="booking-label form-label"
            htmlFor="check-in">
            Check-in
          </label>

          <input
            id="check-in"
            className="booking-input form-control"
            type="date"
            min={todayValue}
            value={checkIn}
            onChange={(event) =>
              handleCheckInChange(event.target.value)
            }/>
        </div>

        <div className="col-6">
          <label
            className="booking-label form-label"
            htmlFor="check-out">
            Check-out
          </label>

          <input
            id="check-out"
            className="booking-input form-control"
            type="date"
            min={checkIn || todayValue}
            value={checkOut}
            onChange={(event) =>
              handleDateSelect(event.target.value)
            }
          />
        </div>
      </div>

      {dateError && (
        <p className="booking-error" role="alert">
          {dateError}
        </p>
      )}

      <div className="booking-field mt-3">
        <label
          className="booking-label form-label"
          htmlFor="guests">
          Guests
        </label>

        <select
          id="guests"
          className="booking-input form-select"
          value={guests}
          onChange={(event) =>
            setGuests(Number(event.target.value))
          }>
          {Array.from(
            { length: venue.maxGuests },
            (_, index) => index + 1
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
        onDateDoubleClick={handleDoubleClickDate}
      />

      <BookingSummary
        checkIn={checkIn}
        checkOut={checkOut}
        nights={nights}
        price={venue.price}
      />

      <button
        type="button"
        className={`booking-submit btn w-100 ${
          canBook || !isLoggedIn
            ? "primary-accent-btn"
            : "disabled-btn"
        }`}
        onClick={handleContinueToBooking}
        disabled={isLoggedIn && !canBook}>
        Book now
      </button>

      {loginError && (
        <p className="booking-error mt-3" role="alert">
          {loginError}{" "}
        </p>
      )}
          <Link
            to="/login"
            state={{
              from: `/booking/${venue.id}`,
              bookingDetails: {
                checkIn,
                checkOut,
                guests,
              },
            }}>
            Click here to log in.
        </Link>
    </aside>
  );
}