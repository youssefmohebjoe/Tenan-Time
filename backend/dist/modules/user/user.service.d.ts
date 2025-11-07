import { UserDocument } from 'src/DB/model/User.model';
export declare class UserService {
    constructor();
    profile(user: UserDocument): {
        message: string;
        data: {
            user: import("mongoose").Document<unknown, {}, import("src/DB/model/User.model").User, {}, {}> & import("src/DB/model/User.model").User & {
                _id: import("mongoose").Types.ObjectId;
            } & {
                __v: number;
            };
        };
    };
}
