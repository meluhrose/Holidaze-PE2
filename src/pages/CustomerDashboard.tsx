import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import CustomerNavigation from "../components/auth/CustomerNavigation";

export default function CustomerDashboard() {
  const { isLoggedIn, user } = useAuth();

  if (!isLoggedIn || !user) {
    return <Navigate to="/login" replace />;
  }

  return (
        <div className="col-md-9">
          <div className="card">
            <div className="card-body">
              <h1>Welcome to Your Dashboard, {user.name}!</h1>
              <p className="text-muted">Email: {user.email}</p>
              <p>Venue Manager: {user.venueManager ? "Yes" : "No"}</p>
            </div>
          </div>
        </div>
  );
}