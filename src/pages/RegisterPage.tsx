import { RegisterForm } from "../components/auth/RegisterForm";
import "../styles/auth.css";

export default function Register() {
  return (
    <div className="auth-form-container card border-0">
  <div className="card-body p-4 p-md-5">
    <h2 className="mb-2 text-center">Create an account</h2>
    <p className="text-muted mb-4 text-center">
      Join Holidaze and find your next escape.
    </p>
      <RegisterForm />
      <p className="text-center">Already have an account? <a href="/login">Login</a></p>
  </div>
</div>
  );
}