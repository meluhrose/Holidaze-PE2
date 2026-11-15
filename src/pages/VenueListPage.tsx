
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchVenues } from "../api/venues";
import type { VenueResponse } from "../types/venue";
import VenueCard from "../components/venues/VenueCard";
import type { SearchParams } from "../components/home/SearchBar";
import SearchBar from "../components/home/SearchBar";

export default function VenueListPage() {
    const [urlSearchParams, setUrlSearchParams] = useSearchParams();
    const initialSearchParams: SearchParams = {
        location: urlSearchParams.get("location") || "",
        checkIn: urlSearchParams.get("checkIn") ? new Date(urlSearchParams.get("checkIn")!) : null,
        checkOut: urlSearchParams.get("checkOut") ? new Date(urlSearchParams.get("checkOut")!) : null,
        guests: urlSearchParams.get("guests") || "",
    };
    const [venues, setVenues] = useState<VenueResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [currentSearchParams, setCurrentSearchParams] = useState<SearchParams>(initialSearchParams);
    const [appliedSearchParams, setAppliedSearchParams] = useState<SearchParams>(initialSearchParams);

    useEffect(() => {
        async function fetchData() {
            try {
                const data = await fetchVenues();
                setVenues(data);
            } catch (err) {
                setError((err as Error).message);
            } finally {
                setLoading(false);
            }
        }
        fetchData();
    }, []);

    const handleSearch = () => {
        setAppliedSearchParams(currentSearchParams);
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
    };

    const filterVenues = () => {
        if (!venues?.data) return [];

        // If no search criteria applied, show all venues
        const hasSearchCriteria = 
            appliedSearchParams.location ||
            appliedSearchParams.guests ||
            (appliedSearchParams.checkIn && appliedSearchParams.checkOut);

        if (!hasSearchCriteria) {
            return venues.data;
        }

        return venues.data.filter((venue) => {
            // Search by location (city, country, or address)
            if (appliedSearchParams.location) {
                const searchQuery = appliedSearchParams.location.toLowerCase();

                const matchesLocation = venue.name.toLowerCase().includes(searchQuery) ||
                    (venue.location.city?.toLowerCase().includes(searchQuery) ?? false) ||
                    (venue.location.country?.toLowerCase().includes(searchQuery) ?? false) ||
                    (venue.location.address?.toLowerCase().includes(searchQuery) ?? false);
                if (!matchesLocation) return false;
            }
            // Filter by guest count
            if (appliedSearchParams.guests) {
                const requiredGuests = parseInt(appliedSearchParams.guests, 10);
                if (requiredGuests > venue.maxGuests) return false;
            }

            // Filter by dates (check for booking conflicts)
            if (appliedSearchParams.checkIn && appliedSearchParams.checkOut) {
                const hasConflict = venue.bookings?.some((booking) => {
                    const bookingStart = new Date(booking.dateFrom);
                    const bookingEnd = new Date(booking.dateTo);

                    return !(appliedSearchParams.checkOut! <= bookingStart || appliedSearchParams.checkIn! >= bookingEnd);
                });

                if (hasConflict) return false;
            }

            return true;
        });
    };

    const filteredVenues = filterVenues();
    
    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div className="container">
            <div className="row justify-content-center mb-4">
                <h1>Holidaze Venues</h1>
                <div className="col-12 col-md-11 col-lg-9 col-xl-8">
                    <SearchBar 
                        searchParams={currentSearchParams}
                        onSearchChange={setCurrentSearchParams}
                        onSearch={handleSearch}
                        onClear={handleClear}
                    />
                </div>
            </div>
            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4 mt-4">
                {filteredVenues.length > 0 ? (
                    filteredVenues.map((venue) => (
                        <div className="col" key={venue.id}>
                            <VenueCard venue={venue} />
                        </div>
                    ))
                ) : (
                    <div className="col">
                        No venues found matching your criteria.
                    </div>
                )}
            </div>
        </div>
    );
}