import type { Booking } from "../types/venue";

export function parseDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
}

export function toInputValue(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${date.getFullYear()}-${month}-${day}`;
}

export function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parseDate(value));
}

export function isNightBooked(value: string, bookings: Booking[]) {
  return bookings.some(
    ({ dateFrom, dateTo }) =>
      dateFrom.slice(0, 10) <= value &&
      value < dateTo.slice(0, 10)
  );
}

export function stayIsFree(
  checkIn: string,
  checkOut: string,
  bookings: Booking[]
) {
  return !bookings.some(
    ({ dateFrom, dateTo }) =>
      dateFrom.slice(0, 10) < checkOut &&
      dateTo.slice(0, 10) > checkIn
  );
}