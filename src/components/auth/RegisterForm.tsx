import { useEffect, useState } from "react";
import { registerUser } from "../../api/auth";
import { useNavigate } from "react-router-dom";

export function RegisterForm() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [venueManager, setVenueManager] = useState(false);

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);

  useEffect(() => {
    if (!isRegistered) return;

    const timeout = window.setTimeout(() => navigate("/login"), 2000);
    return () => window.clearTimeout(timeout);
  }, [isRegistered, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isLoading || isRegistered) return;
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setIsLoading(true);
      await registerUser({ name, email, password, venueManager });
      console.log("User registered successfully");
      setIsRegistered(true);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "An unexpected error occurred";
      setError(
        message === "Profile already exists"
          ? "Profile already exists. The username or email is already in use. Try a different username or sign in with the email and password used to create the account."
          : message,
      );
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="auth-form-container ">
      {isRegistered && (
        <div className="registration-toast" role="status">
          Registration successful! Redirecting to login...
        </div>
      )}
      <form onSubmit={handleSubmit}>
        <div className="form-group mb-4">
          <label htmlFor="name">Username</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="first_last"
            required
            pattern="[A-Za-z0-9_]+"
            aria-describedby="name-help"
            minLength={3}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <small id="name-help">
            Use letters, numbers, and underscores only.
          </small>
        </div>
        <div className="form-group mb-4">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="example@stud.noroff.no"
            required
            aria-describedby="email-help"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <small id="email-help">Use your stud.noroff.no email address.</small>
        </div>
        <div className="form-group mb-4">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            name="password"
            placeholder="Enter your password"
            required
            minLength={8}
            aria-describedby="password-help"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <small id="password-help">Use at least 8 characters.</small>
        </div>
        <div className="form-group mb-4">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            placeholder="Confirm your password"
            required
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        </div>
        <fieldset className="account-type mb-4">
          <legend>Account type</legend>
          <div className="account-type__options d-flex flex-wrap gap-3">
            <div className="account-type__option">
              <input
                type="radio"
                className="btn-check"
                id="customer"
                name="venueManager"
                value="false"
                checked={!venueManager}
                onChange={() => setVenueManager(false)}
              />
              <label htmlFor="customer" className="account-type__label">
                Customer
              </label>
            </div>
            <div className="account-type__option">
              <input
                type="radio"
                className="btn-check"
                id="venueManager"
                name="venueManager"
                value="true"
                checked={venueManager}
                onChange={() => setVenueManager(true)}
              />
              <label htmlFor="venueManager" className="account-type__label">
                Venue manager
              </label>
            </div>
          </div>
        </fieldset>
        <p className="account-type__terms mb-4">
          By creating an account, you agree to our Terms of service and Privacy
          policy.
        </p>
        {error && (
          <p className="text-danger text-center" role="alert">
            {error}
          </p>
        )}
        <div className="text-center mb-4">
          <button
            type="submit"
            className="primary-accent-btn"
            disabled={isLoading || isRegistered}
          >
            {isLoading ? "Creating Account..." : "Create Account"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default RegisterForm;
