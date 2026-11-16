import type { CreateBookingData, BookingResponse } from "../types/booking";

const API_BASE_URL = "https://v2.api.noroff.dev";

export async function createBooking(
  bookingData: CreateBookingData,
  accessToken: string
): Promise<BookingResponse> {
  const response = await fetch(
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

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.errors?.[0]?.message || "Failed to create booking"
    );
  }

  return result.data;
}