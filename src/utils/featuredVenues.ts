import type { Venue } from "../types/venue";

const STORAGE_KEY = "dailyFeaturedVenues";

function selectRandomVenues(venues: Venue[], count: number): Venue[] {
  const availableVenues = [...venues];
  const selectedVenues: Venue[] = [];

  while (selectedVenues.length < count && availableVenues.length > 0) {
    const randomIndex = Math.floor(Math.random() * availableVenues.length);

    const selectedVenue = availableVenues[randomIndex];

    selectedVenues.push(selectedVenue);
    availableVenues.splice(randomIndex, 1);
  }

  return selectedVenues;
}

export function getDailyFeaturedVenues(venues: Venue[], count = 4): Venue[] {
  const today = new Date().toDateString();
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored) {
    const saved = JSON.parse(stored);

    if (saved.date === today) {
      const savedVenues = venues.filter((venue) =>
        saved.venueIds.includes(venue.id),
      );

      if (savedVenues.length === Math.min(count, venues.length)) {
        return savedVenues;
      }
    }
  }

  const featuredVenues = selectRandomVenues(venues, count);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      date: today,
      venueIds: featuredVenues.map((venue) => venue.id),
    }),
  );

  return featuredVenues;
}
