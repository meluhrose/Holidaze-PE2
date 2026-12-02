interface VenueDescriptionProps {
  description: string;
  errors?: string;
  onChange: (value: string) => void;
}

const MAX_DESCRIPTION_LENGTH = 2000;

export default function VenueDescription({
  description,
  errors,
  onChange,
}: VenueDescriptionProps) {
  return (
    <section className="create-venue-card w-100 bg-white border rounded-3 p-3 p-md-4">
      <h2 className="create-venue-section-title">Description</h2>

      <p className="create-venue-helper">
        Tell guests what makes a stay at your venue special.
      </p>

      <label
        htmlFor="venue-description"
        className="form-label create-venue-label"
      >
        About your venue
      </label>

      <textarea
        id="venue-description"
        className={`form-control form-input create-venue-textarea ${
          errors ? "is-invalid" : ""
        }`}
        rows={5}
        maxLength={MAX_DESCRIPTION_LENGTH}
        placeholder="Describe your venue..."
        value={description}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(errors)}
        aria-describedby={`venue-description-helper venue-description-counter${
          errors ? " venue-description-error" : ""
        }`}
      />

      {errors && (
        <div id="venue-description-error" className="invalid-feedback d-block">
          {errors}
        </div>
      )}

      <div className="d-flex flex-wrap justify-content-between mt-2 gap-2">
        <span id="venue-description-helper" className="create-venue-helper">
          Shown on your venue page.
        </span>

        <span id="venue-description-counter" className="create-venue-helper">
          {description.length} /{" "}
          {MAX_DESCRIPTION_LENGTH.toLocaleString("en-US")} characters
        </span>
      </div>
    </section>
  );
}
