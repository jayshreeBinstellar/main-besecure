import { Injectable, UnauthorizedException, BadRequestException, Body } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User, Session } from '../../database/entities';
import { UserStatus } from '../../database/enums';
import { TokenService, TokenPair } from './services/token.service';
import { CryptoService } from '../../core/services/crypto.service';
import { OtpCacheService } from './services/otp-cache.service';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly tokenService: TokenService,
    private readonly crypto: CryptoService,
    private readonly otpCache: OtpCacheService,
  ) {}

  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.userRepository.findOne({
        where: { email },
        relations: ['role']
    });

    if (!user) return null;
    if (user.status === UserStatus.INACTIVE) return null;
    if (!user.passwordHash) return null;

    const ok = await this.crypto.comparePassword(pass, user.passwordHash);
    if (!ok) return null;

    return user;
  }

  async login(user: User, meta: { ip: string; browserInfo: string; location: string }): Promise<any> {
    const tokens = await this.tokenService.generateTokenPair(user, user.role?.roleName || 'USER', meta);
    
    // Update last login
    await this.userRepository.update(user.id, { lastLogin: new Date() });

    return {
      ...tokens,
      user: {
        id: user.id,
        email: user.email,
        name: user.fullName,
        role: user.role?.roleName || 'USER',
      },
    };
  }

  async refreshToken(refreshToken: string, meta: { ip: string; browserInfo: string; location: string }) {
    const result = await this.tokenService.rotateRefreshToken(refreshToken, meta);
    return {
        accessToken: result.accessToken,
        refreshToken: result.refreshToken,
        expiresIn: result.expiresIn,
        user: {
            id: result.user.id,
            email: result.user.email,
            name: result.user.fullName,
            role: result.roleName,
        }
    };
  }

  async logout(refreshToken: string) {
    await this.tokenService.revokeSession(refreshToken);
    return { message: 'Logged out successfully' };
  }

  async getUserById(id: string) {
    return this.userRepository.findOne({ where: { id }, relations: ['role'] });
  }

  async toggle2fa(userId: string, enabled: boolean) {
    await this.userRepository.update(userId, { is2faEnabled: enabled });
    return { message: `2FA ${enabled ? 'enabled' : 'disabled'} successfully`, is2faEnabled: enabled };
  }

  requestLoginOtp(user: { id: string; email: string }) {
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    this.otpCache.setOtp(user.email, otp, user.id);
    return { message: 'OTP sent', devOtp: otp };
  }

  verifyLoginOtp(email: string, otp: string) {
    const userId = this.otpCache.verifyOtp(email, otp);
    return { userId };
  }
}

