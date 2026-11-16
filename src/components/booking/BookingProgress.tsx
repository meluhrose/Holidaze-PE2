interface BookingProgressProps {
  currentStep: 1 | 2 | 3;
}

const steps = [
  "Guest & stay details",
  "Review & payment",
  "Confirmation",
];

export default function BookingProgress({
  currentStep,
}: BookingProgressProps) {
  return (
    <nav
      className="booking-progress"
      aria-label="Booking progress"
    >
      {steps.map((label, index) => {
        const stepNumber = index + 1;
        const isActive = currentStep === stepNumber;
        const isCompleted = currentStep > stepNumber;

        return (
          <div
            key={label}
            className={`booking-progress-step ${
              isActive ? "active" : ""
            } ${isCompleted ? "completed" : ""}`}
            aria-current={isActive ? "step" : undefined}
          >
            <span className="booking-progress-number">
              {isCompleted ? "✓" : stepNumber}
            </span>

            <span className="booking-progress-label">
              {label}
            </span>
          </div>
        );
      })}
    </nav>
  );
}