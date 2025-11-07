import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from 'jsonwebtoken';
import { Types } from 'mongoose';
import { RoleTypes, UserDocument } from 'src/DB/model/User.model';
import { UserRepositoryService } from 'src/DB/repository/User.repository.service';
export declare enum TokenTypes {
    access = "access",
    refresh = "refresh"
}
export declare enum BearerTypes {
    system = "System",
    bearer = "Bearer"
}
interface ITokenPayload extends JwtPayload {
    id: Types.ObjectId;
    tenantId?: Types.ObjectId;
    role: RoleTypes;
}
interface IGenerateToken {
    payload: ITokenPayload;
    role?: RoleTypes;
    type?: TokenTypes;
    expiresIn?: number;
}
interface IVerifyToken {
    authorization: string;
    type?: TokenTypes;
}
export declare class TokenService {
    private readonly userRepositoryService;
    private readonly jwtService;
    constructor(userRepositoryService: UserRepositoryService<UserDocument>, jwtService: JwtService);
    sign({ payload, type, role, expiresIn, }: IGenerateToken): string;
    verifyToken({ authorization, type }: IVerifyToken): Promise<import("mongoose").Document<unknown, {}, import("src/DB/model/User.model").User, {}, {}> & import("src/DB/model/User.model").User & {
        _id: Types.ObjectId;
    } & {
        __v: number;
    }>;
    private getSignature;
}
export {};
