interface AuthSubmitButtonProps {
  label: string;
  loadingLabel: string;
  isLoading: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
}

interface AuthSubmitButtonProps {
  label: string;
  loadingLabel: string;
  isLoading: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
}

export default function AuthSubmitButton({
  label,
  loadingLabel,
  isLoading,
  disabled = false,
  fullWidth = false,
}: AuthSubmitButtonProps) {
  return (
    <div className="text-center mb-4">
      <button
        type="submit"
        className={`btn primary-accent-btn ${fullWidth ? "w-100" : ""}`}
        disabled={isLoading || disabled}
      >
        {isLoading ? loadingLabel : label}
      </button>
    </div>
  );
}
