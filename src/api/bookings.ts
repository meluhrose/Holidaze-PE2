import type { CreateBookingData, BookingResponse } from "../types/booking";

const API_BASE_URL = "https://v2.api.noroff.dev";

export class BookingStatusUnknownError extends Error {
  constructor(cause?: unknown) {
    super(
      "We could not confirm whether your booking was created. Check your bookings before trying again.",
      { cause }
    );
    this.name = "BookingStatusUnknownError";
  }
}

export async function createBooking(
  bookingData: CreateBookingData,
  accessToken: string
): Promise<BookingResponse> {
  if (!accessToken) {
    throw new Error("You must be logged in to create a booking.");
  }
  
  let response: Response;
  try {
    response = await fetch(
      `${API_BASE_URL}/holidaze/bookings`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${accessToken}`,
          "X-Noroff-API-Key": import.meta.env.VITE_NOROFF_API_KEY,
        },
        body: JSON.stringify(bookingData),
      }
    );
  } catch (error) {
    throw new BookingStatusUnknownError(error);
  }

  if (!response.ok) {
    const fallback = `Failed to create booking (HTTP ${response.status}).`;
    const body = await response.text();
    let result: { errors?: { message?: string }[] };
    try {
      result = JSON.parse(body);
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error;
      throw new Error(fallback, { cause: error });
    }
    const errorMessage = result?.errors?.[0]?.message;
    throw new Error(typeof errorMessage === "string" && errorMessage ? errorMessage : fallback);
  }

  let result: { data?: BookingResponse };
  try {
    result = await response.json();
  } catch (error) {
    throw new BookingStatusUnknownError(error);
  }
  if (!result?.data || typeof result.data.id !== "string" || !result.data.id) {
    throw new BookingStatusUnknownError();
  }
  return result.data;
}