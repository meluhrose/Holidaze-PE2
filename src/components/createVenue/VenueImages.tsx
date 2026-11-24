interface VenueImagesProps {
  images: string[];
  errors?: string;
  onChange: (index: number, value: string) => void;
  onAddImage: () => void;
  onRemoveImage: (index: number) => void;
}

export default function VenueImages({
  images,
  errors,
  onChange,
  onAddImage,
  onRemoveImage,
}: VenueImagesProps) {
  return (
    <section className="create-venue-card">
      <h2 className="create-venue-section-title pb-3">Venue images</h2>

      <div className="venue-image-container">
        <p className="venue-image-title text-center pb-1">Add images</p>

        <p className="create-venue-helper text-center pb-1">
          Paste an image URL.
        </p>

        {/* Image URL inputs */}
        {images.map((image, index) => (
          <div className="d-flex align-items-center gap-2 mb-3" key={index}>
            <div className="venue-image-input-wrapper flex-grow-1">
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
              className="btn venue-image-remove-btn"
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
          className="btn link-accent text-center d-block mx-auto mb-0"
          onClick={onAddImage}
          disabled={images.length >= 5}
        >
          + Add more images
        </button>

        {/* Image counter */}
        <p className="create-venue-helper text-center mt-2 mb-0">
          {images.filter((image) => image.trim() !== "").length} / 5 images
          added
        </p>
      </div>
    </section>
  );
}
