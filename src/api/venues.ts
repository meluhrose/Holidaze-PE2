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

    if (!Array.isArray(response.data?.bookings) || response.data.bookings.some(
        (booking) => typeof booking?.dateFrom !== "string" ||
            typeof booking?.dateTo !== "string" ||
            !/^\d{4}-\d{2}-\d{2}/.test(booking.dateFrom) ||
            !/^\d{4}-\d{2}-\d{2}/.test(booking.dateTo)
    )) {
        throw new Error("Could not verify availability. Please try again.");
    }

    return response.data.bookings;
}