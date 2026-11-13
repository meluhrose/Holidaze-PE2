const API_BASE_URL = "https://v2.api.noroff.dev";

export interface LoginData {
    email: string;
    password: string;
}

export interface LoginResponse {
    accessToken: string;
    name: string;
    email: string;
    avatar?: string;
     url: string;
     alt: string;
    venueManager?: boolean;
}


export async function loginUser( 
    loginData: LoginData 
): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(loginData)
    });

    const result = await response.json();

    if (!response.ok) {
        console.error("Login error:", result);

        throw new Error(result.message || "Failed to login");
    };

    return result.data; 
}