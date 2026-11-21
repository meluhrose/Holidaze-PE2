import type { GuestDetails } from "../types/booking";

export interface GuestValidationErrors {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
}

export function validateGuestDetails(
  details: GuestDetails
): GuestValidationErrors {
  const errors: GuestValidationErrors = {};
  const phoneDigits = details.phone.replace(/\D/g, "");

  if (!details.firstName.trim()) {
    errors.firstName = "First name is required.";
  } else if (details.firstName.trim().length < 2) {
    errors.firstName = "First name must be at least 2 characters.";
  } else if (!/^[A-Za-z]+$/.test(details.firstName.trim())) {
    errors.firstName = "First name must contain only letters.";
  }

  if (!details.lastName.trim()) {
    errors.lastName = "Last name is required.";
  } else if (details.lastName.trim().length < 2) {
    errors.lastName = "Last name must be at least 2 characters.";
  } else if (!/^[A-Za-z]+$/.test(details.lastName.trim())) {
    errors.lastName = "Last name must contain only letters.";
  }

  if (!details.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@stud\.noroff\.no$/i.test(details.email.trim())) {
    errors.email = "Must be a stud.noroff.no email.";
  }

  if (!details.phone.trim()) {
    errors.phone = "Please enter a phone number.";
  } else if (phoneDigits.length !== 8) {
    errors.phone = "Phone number must be 8 digits.";  
  }

  return errors;
}
