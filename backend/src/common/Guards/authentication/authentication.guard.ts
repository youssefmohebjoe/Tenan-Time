import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { TokenService } from 'src/common/service/token.service';
import { UserDocument } from 'src/DB/model/User.model';
import type { Request } from 'express';

export type RequestWithUser = Request & {
  user: UserDocument;
};

@Injectable()
export class AuthenticationGuard implements CanActivate {
  constructor(private readonly tokenService: TokenService) {}
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const authorizationHeader = request.headers.authorization;
    if (!authorizationHeader) {
      throw new UnauthorizedException('Missing authorization header');
    }

    const user = await this.tokenService.verifyToken({
      authorization: authorizationHeader,
    });
    request.user = user;
    return true;
  }
}
