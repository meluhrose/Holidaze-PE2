import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { loginUser } from "../../api/auth";
import { useAuth } from "../../context/AuthContext.tsx";

export function LoginForm() {
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const redirectState = location.state as {
    from?: string;
    bookingDetails?: {
      checkIn: string;
      checkOut: string;
      guests: number;
    };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const { accessToken, ...userData } = await loginUser({ email, password });
      login(userData, accessToken);
      const from = redirectState?.from || (userData.venueManager ? "/managerdashboard" : "/customerdashboard");
      navigate(from, { replace: true });
    } catch (error) {
      console.error(error);
      setError(error instanceof Error ? error.message : "An unexpected error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="auth-form-container" onSubmit={handleSubmit}>
      <div className="form-group mb-4">
        <label htmlFor="email">Email</label>
        <input 
          type="email" 
          id="email" 
          name="email" 
          placeholder="example@stud.noroff.no" 
          required 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
        />
      </div>
      <div className="form-group mb-4">
        <label htmlFor="password">Password</label>
        <input 
          type="password" 
          id="password" 
          name="password" 
          placeholder="Enter your password" 
          required 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
        />
      </div>
      <div className="text-center mb-4">
        <button type="submit" className="primary-accent-btn" disabled={isLoading}>
          {isLoading ? "Logging in..." : "Login"}
        </button>
      </div>
      {error && (
        <p className="text-danger text-center" role="alert">{error}</p>
      )}
    </form>
  );
}

export default LoginForm;