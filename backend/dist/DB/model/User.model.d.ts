import { HydratedDocument, Schema as MongooseSchema, Types } from 'mongoose';
export declare enum GenderTypes {
    male = "male",
    female = "female"
}
export declare enum RoleTypes {
    admin = "admin",
    user = "user"
}
export declare class User {
    username: string;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    tenantId?: Types.ObjectId;
    phoneNumber: string;
    address: string;
    DOB: Date;
    confirmEmail: Date;
    changeCredentialsTime: Date;
    confirmEmailOTP: string;
    gender: GenderTypes;
    role: RoleTypes;
}
export type UserDocument = HydratedDocument<User>;
export declare const UserSchema: MongooseSchema<User, import("mongoose").Model<User, any, any, any, import("mongoose").Document<unknown, any, User, any, {}> & User & {
    _id: Types.ObjectId;
} & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, User, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<User>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<User> & {
    _id: Types.ObjectId;
} & {
    __v: number;
}>;
export declare const UserModel: import("@nestjs/common").DynamicModule;
