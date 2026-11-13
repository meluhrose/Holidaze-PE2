import Logo from "../../assets/images/Logo.jpg";
import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer-main d-flex flex-column flex-md-row justify-content-md-between align-items-center">
        <div className="footer-content">
      <Link to="/" className="footer-logo" aria-label="Holidaze home">
        <img src={Logo} alt="Holidaze" />
      </Link>
      <p>&copy; 2026 Holidaze. All rights reserved.</p>
        </div>
        <div className="footer-links d-flex flex-wrap align-items-center justify-content-center justify-content-md-end">
          <Link to="/venues">Explore Venues</Link>
          <Link to="/register">Become a Host</Link>
          <Link to="/about">About Holidaze</Link>
        </div>
    </footer>
  );
}