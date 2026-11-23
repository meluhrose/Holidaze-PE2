import VenueImages from "../../components/createVenue/VenueImages";
import VenueDescription from "../../components/createVenue/VenueDescription";
import VenueAmenities from "../../components/createVenue/VenueAmenities";
import VenueForm from "../../components/createVenue/VenueForm";
import VenuePublish from "../../components/createVenue/VenuePublish";
import "./CreateVenuePage.css";

export default function CreateVenuePage() {
  return (
    <main className="create-venue-main flex-grow-1 py-5">
      <div className="container create-venue-container">
        {/* Page Header */}
        <header className="mb-4">
          <h1>Create a new venue</h1>

          <p className="create-venue-subtitle mb-1">
            Add your property details, photos, and amenities before publishing.
          </p>

          <p className="create-venue-helper mb-0">
            Keep your photos and details up to date so guests know what to look
            forward to.
          </p>
        </header>

        {/* Venue Images */}
        <div className="mb-4">
          <VenueImages />
        </div>

        {/* Description and Amenities */}
        <div className="row g-3 mb-4 align-items-stretch">
          <div className="col-12 col-lg-7 d-flex">
            <VenueDescription />
          </div>

          <div className="col-12 col-lg-5 d-flex">
            <VenueAmenities />
          </div>
        </div>

        {/* Venue Details */}
        <div className="mb-4">
          <VenueForm />
        </div>

        {/* Publishing Section */}
        <VenuePublish />
      </div>
    </main>
  );
}
