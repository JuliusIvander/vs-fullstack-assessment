import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class LocationService {
  constructor(private prisma: PrismaService) {}

  async findById(id: string) {
    const data = await this.prisma.location.findUnique({
      where: { id, deletedAt: null },
    });
    return data;
  }

  findAll() {
    return this.prisma.location.findMany({
      where: { deletedAt: null },
    });
  }
}
