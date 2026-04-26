import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  NotFoundException,
  Query,
  ForbiddenException,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { User } from 'src/common/decorators/user.decorator';
import { ResponseMessage } from 'src/common/decorators/response-message.decorator';

import { AuthGuard } from '../auth/auth.guard';
import { TransformInterceptor } from 'src/common/interceptors/transform.interceptor';

import { JobService } from './job.service';
import { UserService } from '../user/user.service';
import { LocationService } from '../location/location.service';

import { CreateJobDto } from './dto/create-job.dto';
import { AssignJobDto } from './dto/assign-job-dto';
import { FindJobDto } from './dto/find-job-dto';
import * as client from 'src/generated/prisma/client';
import { UpdateJobDto } from './dto/update-job.dto';

@Controller('job')
@UseInterceptors(TransformInterceptor)
@UseGuards(AuthGuard)
export class JobController {
  constructor(
    private readonly jobService: JobService,
    private readonly locationService: LocationService,
    private readonly userService: UserService,
  ) {}

  @ResponseMessage('Success Create a Job')
  @Post()
  async create(@User('id') userId: string, @Body() createJobDto: CreateJobDto) {
    const locationData = await this.locationService.findById(
      createJobDto.locationId,
    );
    if (!locationData) throw new NotFoundException('Location Not Found!');

    await this.jobService.create(createJobDto, userId);
    return null;
  }

  @Get('/list')
  async findAll(@Query() query: FindJobDto) {
    const { count, list } = await this.jobService.findAndCountAll(query);

    return {
      datas: list.map((data) => {
        const reporterPayment =
          (data?.reporter?.workingHourRate?.toNumber() || 0) *
          data.durationInHour;
        const editorPayment = data?.editor?.workingHourRate?.toNumber() || 0;
        let netEarnings = 0;
        if (data.earnings) {
          netEarnings =
            data.earnings.toNumber() - reporterPayment - editorPayment;
        }

        return {
          id: data.id,
          caseName: data.caseName,
          status: data.status,
          arrangementType: data.arrangementType,
          reporter: data?.reporter?.name || null,
          editor: data?.editor?.name || null,
          locationId: data.locationId,
          location: data.location.name,
          reporterPayment,
          editorPayment,
          netEarnings,
        };
      }),
      total: count,
      limit: query.limit || 10,
      page: query.page,
      pages: Math.ceil(count / (query.limit || 10)) || 1,
    };
  }

  @Get('/available')
  async getMyCurrentJob(@Query() query: FindJobDto, @User() user: client.User) {
    if (user.role == 'EDITOR') {
      query.editorId = user.id;
    } else if (user.role == 'REPORTER') {
      query.reporterId = user.id;
    } else {
      return {
        datas: [],
        total: 0,
        limit: query.limit || 10,
        page: query.page,
        pages: 1,
      };
    }

    const { count, list } = await this.jobService.findAndCountAll(query);
    return {
      datas: list.map((data) => {
        const payment =
          user.role == 'EDITOR'
            ? data.editor?.workingHourRate?.toNumber()
            : (data?.reporter?.workingHourRate?.toNumber() || 0) *
              data.durationInHour;

        return {
          id: data.id,
          caseName: data.caseName,
          status: data.status,
          arrangementType: data.arrangementType,
          location: data.location.name,
          earnings: payment,
        };
      }),
      total: count,
      limit: query.limit || 10,
      page: query.page,
      pages: Math.ceil(count / (query.limit || 10)) || 1,
    };
  }

  @ResponseMessage('Success Assign a Job')
  @Patch('/assign/:id')
  async assign(
    @User('id') userId: string,
    @Param('id') jobId: string,
    @Body() assignUserDto: AssignJobDto,
  ) {
    const jobData = await this.jobService.findById(jobId);
    if (!jobData) throw new NotFoundException('Job is Not Exists');

    const assigneeData = await this.userService.findById(
      assignUserDto.assigneeId,
    );
    if (!assigneeData) throw new NotFoundException('User is Not Exists');

    const payload: UpdateJobDto = {};
    if (assignUserDto.assigneeType === 'EDITOR') {
      payload.editorId = assignUserDto.assigneeId;
      payload.status = 'REVIEWED';
    } else if (assignUserDto.assigneeType === 'REPORTER') {
      payload.reporterId = assignUserDto.assigneeId;
      payload.status = 'ASSIGNED';
    }

    await this.jobService.updateOne(payload, jobId, userId);
    return null;
  }

  @ResponseMessage('Success Finish a Job')
  @Patch('/finish/:id')
  async finishJob(@User() user: client.User, @Param('id') jobId: string) {
    const jobData = await this.jobService.findById(jobId);
    if (!jobData) throw new NotFoundException('Job is Not Exists');

    if (
      (user.role == 'EDITOR' && jobData.editorId !== user.id) ||
      (user.role == 'REPORTER' && jobData.reporterId !== user.id) ||
      (user.role == 'EDITOR' && jobData.status !== 'REVIEWED') ||
      (user.role == 'REPORTER' && jobData.status !== 'ASSIGNED')
    )
      throw new ForbiddenException('User is not eligible to do this action');

    const payload: UpdateJobDto = {};
    if (user.role === 'EDITOR') {
      payload.status = 'COMPLETED';
    } else if (user.role === 'REPORTER') {
      payload.status = 'TRANSCRIBED';
    }

    await this.jobService.updateOne(payload, jobId, user.id);
    return null;
  }
}
