
import { useEffect, useState } from "react";
import { fetchVenues } from "../api/venues";
import type { VenueResponse } from "../types/venue";
import VenueCard from "../components/venues/VenueCard";

export default function VenueListPage() {
    const [venues, setVenues] = useState<VenueResponse | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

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
    
    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div className="container-fluid py-4">
            <h1>Holidaze Venues</h1>
            <div className="row row-cols-1 row-cols-sm-2 row-cols-lg-4 g-4">
            {venues?.data.map((venue) => (
                <div className="col" key={venue.id}>
                    <VenueCard venue={venue} />
                </div>
            ))}
            </div>
        </div>
    );
}