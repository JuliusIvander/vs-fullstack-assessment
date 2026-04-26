import {
  Post,
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  UseInterceptors,
  Get,
  UseGuards,
} from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInDto } from './dto/sign-in.dto';
import { TransformInterceptor } from 'src/common/interceptors/transform.interceptor';
import { User } from 'src/common/decorators/user.decorator';
import { UserService } from '../user/user.service';
import { AuthGuard } from './auth.guard';

@Controller('auth')
@UseInterceptors(TransformInterceptor)
export class AuthController {
  constructor(
    private readonly authService: AuthService,
    private readonly userService: UserService,
  ) {}

  @HttpCode(HttpStatus.OK)
  @Post('login')
  signIn(@Body() payload: SignInDto) {
    return this.authService.signIn(payload.email, payload.password);
  }

  @UseGuards(AuthGuard)
  @HttpCode(HttpStatus.OK)
  @Get('me')
  async getMyProfile(@User('id') userId: string) {
    const myData = await this.userService.findById(userId);
    if (!myData) return {};

    return {
      name: myData.name,
      role: myData.role,
    };
  }
}
