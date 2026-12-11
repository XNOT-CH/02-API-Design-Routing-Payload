export type Booking = {
    id: number;
    room: string;
    bookedBy: string;
    date: string;
    startHour: number;
    hours: number;
};
export declare const bookings: Booking[];
