export default function VenueDescription() {
  return (
    <section className="create-venue-card w-100">
      <h2 className="create-venue-section-title">Description</h2>

      <p className="create-venue-helper">
        Tell guests what makes a stay at your venue special.
      </p>

      <label htmlFor="venue-description" className="create-venue-label">
        About your venue
      </label>

      <textarea
        id="venue-description"
        className="form-control form-input create-venue-textarea"
        rows={5}
        placeholder="Describe your venue..."
      />

      <div className="d-flex justify-content-between mt-2 gap-2">
        <span className="create-venue-helper">Shown on your venue page.</span>

        <span className="create-venue-helper">0 / 2,000 characters</span>
      </div>
    </section>
  );
}
