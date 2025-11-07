import { UserDocument } from '../../DB/model/User.model';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsController {
    private readonly bookingsService;
    constructor(bookingsService: BookingsService);
    create(user: UserDocument, dto: CreateBookingDto): Promise<{
        data: import("mongoose").Document<unknown, {}, import("../../DB/model/booking.model").Booking, {}, {}> & import("../../DB/model/booking.model").Booking & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        } & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        };
    }>;
    myBookings(user: UserDocument): Promise<{
        data: (import("mongoose").FlattenMaps<import("mongoose").Document<unknown, {}, import("../../DB/model/booking.model").Booking, {}, {}> & import("../../DB/model/booking.model").Booking & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        }> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }>)[];
    }>;
    tenantBookings(user: UserDocument): Promise<{
        data: (import("mongoose").FlattenMaps<import("mongoose").Document<unknown, {}, import("../../DB/model/booking.model").Booking, {}, {}> & import("../../DB/model/booking.model").Booking & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        }> & Required<{
            _id: import("mongoose").Types.ObjectId;
        }>)[];
    }>;
    cancel(user: UserDocument, id: string): Promise<{
        data: import("mongoose").Document<unknown, {}, import("../../DB/model/booking.model").Booking, {}, {}> & import("../../DB/model/booking.model").Booking & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        } & Required<{
            _id: import("mongoose").Types.ObjectId;
        }> & {
            __v: number;
        };
    }>;
}
