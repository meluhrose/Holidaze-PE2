import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { fetchVenues } from "../../api/venues";
import { getDailyFeaturedVenues } from "../../utils/featuredVenues";
import type { Venue } from "../../types/venue";

import VenueCard from "../venues/VenueCard";

const FEATURED_COUNT = 4;

export default function FeaturedVenues() {
  const [venues, setVenues] = useState<Venue[]>([]);

  useEffect(() => {
    let isActive = true;

    fetchVenues()
      .then((response) => {
        if (!isActive) return;

        const withImages = response.data.filter(
          (venue) => venue.media?.length > 0,
        );

        setVenues(getDailyFeaturedVenues(withImages, FEATURED_COUNT));
      })
      .catch((error) => console.error("Error fetching venues:", error));

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <section
      className="d-flex flex-column align-items-center mt-4 gap-4"
      aria-label="Featured venues"
    >
      <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4 w-100">
        {venues.map((venue) => (
          <div className="col" key={venue.id}>
            <VenueCard venue={venue} />
          </div>
        ))}
      </div>

      <Link to="/venues" className="btn secondary-btn">
        Explore all venues
      </Link>
    </section>
  );
}
