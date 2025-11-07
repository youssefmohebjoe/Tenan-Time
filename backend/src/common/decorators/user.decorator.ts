import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { Request } from 'express';
import type { UserDocument } from 'src/DB/model/User.model';

type RequestWithUser = Request & { user?: UserDocument };

export const User = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): UserDocument | undefined => {
    const request = ctx.switchToHttp().getRequest<RequestWithUser>();
    return request.user;
  },
);
