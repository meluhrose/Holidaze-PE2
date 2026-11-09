
import { useEffect, useState } from "react";
import { fetchVenues } from "../api/venues";
import type { VenueResponse } from "../types/venue";

export default function HomePage() {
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
        <div>
            <h1>Holidaze Home</h1>
            {venues?.data.map((venue) => (
                <div key={venue.id}>
                    {venue.media && venue.media.length > 0 && (
                        <img src={venue.media[0].url} alt={venue.media[0].alt} />
                    )}
                    <h2>{venue.name}</h2>
                    <p>{venue.description}</p>
                    <p>Price: {venue.price}</p>
                    <p>Max Guests: {venue.maxGuests}</p>
                </div>
            ))}
        </div>
    );
}