import { IsEnum, IsInt, IsNotEmpty } from 'class-validator';
import { WorkingArrangement } from 'src/generated/prisma/enums';

export class CreateJobDto {
  @IsNotEmpty()
  caseName!: string;

  @IsNotEmpty()
  @IsEnum(WorkingArrangement)
  arrangementType!: WorkingArrangement;

  @IsNotEmpty()
  @IsInt()
  durationInHour!: number;

  @IsNotEmpty()
  @IsInt()
  earnings!: number;

  @IsNotEmpty()
  locationId!: string;
}
