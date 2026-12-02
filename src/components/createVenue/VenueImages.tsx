interface VenueImagesProps {
  images: string[];
  errors?: string;
  onChange: (index: number, value: string) => void;
  onAddImage: () => void;
  onRemoveImage: (index: number) => void;
}

const MAX_IMAGES = 5;

export default function VenueImages({
  images,
  errors,
  onChange,
  onAddImage,
  onRemoveImage,
}: VenueImagesProps) {
  const imageCount = images.filter((image) => image.trim() !== "").length;

  return (
    <section className="create-venue-card w-100 bg-white border rounded-3 p-3 p-md-4">
      <h2 className="create-venue-section-title pb-3">Venue images</h2>

      <div className="venue-image-container">
        <div className="text-center mb-3">
          <div className="venue-image-icon position-relative d-inline-block mb-2">
            <i className="bi bi-image" aria-hidden="true" />
            <i
              className="bi bi-plus-lg venue-image-icon-plus"
              aria-hidden="true"
            />
          </div>

          <p className="venue-image-title fw-semibold mb-2">Add images</p>

          <p className="create-venue-helper mb-0">Paste an image URL.</p>
        </div>

        {/* Image URL inputs */}
        {images.map((image, index) => (
          <div className="d-flex align-items-center gap-2 mb-3" key={index}>
            <div className="venue-image-input-wrapper position-relative flex-grow-1">
              <i className="bi bi-link-45deg" aria-hidden="true" />

              <input
                type="url"
                className="form-control form-input venue-image-input"
                placeholder="https://example.com/image.jpg"
                value={image}
                onChange={(event) => onChange(index, event.target.value)}
                aria-label={`Venue image URL ${index + 1}`}
                aria-describedby={errors ? "venue-images-error" : undefined}
              />
            </div>

            {/* Remove image button */}
            <button
              type="button"
              className="btn venue-image-remove-btn d-inline-flex align-items-center justify-content-center flex-shrink-0 p-0 rounded-circle"
              onClick={() => onRemoveImage(index)}
              aria-label={`Remove image ${index + 1}`}
            >
              <i className="bi bi-trash" aria-hidden="true" />
            </button>
          </div>
        ))}

        {/* Validation feedback */}
        {errors && (
          <p
            id="venue-images-error"
            className="invalid-feedback d-block"
            role="alert"
          >
            {errors}
          </p>
        )}

        {/* Add image button */}
        <button
          type="button"
          className="btn link-accent d-block mx-auto mb-0"
          onClick={onAddImage}
          disabled={images.length >= MAX_IMAGES}
        >
          + Add more images
        </button>

        {/* Image counter */}
        <p
          className="create-venue-helper text-center mt-2 mb-0"
          aria-live="polite"
        >
          {imageCount} / {MAX_IMAGES} images added
        </p>
      </div>
    </section>
  );
}
