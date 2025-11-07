import { Model } from 'mongoose';
import { Booking, BookingDocument } from '../../DB/model/booking.model';
import { UserDocument } from '../../DB/model/User.model';
import { SpacesService } from '../spaces/spaces.service';
import { CreateBookingDto } from './dto/create-booking.dto';
export declare class BookingsService {
    private readonly bookingModel;
    private readonly spacesService;
    constructor(bookingModel: Model<BookingDocument>, spacesService: SpacesService);
    createBooking(user: UserDocument, dto: CreateBookingDto): Promise<import("mongoose").Document<unknown, {}, Booking, {}, {}> & Booking & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
    listMyBookings(user: UserDocument): Promise<(import("mongoose").FlattenMaps<import("mongoose").Document<unknown, {}, Booking, {}, {}> & Booking & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>)[]>;
    tenantBookings(user: UserDocument): Promise<(import("mongoose").FlattenMaps<import("mongoose").Document<unknown, {}, Booking, {}, {}> & Booking & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }> & Required<{
        _id: import("mongoose").Types.ObjectId;
    }>)[]>;
    cancelBooking(user: UserDocument, bookingId: string): Promise<import("mongoose").Document<unknown, {}, Booking, {}, {}> & Booking & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & Required<{
        _id: import("mongoose").Types.ObjectId;
    }> & {
        __v: number;
    }>;
}
