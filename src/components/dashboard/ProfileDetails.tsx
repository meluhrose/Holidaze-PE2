import { useState, type FormEvent } from "react";
import { useAuth } from "../../context/AuthContext";

const MAX_BIO_LENGTH = 160;

export default function ProfileDetails() {
  const { user, updateUserProfile } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [bio, setBio] = useState(user?.bio ?? "");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  if (!user) return null;
  const hasChanges = bio.trim() !== (user.bio ?? "").trim();

  const handleCancel = () => {
    setBio(user.bio ?? "");
    setIsEditing(false);
    setError("");
    setSuccess("");
  };

  const handleSave = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    const trimmedBio = bio.trim();

    if (trimmedBio.length > MAX_BIO_LENGTH) {
      setError("Bio must be 160 characters or fewer.");
      return;
    }

    try {
      setIsSaving(true);

      await updateUserProfile({ bio: trimmedBio });

      setBio(trimmedBio);
      setIsEditing(false);
      setSuccess("Your profile has been updated successfully.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update your profile. Please try again.",
      );
    } finally {
      setIsSaving(false);
    }
  };
  return (
    <div className="card dashboard-card">
      <div className="card-body p-4">
        <h3 className="card-title fw-bold mb-3">Profile details</h3>

        <form onSubmit={handleSave} noValidate>
          {/* Username */}
          <div className="mb-3">
            <label
              htmlFor="profile-name"
              className="form-label small fw-semibold text-body-secondary"
            >
              Username
            </label>

            <input
              id="profile-name"
              type="text"
              className="form-control form-input details-form-input"
              value={user.name}
              readOnly
            />
          </div>

          {/* Email */}
          <div className="mb-3">
            <label
              htmlFor="profile-email"
              className="form-label small fw-semibold text-body-secondary"
            >
              E-mail
            </label>

            <input
              id="profile-email"
              type="email"
              className="form-control form-input details-form-input"
              value={user.email}
              readOnly
            />
          </div>

          {/* Bio */}
          <div className="mb-4">
            <label
              htmlFor="profile-bio"
              className="form-label small fw-semibold text-body-secondary"
            >
              Bio
            </label>

            <textarea
              id="profile-bio"
              className="form-control form-input details-form-input"
              rows={4}
              value={bio}
              onChange={(event) => {
                setBio(event.target.value);
                setError("");
              }}
              placeholder="Tell us a little about yourself..."
              readOnly={!isEditing || isSaving}
              maxLength={MAX_BIO_LENGTH}
              aria-describedby={isEditing ? "bio-character-count" : undefined}
            />

            {isEditing && (
              <small id="bio-character-count" className="text-body-secondary">
                {bio.length}/{MAX_BIO_LENGTH} characters
              </small>
            )}
          </div>

          {/* Error */}
          {error && (
            <div className="alert alert-danger small" role="alert">
              {error}
            </div>
          )}

          {/* Success */}
          {success && (
            <div className="alert alert-success small" role="status">
              {success}
            </div>
          )}

          {/* Buttons */}
          {isEditing ? (
            <div className="d-grid gap-2">
              <button
                type="button"
                className="btn secondary-btn"
                onClick={handleCancel}
                disabled={isSaving}
              >
                Cancel
              </button>

              <button
                type="submit"
                className="btn primary-accent-btn"
                disabled={isSaving || !hasChanges}
                aria-busy={isSaving}
              >
                {isSaving ? "Saving..." : "Save changes"}
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn primary-accent-btn w-100"
              onClick={() => {
                setError("");
                setSuccess("");
                setBio(user.bio ?? "");
                setIsEditing(true);
              }}
            >
              Edit profile
            </button>
          )}
        </form>
      </div>
    </div>
  );
}
