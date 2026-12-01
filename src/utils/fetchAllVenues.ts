import type { Venue } from "../types/venue";
import { fetchVenues } from "../api/venues";

export async function fetchAllVenues(): Promise<Venue[]> {
  const venues: Venue[] = [];
  let page = 1;

  while (true) {
    const response = await fetchVenues(page);

    for (const venue of response.data) {
      const alreadyExists = venues.some(
        (existingVenue) => existingVenue.id === venue.id,
      );

      if (!alreadyExists) {
        venues.push(venue);
      }
    }

    if (response.meta.isLastPage || !response.meta.nextPage) {
      break;
    }

    page = response.meta.nextPage;
  }

  return venues;
}
