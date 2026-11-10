import { Link } from "react-router-dom";
import FeaturedVenues from "../components/home/FeaturedVenues";
import HomeSearch from "../components/home/SearchBar";
import "./HomePage.css";

export default function HomePage() {
  return (
    <div className="home">
      <div className="home-hero">
        <h1>Your next adventure awaits</h1>

        <p>
          Find your next destination and discover
          places you'll never forget.
        </p>

        <HomeSearch />
      </div>

      <FeaturedVenues />

      <section className="home-host">
        <div>
          <h2>Your place could be someone's favourite escape.</h2>
          <p>
            Share your space with a world of curious travellers. Become a
            Holidaze host.
          </p>
        </div>
        <Link to="/register" className="primary-accent-btn">
          Become a host
        </Link>
      </section>
    </div>
  );
}
