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
    <div className="form-group mb-4">
      <label htmlFor={id} className="fw-semibold">
        {label}
      </label>

      <input
        {...inputProps}
        id={id}
        className={`w-100 p-3 ${error ? "is-invalid" : ""} ${className}`.trim()}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
      />

      {error && (
        <div
          id={`${id}-error`}
          className="invalid-feedback d-block"
          role="alert"
        >
          {error}
        </div>
      )}
    </div>
  );
}
