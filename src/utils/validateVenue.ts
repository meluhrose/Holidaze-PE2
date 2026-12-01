import type { Venue } from "../types/venue";
import { removeHTML } from "./removeHtml";

const EXCLUDED_WORDS = [
  "test",
  "dummy",
  "placeholder",
  "example",
  "asdf",
  "lorem ipsum",
  "fake",
];

function containsExcludedWords(value: string): boolean {
  const text = value.toLowerCase();

  return EXCLUDED_WORDS.some((word) => {
    const pattern = new RegExp(`\\b${word}`, "i");

    return pattern.test(text);
  });
}

export function isValidImageUrl(url: string): boolean {
  if (typeof url !== "string" || !url.trim()) {
    return false;
  }

  try {
    const imageUrl = new URL(url.trim());

    return imageUrl.protocol === "https:" || imageUrl.protocol === "http:";
  } catch {
    return false;
  }
}

function isValidText(value: string, minLength = 1): boolean {
  return (
    typeof value === "string" &&
    value.trim().length >= minLength &&
    !containsExcludedWords(value)
  );
}

function hasInvalidLocation(venue: Venue): boolean {
  const location = venue.location;

  if (!location) return false;

  const { city, country, address } = location;

  const isInvalid = [city, country, address].some(
    (value) => typeof value === "string" && containsExcludedWords(value),
  );

  if (isInvalid) {
    console.log("Excluded venue:", venue.name, location);
  }

  return isInvalid;
}

export function isValidVenue(venue: Venue): boolean {
  const name = typeof venue.name === "string" ? removeHTML(venue.name) : "";

  const description =
    typeof venue.description === "string" ? removeHTML(venue.description) : "";

  const hasValidImage =
    Array.isArray(venue.media) &&
    venue.media.some((image) => isValidImageUrl(image?.url));

  return (
    typeof venue.id === "string" &&
    venue.id.trim().length > 0 &&
    isValidText(name) &&
    isValidText(description) &&
    Number.isFinite(venue.price) &&
    venue.price > 0 &&
    Number.isInteger(venue.maxGuests) &&
    venue.maxGuests > 0 &&
    hasValidImage &&
    !hasInvalidLocation(venue)
  );
}
