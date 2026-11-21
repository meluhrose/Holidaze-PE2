import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import FeaturedVenues from "../components/home/FeaturedVenues";
import HomeSearch from "../components/home/SearchBar";
import type { SearchParams } from "../components/home/SearchBar";
import "./HomePage.css";

const defaultSearchParams: SearchParams = {
  location: "",
  checkIn: null,
  checkOut: null,
  guests: "",
};

export default function HomePage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] =
    useState<SearchParams>(defaultSearchParams);

  const handleSearch = () => {
    // Build query string from search params
    const queryParams = new URLSearchParams();
    if (searchParams.location) {
      queryParams.append("location", searchParams.location);
    }
    if (searchParams.checkIn) {
      queryParams.append(
        "checkIn",
        searchParams.checkIn.toISOString().split("T")[0],
      );
    }
    if (searchParams.checkOut) {
      queryParams.append(
        "checkOut",
        searchParams.checkOut.toISOString().split("T")[0],
      );
    }
    if (searchParams.guests) {
      queryParams.append("guests", searchParams.guests);
    }

    // Navigate to venues page with search params
    navigate(`/venues?${queryParams.toString()}`);
  };

  const handleClear = () => {
    setSearchParams(defaultSearchParams);
  };

  return (
    <div className="home">
      <div className="home-hero">
        <h1>Your next adventure awaits</h1>

        <p>
          Find your next destination and discover places you'll never forget.
        </p>

        <HomeSearch
          searchParams={searchParams}
          onSearchChange={setSearchParams}
          onSearch={handleSearch}
          onClear={handleClear}
        />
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
