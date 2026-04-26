import { Injectable } from '@nestjs/common';

import { CreateJobDto } from './dto/create-job.dto';
import { FindJobDto } from './dto/find-job-dto';
import { UpdateJobDto } from './dto/update-job.dto';

import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class JobService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createJobDto: CreateJobDto, userId: string) {
    return await this.prisma.$transaction(async (tx) => {
      const jobData = await tx.job.create({ data: createJobDto });

      await tx.jobHistory.create({
        data: {
          jobId: jobData.id,
          status: jobData.status,
          changedBy: userId,
        },
      });

      return jobData;
    });
  }

  async updateOne(updateJobDto: UpdateJobDto, jobId: string, userId?: string) {
    return this.prisma.$transaction(async (tx) => {
      await tx.job.update({
        where: { id: jobId },
        data: updateJobDto,
      });

      if (updateJobDto.status && userId) {
        await tx.jobHistory.create({
          data: {
            jobId: jobId,
            status: updateJobDto.status,
            changedBy: userId,
          },
        });
      }
    });
  }

  async findById(id: string) {
    const data = await this.prisma.job.findUnique({
      where: { id, deletedAt: null },
    });
    return data;
  }

  async findAndCountAll(query: FindJobDto) {
    const { limit, page, sortBy, sortType, ...filters } = query;
    const payloadFilter = {
      ...filters,
      deletedAt: null,
    };

    const count = await this.prisma.job.count({ where: payloadFilter });
    const list = await this.prisma.job.findMany({
      ...(limit ? { take: limit } : {}),
      ...(page ? { skip: (page - 1) * (limit || 10) } : {}),
      where: payloadFilter,
      include: {
        reporter: true,
        editor: true,
        location: true,
      },
      orderBy: sortBy
        ? { [sortBy]: sortType || 'desc' }
        : { createdAt: 'desc' },
    });

    return { list, count };
  }
}
