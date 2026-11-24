import { useState } from "react";
import "./EditVenueImages.css";

interface EditVenueImagesProps {
  images: string[];
  errors?: string;
  onAddImage: (url: string) => void;
  onRemoveImage: (index: number) => void;
  onSetCoverImage: (index: number) => void;
}

const MAX_IMAGES = 5;

export default function EditVenueImages({
  images,
  errors,
  onAddImage,
  onRemoveImage,
  onSetCoverImage,
}: EditVenueImagesProps) {
  const [imageUrl, setImageUrl] = useState("");
  const [imageError, setImageError] = useState("");

  const [failedImages, setFailedImages] = useState<string[]>([]);

  const visibleImages = images
    .map((url, index) => ({ url, index }))
    .filter((image) => image.url.trim() !== "");

  const hasReachedLimit = visibleImages.length >= MAX_IMAGES;

  // Validate and add a new image
  function handleAddImage() {
    setImageError("");

    const trimmedUrl = imageUrl.trim();

    if (hasReachedLimit) return;

    if (!trimmedUrl) {
      setImageError("Please enter an image URL.");
      return;
    }

    try {
      const url = new URL(trimmedUrl);

      if (url.protocol !== "https:" && url.protocol !== "http:") {
        throw new Error("Invalid URL");
      }
    } catch {
      setImageError("Please enter a valid image URL.");
      return;
    }

    if (visibleImages.some((image) => image.url === trimmedUrl)) {
      setImageError("This image has already been added.");
      return;
    }

    setFailedImages((previous) => previous.filter((url) => url !== trimmedUrl));

    onAddImage(trimmedUrl);
    setImageUrl("");
  }

  return (
    <section className="create-venue-card">
      <h2 className="create-venue-section-title">Venue images</h2>

      <p className="create-venue-helper mb-3">
        Your cover image is the first photo guests see. Add photos or choose a
        different cover.
      </p>

      <div className="edit-venue-images-grid">
        {/* Existing venue images */}
        {visibleImages.map(({ url, index }, position) => (
          <div key={`${url}-${index}`} className="edit-venue-image-card">
            {failedImages.includes(url) ? (
              <div className="edit-venue-image-fallback">
                <i className="bi bi-image" aria-hidden="true" />

                <span>Image unavailable</span>
              </div>
            ) : (
              <img
                src={url}
                alt={`Venue photo ${position + 1}`}
                className="edit-venue-image"
                onError={() => {
                  setFailedImages((previous) =>
                    previous.includes(url) ? previous : [...previous, url],
                  );
                }}
              />
            )}

            {/* Remove image */}
            <button
              type="button"
              className="edit-venue-image-delete"
              onClick={() => onRemoveImage(index)}
              aria-label={`Remove image ${position + 1}`}
            >
              <i className="bi bi-trash" aria-hidden="true" />
            </button>

            {/* Cover image controls */}
            {position === 0 ? (
              <span className="edit-venue-cover-label">Cover image</span>
            ) : (
              <button
                type="button"
                className="edit-venue-cover-button"
                onClick={() => onSetCoverImage(index)}
                aria-label={`Set image ${position + 1} as cover`}
              >
                Make cover
              </button>
            )}
          </div>
        ))}

        {/* Add new image */}
        {!hasReachedLimit && (
          <div className="edit-venue-add-image">
            <i className="bi bi-image edit-venue-add-icon" aria-hidden="true" />

            <h3 className="edit-venue-add-title">Add images</h3>

            <div className="edit-venue-url-wrapper">
              <i className="bi bi-link-45deg" aria-hidden="true" />

              <input
                type="url"
                className={`form-control form-input edit-venue-url-input ${
                  imageError ? "is-invalid" : ""
                }`}
                placeholder="https://example.com/image.jpg"
                aria-label="New image URL"
                aria-invalid={Boolean(imageError)}
                aria-describedby={imageError ? "edit-image-error" : undefined}
                value={imageUrl}
                onChange={(event) => {
                  setImageUrl(event.target.value);
                  setImageError("");
                }}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    handleAddImage();
                  }
                }}
              />
            </div>

            <button
              type="button"
              className="edit-venue-add-button"
              onClick={handleAddImage}
              disabled={!imageUrl.trim()}
            >
              Add image
            </button>

            <span className="edit-venue-add-helper">Paste an image URL</span>

            {imageError && (
              <p
                id="edit-image-error"
                className="text-danger small mb-0"
                role="alert"
              >
                {imageError}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Image counter */}
      <p className="create-venue-helper mt-3 mb-0">
        {visibleImages.length} / {MAX_IMAGES} images added
      </p>

      {errors && (
        <p className="text-danger small mt-2 mb-0" role="alert">
          {errors}
        </p>
      )}
    </section>
  );
}
