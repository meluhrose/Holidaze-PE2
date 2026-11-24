import { useState, useEffect, useRef, type SubmitEvent } from "react";
import { getVenueById, updateVenue } from "../api/venues";
import { validateCreateVenue } from "../utils/venueValidation";

import type {
  CreateVenueFormData,
  CreateVenueErrors,
  UpdateVenueData,
  VenueAmenities,
  Venue,
} from "../types/venue";

// Convert existing venue data to form data for editing
function getInitialFormData(venue: Venue): CreateVenueFormData {
  return {
    name: venue.name,
    description: venue.description,
    price: String(venue.price),
    maxGuests: String(venue.maxGuests),

    images:
      venue.media.length > 0 ? venue.media.map((image) => image.url) : [""],

    amenities: {
      wifi: venue.meta.wifi,
      parking: venue.meta.parking,
      breakfast: venue.meta.breakfast,
      pets: venue.meta.pets,
    },

    city: venue.location.city ?? "",
    country: venue.location.country ?? "",
  };
}

export function useEditVenue(
  venueId: string | undefined,
  accessToken: string | null,
  isVenueManager: boolean,
  username: string | undefined,
) {
  const [venue, setVenue] = useState<Venue | null>(null);

  const [formData, setFormData] = useState<CreateVenueFormData | null>(null);

  const [errors, setErrors] = useState<CreateVenueErrors>({});

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState("");
  const [success, setSuccess] = useState(false);

  const [updatedVenue, setUpdatedVenue] = useState<Venue | null>(null);

  const submittingRef = useRef(false);

  // Verify venue ownership
  const isVenueOwner =
    Boolean(accessToken && isVenueManager && username) &&
    venue?.id === venueId &&
    venue?.owner?.name === username;

  // Fetch existing venue data
  useEffect(() => {
    let cancelled = false;

    async function fetchVenue() {
      setLoading(true);
      setLoadError("");
      setApiError("");
      setErrors({});
      setSuccess(false);
      setUpdatedVenue(null);
      setVenue(null);
      setFormData(null);

      try {
        if (!venueId) {
          throw new Error("Venue ID is missing.");
        }

        if (!accessToken || !isVenueManager || !username) {
          throw new Error("You must be a venue manager to edit this venue.");
        }

        const existingVenue = await getVenueById(venueId);

        // Check if the fetched venue belongs to the current user
        if (existingVenue.owner?.name !== username) {
          throw new Error("You are not the owner of this venue.");
        }

        if (cancelled) return;

        setVenue(existingVenue);
        setFormData(getInitialFormData(existingVenue));
      } catch (error) {
        if (cancelled) return;

        setLoadError(
          error instanceof Error
            ? error.message
            : "Failed to load venue information.",
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchVenue();

    return () => {
      cancelled = true;
    };
  }, [venueId, accessToken, isVenueManager, username]);

  // Update individual form fields
  function updateField<
    K extends Exclude<keyof CreateVenueFormData, "images" | "amenities">,
  >(field: K, value: CreateVenueFormData[K]) {
    setFormData((previous) => {
      if (!previous) return previous;

      return {
        ...previous,
        [field]: value,
      };
    });

    setErrors((previous) => ({
      ...previous,
      [field]: undefined,
    }));
  }

  // Update selected amenities
  function updateAmenity(amenity: keyof VenueAmenities, checked: boolean) {
    setFormData((previous) => {
      if (!previous) return previous;

      return {
        ...previous,
        amenities: {
          ...previous.amenities,
          [amenity]: checked,
        },
      };
    });
  }

  // Update an image URL
  function updateImage(index: number, value: string) {
    setFormData((previous) => {
      if (!previous) return previous;

      return {
        ...previous,
        images: previous.images.map((image, imageIndex) =>
          imageIndex === index ? value : image,
        ),
      };
    });

    setErrors((previous) => ({
      ...previous,
      images: undefined,
    }));
  }

  // Add another image input (maximum 5)
  function addImage() {
    setFormData((previous) => {
      if (!previous || previous.images.length >= 5) {
        return previous;
      }

      return {
        ...previous,
        images: [...previous.images, ""],
      };
    });
  }

  // Add a new image directly from a URL
  function addImageUrl(url: string) {
    setFormData((previous) => {
      if (!previous) return previous;

      const existingImages = previous.images.filter(
        (image) => image.trim() !== "",
      );

      if (existingImages.length >= 5) {
        return previous;
      }

      return {
        ...previous,
        images: [...existingImages, url.trim()],
      };
    });

    setErrors((previous) => ({
      ...previous,
      images: undefined,
    }));
  }

  // Remove an image input
  function removeImage(index: number) {
    setFormData((previous) => {
      if (!previous) return previous;

      return {
        ...previous,
        images:
          previous.images.length > 1
            ? previous.images.filter((_, imageIndex) => imageIndex !== index)
            : [""],
      };
    });

    setErrors((previous) => ({
      ...previous,
      images: undefined,
    }));
  }

  // Move the selected image to the first position
  function setCoverImage(index: number) {
    setFormData((previous) => {
      if (!previous || index <= 0 || index >= previous.images.length) {
        return previous;
      }

      const images = [...previous.images];

      const [selectedImage] = images.splice(index, 1);

      images.unshift(selectedImage);

      return {
        ...previous,
        images,
      };
    });
  }

  // Submit updated venue information
  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    if (submittingRef.current || success || loading) return;

    setApiError("");

    // Verify authentication and permissions
    if (
      !accessToken ||
      !isVenueManager ||
      !isVenueOwner ||
      !venueId ||
      !venue ||
      !formData
    ) {
      setApiError("You do not have permission to edit this venue.");
      return;
    }

    // Validate form data
    const validationErrors = validateCreateVenue(formData);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    // Prepare updated data for the API
    const venueData: UpdateVenueData = {
      name: formData.name.trim(),
      description: formData.description.trim(),
      price: Number(formData.price),
      maxGuests: Number(formData.maxGuests),

      media: formData.images
        .filter((image) => image.trim() !== "")
        .map((image, index) => {
          const url = image.trim();

          const existingImage = venue.media.find((media) => media.url === url);

          return {
            url,
            alt:
              existingImage?.alt ??
              `${formData.name.trim()} - Photo ${index + 1}`,
          };
        }),

      meta: formData.amenities,

      location: {
        ...venue.location,
        city: formData.city.trim(),
        country: formData.country.trim(),
      },
    };

    try {
      submittingRef.current = true;
      setIsSubmitting(true);

      const result = await updateVenue(venueId, venueData, accessToken);

      setUpdatedVenue(result);
      setSuccess(true);
    } catch (error) {
      setApiError(
        error instanceof Error
          ? error.message
          : "Failed to update venue. Please try again.",
      );
    } finally {
      submittingRef.current = false;
      setIsSubmitting(false);
    }
  }

  // Reset the form to its original venue information
  function resetForm() {
    if (submittingRef.current || success || !venue) return;

    setFormData(getInitialFormData(venue));
    setErrors({});
    setApiError("");
  }

  return {
    venue,
    formData,
    errors,
    loading,
    loadError,
    isVenueOwner,
    isSubmitting,
    apiError,
    success,
    updatedVenue,
    updateField,
    updateAmenity,
    updateImage,
    addImage,
    removeImage,
    handleSubmit,
    resetForm,
    addImageUrl,
    setCoverImage,
  };
}
