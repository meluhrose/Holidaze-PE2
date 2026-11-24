import { useState, useRef, type SubmitEvent } from "react";
import { createVenue } from "../api/venues";
import { validateCreateVenue } from "../utils/venueValidation";

import type {
  CreateVenueFormData,
  CreateVenueErrors,
  CreateVenueData,
  VenueAmenities,
  Venue,
} from "../types/venue";

// Initial form values
const initialFormData: CreateVenueFormData = {
  name: "",
  description: "",
  price: "",
  maxGuests: "",
  images: [""],
  amenities: {
    wifi: false,
    parking: false,
    breakfast: false,
    pets: false,
  },
  city: "",
  country: "",
};

export function useCreateVenue(
  accessToken: string | null,
  isVenueManager: boolean,
) {
  const [formData, setFormData] =
    useState<CreateVenueFormData>(initialFormData);

  const [errors, setErrors] = useState<CreateVenueErrors>({});

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");
  const [success, setSuccess] = useState(false);

  const [createdVenue, setCreatedVenue] = useState<Venue | null>(null);

  const submittingRef = useRef(false);

  // Update individual form fields
  function updateField<
    K extends Exclude<keyof CreateVenueFormData, "images" | "amenities">,
  >(field: K, value: CreateVenueFormData[K]) {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }));
  }

  // Update selected amenities
  function updateAmenity(amenity: keyof VenueAmenities, checked: boolean) {
    setFormData((previous) => ({
      ...previous,
      amenities: {
        ...previous.amenities,
        [amenity]: checked,
      },
    }));
  }

  // Update an image URL
  function updateImage(index: number, value: string) {
    setFormData((previous) => ({
      ...previous,
      images: previous.images.map((image, imageIndex) =>
        imageIndex === index ? value : image,
      ),
    }));

    setErrors((previous) => ({
      ...previous,
      images: undefined,
    }));
  }

  // Add another image input (maximum 5)
  function addImage() {
    setFormData((previous) => {
      if (previous.images.length >= 5) {
        return previous;
      }

      return {
        ...previous,
        images: [...previous.images, ""],
      };
    });
  }

  // Remove an image input
  function removeImage(index: number) {
    setFormData((previous) => ({
      ...previous,
      images:
        previous.images.length > 1
          ? previous.images.filter((_, imageIndex) => imageIndex !== index)
          : [""],
    }));

    setErrors((previous) => ({
      ...previous,
      images: undefined,
    }));
  }

  // Submit the venue
  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submittingRef.current || success) return;

    setApiError("");

    // Verify authentication and permissions
    if (!accessToken || !isVenueManager) {
      setApiError(
        "You must be logged in as a venue manager to create a venue.",
      );
      return;
    }

    // Validate form data
    const validationErrors = validateCreateVenue(formData);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Prepare data for the API
    const venueData: CreateVenueData = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      price: Number(formData.price),
      maxGuests: Number(formData.maxGuests),

      media: formData.images
        .filter((image) => image.trim() !== "")
        .map((image, index) => ({
          url: image.trim(),
          alt: `${formData.name.trim()} - Photo ${index + 1}`,
        })),

      meta: formData.amenities,

      location: {
        city: formData.city.trim(),
        country: formData.country.trim(),
      },
    };

    try {
      submittingRef.current = true;
      setIsSubmitting(true);

      const venue = await createVenue(venueData, accessToken);

      setCreatedVenue(venue);
      setSuccess(true);
    } catch (error) {
      setApiError(
        error instanceof Error
          ? error.message
          : "Failed to create venue. Please try again.",
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  // Reset the form
  function resetForm() {
    if (submittingRef.current) return;

    setFormData(initialFormData);
    setErrors({});
    setApiError("");
    setSuccess(false);
    setCreatedVenue(null);
  }

  return {
    formData,
    errors,
    isSubmitting,
    apiError,
    success,
    createdVenue,
    updateField,
    updateAmenity,
    updateImage,
    addImage,
    removeImage,
    handleSubmit,
    resetForm,
  };
}
