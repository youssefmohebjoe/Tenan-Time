import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';
import { rolesKey } from 'src/common/decorators/roles.decorator';
import { RoleTypes } from 'src/DB/model/User.model';
import type { RequestWithUser } from '../authentication/authentication.guard';

@Injectable()
export class AuthorizationGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const requiredRoles = this.reflector.getAllAndOverride<RoleTypes[]>(
      rolesKey,
      [context.getHandler(), context.getClass()],
    );

    if (!requiredRoles?.length) {
      return true;
    }

    const request = context.switchToHttp().getRequest<RequestWithUser>();
    const user = request.user;
    if (!user) {
      throw new ForbiddenException('Unauthenticated user');
    }

    if (!requiredRoles?.includes(user.role)) {
      throw new ForbiddenException('Not authorized account');
    }

    return true;
  }
}
