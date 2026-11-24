interface VenuePublishProps {
  isSubmitting: boolean;
  onCancel: () => void;
  mode?: "create" | "edit";
}

export default function VenuePublish({
  isSubmitting,
  onCancel,
  mode,
}: VenuePublishProps) {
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
          <button
            type="button"
            className="secondary-btn"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="btn primary-accent-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  aria-hidden="true"
                />
                Publishing...
              </>
            ) : mode === "edit" ? (
              "Update venue"
            ) : (
              "Publish venue"
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
