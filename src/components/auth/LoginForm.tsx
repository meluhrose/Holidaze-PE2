import { useLogin } from "../../hooks/useLogin";
import AuthInput from "./AuthInput";
import AuthError from "./AuthError";
import AuthSubmitButton from "./AuthSubmitButton";

export function LoginForm() {
  const {
    formData,
    validationErrors,
    error,
    isLoading,
    updateField,
    handleSubmit,
  } = useLogin();

  return (
    <form
      className="auth-form-container w-100 mx-auto"
      onSubmit={handleSubmit}
      noValidate
    >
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
        disabled={isLoading}
        required
      />

      <AuthInput
        id="password"
        name="password"
        label="Password"
        type="password"
        placeholder="Enter your password"
        autoComplete="current-password"
        value={formData.password}
        error={validationErrors.password}
        onChange={(event) => updateField("password", event.target.value)}
        disabled={isLoading}
        required
      />

      <AuthError error={error} />

      <AuthSubmitButton
        label="Login"
        loadingLabel="Logging in..."
        isLoading={isLoading}
      />
    </form>
  );
}

export default LoginForm;
