const amenities = [
  "Wifi",
  "Free parking",
  "Swimming pool",
  "Air conditioning",
  "Kitchen",
  "Pet friendly",
  "Breakfast included",
  "Gym",
];

export default function VenueAmenities() {
  return (
    <section className="create-venue-card w-100">
      <h2 className="create-venue-section-title">Available amenities</h2>

      <p className="create-venue-helper">
        Select everything guests can enjoy during their stay.
      </p>

      <div className="d-flex flex-column gap-2">
        {amenities.map((amenity, index) => (
          <div className="form-check" key={amenity}>
            <input
              type="checkbox"
              className="form-check-input venue-amenity-checkbox"
              id={`amenity-${index}`}
              defaultChecked={index < 6}
            />

            <label
              className="form-check-label venue-amenity-label"
              htmlFor={`amenity-${index}`}
            >
              {amenity}
            </label>
          </div>
        ))}
      </div>

      <p className="create-venue-helper mt-4 mb-0">6 amenities selected</p>
    </section>
  );
}
