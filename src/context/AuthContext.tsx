import { createContext, useContext, useState, type ReactNode } from "react";
import {
  updateUserAvatar as updateUserAvatarAPI,
  updateUserBio as updateUserProfileAPI,
  getUserProfile,
} from "../api/auth";
import type { UpdatedAvatarData, User } from "../types/auth";

interface AuthContextType {
  isLoggedIn: boolean;
  user: User | null;
  accessToken: string | null;
  login: (userData: User, token: string) => Promise<void>;
  updateUserAvatar: (avatarData: UpdatedAvatarData) => Promise<void>;
  updateUserProfile: (userData: { bio: string }) => Promise<void>;
  logout: () => void;
}

const authContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [accessToken, setAccessToken] = useState<string | null>(() =>
    localStorage.getItem("accessToken"),
  );

  const [user, setUser] = useState<User | null>(() => {
    const token = localStorage.getItem("accessToken");
    const name = localStorage.getItem("name");
    const email = localStorage.getItem("email");
    const storedBio = localStorage.getItem("bio");
    const storedAvatar = localStorage.getItem("avatar");
    const storedVenueManager = localStorage.getItem("venueManager");

    if (!token || !name || !email) {
      return null;
    }

    let avatar: User["avatar"] = undefined;

    if (storedAvatar) {
      try {
        const parsedAvatar = JSON.parse(storedAvatar);

        if (
          parsedAvatar &&
          typeof parsedAvatar.url === "string" &&
          parsedAvatar.url
        ) {
          avatar = {
            url: parsedAvatar.url,
            alt: parsedAvatar.alt || "Profile avatar",
          };
        }
      } catch (error) {
        console.error("Error restoring avatar:", error);
      }
    }

    return {
      name,
      email,
      bio: storedBio ?? "",
      avatar,
      venueManager: storedVenueManager === "true",
    };
  });

  // Determine authentication status
  const isLoggedIn = Boolean(user && accessToken);
  const login = async (userData: User, token: string) => {
    try {
      const latestProfile = await getUserProfile(userData.name, token);

      const updatedUser = {
        ...userData,
        ...latestProfile,
      };

      localStorage.setItem("accessToken", token);
      localStorage.setItem("name", updatedUser.name);
      localStorage.setItem("email", updatedUser.email);
      localStorage.setItem("avatar", JSON.stringify(updatedUser.avatar || {}));
      localStorage.setItem("bio", updatedUser.bio ?? "");
      localStorage.setItem(
        "venueManager",
        String(updatedUser.venueManager || false),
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
        accessToken,
      );

      const updatedUser = {
        ...user,
        avatar: updatedAvatar.avatar,
      };

      setUser(updatedUser);

      localStorage.setItem("avatar", JSON.stringify(updatedAvatar.avatar));
    } catch (error) {
      console.error("Error updating avatar:", error);
      throw error;
    }
  };

  const updateUserProfile = async (userData: { bio: string }) => {
    if (!user || !accessToken) {
      throw new Error("User must be logged in to update profile");
    }

    try {
      const updatedProfile = await updateUserProfileAPI(
        user.name,
        userData.bio,
        accessToken,
      );

      const updatedUser: User = {
        ...user,
        ...updatedProfile,
      };

      setUser(updatedUser);

      localStorage.setItem("name", updatedUser.name);
      localStorage.setItem("email", updatedUser.email);
      localStorage.setItem("avatar", JSON.stringify(updatedUser.avatar ?? {}));
      localStorage.setItem(
        "venueManager",
        String(updatedUser.venueManager ?? false),
      );
      localStorage.setItem("bio", updatedUser.bio ?? "");
    } catch (error) {
      console.error("Error updating profile:", error);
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
      localStorage.removeItem("bio");
    } catch (error) {
      console.error("Error clearing auth state from localStorage:", error);
    }

    setAccessToken(null);
    setUser(null);
    // setIsLoggedIn(false);
  };

  return (
    <authContext.Provider
      value={{
        isLoggedIn,
        user,
        accessToken,
        login,
        logout,
        updateUserAvatar,
        updateUserProfile,
      }}
    >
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
