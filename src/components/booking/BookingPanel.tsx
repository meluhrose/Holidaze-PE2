import { useState } from "react";
import type { Venue } from "../../types/venue";
import "./BookingPanel.css";

interface BookingPanelProps {
  venue: Venue;
}

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const INITIAL_CHECK_IN = "2026-12-02";
const INITIAL_CHECK_OUT = "2026-12-04";

function parseDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

function toDateValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parseDate(value));
}

function BookingPanel({ venue }: BookingPanelProps) {
  const [checkIn, setCheckIn] = useState(INITIAL_CHECK_IN);
  const [checkOut, setCheckOut] = useState(INITIAL_CHECK_OUT);
  const [guests, setGuests] = useState(() => Math.min(2, venue.maxGuests));
  const [visibleMonth, setVisibleMonth] = useState(
    () => new Date(2026, 11, 1),
  );

  const firstDay = new Date(
    visibleMonth.getFullYear(),
    visibleMonth.getMonth(),
    1,
  );
  const calendarStart = new Date(
    firstDay.getFullYear(),
    firstDay.getMonth(),
    1 - firstDay.getDay(),
  );
  const dates = Array.from({ length: 42 }, (_, index) => {
    const date = new Date(
      calendarStart.getFullYear(),
      calendarStart.getMonth(),
      calendarStart.getDate() + index,
    );
    return date;
  });

  const nights =
    checkIn && checkOut
      ? Math.round(
          (parseDate(checkOut).getTime() - parseDate(checkIn).getTime()) /
            86_400_000,
        )
      : 0;
  const total = venue.price * nights;
  const canBook = Boolean(checkIn && checkOut) && nights > 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  function chooseDate(date: Date) {
    const value = toDateValue(date);
    if (!checkIn || checkOut || value <= checkIn) {
      setCheckIn(value);
      setCheckOut("");
      return;
    }

    setCheckOut(value);
  }

  function changeMonth(amount: number) {
    setVisibleMonth(
      new Date(
        visibleMonth.getFullYear(),
        visibleMonth.getMonth() + amount,
        1,
      ),
    );
  }

  return (
    <aside className="booking-panel" aria-label="Book this venue">
      <h2>Make it your next escape</h2>

      <div className="booking-dates">
        <div>
          <label className="booking-label" htmlFor="check-in">
            Check-in
          </label>
          <input
            id="check-in"
            className="booking-input"
            type="text"
            value={checkIn ? formatDate(checkIn) : ""}
            placeholder="Select date"
            readOnly
            aria-label="Check-in date"
          />
        </div>
        <div>
          <label className="booking-label" htmlFor="check-out">
            Check-out
          </label>
          <input
            id="check-out"
            className="booking-input"
            type="text"
            value={checkOut ? formatDate(checkOut) : ""}
            placeholder="Select date"
            readOnly
            aria-label="Check-out date"
          />
        </div>
      </div>

      <div className="booking-field">
        <label className="booking-label" htmlFor="guests">
          Guests
        </label>
        <select
          id="guests"
          className="booking-input"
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

      <button
        type="button"
        className={`booking-submit ${canBook ? "primary-accent-btn" : "disabled-btn"}`}
        disabled={!canBook}
      >
        Book now
      </button>

      <div className="booking-calendar" aria-label="Choose your dates">
        <div className="calendar-heading">
          <button
            type="button"
            className="calendar-nav"
            aria-label="Previous month"
            onClick={() => changeMonth(-1)}
          >
            ‹
          </button>
          <select
            aria-label="Month"
            value={visibleMonth.getMonth()}
            onChange={(event) =>
              setVisibleMonth(
                new Date(
                  visibleMonth.getFullYear(),
                  Number(event.target.value),
                  1,
                ),
              )
            }
          >
            {MONTHS.map((month, index) => (
              <option key={month} value={index}>
                {month.slice(0, 3)}
              </option>
            ))}
          </select>
          <select
            aria-label="Year"
            value={visibleMonth.getFullYear()}
            onChange={(event) =>
              setVisibleMonth(
                new Date(
                  Number(event.target.value),
                  visibleMonth.getMonth(),
                  1,
                ),
              )
            }
          >
            {Array.from(
              { length: 5 },
              (_, index) => new Date().getFullYear() + index - 1,
            ).map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="calendar-nav"
            aria-label="Next month"
            onClick={() => changeMonth(1)}
          >
            ›
          </button>
        </div>

        <div className="calendar-grid" role="grid" aria-label="Calendar dates">
          {WEEKDAYS.map((day) => (
            <span className="calendar-weekday" key={day} role="columnheader">
              {day}
            </span>
          ))}
          {dates.map((date) => {
            const value = toDateValue(date);
            const isSelected = value === checkIn || value === checkOut;
            const isInRange =
              checkIn && checkOut && value > checkIn && value < checkOut;
            const isOutsideMonth =
              date.getMonth() !== visibleMonth.getMonth();
            const isPast = date < today;

            return (
              <button
                type="button"
                key={value}
                role="gridcell"
                className={[
                  "calendar-day",
                  isOutsideMonth && "is-outside-month",
                  isSelected && "is-selected",
                  isInRange && "is-in-range",
                ]
                  .filter(Boolean)
                  .join(" ")}
                aria-pressed={isSelected}
                aria-label={new Intl.DateTimeFormat("en", {
                  dateStyle: "full",
                }).format(date)}
                disabled={isPast}
                onClick={() => chooseDate(date)}
              >
                {date.getDate()}
              </button>
            );
          })}
        </div>
      </div>

      <p className="booking-summary">
        {nights > 0
          ? `Selected: ${formatDate(checkIn)} – ${formatDate(checkOut)} · ${nights} ${
              nights === 1 ? "night" : "nights"
            }`
          : "Select check-in and check-out dates"}
      </p>
      {nights > 0 && (
        <div className="booking-total">
          <span>
            ${venue.price} × {nights} {nights === 1 ? "night" : "nights"}
          </span>
          <strong>${total.toFixed(2)}</strong>
          <span className="booking-total__label">Total</span>
          <strong className="booking-total__amount">${total.toFixed(2)}</strong>
        </div>
      )}
      <p className="booking-note">Available for your dates. No charge yet.</p>
    </aside>
  );
}

export default BookingPanel;
