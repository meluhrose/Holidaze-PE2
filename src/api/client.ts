const API_BASE_URL = "https://v2.api.noroff.dev";

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export async function ApiFetch<T>(
  endpoint: string,
  options?: RequestInit,
): Promise<T> {
  const headers = new Headers(options?.headers);

  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  const result = await response.json().catch(() => null);

  if (!response.ok) {
    const message = Array.isArray(result?.errors)
      ? result.errors
          .map((error: { message?: string }) => error.message)
          .filter(Boolean)
          .join(", ")
      : "";

    throw new ApiError(
      message ||
        response.statusText ||
        `Request failed (HTTP ${response.status}).`,
      response.status,
    );
  }

  if (result === null && response.status !== 204) {
    throw new ApiError(
      "The server returned an unexpected response.",
      response.status,
    );
  }

  return result as T;
}
