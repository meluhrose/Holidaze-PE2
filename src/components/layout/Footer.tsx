import Logo from "../../assets/images/Logo.jpg";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer-main">
        <div className="footer-content">
      <a href="/" className="footer-logo" aria-label="Holidaze home">
        <img src={Logo} alt="Holidaze" />
      </a>
      <p>&copy; 2026 Holidaze. All rights reserved.</p>
        </div>
        <div className="footer-links">
          <a href="/venues">Explore Venues</a>
          <a href="/register">Become a Host</a>
          <a href="/about">About Holidaze</a>
        </div>
    </footer>
  );
}