export default function VenuePublish() {
  return (
    <section className="venue-publish-section">
      <div
        className="d-flex flex-column flex-md-row
                      justify-content-between
                      align-items-md-center gap-3"
      >
        <div>
          <p className="create-venue-label mb-1">
            Ready to publish your venue?
          </p>

          <p className="create-venue-helper mb-0">
            Your venue will appear on the venue page after you publish.
          </p>
        </div>

        <div className="d-flex gap-2">
          <button type="button" className="secondary-btn">
            Cancel
          </button>

          <button type="button" className="btn primary-accent-btn">
            Publish venue
          </button>
        </div>
      </div>
    </section>
  );
}
