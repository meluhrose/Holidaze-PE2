import type { GuestDetails } from "../components/booking/GuestDetailsForm";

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

  if (!details.firstName.trim()) {
    errors.firstName = "First name is required.";
  }

  if (!details.lastName.trim()) {
    errors.lastName = "Last name is required.";
  }

  if (!details.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@stud\.noroff\.no$/i.test(details.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!details.phone.trim()) {
    errors.phone = "Phone number is required.";
  } else if (!/^\+?[0-9]{8,15}$/.test(details.phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }

  return errors;
}
