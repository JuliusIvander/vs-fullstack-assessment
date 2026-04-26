import { Controller, Get, UseInterceptors } from '@nestjs/common';
import { LocationService } from './location.service';
import { TransformInterceptor } from 'src/common/interceptors/transform.interceptor';

@UseInterceptors(TransformInterceptor)
@Controller('location')
export class LocationController {
  constructor(private readonly locationService: LocationService) {}

  @Get('dropdown')
  async getLocationDropdown() {
    const result = await this.locationService.findAll();
    return result.map((data) => ({
      value: data.id,
      label: data.name,
    }));
  }
}
