import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { HashService } from '../../common/helpers/hash';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
    private hashService: HashService,
  ) {}

  async signIn(email: string, password: string) {
    const user = await this.userService.findByEmail(email);
    if (!user) throw new UnauthorizedException();

    const isPassValid = await this.hashService.comparePassword(
      password,
      user.password,
    );
    if (!isPassValid) throw new UnauthorizedException();

    const payload = {
      id: user.id,
      name: user.name,
      role: user.role,
    };
    return {
      user: payload,
      access_token: await this.jwtService.signAsync(payload),
    };
  }
}
