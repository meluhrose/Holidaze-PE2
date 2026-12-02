interface DeleteVenueModalProps {
  venueName: string;
  isDeleting: boolean;
  deleteError: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function DeleteVenueModal({
  venueName,
  isDeleting,
  deleteError,
  onConfirm,
  onCancel,
}: DeleteVenueModalProps) {
  return (
    <div
      className="modal d-block bg-dark bg-opacity-50"
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-venue-modal-title"
      aria-describedby="delete-venue-modal-description"
      aria-busy={isDeleting}
    >
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
        <div className="modal-content confirmation-modal">
          <div className="modal-header border-0">
            <h2 id="delete-venue-modal-title" className="modal-title fw-bold">
              Delete venue?
            </h2>

            <button
              type="button"
              className="btn-close"
              onClick={onCancel}
              disabled={isDeleting}
              aria-label="Close confirmation"
            />
          </div>

          <div className="modal-body">
            <p id="delete-venue-modal-description" className="mb-0">
              Are you sure you want to delete <strong>{venueName}</strong>? This
              action cannot be undone.
            </p>

            {deleteError && (
              <div className="alert alert-danger mt-3 mb-0" role="alert">
                {deleteError}
              </div>
            )}
          </div>

          <div className="modal-footer border-0 gap-2">
            <button
              type="button"
              className="btn secondary-btn"
              onClick={onCancel}
              disabled={isDeleting}
            >
              Keep venue
            </button>

            <button
              type="button"
              className="btn delete-btn"
              onClick={onConfirm}
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Yes, delete venue"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
