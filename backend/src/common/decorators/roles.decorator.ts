import { SetMetadata } from '@nestjs/common';
import { RoleTypes } from 'src/DB/model/User.model';

export const rolesKey = 'roles';

export const Roles = (roles: RoleTypes[]) => {
  return SetMetadata(rolesKey, roles);
};
