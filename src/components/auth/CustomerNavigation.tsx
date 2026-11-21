import { Link } from "react-router-dom";
import LogoutButton from "./LogoutButton.tsx";
import { useAuth } from "../../context/AuthContext.tsx";

function CustomerNavigation() {
  const { user } = useAuth();

  return (
    <nav>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/account">My Account</Link>
        </li>
        {user && (
          <li>
            <span>{user.name}</span>
          </li>
        )}
        <li>
          <LogoutButton />
        </li>
      </ul>
    </nav>
  );
}

export default CustomerNavigation;
