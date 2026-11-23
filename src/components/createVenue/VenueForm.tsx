export default function VenueForm() {
  return (
    <section className="create-venue-card">
      <h2 className="create-venue-section-title">Venue details</h2>

      <p className="create-venue-helper">
        Add the basics so guests can find and book your property.
      </p>

      <div className="mb-3">
        <label htmlFor="venue-name" className="create-venue-label">
          Hotel name
        </label>

        <input
          id="venue-name"
          type="text"
          className="form-control form-input create-venue-input"
          placeholder="Oceanic Resort"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="venue-location" className="create-venue-label">
          Location
        </label>

        <input
          id="venue-location"
          type="text"
          className="form-control form-input create-venue-input"
          placeholder="Malibu, California"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="venue-guests" className="create-venue-label">
          Maximum guests
        </label>

        <input
          id="venue-guests"
          type="number"
          className="form-control form-input create-venue-input"
          placeholder="2"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="venue-price" className="create-venue-label">
          Price per night (USD)
        </label>

        <input
          id="venue-price"
          type="number"
          className="form-control form-input create-venue-input"
          placeholder="100"
        />
      </div>
    </section>
  );
}
