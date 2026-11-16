
export interface GuestDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  specialRequests: string;
}

interface GuestDetailsFormProps {
  details: GuestDetails;
  onChange: (details: GuestDetails) => void;
}

export default function GuestDetailsForm({
  details,
  onChange,
}: GuestDetailsFormProps) {
  function updateField(field: keyof GuestDetails, value: string) {
    onChange({
      ...details,
      [field]: value,
    });
  }

  return (
    <section className="booking-card bg-white border rounded-4 p-4">
      <h2 className="booking-section-title mb-3">
        Guest contact information
      </h2>

      <p className="small text-secondary mb-3">
        Your booking confirmation will be sent to this email.
      </p>

      <div className="row g-3">
        <div className="col-12 col-md-6">
          <label htmlFor="firstName" className="form-label fw-semibold">
            First name
          </label>
          <input
            id="firstName"
            type="text"
            className="form-control booking-input"
            placeholder="Jane"
            autoComplete="given-name"
            value={details.firstName}
            onChange={(event) =>
              updateField("firstName", event.target.value)
            }
            required
          />
        </div>

        <div className="col-12 col-md-6">
          <label htmlFor="lastName" className="form-label fw-semibold">
            Last name
          </label>
          <input
            id="lastName"
            type="text"
            className="form-control booking-input"
            placeholder="Doe"
            autoComplete="family-name"
            value={details.lastName}
            onChange={(event) =>
              updateField("lastName", event.target.value)
            }
            required
          />
        </div>

        <div className="col-12 col-md-6">
          <label htmlFor="guestEmail" className="form-label fw-semibold">
            E-mail
          </label>
          <input
            id="guestEmail"
            type="email"
            className="form-control booking-input"
            placeholder="example@stud.noroff.no"
            autoComplete="email"
            value={details.email}
            onChange={(event) =>
              updateField("email", event.target.value)
            }
            required
          />
        </div>

        <div className="col-12 col-md-6">
          <label htmlFor="phone" className="form-label fw-semibold">
            Phone number
          </label>
          <input
            id="phone"
            type="tel"
            className="form-control booking-input"
            placeholder="+1 (555) 012-3456"
            autoComplete="tel"
            value={details.phone}
            onChange={(event) =>
              updateField("phone", event.target.value)
            }
            required
          />
        </div>

        <div className="col-12">
          <label htmlFor="specialRequests" className="form-label fw-semibold">
            Special requests (optional)
          </label>
          <textarea
            id="specialRequests"
            className="form-control booking-input booking-textarea"
            placeholder="A quiet room, if available."
            rows={3}
            value={details.specialRequests}
            onChange={(event) =>
              updateField("specialRequests", event.target.value)
            }
          />

          <p className="small text-secondary mt-2 mb-0">
            Your host will do their best, but requests aren't guaranteed.
          </p>
        </div>
      </div>
    </section>
  );
}
