import type { Venue } from "../types/venue";
import type { SearchParams } from "../components/home/SearchBar";
import { isValidVenue } from "./validateVenue";

export function filterVenues(
  venues: Venue[],
  searchParams: SearchParams,
): Venue[] {
  return venues.filter((venue) => {
    if (!isValidVenue(venue)) return false;
    if (searchParams.location) {
      const searchQuery = searchParams.location.trim().toLowerCase();

      const matchesLocation =
        venue.name.toLowerCase().includes(searchQuery) ||
        venue.location?.city?.toLowerCase().includes(searchQuery) ||
        venue.location?.country?.toLowerCase().includes(searchQuery) ||
        venue.location?.address?.toLowerCase().includes(searchQuery);

      if (!matchesLocation) return false;
    }

    if (searchParams.guests) {
      const requiredGuests = parseInt(searchParams.guests, 10);

      if (requiredGuests > venue.maxGuests) return false;
    }

    const { checkIn, checkOut } = searchParams;

    if (checkIn && checkOut) {
      const hasConflict = venue.bookings?.some((booking) => {
        const bookingStart = new Date(booking.dateFrom);
        const bookingEnd = new Date(booking.dateTo);

        return !(checkOut <= bookingStart || checkIn >= bookingEnd);
      });

      if (hasConflict) return false;
    }

    return true;
  });
}
