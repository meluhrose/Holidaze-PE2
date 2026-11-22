import type {
  LoginData,
  LoginResponse,
  RegisterData,
  UpdatedAvatarData,
  User,
} from "../types/auth";

const API_BASE_URL = "https://v2.api.noroff.dev";

function getErrorMessage(
  result: { errors?: unknown },
  fallback: string,
): string {
  const messages = Array.isArray(result.errors)
    ? result.errors
        .map((error: { message?: unknown }) => error?.message)
        .filter(
          (message: unknown): message is string =>
            typeof message === "string" && message.length > 0,
        )
    : [];
  return messages.join(" ") || fallback;
}

export async function loginUser(loginData: LoginData): Promise<LoginResponse> {
  const response = await fetch(`${API_BASE_URL}/auth/login?_holidaze=true`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Noroff-API-Key": import.meta.env.VITE_NOROFF_API_KEY,
    },
    body: JSON.stringify({
      email: loginData.email.trim(),
      password: loginData.password,
    }),
  });

  const result = await response.json();

  if (!response.ok) {
    console.error("Login error:", result);

    throw new Error(
      getErrorMessage(result, `Failed to login (HTTP ${response.status})`),
    );
  }

  if (
    !result.data ||
    typeof result.data.name !== "string" ||
    typeof result.data.email !== "string" ||
    typeof result.data.accessToken !== "string" ||
    !result.data.accessToken ||
    typeof result.data.venueManager !== "boolean"
  ) {
    throw new Error("Login response is missing account details");
  }

  return result.data;
}

// Request function for register API

export async function registerUser(registerData: RegisterData): Promise<User> {
  const response = await fetch(`${API_BASE_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Noroff-API-Key": import.meta.env.VITE_NOROFF_API_KEY,
    },
    body: JSON.stringify(registerData),
  });

  const result = await response.json();

  if (!response.ok) {
    console.error("Register error:", result);

    throw new Error(
      getErrorMessage(result, `Failed to register (HTTP ${response.status})`),
    );
  }

  return result.data;
}

export async function updateUserAvatar(
  name: string,
  avatarData: UpdatedAvatarData,
  accessToken: string,
): Promise<UpdatedAvatarData> {
  const response = await fetch(
    `${API_BASE_URL}/holidaze/profiles/${encodeURIComponent(name)}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
        "X-Noroff-API-Key": import.meta.env.VITE_NOROFF_API_KEY,
      },
      body: JSON.stringify(avatarData),
    },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(getErrorMessage(result, "Failed to update avatar"));
  }

  return result.data;
}

export async function updateUserBio(
  name: string,
  bio: string,
  accessToken: string,
): Promise<User> {
  const response = await fetch(
    `${API_BASE_URL}/holidaze/profiles/${encodeURIComponent(name)}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${accessToken}`,
        "X-Noroff-API-Key": import.meta.env.VITE_NOROFF_API_KEY,
      },
      body: JSON.stringify({ bio }),
    },
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(getErrorMessage(result, "Failed to update bio"));
  }

  return result.data;
}

export async function getUserProfile(
  name: string,
  accessToken: string,
): Promise<User> {
  const response = await fetch(
    `${API_BASE_URL}/holidaze/profiles/${encodeURIComponent(name)}`,
    {
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "X-Noroff-API-Key": import.meta.env.VITE_NOROFF_API_KEY,
      },
    },
  );

  if (!response.ok) {
    throw new Error("Failed to fetch user profile");
  }

  const result = await response.json();

  return result.data;
}
