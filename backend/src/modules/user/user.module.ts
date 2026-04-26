import { Module } from '@nestjs/common';
import { UserService } from './user.service';
import { UserController } from './user.controller';
import { LocationModule } from '../location/location.module';
import { LocationService } from '../location/location.service';

@Module({
  imports: [LocationModule],
  controllers: [UserController],
  providers: [UserService, LocationService],
})
export class UserModule {}
