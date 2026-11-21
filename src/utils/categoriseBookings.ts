import type { Booking } from "../types/venue";

export function categoriseBookings(bookings: Booking[]) {
  // Get today's date in UTC
  const today = new Date().toISOString().slice(0, 10);

  // Upcoming bookings, including ongoing stays
  const upcomingBookings = bookings
    .filter((booking) => {
      const checkOut = booking.dateTo.slice(0, 10);
      return checkOut >= today;
    })
    .sort(
      (a, b) => new Date(a.dateFrom).getTime() - new Date(b.dateFrom).getTime(),
    );

  // Completed bookings
  const completedBookings = bookings
    .filter((booking) => {
      const checkOut = booking.dateTo.slice(0, 10);
      return checkOut < today;
    })
    .sort(
      (a, b) => new Date(b.dateTo).getTime() - new Date(a.dateTo).getTime(),
    );

  return {
    upcomingBookings,
    completedBookings,
  };
}
