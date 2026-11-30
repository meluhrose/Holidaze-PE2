import { LoginForm } from "../../components/auth/LoginForm";
import "../auth/auth.css";
import { Link } from "react-router-dom";

export default function LoginPage() {
  return (
    <div className="auth-form-container card border-0 w-100 mx-auto">
      <div className="card-body p-4 p-md-5">
        <h2 className="mb-2 text-center">Welcome Back!</h2>
        <p className="text-muted mb-4 text-center">
          Log in to your account to continue.
        </p>
        <LoginForm />
        <p className="text-center">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  );
}
