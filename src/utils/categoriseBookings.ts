interface BookingDates {
  dateFrom: string;
  dateTo: string;
}

export function categoriseBookings<T extends BookingDates>(bookings: T[]) {
  // Get today's date in UTC
  const today = new Date().toISOString().slice(0, 10);

  // Current bookings, nearest check-out first
  const currentBookings = bookings
    .filter((booking) => {
      const checkIn = booking.dateFrom.slice(0, 10);
      const checkOut = booking.dateTo.slice(0, 10);

      return checkIn <= today && checkOut > today;
    })
    .sort(
      (a, b) => new Date(a.dateTo).getTime() - new Date(b.dateTo).getTime(),
    );

  // Upcoming bookings, nearest check-in first
  const upcomingBookings = bookings
    .filter((booking) => {
      const checkIn = booking.dateFrom.slice(0, 10);

      return checkIn > today;
    })
    .sort(
      (a, b) => new Date(a.dateFrom).getTime() - new Date(b.dateFrom).getTime(),
    );

  // Completed bookings, most recent check-out first
  const completedBookings = bookings
    .filter((booking) => {
      const checkOut = booking.dateTo.slice(0, 10);

      return checkOut <= today;
    })
    .sort(
      (a, b) => new Date(b.dateTo).getTime() - new Date(a.dateTo).getTime(),
    );

  return {
    currentBookings,
    upcomingBookings,
    completedBookings,
  };
}
