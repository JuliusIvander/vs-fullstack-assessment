import { IsEnum, IsNotEmpty } from 'class-validator';
import { Role } from 'src/generated/prisma/enums';

export class AssignJobDto {
  @IsNotEmpty()
  assigneeId!: string;

  @IsNotEmpty()
  @IsEnum(Role)
  assigneeType!: Role;
}
