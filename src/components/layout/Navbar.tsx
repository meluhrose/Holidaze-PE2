import { useState } from "react";
import { NavLink } from "react-router-dom";
import logo from "../../assets/images/Logo.jpg";
import "./Navbar.css";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className={`navbar-main ${isOpen ? "is-open" : ""}`}>
      <a href="/" className="navbar-logo" aria-label="Holidaze home">
        <img src={logo} alt="Holidaze" />
      </a>

      <button
        type="button"
        className="navbar-hamburger"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="navbar-menu"
        onClick={() => setIsOpen((open) => !open)}
      >
        <span className="navbar-hamburger__bar" />
        <span className="navbar-hamburger__bar" />
        <span className="navbar-hamburger__bar" />
      </button>

      <ul id="navbar-menu" className="navbar-links">
        <li><NavLink to="/" end onClick={closeMenu}>Home</NavLink></li>
        <li><NavLink to="/venues" onClick={closeMenu}>Venues</NavLink></li>
        <li><NavLink to="/about" onClick={closeMenu}>About</NavLink></li>
        <li><NavLink to="/login" onClick={closeMenu}>Login</NavLink></li>
        <li>
          <button
            type="button"
            className="primary-btn navbar-register-btn"
            onClick={() => window.location.href = "/register"}
          >
            Register
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;