import { PartialType } from '@nestjs/mapped-types';
import { CreateJobDto } from './create-job.dto';
import { Status } from 'src/generated/prisma/enums';
import { IsEnum, IsOptional, IsString } from 'class-validator';

export class UpdateJobDto extends PartialType(CreateJobDto) {
  @IsOptional()
  @IsString()
  reporterId?: string;

  @IsOptional()
  @IsString()
  editorId?: string;

  @IsOptional()
  @IsEnum(Status)
  status?: Status;
}
