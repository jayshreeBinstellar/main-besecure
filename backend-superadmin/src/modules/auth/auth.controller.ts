import { Controller, Post, Body, UnauthorizedException, Get, UseGuards, Req, HttpCode, HttpStatus } from '@nestjs/common';
import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';
import { Request } from 'express';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { LoginDto, RefreshTokenDto, VerifyOtpDto } from './dto/auth.dto';

@ApiTags('Authentication')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login with email and password' })
  async login(@Body() body: LoginDto, @Req() req: Request) {
    const user = await this.authService.validateUser(body.email, body.password);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    if (user.is2faEnabled) {
      const otp = this.authService.requestLoginOtp({ id: user.id, email: user.email });
      return {
        requiresOtp: true,
        email: user.email,
        message: 'OTP required',
        devOtp: otp.devOtp,
      };
    }

    return this.authService.login(user, {
        ip: req.ip ?? 'unknown',
        browserInfo: req.headers['user-agent'] || 'unknown',
        location: 'N/A'
    });
  }

  @Post('verify-otp')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Verify OTP and complete login' })
  async verifyOtp(@Body() body: VerifyOtpDto, @Req() req: Request) {
    const res = this.authService.verifyLoginOtp(body.email, body.otp);

    const user = await this.authService.getUserById(res.userId);
    if (!user) throw new UnauthorizedException('Invalid user');

    return this.authService.login(user, {
        ip: req.ip ?? 'unknown',
        browserInfo: req.headers['user-agent'] || 'unknown',
        location: 'N/A'
    });
  }

  @Post('token/refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Refresh access token' })
  async refreshToken(@Body() body: RefreshTokenDto, @Req() req: Request) {
    return this.authService.refreshToken(body.refreshToken, {
        ip: req.ip ?? 'unknown',
        browserInfo: req.headers['user-agent'] || 'unknown',
        location: 'N/A'
    });
  }

  @Post('logout')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Logout and revoke session' })
  async logout(@Body() body: RefreshTokenDto) {
    return this.authService.logout(body.refreshToken);
  }

  @UseGuards(JwtAuthGuard)
  @Get('me')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current user profile' })
  async getProfile(@Req() req: any) {
    return this.authService.getUserById(req.user.id);
  }

  @UseGuards(JwtAuthGuard)
  @Post('toggle-2fa')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Toggle 2FA for current user' })
  async toggle2fa(@Body() body: { enabled: boolean }, @Req() req: any) {
    return this.authService.toggle2fa(req.user.id, body.enabled);
  }
}
