import { applyDecorators, UseGuards } from '@nestjs/common';
import { RoleTypes } from 'src/DB/model/User.model';
import { Roles } from './roles.decorator';
import { AuthenticationGuard } from '../Guards/authentication/authentication.guard';
import { AuthorizationGuard } from '../Guards/authorization/authorization.guard';

export function Auth(roles: RoleTypes[]) {
  return applyDecorators(
    Roles(roles),
    UseGuards(AuthenticationGuard, AuthorizationGuard),
  );
}
