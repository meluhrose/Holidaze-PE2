import { ApiFetch } from "./client";
import type {
  Booking,
  Venue,
  VenueResponse,
  CreateVenueData,
} from "../types/venue";

export async function fetchVenues(): Promise<VenueResponse> {
  return ApiFetch<VenueResponse>("/holidaze/venues");
}

export async function getVenueById(id: string): Promise<Venue> {
  const response = await ApiFetch<{ data: Venue }>(`/holidaze/venues/${id}`);

  return response.data;
}

export async function getVenueBookings(id: string): Promise<Booking[]> {
  const response = await ApiFetch<{ data: Venue }>(
    `/holidaze/venues/${id}?_bookings=true`,
  );

  if (
    !Array.isArray(response.data?.bookings) ||
    response.data.bookings.some(
      (booking) =>
        typeof booking?.dateFrom !== "string" ||
        typeof booking?.dateTo !== "string" ||
        !/^\d{4}-\d{2}-\d{2}/.test(booking.dateFrom) ||
        !/^\d{4}-\d{2}-\d{2}/.test(booking.dateTo),
    )
  ) {
    throw new Error("Could not verify availability. Please try again.");
  }

  return response.data.bookings;
}

export async function createVenue(
  venueData: CreateVenueData,
  accessToken: string,
): Promise<Venue> {
  const response = await fetch(
    `${import.meta.env.VITE_API_BASE_URL}/holidaze/venues`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
        "X-Noroff-API-Key": import.meta.env.VITE_NOROFF_API_KEY,
      },
      body: JSON.stringify(venueData),
    },
  );

  const result = await response.json();

  if (!response.ok) {
    const message = Array.isArray(result.errors)
      ? result.errors
          .map((error: { message?: string }) => error.message)
          .filter(Boolean)
          .join(", ")
      : "";

    throw new Error(message || "Failed to create venue. Please try again.");
  }

  return result.data;
}
