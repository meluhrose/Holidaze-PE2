import type { CreateVenueFormData, CreateVenueErrors } from "../../types/venue";

interface VenueFormProps {
  formData: CreateVenueFormData;
  errors: CreateVenueErrors;
  updateField: (
    field: Exclude<keyof CreateVenueFormData, "images" | "amenities">,
    value: string,
  ) => void;
}

export default function VenueForm({
  formData,
  errors,
  updateField,
}: VenueFormProps) {
  return (
    <section className="create-venue-card w-100 bg-white border rounded-3 p-3 p-md-4">
      <h2 className="create-venue-section-title">Venue details</h2>

      <p className="create-venue-helper">
        Add the basics so guests can find and book your property.
      </p>

      {/* Venue Name */}
      <div className="mb-3">
        <label htmlFor="venue-name" className="form-label create-venue-label">
          Venue name *
        </label>

        <input
          id="venue-name"
          type="text"
          className={`form-control form-input create-venue-input ${
            errors.name ? "is-invalid" : ""
          }`}
          placeholder="Oceanic Resort"
          value={formData.name}
          onChange={(event) => updateField("name", event.target.value)}
          required
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "venue-name-error" : undefined}
        />

        {errors.name && (
          <div id="venue-name-error" className="invalid-feedback">
            {errors.name}
          </div>
        )}
      </div>

      {/* Location */}
      <div className="row g-3 mb-3">
        <div className="col-12 col-md-6">
          <label htmlFor="venue-city" className="form-label create-venue-label">
            City
          </label>

          <input
            id="venue-city"
            type="text"
            className={`form-control form-input ${
              errors.city ? "is-invalid" : ""
            }`}
            placeholder="Enter city"
            value={formData.city}
            onChange={(event) => updateField("city", event.target.value)}
            aria-invalid={!!errors.city}
            aria-describedby={errors.city ? "venue-city-error" : undefined}
          />

          {errors.city && (
            <div id="venue-city-error" className="invalid-feedback">
              {errors.city}
            </div>
          )}
        </div>

        <div className="col-12 col-md-6">
          <label
            htmlFor="venue-country"
            className="form-label create-venue-label"
          >
            Country
          </label>

          <input
            id="venue-country"
            type="text"
            className={`form-control form-input ${
              errors.country ? "is-invalid" : ""
            }`}
            placeholder="Enter country"
            value={formData.country}
            onChange={(event) => updateField("country", event.target.value)}
            aria-invalid={!!errors.country}
            aria-describedby={
              errors.country ? "venue-country-error" : undefined
            }
          />

          {errors.country && (
            <div id="venue-country-error" className="invalid-feedback">
              {errors.country}
            </div>
          )}
        </div>
      </div>

      {/* Maximum Guests and Price */}
      <div className="row g-3">
        <div className="col-12 col-md-6">
          <label
            htmlFor="venue-guests"
            className="form-label create-venue-label"
          >
            Maximum guests *
          </label>

          <input
            id="venue-guests"
            type="text"
            inputMode="numeric"
            className={`form-control form-input ${
              errors.maxGuests ? "is-invalid" : ""
            }`}
            placeholder="Enter maximum guests"
            required
            value={formData.maxGuests}
            onChange={(event) => updateField("maxGuests", event.target.value)}
            aria-invalid={!!errors.maxGuests}
            aria-describedby={
              errors.maxGuests ? "venue-guests-error" : undefined
            }
          />

          {errors.maxGuests && (
            <div id="venue-guests-error" className="invalid-feedback">
              {errors.maxGuests}
            </div>
          )}
        </div>

        {/* Price per Night */}
        <div className="col-12 col-md-6">
          <label
            htmlFor="venue-price"
            className="form-label create-venue-label"
          >
            Price per night *
          </label>

          <input
            id="venue-price"
            type="text"
            inputMode="decimal"
            className={`form-control form-input ${
              errors.price ? "is-invalid" : ""
            }`}
            placeholder="Enter price per night"
            required
            value={formData.price}
            onChange={(event) => updateField("price", event.target.value)}
            aria-invalid={!!errors.price}
            aria-describedby={errors.price ? "venue-price-error" : undefined}
          />

          {errors.price && (
            <div id="venue-price-error" className="invalid-feedback">
              {errors.price}
            </div>
          )}
        </div>
      </div>

      <p className="create-venue-helper mb-0">* Required fields</p>
    </section>
  );
}
