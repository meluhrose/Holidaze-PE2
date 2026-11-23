import { Link } from "react-router-dom";

export default function VenueImages() {
  return (
    <section className="create-venue-card">
      <h2 className="create-venue-section-title pb-3">Venue images</h2>

      <div className="venue-image-container">
        <p className="venue-image-title text-center pb-1">Add images</p>
        <p className="create-venue-helper text-center pb-1">
          Paste an image URL.
        </p>

        {[1, 2, 3].map((number) => (
          <div className="venue-image-input-wrapper mb-3" key={number}>
            <i className="bi bi-link-45deg"></i>

            <input
              type="url"
              className="form-control form-input venue-image-input"
              placeholder="https://example.com/image.jpg"
              aria-label={`Venue image URL ${number}`}
            />
          </div>
        ))}

        <Link
          to="#"
          className="btn link-accent text-center d-block mx-auto mb-0"
        >
          + Add more images
        </Link>
      </div>
    </section>
  );
}
