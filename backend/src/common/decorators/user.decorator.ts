import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { RequestWithUser } from '../types/request-with-user';
import * as client from 'src/generated/prisma/client';

export const User = createParamDecorator(
  (data: keyof client.User | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<RequestWithUser>();
    const user = request.user;

    if (!user) return undefined;

    return data ? user[data] : user;
  },
);
