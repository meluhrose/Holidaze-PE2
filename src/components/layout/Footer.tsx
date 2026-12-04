import { Link } from "react-router-dom";
import Logo from "../../assets/images/Logo.jpg";

export default function Footer() {
  return (
    <footer className="footer-main w-100 mx-auto mt-auto border-top border-2 d-flex flex-column flex-md-row justify-content-md-between align-items-center text-center gap-3">
      <div className="d-flex flex-column align-items-center align-items-md-start gap-3">
        <Link to="/" className="footer-logo" aria-label="Holidaze home">
          <img
            src={Logo}
            alt="Holidaze"
            width="100"
            height="100"
            className="d-block w-100 h-auto object-fit-contain"
          />
        </Link>

        <p className="small mb-0">&copy; 2026 Holidaze. All rights reserved.</p>
      </div>
      <nav
        className="footer-links d-flex flex-wrap align-items-center justify-content-center justify-content-md-end gap-3 gap-md-4 fw-semibold small"
        aria-label="Footer navigation"
      >
        <Link to="/venues">Explore Venues</Link>
        <Link to="/register">Become a Host</Link>
        <Link to="/about">About Holidaze</Link>
      </nav>
    </footer>
  );
}
