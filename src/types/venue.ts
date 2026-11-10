export interface Booking {
    id: string
    dateFrom: string;
    dateTo: string;
    guests: number;
}

export interface Venue {
    id: string;
    name: string;
    description: string;
    price: number;
    media: { url: string; alt: string }[];
    maxGuests: number;
    rating: number;
    image: string;
    created: string;
    updated: string;
    meta: {
        wifi: boolean;
        parking: boolean;
        breakfast: boolean;
        pets: boolean;
    };
    location: {
        city: string;
        country: string;
        address: string;
        zipCode: string;
        continent: string;
    };
    bookings?: Booking[];
}

    export interface VenueResponse {
        data: Venue[];
        meta: {
            isFirstPage: boolean;
            isLastPage: boolean;
            currentPage: number;
            previousPage: number | null;
            nextPage: number | null;
            pageCount: number;
        };
    }