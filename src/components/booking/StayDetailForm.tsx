
import type { ChangeEvent } from "react";
import "../../pages/BookingPage.css";

interface StayDetailsFormProps {
  checkIn: string;
  checkOut: string;
  guests: number;
  maxGuests: number;
  onCheckInChange: (value: string) => void;
  onCheckOutChange: (value: string) => void;
  onGuestsChange: (value: number) => void;
}

export default function StayDetailsForm({
  checkIn,
  checkOut,
  guests,
  maxGuests,
  onCheckInChange,
  onCheckOutChange,
  onGuestsChange,
}: StayDetailsFormProps) {
  const handleGuestsChange = (
    event: ChangeEvent<HTMLSelectElement>
  ) => {
    onGuestsChange(Number(event.target.value));
  };

  return (
    <section className="booking-card bg-white border rounded-4 p-4">
        <h2 className="booking-section-title mb-3">
            Your stay details
            </h2>
      <div className="row g-3 mt-1">
        <div className="col-12 col-md-6">
          <label htmlFor="checkIn" className="booking-form-label">
            Check-in
          </label>
          <input
            id="checkIn"
            type="date"
            className="booking-form-input"
            value={checkIn}
            onChange={(event) =>
              onCheckInChange(event.target.value)
            }
            required
          />
        </div>

        <div className="col-12 col-md-6">
          <label htmlFor="checkOut" className="booking-form-label">
            Check-out
          </label>
          <input
            id="checkOut"
            type="date"
            className="booking-form-input"
            value={checkOut}
            min={checkIn}
            onChange={(event) =>
              onCheckOutChange(event.target.value)
            }
            required
          />
        </div>

        <div className="col-12 col-md-6">
          <label htmlFor="guests" className="booking-form-label">
            Guests
          </label>
          <select
            id="guests"
            className="booking-form-input"
            value={guests}
            onChange={handleGuestsChange}
          >
            {Array.from(
              { length: maxGuests },
              (_, index) => index + 1
            ).map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>

        <div className="col-12 col-md-6">
          <label htmlFor="roomType" className="booking-form-label">
            Room type
          </label>
          <select
            id="roomType"
            className="booking-form-input"
            defaultValue=""
            disabled
          >
            <option value="">Not available</option>
          </select>
        </div>
      </div>
    </section>
  );
}
