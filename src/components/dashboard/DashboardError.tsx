interface DashboardErrorProps {
  error: string;
  onRetry: () => void;
}

export default function DashboardError({
  error,
  onRetry,
}: DashboardErrorProps) {
  return (
    <div className="alert alert-danger mb-0" role="alert">
      <p>{error}</p>

      <button type="button" className="btn secondary-btn" onClick={onRetry}>
        Try again
      </button>
    </div>
  );
}
