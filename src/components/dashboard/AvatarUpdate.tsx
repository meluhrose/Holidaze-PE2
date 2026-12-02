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
    <div className="avatar-edit-container position-relative d-flex flex-column align-items-center w-100 mb-3">
      {/* Camera / Close button */}
      <button
        type="button"
        className="btn avatar-edit-button d-flex align-items-center justify-content-center rounded-circle flex-shrink-0 p-0"
        aria-label={showForm ? "Close avatar form" : "Change profile picture"}
        aria-expanded={showForm}
        onClick={() => {
          setShowForm((previous) => !previous);
          setError("");
        }}
      >
        <i
          className={showForm ? "bi bi-x-lg" : "bi bi-camera"}
          aria-hidden="true"
        />
      </button>

      {/* Avatar update form */}
      {showForm && (
        <div className="avatar-form-dropdown w-100 mt-3 py-3 text-start border-top border-bottom">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="avatarUrl" className="form-label small">
                Image URL
              </label>

              <input
                id="avatarUrl"
                type="url"
                className="form-control form-input"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                placeholder="https://example.com/image.jpg"
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="avatarAlt" className="form-label small">
                Image description
              </label>

              <input
                id="avatarAlt"
                type="text"
                className="form-control form-input"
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
              className="btn primary-accent-btn w-100"
              disabled={isUpdating}
              aria-busy={isUpdating}
            >
              {isUpdating ? "Updating..." : "Save avatar"}
            </button>
          </form>
        </div>
      )}

      {/* Success notification */}
      {success && (
        <div
          className="alert alert-success small w-100 mt-2 mb-0"
          role="status"
        >
          <i className="bi bi-check-circle me-1" aria-hidden="true" />
          {success}
        </div>
      )}
    </div>
  );
}
