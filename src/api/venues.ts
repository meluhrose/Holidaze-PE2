import { ApiFetch } from "./client";
import type { VenueResponse } from "../types/venue";

export async function fetchVenues(): Promise<VenueResponse> {
    return ApiFetch<VenueResponse>("/holidaze/venues");
}