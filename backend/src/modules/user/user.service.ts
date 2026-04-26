import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { FindUserDto } from './dto/find-user-dto';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  async findById(id: string) {
    const data = await this.prisma.user.findUnique({
      where: { id, deletedAt: null },
    });

    return data || undefined;
  }

  async findByEmail(email: string) {
    const data = await this.prisma.user.findUnique({
      where: { email, deletedAt: null },
    });

    return data;
  }

  findAll(query: FindUserDto) {
    let payload: any = {};

    if (query.jobArrangement) {
      if (query.jobArrangement == 'REMOTE') {
        payload = {
          ...(query.role ? { role: query.role } : {}),
          workingArrangement: {
            in: ['REMOTE', 'HYBRID'],
          },
        };
      } else {
        payload = {
          ...(query.role ? { role: query.role } : {}),
          workingArrangement: {
            in: ['ONSITE', 'HYBRID'],
          },
          locationId: query.locationId,
        };
      }
    }

    return this.prisma.user.findMany({
      // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment
      where: {
        ...(query.jobArrangement ? payload : query),
        deletedAt: null,
      },
    });
  }
}
