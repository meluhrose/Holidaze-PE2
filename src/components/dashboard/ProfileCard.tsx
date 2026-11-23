import { useAuth } from "../../context/AuthContext";
import AvatarUpdate from "./AvatarUpdate";

export default function ProfileCard() {
  const { user } = useAuth();

  if (!user) return null;

  // Generate user initials
  const initials = user.name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="card border-0 shadow-sm mb-4 dashboard-card">
      <div className="card-body p-4 text-center">
        {/* Profile avatar */}
        <div className="profile-avatar-wrapper">
          {user.avatar?.url ? (
            <img
              src={user.avatar.url}
              alt={user.avatar.alt || "Profile avatar"}
              className="profile-avatar"
            />
          ) : (
            <div className="profile-avatar-placeholder">{initials}</div>
          )}
        </div>

        {/* Avatar update */}
        <AvatarUpdate />

        {/* Profile information */}
        <h4 className="mb-1 fw-bold">{user.name}</h4>

        <p className="text-muted small mb-0">{user.email}</p>

        {user.bio && <p className="text-muted small mb-0 p-2">{user.bio}</p>}
      </div>
    </div>
  );
}
