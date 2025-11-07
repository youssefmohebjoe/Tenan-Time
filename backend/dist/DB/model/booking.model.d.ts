import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';
export declare enum BookingStatus {
    confirmed = "confirmed",
    cancelled = "cancelled"
}
export declare class Booking {
    tenantId: Types.ObjectId;
    spaceId: Types.ObjectId;
    userId: Types.ObjectId;
    start: Date;
    end: Date;
    status: BookingStatus;
}
export type BookingDocument = HydratedDocument<Booking>;
export declare const BookingSchema: MongooseSchema<Booking, import("mongoose").Model<Booking, any, any, any, import("mongoose").Document<unknown, any, Booking, any, {}> & Booking & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Booking, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Booking>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Booking> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export declare const BookingModel: import("@nestjs/common").DynamicModule;
