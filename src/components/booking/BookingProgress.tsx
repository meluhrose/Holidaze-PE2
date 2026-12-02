interface BookingProgressProps {
  currentStep: 1 | 2 | 3;
}

const steps = ["Guest & stay details", "Review & payment", "Confirmation"];

export default function BookingProgress({ currentStep }: BookingProgressProps) {
  return (
    <nav
      className="booking-progress d-flex flex-column flex-md-row justify-content-md-between align-items-start align-items-md-center gap-2 gap-md-3 p-3 bg-white border rounded-3"
      aria-label="Booking progress"
    >
      {steps.map((label, index) => {
        const stepNumber = index + 1;
        const isActive = currentStep === stepNumber;
        const isCompleted = currentStep > stepNumber;

        return (
          <div
            key={label}
            className={`booking-progress-step d-flex flex-row align-items-center gap-2 ${
              isActive ? "active" : ""
            } ${isCompleted ? "completed" : ""}`}
            aria-current={isActive ? "step" : undefined}
          >
            <span className="booking-progress-number d-flex align-items-center justify-content-center flex-shrink-0 rounded-circle fw-semibold">
              {isCompleted ? "✓" : stepNumber}
            </span>

            <span>{label}</span>
          </div>
        );
      })}
    </nav>
  );
}
