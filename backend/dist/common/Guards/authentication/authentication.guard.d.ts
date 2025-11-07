import { CanActivate, ExecutionContext } from '@nestjs/common';
import { TokenService } from 'src/common/service/token.service';
import { UserDocument } from 'src/DB/model/User.model';
import type { Request } from 'express';
export type RequestWithUser = Request & {
    user: UserDocument;
};
export declare class AuthenticationGuard implements CanActivate {
    private readonly tokenService;
    constructor(tokenService: TokenService);
    canActivate(context: ExecutionContext): Promise<boolean>;
}
