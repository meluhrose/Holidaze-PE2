import { ApiFetch } from "./client";
import type {
  Booking,
  Venue,
  VenueResponse,
  CreateVenueData,
  UpdateVenueData,
  PaginationMeta,
} from "../types/venue";

export async function fetchVenues(page = 1): Promise<VenueResponse> {
  return ApiFetch<VenueResponse>(
    `/holidaze/venues?limit=100&page=${page}&sort=created&sortOrder=desc&_bookings=true`,
  );
}

export async function getVenueById(id: string): Promise<Venue> {
  const response = await ApiFetch<{ data: Venue }>(
    `/holidaze/venues/${id}?_owner=true`,
  );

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
  const response = await ApiFetch<{ data: Venue }>("/holidaze/venues", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "X-Noroff-API-Key": import.meta.env.VITE_NOROFF_API_KEY,
    },
    body: JSON.stringify(venueData),
  });

  return response.data;
}

// Update Venue
export async function updateVenue(
  id: string,
  venueData: UpdateVenueData,
  accessToken: string,
): Promise<Venue> {
  const response = await ApiFetch<{ data: Venue }>(`/holidaze/venues/${id}`, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "X-Noroff-API-Key": import.meta.env.VITE_NOROFF_API_KEY,
    },
    body: JSON.stringify(venueData),
  });

  if (!response.data?.id) {
    throw new Error("Failed to update venue. Please try again.");
  }

  return response.data;
}

// Delete Venue
export async function deleteVenue(
  venueId: string,
  accessToken: string,
): Promise<void> {
  await ApiFetch<void>(`/holidaze/venues/${encodeURIComponent(venueId)}`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "X-Noroff-API-Key": import.meta.env.VITE_NOROFF_API_KEY,
    },
  });
}

// Retrieve venues belonging to the authenticated venue manager
export async function getManagerVenues(
  name: string,
  accessToken: string,
): Promise<Venue[]> {
  const venues: Venue[] = [];
  let page = 1;

  while (true) {
    const response = await ApiFetch<{
      data: Venue[];
      meta: PaginationMeta;
    }>(
      `/holidaze/profiles/${encodeURIComponent(name)}/venues?_bookings=true&_owner=true&limit=100&page=${page}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "X-Noroff-API-Key": import.meta.env.VITE_NOROFF_API_KEY,
        },
      },
    );

    venues.push(...response.data);

    if (response.meta.isLastPage || !response.meta.nextPage) {
      break;
    }

    page = response.meta.nextPage;
  }

  return venues;
}
