import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';
export declare class Space {
    tenantId: Types.ObjectId;
    name: string;
    description?: string;
    slotDurationMinutes: number;
    bufferMinutes: number;
    metadata?: Record<string, unknown>;
}
export type SpaceDocument = HydratedDocument<Space>;
export declare const SpaceSchema: MongooseSchema<Space, import("mongoose").Model<Space, any, any, any, import("mongoose").Document<unknown, any, Space, any, {}> & Space & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Space, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<Space>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Space> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export declare const SpaceModel: import("@nestjs/common").DynamicModule;
