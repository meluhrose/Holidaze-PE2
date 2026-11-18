import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { UpdatedAvatarData, User } from "../types/auth";
import { updateUserAvatar as updateUserAvatarAPI, getUserProfile } from "../api/auth";

interface AuthContextType {
    isLoggedIn: boolean;
    user: User | null;
    accessToken: string | null;
    login: (userData: User, token: string) => Promise<void>;
    updateUserAvatar: (avatarData: UpdatedAvatarData) => Promise<void>;
    logout: () => void;
}

const authContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);

  // Determine authentication status from user and token
  const isLoggedIn = Boolean(user && accessToken);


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
                // setIsLoggedIn(true);
            }
        } catch (error) {
            console.error("Error restoring auth state from localStorage:", error);
        }
    }, []);

    const login = async (userData: User, token: string) => {
    try {
        const latestProfile = await getUserProfile(
            userData.name,
            token
        );

        const updatedUser = {
            ...userData,
            ...latestProfile,
        };

        localStorage.setItem("accessToken", token);
        localStorage.setItem("name", updatedUser.name);
        localStorage.setItem("email", updatedUser.email);
        localStorage.setItem(
            "avatar",
            JSON.stringify(updatedUser.avatar || {})
        );
        localStorage.setItem(
            "venueManager",
            String(updatedUser.venueManager || false)
        );

        setAccessToken(token);
        setUser(updatedUser);
        // setIsLoggedIn(true);

    } catch (error) {
        console.error("Error restoring latest profile:", error);
        throw error;
    }
    };

    const updateUserAvatar = async (avatarData: UpdatedAvatarData) => {
    if (!user || !accessToken) {
        throw new Error("User must be logged in to update avatar");
    }

    try {
        const updatedAvatar = await updateUserAvatarAPI(
            user.name,
            avatarData,
            accessToken
        );

        const updatedUser = {
            ...user,
            avatar: updatedAvatar.avatar,
        };

        setUser(updatedUser);

        localStorage.setItem(
            "avatar",
            JSON.stringify(updatedAvatar.avatar)
        );

    } catch (error) {
        console.error("Error updating avatar:", error);
        throw error;
    }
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
        // setIsLoggedIn(false);
    };

    return (
        <authContext.Provider value={{ isLoggedIn, user, accessToken, login, logout, updateUserAvatar }}>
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
    