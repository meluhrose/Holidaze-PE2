import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { User } from "../api/auth";

interface AuthContextType {
    isLoggedIn: boolean;
    user: User | null;
    accessToken: string | null;
    login: (userData: User, token: string) => void;
    logout: () => void;
}

const authContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
    const [user, setUser] = useState<User | null>(null);
    const [accessToken, setAccessToken] = useState<string | null>(null);

    // Initialize from localStorage on mount
    useEffect(() => {
        try {
            const storedToken = localStorage.getItem("accessToken");
            const storedName = localStorage.getItem("name");
            const storedEmail = localStorage.getItem("email");
            const storedAvatar = localStorage.getItem("avatar");
            const storedVenueManager = localStorage.getItem("venueManager");

            if (storedToken && storedEmail) {
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setAccessToken(storedToken);

                setUser({
                    name: storedName || "",
                    email: storedEmail,
                    avatar: storedAvatar ? JSON.parse(storedAvatar) : undefined,
                    venueManager: storedVenueManager === "true",
                });
                setIsLoggedIn(true);
            }
        } catch (error) {
            console.error("Error restoring auth state from localStorage:", error);
        }
    }, []);

    const login = (userData: User, token: string) => {
        try {
                localStorage.setItem("accessToken", token);
                localStorage.setItem("name", userData.name);
                localStorage.setItem("email", userData.email);
                localStorage.setItem("avatar", JSON.stringify(userData.avatar || {}));
                localStorage.setItem("venueManager", String(userData.venueManager || false));
                localStorage.setItem("isLoggedIn", "true");
            }
        catch (error) {
            console.error("Error saving auth state to localStorage:", error);
        }
        
        setAccessToken(token);
        setUser(userData);
        setIsLoggedIn(true);
    };

    const logout = () => {
        try {
                localStorage.removeItem("accessToken");
                localStorage.removeItem("name");
                localStorage.removeItem("email");
                localStorage.removeItem("avatar");
                localStorage.removeItem("venueManager");
            }
        catch (error) {
            console.error("Error clearing auth state from localStorage:", error);
        }
        
        setAccessToken(null);
        setUser(null);
        setIsLoggedIn(false);
    };

    return (
        <authContext.Provider value={{ isLoggedIn, user, accessToken, login, logout }}>
            {children}
        </authContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
    const context = useContext(authContext);
    
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
    