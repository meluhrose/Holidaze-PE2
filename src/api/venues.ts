import { ApiFetch } from "./client";
import type { Booking, Venue, VenueResponse } from "../types/venue";

export async function fetchVenues(): Promise<VenueResponse> {
    return ApiFetch<VenueResponse>("/holidaze/venues");
}

export async function getVenueById(id: string): Promise<Venue> {
    const response = await ApiFetch<{ data: Venue }>(
        `/holidaze/venues/${id}`
    );

    return response.data;
}

export async function getVenueBookings(id: string): Promise<Booking[]> {
    const response = await ApiFetch<{ data: Venue }>(
        `/holidaze/venues/${id}?_bookings=true`
    );

    return response.data.bookings ?? [];
}