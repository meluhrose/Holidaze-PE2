import type { GuestDetailsFormProps, GuestDetails } from "../../types/booking";

export default function GuestDetailsForm({
  details,
  onChange,
  validationErrors,
}: GuestDetailsFormProps) {
  function formatPhoneNumber(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 8);

    return digits
      .replace(/^(\d{3})(\d)/, "$1-$2")
      .replace(/^(\d{3})-(\d{2})(\d)/, "$1-$2-$3");
  }

  function updateField(field: keyof GuestDetails, value: string) {
    onChange({
      ...details,
      [field]: field === "phone" ? formatPhoneNumber(value) : value,
    });
  }

  return (
    <section className="card booking-card rounded-4 p-3 p-md-4">
      <h2 className="booking-section-title fw-bold mb-3">
        Guest contact information
      </h2>

      <p className="small text-body-secondary mb-3">
        Your booking confirmation will be sent to this email.
      </p>

      <div className="row g-3">
        {/* First name */}
        <div className="col-12 col-md-6">
          <label htmlFor="firstName" className="form-label fw-semibold">
            First name
          </label>

          <input
            id="firstName"
            type="text"
            className={`form-control form-input booking-form-input ${
              validationErrors.firstName ? "is-invalid" : ""
            }`}
            placeholder="Name"
            autoComplete="given-name"
            value={details.firstName}
            onChange={(event) => updateField("firstName", event.target.value)}
            aria-invalid={Boolean(validationErrors.firstName)}
            aria-describedby={
              validationErrors.firstName ? "firstName-error" : undefined
            }
            required
          />

          {validationErrors.firstName && (
            <div
              id="firstName-error"
              className="invalid-feedback d-block"
              role="alert"
            >
              {validationErrors.firstName}
            </div>
          )}
        </div>

        {/* Last name */}
        <div className="col-12 col-md-6">
          <label htmlFor="lastName" className="form-label small fw-semibold">
            Last name
          </label>

          <input
            id="lastName"
            type="text"
            className={`form-control form-input booking-form-input ${
              validationErrors.lastName ? "is-invalid" : ""
            }`}
            placeholder="Surname"
            autoComplete="family-name"
            value={details.lastName}
            onChange={(event) => updateField("lastName", event.target.value)}
            aria-invalid={Boolean(validationErrors.lastName)}
            aria-describedby={
              validationErrors.lastName ? "lastName-error" : undefined
            }
            required
          />

          {validationErrors.lastName && (
            <div
              id="lastName-error"
              className="invalid-feedback d-block"
              role="alert"
            >
              {validationErrors.lastName}
            </div>
          )}
        </div>

        {/* Email */}
        <div className="col-12 col-md-6">
          <label htmlFor="guestEmail" className="form-label small fw-semibold">
            E-mail
          </label>

          <input
            id="guestEmail"
            type="email"
            className={`form-control form-input booking-form-input ${
              validationErrors.email ? "is-invalid" : ""
            }`}
            placeholder="example@stud.noroff.no"
            autoComplete="email"
            value={details.email}
            onChange={(event) => updateField("email", event.target.value)}
            aria-invalid={Boolean(validationErrors.email)}
            aria-describedby={
              validationErrors.email ? "guestEmail-error" : undefined
            }
            required
          />

          {validationErrors.email && (
            <div
              id="guestEmail-error"
              className="invalid-feedback d-block"
              role="alert"
            >
              {validationErrors.email}
            </div>
          )}
        </div>

        {/* Phone number */}
        <div className="col-12 col-md-6">
          <label htmlFor="phone" className="form-label small fw-semibold">
            Phone number
          </label>

          <input
            id="phone"
            type="tel"
            className={`form-control form-input booking-form-input booking-form-input ${
              validationErrors.phone ? "is-invalid" : ""
            }`}
            placeholder="Enter your phone number"
            autoComplete="tel"
            inputMode="numeric"
            maxLength={10}
            value={details.phone}
            onChange={(event) => updateField("phone", event.target.value)}
            aria-invalid={Boolean(validationErrors.phone)}
            aria-describedby={
              validationErrors.phone ? "phone-error" : undefined
            }
            required
          />
          {validationErrors.phone && (
            <div
              id="phone-error"
              className="invalid-feedback d-block"
              role="alert"
            >
              {validationErrors.phone}
            </div>
          )}
        </div>

        {/* Special requests - optional */}
        <div className="col-12">
          <label htmlFor="specialRequests" className="form-label fw-semibold">
            Special requests (optional)
          </label>

          <textarea
            id="specialRequests"
            className="form-control form-input booking-form-input booking-form-textarea"
            placeholder="A quiet room, if available."
            rows={3}
            value={details.specialRequests}
            onChange={(event) =>
              updateField("specialRequests", event.target.value)
            }
          />

          <p className="small text-body-secondary mt-2 mb-0">
            Your host will do their best, but requests aren't guaranteed.
          </p>
        </div>
      </div>
    </section>
  );
}
