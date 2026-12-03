import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { BookingPanelProps } from "../../types/booking";
import { useAuth } from "../../context/AuthContext";
import { useBookingPanel } from "../../hooks/useBookingPanel";
import AvailabilityCalendar from "../booking/AvailabilityCalendar";
import BookingSummary from "./BookingSummary";

export default function BookingPanel({
  venue,
  initialCheckIn,
  initialCheckOut,
  initialGuests,
}: BookingPanelProps) {
  const { isLoggedIn, user } = useAuth();
  const navigate = useNavigate();

  const [bookingError, setBookingError] = useState("");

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

  // Handle the continue to booking action
  function handleContinueToBooking() {
    setBookingError("");

    if (!isLoggedIn) {
      setBookingError("You must be logged in to book a venue.");
      return;
    }

    if (user?.venueManager) {
      setBookingError("Only customers can book venues.");
      return;
    }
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
    <aside className="booking-panel w-100" aria-label="Book this venue">
      <h2 className="fw-bold">Make it your next escape</h2>
      <div className="row g-2">
        <div className="col-6">
          <label
            className="booking-label form-label d-block mb-1"
            htmlFor="check-in"
          >
            Check-in
          </label>

          <input
            id="check-in"
            className="form-input form-control"
            type="date"
            min={todayValue}
            value={checkIn}
            onChange={(event) => handleCheckInChange(event.target.value)}
          />
        </div>

        <div className="col-6">
          <label
            className="booking-label form-label d-block mb-1"
            htmlFor="check-out"
          >
            Check-out
          </label>

          <input
            id="check-out"
            className="form-input form-control"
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

      <div className="mt-3">
        <label
          className="booking-label form-label d-block mb-1"
          htmlFor="guests"
        >
          Guests
        </label>

        <select
          id="guests"
          className="form-input form-select"
          value={guests}
          onChange={(event) => setGuests(Number(event.target.value))}
        >
          {Array.from({ length: venue.maxGuests }, (_, index) => index + 1).map(
            (number) => (
              <option key={number} value={number}>
                {number} {number === 1 ? "adult" : "adults"}
              </option>
            ),
          )}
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
        className="btn primary-accent-btn booking-submit w-100"
        onClick={handleContinueToBooking}
        disabled={isLoggedIn && !user?.venueManager && !canBook}
      >
        Book now
      </button>

      {bookingError && (
        <p className="booking-error mt-3" role="alert">
          {bookingError}{" "}
          {!isLoggedIn && (
            <Link to="/login" className="fw-semibold">
              Log in
            </Link>
          )}
        </p>
      )}
    </aside>
  );
}
