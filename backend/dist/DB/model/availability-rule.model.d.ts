import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';
export declare class AvailabilityRule {
    tenantId: Types.ObjectId;
    spaceId: Types.ObjectId;
    dayOfWeek: number;
    startTime: string;
    endTime: string;
    isActive: boolean;
}
export type AvailabilityRuleDocument = HydratedDocument<AvailabilityRule>;
export declare const AvailabilityRuleSchema: MongooseSchema<AvailabilityRule, import("mongoose").Model<AvailabilityRule, any, any, any, import("mongoose").Document<unknown, any, AvailabilityRule, any, {}> & AvailabilityRule & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, AvailabilityRule, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<AvailabilityRule>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<AvailabilityRule> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export declare const AvailabilityRuleModel: import("@nestjs/common").DynamicModule;
