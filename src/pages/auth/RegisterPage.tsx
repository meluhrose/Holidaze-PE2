import { RegisterForm } from "../../components/auth/RegisterForm";
import "../auth/auth.css";
import { Link } from "react-router-dom";
export default function Register() {
  return (
    <div className="auth-form-container card border-0 w-100 mx-auto">
      <div className="card-body p-4 p-md-5">
        <h2 className="mb-2 text-center">Create an account</h2>
        <p className="text-muted mb-4 text-center">
          Join Holidaze and find your next escape or be a host to share your
          place.
        </p>
        <RegisterForm />
        <p className="text-center">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}
