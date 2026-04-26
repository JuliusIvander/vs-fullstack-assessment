import {
  Controller,
  Get,
  Query,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { UserService } from './user.service';
import { FindUserDto } from './dto/find-user-dto';
import { TransformInterceptor } from 'src/common/interceptors/transform.interceptor';
import { LocationService } from '../location/location.service';

@UseInterceptors(TransformInterceptor)
@Controller('user')
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly locationService: LocationService,
  ) {}

  @UseGuards(AuthGuard)
  @Get('/dropdown')
  async getUserDropdown(@Query() query: FindUserDto) {
    if (query.locationId) {
      const location = await this.locationService.findById(query.locationId);
      if (!location) return [];
    }

    const result = await this.userService.findAll(query);
    return result.map((data) => ({
      value: data.id,
      label: data.name,
    }));
  }
}
