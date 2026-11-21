import type {
  CreateBookingData,
  BookingResponse,
  CustomerBooking,
  CustomerBookingResponse,
} from "../types/booking";

const API_BASE_URL = "https://v2.api.noroff.dev";

export async function getCustomerBookings(
  name: string,
  accessToken: string,
  signal?: AbortSignal,
): Promise<CustomerBooking[]> {
  const apiKey = import.meta.env.VITE_NOROFF_API_KEY;

  if (!name || !accessToken) {
    throw new Error("You must be logged in to view your bookings.");
  }

  if (!apiKey) {
    throw new Error("Booking service is not configured.");
  }

  const allBookings: CustomerBooking[] = [];
  let page = 1;

  while (true) {
    const response = await fetch(
      `https://v2.api.noroff.dev/holidaze/profiles/${encodeURIComponent(name)}/bookings?_venue=true&page=${page}&limit=100`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "X-Noroff-API-Key": apiKey,
        },
        signal,
      },
    );

    const result: CustomerBookingResponse & {
      errors?: { message: string }[];
    } = await response.json();

    if (!response.ok) {
      throw new Error(
        result.errors?.[0]?.message ||
          "Unable to load your bookings. Please try again.",
      );
    }

    allBookings.push(...result.data);

    if (!result.meta?.nextPage) {
      break;
    }

    page = result.meta.nextPage;
  }

  return allBookings;
}

export class BookingStatusUnknownError extends Error {
  constructor(cause?: unknown) {
    super(
      "We could not confirm whether your booking was created. Check your bookings before trying again.",
      { cause },
    );
    this.name = "BookingStatusUnknownError";
  }
}

export async function createBooking(
  bookingData: CreateBookingData,
  accessToken: string,
): Promise<BookingResponse> {
  if (!accessToken) {
    throw new Error("You must be logged in to create a booking.");
  }

  let response: Response;
  try {
    response = await fetch(`${API_BASE_URL}/holidaze/bookings`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
        "X-Noroff-API-Key": import.meta.env.VITE_NOROFF_API_KEY,
      },
      body: JSON.stringify(bookingData),
    });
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
    throw new Error(
      typeof errorMessage === "string" && errorMessage
        ? errorMessage
        : fallback,
    );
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

export async function cancelBooking(
  bookingId: string,
  accessToken: string,
): Promise<void> {
  if (!bookingId) {
    throw new Error("A booking ID is required to cancel a booking.");
  }

  if (!accessToken) {
    throw new Error("You must be logged in to cancel a booking.");
  }

  const apiKey = import.meta.env.VITE_NOROFF_API_KEY;
  if (!apiKey) {
    throw new Error("Booking service is not configured.");
  }

  let response: Response;
  try {
    response = await fetch(
      `${API_BASE_URL}/holidaze/bookings/${encodeURIComponent(bookingId)}`,
      {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "X-Noroff-API-Key": apiKey,
        },
      },
    );
  } catch (error) {
    throw new Error("Unable to cancel your booking. Please try again.", {
      cause: error,
    });
  }

  if (!response.ok) {
    const body = await response.text();
    let result: { errors?: { message?: string }[] };
    try {
      result = JSON.parse(body);
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error;
      throw new Error(`Failed to cancel booking (HTTP ${response.status}).`, {
        cause: error,
      });
    }
    const errorMessage = result?.errors?.[0]?.message;
    throw new Error(
      typeof errorMessage === "string" && errorMessage
        ? errorMessage
        : `Failed to cancel booking (HTTP ${response.status}).`,
    );
  }
}
