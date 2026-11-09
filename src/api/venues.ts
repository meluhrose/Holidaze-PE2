import { ApiFetch } from "./client";
import type { Venue, VenueResponse } from "../types/venue";

export async function fetchVenues(): Promise<VenueResponse> {
    return ApiFetch<VenueResponse>("/holidaze/venues");
}

export async function getVenueById(id: string): Promise<Venue> {
    const response = await ApiFetch<{ data: Venue }>(
        `/holidaze/venues/${id}`
    );

    return response.data;
}