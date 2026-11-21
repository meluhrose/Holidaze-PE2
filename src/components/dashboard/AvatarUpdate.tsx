import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";

export default function AvatarUpdate() {
  const { accessToken, updateUserAvatar } = useAuth();

  const [showForm, setShowForm] = useState(false);
  const [avatarUrl, setAvatarUrl] = useState("");
  const [avatarAlt, setAvatarAlt] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isUpdating, setIsUpdating] = useState(false);

  useEffect(() => {
    if (!success) return;

    const timer = window.setTimeout(() => {
      setSuccess("");
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [success]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!accessToken) {
      setError("You must be logged in to update your avatar.");
      return;
    }

    try {
      const trimmedUrl = avatarUrl.trim();
      const url = new URL(trimmedUrl);

      if (!["http:", "https:"].includes(url.protocol)) {
        setError("Please enter a valid image URL.");
        return;
      }

      if (!avatarAlt.trim()) {
        setError("Please provide a description for the image.");
        return;
      }

      setIsUpdating(true);

      await updateUserAvatar({
        avatar: {
          url: trimmedUrl,
          alt: avatarAlt.trim(),
        },
      });

      setSuccess("Your avatar has been updated successfully.");
      setShowForm(false);
      setAvatarUrl("");
      setAvatarAlt("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while updating your avatar.",
      );
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <div className="avatar-edit-container position-relative">
      {/* Camera button */}

      <button
        type="button"
        className="avatar-edit-button"
        aria-label="Change profile picture"
        aria-expanded={showForm}
        onClick={() => {
          setShowForm(!showForm);
          setError("");
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M14 5h-4l-2 3H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-3z" />
          <circle cx="12" cy="13" r="3" />
        </svg>
      </button>

      {/* Avatar update form */}
      {showForm && (
        <div className="avatar-form-dropdown position-absolute start-50 translate-middle-x bg-white rounded-3 shadow p-3">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="avatarUrl" className="form-label">
                Image URL
              </label>

              <input
                id="avatarUrl"
                type="url"
                className="form-control"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="https://example.com/image.jpg"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="avatarAlt" className="form-label">
                Image description
              </label>

              <input
                id="avatarAlt"
                type="text"
                className="form-control"
                value={avatarAlt}
                onChange={(e) => setAvatarAlt(e.target.value)}
                placeholder="Describe your avatar"
                required
              />
            </div>

            {error && (
              <p className="text-danger small mb-2" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="primary-accent-btn w-100"
              disabled={isUpdating}
            >
              {isUpdating ? "Updating..." : "Save avatar"}
            </button>
          </form>
        </div>
      )}

      {/* Success notification */}
      {success && (
        <div
          className="avatar-success-toast alert alert-success mt-2"
          role="status"
        >
          <span>✓</span> {success}
        </div>
      )}
    </div>
  );
}
