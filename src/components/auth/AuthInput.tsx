import type { ComponentPropsWithoutRef } from "react";

interface AuthInputProps extends ComponentPropsWithoutRef<"input"> {
  id: string;
  label: string;
  error?: string;
}

export default function AuthInput({
  id,
  label,
  error,
  className = "",
  ...inputProps
}: AuthInputProps) {
  return (
    <div className="mb-4">
      <label htmlFor={id} className="form-label fw-semibold">
        {label}
      </label>

      <input
        {...inputProps}
        id={id}
        className={`form-control form-input p-3 ${
          error ? "is-invalid" : ""
        } ${className}`.trim()}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />

      {error && (
        <div id={`${id}-error`} className="invalid-feedback" role="alert">
          {error}
        </div>
      )}
    </div>
  );
}
