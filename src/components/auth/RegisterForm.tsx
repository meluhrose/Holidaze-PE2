import { useRegister } from "../../hooks/useRegister";
import AuthInput from "./AuthInput";
import AccountTypeSelector from "./AccountTypeSelector";
import AuthError from "./AuthError";
import AuthSubmitButton from "./AuthSubmitButton";

export function RegisterForm() {
  const {
    formData,
    validationErrors,
    error,
    isLoading,
    isRegistered,
    updateField,
    handleSubmit,
  } = useRegister();

  const isDisabled = isLoading || isRegistered;

  return (
    <div className="auth-form-container w-100 mx-auto">
      {isRegistered && (
        <div
          className="registration-toast position-fixed py-3 px-4 shadow"
          role="status"
        >
          Registration successful! Redirecting to login...
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <AuthInput
          id="name"
          name="name"
          label="Username"
          type="text"
          placeholder="first_last"
          autoComplete="username"
          value={formData.name}
          error={validationErrors.name}
          onChange={(event) => updateField("name", event.target.value)}
          minLength={3}
          pattern="[A-Za-z0-9_]+"
          disabled={isDisabled}
          required
        />

        <AuthInput
          id="email"
          name="email"
          label="Email"
          type="email"
          placeholder="example@stud.noroff.no"
          autoComplete="email"
          value={formData.email}
          error={validationErrors.email}
          onChange={(event) => updateField("email", event.target.value)}
          disabled={isDisabled}
          required
        />

        <AuthInput
          id="password"
          name="password"
          label="Password"
          type="password"
          placeholder="Enter your password"
          autoComplete="new-password"
          value={formData.password}
          error={validationErrors.password}
          onChange={(event) => updateField("password", event.target.value)}
          minLength={8}
          disabled={isDisabled}
          required
        />

        <AuthInput
          id="confirmPassword"
          name="confirmPassword"
          label="Confirm Password"
          type="password"
          placeholder="Confirm your password"
          autoComplete="new-password"
          value={formData.confirmPassword}
          error={validationErrors.confirmPassword}
          onChange={(event) =>
            updateField("confirmPassword", event.target.value)
          }
          disabled={isDisabled}
          required
        />

        <AccountTypeSelector
          venueManager={formData.venueManager}
          onChange={(value) => updateField("venueManager", value)}
          disabled={isDisabled}
        />

        <p className="account-type__terms mb-4 fw-normal">
          By creating an account, you agree to our Terms of service and Privacy
          policy.
        </p>
        <AuthError error={error} />

        <div className="text-center mb-4">
          <AuthSubmitButton
            label="Create Account"
            loadingLabel="Creating Account..."
            isLoading={isLoading}
            disabled={isDisabled}
          />
        </div>
      </form>
    </div>
  );
}

export default RegisterForm;
