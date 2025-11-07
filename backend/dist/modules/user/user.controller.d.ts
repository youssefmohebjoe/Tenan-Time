import { UserService } from './user.service';
import { UserDocument } from 'src/DB/model/User.model';
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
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
