import { useAuth } from "../../context/AuthContext";
import AvatarUpdate from "./AvatarUpdate";

export default function ProfileCard() {
  const { user } = useAuth();

  if (!user) return null;

  //Generate user initials for avatar placeholder
  const initials = user.name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .filter(Boolean)
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="card dashboard-card mb-4">
      <div className="card-body p-4 text-center">
        {/* Profile avatar */}
        <div className="profile-avatar-wrapper position-relative mx-auto">
          {user.avatar?.url ? (
            <img
              src={user.avatar.url}
              alt={user.avatar.alt || "Profile avatar"}
              className="w-100 h-100 rounded-circle object-fit-cover d-block"
            />
          ) : (
            <div className="profile-avatar-placeholder w-100 h-100 rounded-circle d-flex align-items-center justify-content-center fw-bold">
              {initials}
            </div>
          )}
        </div>

        <AvatarUpdate />

        {/* Profile information */}
        <h4 className="mb-1 fw-bold">{user.name}</h4>

        <p className="text-body-secondary small mb-0">{user.email}</p>

        {user.bio && (
          <p className="text-body-secondary small mb-0 p-2">{user.bio}</p>
        )}
      </div>
    </div>
  );
}
