import { useMemo, useState } from "react";
import type { Booking } from "../../types/venue";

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

interface AvailabilityCalendarProps {
  bookings: Booking[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  checkIn: string;
  checkOut: string;
  onDateSelect: (value: string) => void;
  onDateDoubleClick: (value: string) => void;
  readOnly?: boolean;
}

function getToday() {
  const today = new Date();

  return new Date(today.getFullYear(), today.getMonth(), today.getDate());
}

function toDateValue(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function getDatesForMonth(month: Date) {
  const first = new Date(month.getFullYear(), month.getMonth(), 1);
  const start = new Date(first);
  start.setDate(first.getDate() - first.getDay());

  return Array.from({ length: 42 }, (_, index) => {
    const date = new Date(start);
    date.setDate(start.getDate() + index);
    return date;
  });
}

function toRanges(bookings: Booking[]) {
  return bookings.map((booking) => ({
    from: booking.dateFrom.slice(0, 10),
    to: booking.dateTo.slice(0, 10),
  }));
}

type Range = ReturnType<typeof toRanges>[number];

function isNightBooked(value: string, ranges: Range[]) {
  return ranges.some((range) => range.from <= value && value < range.to);
}

function stayIsFree(checkIn: string, checkOut: string, ranges: Range[]) {
  return !ranges.some((range) => range.from < checkOut && range.to > checkIn);
}

const LEGEND = [
  { className: "is-available", label: "Available" },
  { className: "is-selected", label: "Your dates" },
  { className: "is-in-range", label: "Your stay" },
  { className: "is-booked", label: "Booked" },
  { className: "is-past", label: "Unavailable" },
];

// AvailabilityCalendar component displays a calendar for selecting booking dates, highlighting availability, selected dates, and booked nights.
export default function AvailabilityCalendar({
  bookings,
  loading,
  error,
  onRetry,
  checkIn,
  checkOut,
  onDateSelect,
  onDateDoubleClick,
  readOnly = false,
}: AvailabilityCalendarProps) {
  const today = getToday();

  const currentMonth = new Date(today.getFullYear(), today.getMonth(), 1);

  const [visibleMonth, setVisibleMonth] = useState(currentMonth);

  const selectedDate = checkOut || checkIn;
  const [syncedDate, setSyncedDate] = useState(selectedDate);
  if (selectedDate !== syncedDate) {
    setSyncedDate(selectedDate);
    const [year, month] = selectedDate.split("-").map(Number);
    if (year >= 1000 && month >= 1 && month <= 12) {
      setVisibleMonth(new Date(year, month - 1, 1));
    }
  }
  // Generate the dates for the visible month and compute booking ranges
  const dates = getDatesForMonth(visibleMonth);
  const ranges = useMemo(() => toRanges(bookings), [bookings]);
  const choosingCheckOut = Boolean(checkIn && !checkOut);
  const canGoBack = visibleMonth > currentMonth;

  function changeMonth(offset: number) {
    setVisibleMonth(
      new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + offset, 1),
    );
  }

  // Determine the status of a given date (available, booked, past, etc.)
  function getStatus(date: Date) {
    const value = toDateValue(date);

    if (date < today) return "past";

    if (isNightBooked(value, ranges)) {
      return "booked";
    }

    if (choosingCheckOut) {
      if (value <= checkIn) return "past";

      if (!stayIsFree(checkIn, value, ranges)) {
        return "past";
      }
    }

    return "available";
  }

  return (
    <div
      className="booking-calendar"
      role="group"
      aria-label="Choose your dates"
      aria-busy={loading}
    >
      <div className="calendar-heading d-flex align-items-center justify-content-center gap-2">
        <button
          type="button"
          className="btn calendar-nav p-0"
          aria-label="Previous month"
          disabled={!canGoBack}
          onClick={() => changeMonth(-1)}
        >
          <i className="bi bi-chevron-left" aria-hidden="true" />
        </button>

        <select
          className="form-select form-select-sm"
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
          className="form-select form-select-sm"
          aria-label="Year"
          value={visibleMonth.getFullYear()}
          onChange={(event) =>
            setVisibleMonth(
              new Date(Number(event.target.value), visibleMonth.getMonth(), 1),
            )
          }
        >
          {Array.from(
            { length: 10 },
            (_, index) => today.getFullYear() + index,
          ).map((year) => (
            <option key={year} value={year}>
              {year}
            </option>
          ))}
        </select>

        <button
          type="button"
          className="btn calendar-nav p-0"
          aria-label="Next month"
          onClick={() => changeMonth(1)}
        >
          <i className="bi bi-chevron-right" aria-hidden="true" />
        </button>
      </div>

      {loading && (
        <p className="calendar-status text-center" role="status">
          Loading availability…
        </p>
      )}

      {error && (
        <div
          className="calendar-status calendar-status--error 
          d-flex flex-wrap align-items-center justify-content-center 
          gap-2 text-center"
          role="alert"
        >
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-link p-0 calendar-retry"
            onClick={onRetry}
          >
            Try again
          </button>
        </div>
      )}

      <div
        className="calendar-grid text-center"
        role="group"
        aria-label="Calendar dates"
      >
        {WEEKDAYS.map((day) => (
          <span className="calendar-weekday" key={day}>
            {day}
          </span>
        ))}

        {dates.map((date) => {
          const value = toDateValue(date);
          const status = getStatus(date);
          const isSelected =
            status !== "booked" && (value === checkIn || value === checkOut);
          const isInRange =
            status !== "booked" &&
            checkIn &&
            checkOut &&
            value > checkIn &&
            value < checkOut;
          const isOutsideMonth = date.getMonth() !== visibleMonth.getMonth();
          const isDisabled = readOnly || status !== "available";

          return (
            <button
              type="button"
              key={value}
              className={[
                "calendar-day",
                isOutsideMonth && "is-outside-month",
                !isSelected && status === "booked" && "is-booked",
                !isSelected && status === "past" && "is-past",
                isSelected && "is-selected",
                isInRange && "is-in-range",
              ]
                .filter(Boolean)
                .join(" ")}
              aria-pressed={isSelected}
              aria-label={`${new Intl.DateTimeFormat("en", {
                dateStyle: "full",
              }).format(date)}${
                !readOnly && status === "booked"
                  ? ", booked"
                  : !readOnly && status === "past"
                    ? ", unavailable"
                    : ""
              }`}
              disabled={isDisabled}
              onClick={() => {
                if (!readOnly) onDateSelect(value);
              }}
              onDoubleClick={() => {
                if (!readOnly) onDateDoubleClick(value);
              }}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>

      <ul
        className="calendar-legend list-unstyled d-flex flex-wrap gap-2 mb-0"
        aria-label="Calendar legend"
      >
        {LEGEND.map((item) => (
          <li key={item.label} className="d-flex align-items-center gap-1">
            <span
              className={`calendar-legend__swatch ${item.className}`}
              aria-hidden="true"
            />
            {item.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
