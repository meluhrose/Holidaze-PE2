import type { Venue } from "../types/venue";
import { fetchVenues } from "../api/venues";
import { isValidVenue } from "./validateVenue";

const BATCH_SIZE = 5;

export async function fetchAllVenues(): Promise<Venue[]> {
  const venues: Venue[] = [];
  const seenIds = new Set<string>();

  function addVenues(newVenues: Venue[]) {
    for (const venue of newVenues) {
      if (!seenIds.has(venue.id) && isValidVenue(venue)) {
        seenIds.add(venue.id);
        venues.push(venue);
      }
    }
  }

  const firstResponse = await fetchVenues(1);

  addVenues(firstResponse.data);

  const totalPages = firstResponse.meta.pageCount;

  for (let page = 2; page <= totalPages; page += BATCH_SIZE) {
    const requests = [];

    for (
      let currentPage = page;
      currentPage < page + BATCH_SIZE && currentPage <= totalPages;
      currentPage++
    ) {
      requests.push(fetchVenues(currentPage));
    }

    const responses = await Promise.all(requests);

    for (const response of responses) {
      addVenues(response.data);
    }
  }

  return venues;
}
