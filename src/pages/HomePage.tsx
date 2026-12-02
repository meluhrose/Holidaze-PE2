import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import FeaturedVenues from "../components/home/FeaturedVenues";
import HomeSearch from "../components/home/SearchBar";
import type { SearchParams } from "../components/home/SearchBar";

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
    <main className="home d-flex flex-column flex-grow-1 pb-5">
      {/* Hero Section */}
      <section className="home-hero d-flex flex-column align-items-center justify-content-end text-center">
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
      </section>

      {/* Featured Venues */}
      <FeaturedVenues />

      {/* Become a Host */}
      <section className="home-host d-flex flex-column flex-md-row align-items-center justify-content-between gap-4 mt-5">
        <div>
          <h2 className="fw-bold mb-1">
            Your place could be someone's favourite escape.
          </h2>

          <p className="small text-body-secondary mb-0">
            Share your space with a world of curious travellers. Become a
            Holidaze host.
          </p>
        </div>

        <Link to="/register" className="btn primary-accent-btn flex-shrink-0">
          Become a host
        </Link>
      </section>
    </main>
  );
}
