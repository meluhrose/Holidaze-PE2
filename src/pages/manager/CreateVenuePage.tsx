import { Navigate, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCreateVenue } from "../../hooks/useCreateVenue";

import VenueImages from "../../components/createVenue/VenueImages";
import VenueDescription from "../../components/createVenue/VenueDescription";
import VenueAmenities from "../../components/createVenue/VenueAmenities";
import VenueForm from "../../components/createVenue/VenueForm";
import VenuePublish from "../../components/createVenue/VenuePublish";

// Page for creating a new venue, accessible only to venue managers
export default function CreateVenuePage() {
  const { isLoggedIn, user, accessToken } = useAuth();
  const navigate = useNavigate();

  const createVenueContext = useCreateVenue(
    accessToken,
    isLoggedIn && user?.venueManager === true,
  );

  if (!isLoggedIn || !user || !accessToken) {
    return <Navigate to="/login" replace />;
  }

  if (!user.venueManager) {
    return <Navigate to="/customerdashboard" replace />;
  }

  function handleCancel() {
    navigate("/managerdashboard");
  }

  return (
    <main className="flex-grow-1 py-5">
      <div className="container create-venue-container">
        {/* Page Header */}
        <header className="mb-4">
          <h1>
            {createVenueContext.success
              ? "Your venue is live!"
              : "Create a new venue"}
          </h1>

          <p className="create-venue-subtitle mb-1">
            {createVenueContext.success
              ? "Your property is now available for guests to discover and book."
              : "Add your property details, photos, and amenities before publishing."}
          </p>

          <p className="create-venue-helper mb-0">
            {createVenueContext.success
              ? "You can manage your venue and upcoming bookings from your dashboard."
              : "Keep your photos and details up to date so guests know what to look forward to."}
          </p>
        </header>

        {/* Success confirmation */}
        {createVenueContext.success && createVenueContext.createdVenue ? (
          <section
            className="create-venue-card w-100 bg-white border rounded-3 px-3 px-md-4 text-center py-5"
            role="status"
          >
            <i
              className="bi bi-check-circle text-success fs-1"
              aria-hidden="true"
            />

            <h2 className="create-venue-section-title mt-3">
              Venue published successfully!
            </h2>

            <p className="create-venue-helper">
              {createVenueContext.createdVenue.name} has been published and is
              now available on Holidaze.
            </p>

            <div className="d-flex flex-wrap justify-content-center gap-2 mt-4">
              <Link to="/managerdashboard" className="btn secondary-btn">
                Back to dashboard
              </Link>

              <Link
                to={`/venues/${createVenueContext.createdVenue.id}`}
                className="btn primary-accent-btn"
              >
                View venue
              </Link>
            </div>
          </section>
        ) : (
          <form
            onSubmit={createVenueContext.handleSubmit}
            noValidate
            aria-busy={createVenueContext.isSubmitting}
          >
            <fieldset
              className="border-0 p-0 m-0"
              disabled={createVenueContext.isSubmitting}
            >
              {/* Venue Images */}
              <div className="mb-4">
                <VenueImages
                  images={createVenueContext.formData.images}
                  errors={createVenueContext.errors.images}
                  onChange={createVenueContext.updateImage}
                  onAddImage={createVenueContext.addImage}
                  onRemoveImage={createVenueContext.removeImage}
                />
              </div>

              {/* Description and Amenities */}
              <div className="row g-3 mb-4 align-items-stretch">
                <div className="col-12 col-lg-7 d-flex">
                  <VenueDescription
                    description={createVenueContext.formData.description}
                    errors={createVenueContext.errors.description}
                    onChange={(value) =>
                      createVenueContext.updateField("description", value)
                    }
                  />
                </div>

                <div className="col-12 col-lg-5 d-flex">
                  <VenueAmenities
                    amenities={createVenueContext.formData.amenities}
                    onChange={createVenueContext.updateAmenity}
                  />
                </div>
              </div>

              {/* Venue Details */}
              <div className="mb-4">
                <VenueForm
                  formData={createVenueContext.formData}
                  errors={createVenueContext.errors}
                  updateField={createVenueContext.updateField}
                />
              </div>

              {/* API Error Feedback */}
              {createVenueContext.apiError && (
                <div className="alert alert-danger" role="alert">
                  {createVenueContext.apiError}
                </div>
              )}

              {Object.values(createVenueContext.errors).some(Boolean) && (
                <div className="alert alert-danger" role="alert">
                  Please correct the highlighted fields before publishing.
                </div>
              )}

              {/* Publishing Section */}
              <VenuePublish
                isSubmitting={createVenueContext.isSubmitting}
                onCancel={handleCancel}
                mode="create"
              />
            </fieldset>
          </form>
        )}
      </div>
    </main>
  );
}
