import { Controller, Post, Body, Get, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './jwt-auth.guard';
import { UserType } from '../users/user.entity';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(
    @Body() userData: {
      email: string;
      password: string;
      firstName: string;
      lastName: string;
      phone?: string;
      userType: UserType;
    },
  ) {
    return this.authService.register(userData);
  }

  @Post('login')
  async login(
    @Body() credentials: { email: string; password: string },
  ) {
    return this.authService.login(credentials.email, credentials.password);
  }

  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Request() req) {
    return req.user;
  }

  @UseGuards(JwtAuthGuard)
  @Post('refresh')
  refreshToken(@Request() req) {
    const token = this.authService.jwtService.sign({
      userId: req.user.userId,
      email: req.user.email,
      userType: req.user.userType,
    });
    return { token };
  }
}