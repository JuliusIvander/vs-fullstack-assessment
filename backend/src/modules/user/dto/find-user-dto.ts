import { IsEnum, IsOptional } from 'class-validator';
import { Role } from 'src/generated/prisma/enums';

export class FindUserDto {
  @IsOptional()
  locationId?: string;

  @IsOptional()
  workArrangement?: string;

  @IsOptional()
  jobArrangement?: string;

  @IsOptional()
  @IsEnum(Role)
  role?: Role;
}
