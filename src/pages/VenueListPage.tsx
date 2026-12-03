import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useVenues } from "../hooks/useVenues";
import { filterVenues } from "../utils/filterVenues";
import VenueCard from "../components/venues/VenueCard";
import type { SearchParams } from "../components/home/SearchBar";
import SearchBar from "../components/home/SearchBar";
import VenuePagination from "../components/venues/VenuePagination";
import VenueCardSkeleton from "../components/venues/venueCardSkeleton";

const VENUES_PER_PAGE = 16;

export default function VenueListPage() {
  const [urlSearchParams, setUrlSearchParams] = useSearchParams();

  const initialSearchParams: SearchParams = {
    location: urlSearchParams.get("location") || "",
    checkIn: urlSearchParams.get("checkIn")
      ? new Date(urlSearchParams.get("checkIn")!)
      : null,
    checkOut: urlSearchParams.get("checkOut")
      ? new Date(urlSearchParams.get("checkOut")!)
      : null,
    guests: urlSearchParams.get("guests") || "",
  };

  const { venues, loading, error, refresh } = useVenues();

  const [currentSearchParams, setCurrentSearchParams] =
    useState<SearchParams>(initialSearchParams);
  const [activePage, setActivePage] = useState(1);

  const [appliedSearchParams, setAppliedSearchParams] =
    useState<SearchParams>(initialSearchParams);

  const handleSearch = () => {
    setAppliedSearchParams(currentSearchParams);
    setActivePage(1);
  };

  const handleClear = () => {
    const cleared: SearchParams = {
      location: "",
      checkIn: null,
      checkOut: null,
      guests: "",
    };

    setCurrentSearchParams(cleared);
    setAppliedSearchParams(cleared);
    setUrlSearchParams({});
    setActivePage(1);
  };

  const filteredVenues = filterVenues(venues, appliedSearchParams);

  const totalPages = Math.ceil(filteredVenues.length / VENUES_PER_PAGE);

  const adjustedActivePage = Math.min(activePage, Math.max(1, totalPages));

  const startIndex = (adjustedActivePage - 1) * VENUES_PER_PAGE;
  const endIndex = startIndex + VENUES_PER_PAGE;

  const paginatedVenues = filteredVenues.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setActivePage(page);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <main className="container py-4">
      {/* Page header */}
      <header className="mb-4">
        <h1 className="mb-4">Holidaze Venues</h1>

        <div className="row justify-content-center">
          <div className="col-12 col-md-11 col-lg-9 col-xl-8">
            <SearchBar
              searchParams={currentSearchParams}
              onSearchChange={setCurrentSearchParams}
              onSearch={handleSearch}
              onClear={handleClear}
            />
          </div>
        </div>
      </header>

      {/* Loading state */}
      {loading && (
        <div
          className="d-flex flex-column align-items-center gap-3 py-5"
          role="status"
        >
          <div className="spinner-border text-accent" aria-hidden="true" />

          <p className="text-body-secondary text-center mb-0">
            Please wait while we load your next adventure...
          </p>
        </div>
      )}

      {/* Error state */}
      {error && (
        <div className="alert alert-danger text-center my-4" role="alert">
          <p className="mb-3">{error.message}</p>

          <button type="button" className="btn secondary-btn" onClick={refresh}>
            Try again
          </button>
        </div>
      )}

      {/* Venue listing */}
      {!loading && !error && (
        <>
          {filteredVenues.length > 0 ? (
            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
              {loading
                ? Array.from({ length: VENUES_PER_PAGE }).map((_, index) => (
                    <div className="col" key={index}>
                      <VenueCardSkeleton />
                    </div>
                  ))
                : paginatedVenues.map((venue, index) => (
                    <div className="col" key={venue.id}>
                      <VenueCard venue={venue} priority={index === 0} />
                    </div>
                  ))}
            </div>
          ) : (
            <div className="text-center py-5">
              <p className="text-body-secondary mb-0">
                {venues.length === 0
                  ? "No venues are currently available."
                  : "No venues found matching your criteria."}
              </p>
            </div>
          )}

          {totalPages > 1 && (
            <VenuePagination
              currentPage={adjustedActivePage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          )}
        </>
      )}
    </main>
  );
}
