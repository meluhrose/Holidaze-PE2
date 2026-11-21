import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/images/Logo.jpg";
import "./Navbar.css";
import { useAuth } from "../../context/AuthContext.tsx";
import LogoutButton from "../auth/LogoutButton.tsx";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  const { isLoggedIn, user } = useAuth();

  return (
    <nav
      className={`navbar navbar-expand-md navbar-main ${isOpen ? "is-open" : ""}`}
    >
      <div className="container-fluid flex-column flex-md-row">
        <Link to="/" className="navbar-brand m-0" aria-label="Holidaze home">
          <img src={logo} alt="Holidaze" />
        </Link>

        <button
          type="button"
          className="navbar-toggler navbar-hamburger border-0 d-md-none"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="navbar-menu"
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="navbar-hamburger__bar" />
          <span className="navbar-hamburger__bar" />
          <span className="navbar-hamburger__bar" />
        </button>

        <div
          id="navbar-menu"
          className={`collapse navbar-collapse w-100 justify-content-md-end ${isOpen ? "show" : ""}`}
        >
          <ul className="navbar-nav align-items-center gap-3 gap-md-4 py-3 py-md-0">
            <li className="nav-item">
              <NavLink to="/" end className="nav-link" onClick={closeMenu}>
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/venues" className="nav-link" onClick={closeMenu}>
                Venues
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about" className="nav-link" onClick={closeMenu}>
                About
              </NavLink>
            </li>
            {!isLoggedIn ? (
              <>
                <li className="nav-item">
                  <NavLink to="/login" className="nav-link" onClick={closeMenu}>
                    Login
                  </NavLink>
                </li>
                <li className="nav-item w-100">
                  <Link
                    to="/register"
                    className="primary-btn navbar-register-btn d-block"
                    onClick={closeMenu}
                  >
                    Register
                  </Link>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink
                    to={
                      user?.venueManager
                        ? "/managerdashboard"
                        : "/customerdashboard"
                    }
                    className="nav-link"
                    onClick={closeMenu}
                  >
                    Dashboard
                  </NavLink>
                </li>
                <li className="nav-item">
                  <LogoutButton />
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
