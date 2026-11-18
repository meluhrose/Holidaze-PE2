import type { Booking } from "../types/venue";
import type { BookingDetails } from "../types/booking";
import { parseDate, stayIsFree } from "../utils/bookingUtils";

export interface BookingValidationErrors {
    checkIn?: string;
    checkOut?: string;
    guests?: string;
    availability?: string;
}

function isValidDate(value: string): boolean {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const date = parseDate(value);

  if(Number.isNaN(date.getTime())) {
    return false;
  }

  const [year, month, day] = value.split("-").map(Number);

  return (
    date.getFullYear() === year &&
    date.getMonth() + 1 === month &&
    date.getDate() === day
  );
}

export function validateBookingDetails(
    details: BookingDetails,
    maxGuests: number,
    bookings: Booking[]
): BookingValidationErrors {
    const errors: BookingValidationErrors = {};
    const { checkIn, checkOut, guests } = details;

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const validCheckIn = isValidDate(checkIn);
    const validCheckOut = isValidDate(checkOut);

    if (!validCheckIn) {
        errors.checkIn = "Please select a check-in date.";
    } else if (parseDate(checkIn) < today) {
        errors.checkIn = "Check-in date cannot be in the past.";
    } else if (!parseDate(checkIn)) {
        errors.checkIn = "Please select a valid check-in date.";
    }
    
    if (!checkOut) {
        errors.checkOut = "Please select a check-out date.";
    } else if (!validCheckOut) {
        errors.checkOut = "Please select a valid check-out date.";
    } else if ( validCheckIn && parseDate(checkOut) <= parseDate(checkIn)) {
        errors.checkOut = "Check-out date must be after check-in date.";
    }
    
    if (!Number.isInteger(guests) || guests < 1) {
        errors.guests = "Please select at least one guest.";
    } else if (guests > maxGuests) {
        errors.guests = `Number of guests cannot exceed ${maxGuests}.`;
    }

    if (
        validCheckIn && validCheckOut && !errors.checkIn && !errors.checkOut &&
        !stayIsFree(checkIn, checkOut, bookings)
    ) {
        errors.availability = "These dates are already booked, please select another date.";
    }

    return errors;
}