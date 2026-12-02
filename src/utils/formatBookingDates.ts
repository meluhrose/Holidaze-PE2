export function formatBookingDates(dateFrom: string, dateTo: string): string {
  const checkIn = new Date(dateFrom);
  const checkOut = new Date(dateTo);

  const formatter = new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });

  return formatter.formatRange(checkIn, checkOut);
}
