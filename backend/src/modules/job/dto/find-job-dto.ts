import { IsEnum, IsOptional, IsString } from 'class-validator';
import { PaginationDto } from 'src/common/types/pagination';
import { Status, WorkingArrangement } from 'src/generated/prisma/enums';

export class FindJobDto extends PaginationDto {
  @IsOptional()
  @IsString()
  caseName?: string;

  @IsOptional()
  @IsEnum(Status)
  status?: Status;

  @IsOptional()
  @IsEnum(WorkingArrangement)
  arrangementType?: WorkingArrangement;

  @IsOptional()
  @IsString()
  editorId?: string;

  @IsOptional()
  @IsString()
  reporterId?: string;

  @IsOptional()
  @IsString()
  locationId?: string;
}
