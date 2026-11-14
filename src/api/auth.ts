const API_BASE_URL = "https://v2.api.noroff.dev";

// API for authentication and user management
export interface Avatar {
    url: string;
    alt: string;
}

export interface UserVerificationRequirement {
    verified: boolean;
}

export interface LoginData {
    email: string;
    password: string;
}

export interface User {
    name: string;
    email: string;
    avatar?: Avatar;
    venueManager?: boolean;
}

// Response structure for login API
export interface LoginResponse {
    accessToken: string;
    name: string;
    email: string;
    avatar?: Avatar;
    venueManager: boolean;
}

//Request function for login API
export interface RegisterData {
    name: string;
    email: string;
    password: string;
    venueManager: boolean;
}

function getErrorMessage(result: { errors?: unknown }, fallback: string): string {
    const messages = Array.isArray(result.errors)
        ? result.errors
            .map((error: { message?: unknown }) => error?.message)
            .filter((message: unknown): message is string => typeof message === "string" && message.length > 0)
        : [];
    return messages.join(" ") || fallback;
}

export async function loginUser( 
    loginData: LoginData 
): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/login?_holidaze=true`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            email: loginData.email.trim(),
            password: loginData.password
        })
    });

    const result = await response.json();

    if (!response.ok) {
        console.error("Login error:", result);

        throw new Error(getErrorMessage(result, `Failed to login (HTTP ${response.status})`));
    };

    if (!result.data || typeof result.data.name !== "string" ||
        typeof result.data.email !== "string" || typeof result.data.accessToken !== "string" ||
        !result.data.accessToken || typeof result.data.venueManager !== "boolean") {
        throw new Error("Login response is missing account details");
    }

    return result.data; 
}

// Request function for register API

export async function registerUser(
    registerData: RegisterData
): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(registerData)
    });

    const result = await response.json();

    if (!response.ok) {
        console.error("Register error:", result);

        throw new Error(getErrorMessage(result, `Failed to register (HTTP ${response.status})`));
    };

    return result.data;
}