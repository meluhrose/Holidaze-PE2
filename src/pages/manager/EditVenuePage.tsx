import { Navigate, useNavigate, useParams, Link } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { useEditVenue } from "../../hooks/useEditVenue";

import EditVenueImages from "../../components/editVenue/EditVenueImages";
import VenueDescription from "../../components/createVenue/VenueDescription";
import VenueAmenities from "../../components/createVenue/VenueAmenities";
import VenueForm from "../../components/createVenue/VenueForm";
import VenuePublish from "../../components/createVenue/VenuePublish";

export default function EditVenuePage() {
  const { id } = useParams<{ id: string }>();
  const { isLoggedIn, user, accessToken } = useAuth();
  const navigate = useNavigate();

  // Initialise edit venue form
  const editVenueContext = useEditVenue(
    id,
    accessToken,
    isLoggedIn && user?.venueManager === true,
    user?.name,
  );

  // Redirect unauthenticated users
  if (!isLoggedIn || !user || !accessToken) {
    return <Navigate to="/login" replace />;
  }

  // Prevent customers from editing venues
  if (!user.venueManager) {
    return <Navigate to="/customerdashboard" replace />;
  }

  // Display loading feedback
  if (editVenueContext.loading) {
    return (
      <main className="flex-grow-1 py-5">
        <div className="container create-venue-container">
          <div className="text-center py-5" role="status">
            <div className="spinner-border" aria-hidden="true" />

            <p className="create-venue-helper mt-3">
              Loading venue information...
            </p>
          </div>
        </div>
      </main>
    );
  }

  // Display loading or permission errors
  if (
    editVenueContext.loadError ||
    !editVenueContext.isVenueOwner ||
    !editVenueContext.formData
  ) {
    return (
      <main className="flex-grow-1 py-5">
        <div className="container create-venue-container">
          <section className="create-venue-card w-100 bg-white border rounded-3 px-3 px-md-4 text-center py-5">
            <i
              className="bi bi-exclamation-circle text-danger fs-1"
              aria-hidden="true"
            />

            <h1 className="create-venue-section-title mt-3">
              Unable to edit venue
            </h1>

            <p className="create-venue-helper" role="alert">
              {editVenueContext.loadError ||
                "You do not have permission to edit this venue."}
            </p>

            <Link to="/managerdashboard" className="btn secondary-btn mt-3">
              Back to dashboard
            </Link>
          </section>
        </div>
      </main>
    );
  }

  const formData = editVenueContext.formData;

  // Handle cancellation
  function handleCancel() {
    navigate(`/venues/${id}`);
  }

  return (
    <main className="flex-grow-1 py-5">
      <div className="container create-venue-container">
        {/* Page Header */}
        <header className="mb-4">
          <h1>
            {editVenueContext.success
              ? "Your venue has been updated!"
              : "Edit your venue"}
          </h1>

          <p className="create-venue-subtitle mb-1">
            {editVenueContext.success
              ? "Your changes have been saved successfully."
              : "Update your property details, photos, and amenities."}
          </p>

          <p className="create-venue-helper mb-0">
            {editVenueContext.success
              ? "Your updated venue information is now available for guests to discover."
              : "Keep your venue information accurate and up to date for future guests."}
          </p>
        </header>

        {/* Success Confirmation */}
        {editVenueContext.success && editVenueContext.updatedVenue ? (
          <section
            className="create-venue-card w-100 bg-white border rounded-3 px-3 px-md-4 text-center py-5"
            role="status"
          >
            <i
              className="bi bi-check-circle text-success fs-1"
              aria-hidden="true"
            />

            <h2 className="create-venue-section-title mt-3">
              Venue updated successfully!
            </h2>

            <p className="create-venue-helper">
              Your changes to {editVenueContext.updatedVenue.name} have been
              saved successfully.
            </p>

            <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
              <Link to="/managerdashboard" className="btn secondary-btn">
                Back to dashboard
              </Link>

              <Link
                to={`/venues/${editVenueContext.updatedVenue.id}`}
                className="btn primary-accent-btn"
              >
                View venue
              </Link>
            </div>
          </section>
        ) : (
          <form
            onSubmit={editVenueContext.handleSubmit}
            noValidate
            aria-busy={editVenueContext.isSubmitting}
          >
            <fieldset
              className="border-0 p-0 m-0"
              disabled={editVenueContext.isSubmitting}
            >
              {/* Venue Images */}
              <div className="mb-4">
                <EditVenueImages
                  images={formData.images}
                  errors={editVenueContext.errors.images}
                  onRemoveImage={editVenueContext.removeImage}
                  onAddImage={editVenueContext.addImageUrl}
                  onSetCoverImage={editVenueContext.setCoverImage}
                />
              </div>

              {/* Description and Amenities */}
              <div className="row g-3 mb-4 align-items-stretch">
                <div className="col-12 col-lg-7 d-flex">
                  <VenueDescription
                    description={formData.description}
                    errors={editVenueContext.errors.description}
                    onChange={(value) =>
                      editVenueContext.updateField("description", value)
                    }
                  />
                </div>

                <div className="col-12 col-lg-5 d-flex">
                  <VenueAmenities
                    amenities={formData.amenities}
                    onChange={editVenueContext.updateAmenity}
                  />
                </div>
              </div>

              {/* Venue Details */}
              <div className="mb-4">
                <VenueForm
                  formData={formData}
                  errors={editVenueContext.errors}
                  updateField={editVenueContext.updateField}
                />
              </div>

              {/* API Error Feedback */}
              {editVenueContext.apiError && (
                <div className="alert alert-danger" role="alert">
                  {editVenueContext.apiError}
                </div>
              )}

              {/* Validation Error Summary */}
              {Object.values(editVenueContext.errors).some(Boolean) && (
                <div className="alert alert-danger" role="alert">
                  Please correct the highlighted fields before saving your
                  changes.
                </div>
              )}

              {/* Save Changes Section */}
              <VenuePublish
                mode="edit"
                isSubmitting={editVenueContext.isSubmitting}
                onCancel={handleCancel}
              />
            </fieldset>
          </form>
        )}
      </div>
    </main>
  );
}
