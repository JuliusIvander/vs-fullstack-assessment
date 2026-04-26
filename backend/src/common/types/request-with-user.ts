import { Request } from 'express';
import { User } from 'src/generated/prisma/client';

export interface RequestWithUser extends Request {
  user?: User;
}
