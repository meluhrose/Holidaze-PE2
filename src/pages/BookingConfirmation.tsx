
import { Navigate, useLocation } from "react-router-dom";
import type { Venue } from "../types/venue";
import type { BookingDetails } from "../types/booking";
import type { GuestDetails } from "../components/booking/GuestDetailsForm";
import BookingConfirmation from "../components/booking/BookingConfirmation";

interface ConfirmationState {
  venue: Venue;
  stayDetails: BookingDetails;
  guestDetails: GuestDetails;
}

export default function BookingConfirmationPage() {
  const location = useLocation();

  const booking = location.state as ConfirmationState | null;

  // Redirect if confirmation details are missing
  if (!booking) {
    return <Navigate to="/venues" replace />;
  }

  return (
    <main className="booking-page flex-grow-1">
      <div className="container py-5">
        <h1 className="booking-page-title mb-4">
          Your booking confirmation
        </h1>

        <BookingConfirmation
          venue={booking.venue}
          stayDetails={booking.stayDetails}
          guestDetails={booking.guestDetails}
        />
      </div>
    </main>
  );
}
