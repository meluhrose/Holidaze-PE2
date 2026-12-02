interface VenuePublishProps {
  isSubmitting: boolean;
  onCancel: () => void;
  mode?: "create" | "edit";
}

export default function VenuePublish({
  isSubmitting,
  onCancel,
  mode = "create",
}: VenuePublishProps) {
  const isEditing = mode === "edit";

  return (
    <section className="venue-publish-section border-top">
      <div
        className="d-flex flex-column flex-md-row
                   justify-content-between
                   align-items-md-center gap-3"
      >
        <div>
          <p className="create-venue-label mb-1">
            {isEditing
              ? "Ready to update your venue?"
              : "Ready to publish your venue?"}
          </p>

          <p className="create-venue-helper mb-0">
            {isEditing
              ? "Your changes will appear on your venue page after saving."
              : "Your venue will appear on the venue page after you publish."}
          </p>
        </div>

        <div className="d-flex flex-wrap gap-2">
          <button
            type="button"
            className="btn secondary-btn"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>

          <button
            type="submit"
            className="btn primary-accent-btn"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <span
                  className="spinner-border spinner-border-sm me-2"
                  aria-hidden="true"
                />
                {isEditing ? "Updating..." : "Publishing..."}
              </>
            ) : isEditing ? (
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
