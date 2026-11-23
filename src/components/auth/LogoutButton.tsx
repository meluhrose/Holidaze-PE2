import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.tsx";

function LogoutButton() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <button onClick={handleLogout} className="logout-btn primary-btn">
      Logout
    </button>
  );
}

export default LogoutButton;
