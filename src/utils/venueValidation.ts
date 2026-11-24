import type { CreateVenueFormData, CreateVenueErrors } from "../types/venue";

export function validateCreateVenue(
  formData: CreateVenueFormData,
): CreateVenueErrors {
  const errors: CreateVenueErrors = {};

  // Validate venue name
  if (!formData.name.trim()) {
    errors.name = "Venue name is required.";
  } else if (formData.name.charAt(0) === " ") {
    errors.name = "Venue name cannot start with a space.";
  } else if (formData.name.length > 50) {
    errors.name = "Venue name cannot exceed 50 characters.";
  }

  // Validate description
  if (!formData.description.trim()) {
    errors.description = "Description is required.";
  } else if (formData.description.length > 2000) {
    errors.description = "Description cannot exceed 2,000 characters.";
  }

  // Validate maximum guests
  const maxGuests = Number(formData.maxGuests);

  if (!formData.maxGuests.trim()) {
    errors.maxGuests = "Please enter the maximum number of guests.";
  } else if (!Number.isInteger(maxGuests) || maxGuests < 1) {
    errors.maxGuests = "Please enter a whole number of at least 1.";
  }

  // Validate price per night
  const price = Number(formData.price);

  if (!formData.price.trim()) {
    errors.price = "Please enter a price per night.";
  } else if (!Number.isFinite(price) || price <= 0) {
    errors.price = "Please enter a valid number greater than 0.";
  }

  // Validate image URLs
  const images = formData.images.filter((image) => image.trim() !== "");

  // Validate maximum number of images
  if (images.length > 5) {
    errors.images = "You can add a maximum of 5 images.";
    return errors;
  }

  for (const image of images) {
    try {
      const url = new URL(image.trim());

      if (url.protocol !== "http:" && url.protocol !== "https:") {
        errors.images = "Please enter valid HTTP or HTTPS image URLs.";
        break;
      }
    } catch {
      errors.images = "Please enter valid image URLs.";
      break;
    }
  }

  return errors;
}
