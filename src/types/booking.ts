export interface CreateBookingData {
    dateFrom: string;
    dateTo: string;
    guests: number;
    venueId: string;
}

export interface BookingResponse {
    id: string;
    dateFrom: string;
    dateTo: string;
    guests: number;
    created: string;
    updated: string;
}

export interface BookingDetails {
    checkIn: string;
    checkOut: string;
    guests: number;
}