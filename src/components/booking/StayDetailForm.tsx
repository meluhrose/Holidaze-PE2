import type { ChangeEvent } from "react";
import type { Booking } from "../../types/venue";
import type { BookingValidationErrors } from "../../utils/bookingValidation";
import { toInputValue } from "../../utils/bookingUtils";
import AvailabilityCalendar from "./AvailabilityCalendar";
import "../../pages/BookingPage.css";

interface StayDetailsFormProps {
  checkIn: string;
  checkOut: string;
  guests: number;
  maxGuests: number;
  bookings: Booking[];
  availabilityLoading: boolean;
  availabilityError: string | null;
  onRetryAvailability: () => void;
  onCheckInChange: (value: string) => void;
  onCheckOutChange: (value: string) => void;
  onGuestsChange: (value: number) => void;
  validationErrors: BookingValidationErrors;
}

export default function StayDetailsForm({
  checkIn,
  checkOut,
  guests,
  maxGuests,
  bookings,
  availabilityLoading,
  availabilityError,
  onRetryAvailability,
  onCheckInChange,
  onCheckOutChange,
  onGuestsChange,
  validationErrors,
}: StayDetailsFormProps) {
  const today = toInputValue(new Date());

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
        {/* Check-in */}
        <div className="col-12 col-md-6">
          <label htmlFor="checkIn" className="booking-form-label fw-semibold">
            Check-in
          </label>

          <input
            id="checkIn"
            type="date"
            className={`booking-form-input form-control booking-input ${
              validationErrors.checkIn ? "is-invalid" : ""
            }`}
            value={checkIn}
            min={today}
            onChange={(event) =>
              onCheckInChange(event.target.value)
            }
            aria-invalid={Boolean(validationErrors.checkIn)}
            aria-describedby={
              validationErrors.checkIn ? "checkIn-error" : undefined
            }
            required/>

          {validationErrors.checkIn && (
            <div
              id="checkIn-error"
              className="invalid-feedback d-block"
              role="alert">
              {validationErrors.checkIn}
            </div>
          )}
        </div>

        {/* Check-out */}
        <div className="col-12 col-md-6">
          <label htmlFor="checkOut" className="booking-form-label fw-semibold">
            Check-out
          </label>

          <input
            id="checkOut"
            type="date"
            className={`booking-form-input form-control booking-input ${
              validationErrors.checkOut ? "is-invalid" : ""
            }`}
            value={checkOut}
            min={checkIn > today ? checkIn : today}
            onChange={(event) =>
              onCheckOutChange(event.target.value)
            }
            aria-invalid={Boolean(validationErrors.checkOut)}
            aria-describedby={
              validationErrors.checkOut ? "checkOut-error" : undefined
            }
            required/>

          {validationErrors.checkOut && (
            <div
              id="checkOut-error"
              className="invalid-feedback d-block"
              role="alert"
            >
              {validationErrors.checkOut}
            </div>
          )}
        </div>

        {/* Guests */}
        <div className="col-12 col-md-6">
          <label htmlFor="guests" className="booking-form-label fw-semibold">
            Guests
          </label>

          <select
            id="guests"
            className={`booking-form-input form-select booking-input ${
              validationErrors.guests ? "is-invalid" : ""
            }`}
            value={guests}
            onChange={handleGuestsChange}
            aria-invalid={Boolean(validationErrors.guests)}
            aria-describedby={
              validationErrors.guests ? "guests-error" : undefined
            }>
            {Array.from(
              { length: maxGuests },
              (_, index) => index + 1
            ).map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>

          {validationErrors.guests && (
            <div
              id="guests-error"
              className="invalid-feedback d-block"
              role="alert"
            >
              {validationErrors.guests}
            </div>
          )}
        </div>

        {/* Room type - currently unavailable */}
        <div className="col-12 col-md-6">
          <label htmlFor="roomType" className="booking-form-label fw-semibold">
            Room type
          </label>

          <select
            id="roomType"
            className="booking-form-input form-select booking-input"
            defaultValue=""
            disabled>
            <option value="">Not available</option>
          </select>
        </div>
      </div>

      {/* Availability validation */}
      {validationErrors.availability && (
        <div className="alert alert-danger mt-3 mb-0" role="alert">
          {validationErrors.availability}
        </div>
      )}

      <div className="mt-4">
        <AvailabilityCalendar
          bookings={bookings}
          loading={availabilityLoading}
          error={availabilityError}
          onRetry={onRetryAvailability}
          checkIn={checkIn}
          checkOut={checkOut}
          onDateSelect={checkOut ? onCheckOutChange : onCheckInChange}
          onDateDoubleClick={checkOut ? () => {} : onCheckOutChange}
        />
      </div>
    </section>
  );
}
