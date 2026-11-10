import Logo from "../../assets/images/Logo.jpg";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer-main d-flex flex-column flex-md-row justify-content-md-between align-items-center">
        <div className="footer-content">
      <a href="/" className="footer-logo" aria-label="Holidaze home">
        <img src={Logo} alt="Holidaze" />
      </a>
      <p>&copy; 2026 Holidaze. All rights reserved.</p>
        </div>
        <div className="footer-links d-flex flex-wrap align-items-center justify-content-center justify-content-md-end">
          <a href="/venues">Explore Venues</a>
          <a href="/register">Become a Host</a>
          <a href="/about">About Holidaze</a>
        </div>
    </footer>
  );
}