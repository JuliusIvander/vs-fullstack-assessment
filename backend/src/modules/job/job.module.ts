import { Module } from '@nestjs/common';
import { LocationModule } from '../location/location.module';
import { UserModule } from '../user/user.module';

import { JobController } from './job.controller';

import { UserService } from '../user/user.service';
import { LocationService } from '../location/location.service';
import { JobService } from './job.service';

@Module({
  imports: [LocationModule, UserModule],
  controllers: [JobController],
  providers: [JobService, LocationService, UserService],
})
export class JobModule {}
