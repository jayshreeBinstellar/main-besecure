import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { CryptoService } from '../../../core/services/crypto.service';
import { User, Session } from '../../../database/entities';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SessionStatus, SessionType } from '../../../database/enums';

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

@Injectable()
export class TokenService {
  constructor(
    private readonly jwtService: JwtService,
    private readonly config: ConfigService,
    private readonly crypto: CryptoService,
    @InjectRepository(Session) private readonly sessionRepo: Repository<Session>,
  ) {}

  async generateTokenPair(user: User, roleName: string, meta: { ip: string; browserInfo: string; location: string }): Promise<TokenPair> {
    const payload = {
      sub: user.id,
      email: user.email,
      role: roleName,
      name: user.fullName,
    };

    const accessToken = await this.jwtService.signAsync(payload, {
      secret: this.config.get<string>('JWT_SECRET'),
      expiresIn: this.config.get<string>('JWT_ACCESS_EXPIRY', '1d') as any,
    });

    const refreshToken = this.crypto.generateSecureToken();
    const tokenHash = this.crypto.hashToken(refreshToken);

    // Persist refresh token in Session entity
    const session = this.sessionRepo.create({
      userId: user.id,
      tokenHash,
      sessionType: SessionType.WEB,
      ipAddress: meta.ip,
      browserInfo: meta.browserInfo,
      location: meta.location,
      status: SessionStatus.ACTIVE,
      expiresAt: new Date(Date.now() + 7 * 24 * 3600 * 1000), // 7 days
      createdBy: user.id,
    });
    await this.sessionRepo.save(session);

    return {
      accessToken,
      refreshToken,
      expiresIn: 86400, // 1 day in seconds
    };
  }

  async rotateRefreshToken(refreshToken: string, meta: { ip: string; browserInfo: string; location: string }): Promise<TokenPair & { user: User; roleName: string }> {
    if (!refreshToken) {
      throw new UnauthorizedException('Refresh token is required');
    }
    const tokenHash = this.crypto.hashToken(refreshToken);
    const session = await this.sessionRepo.findOne({
      where: { tokenHash, status: SessionStatus.ACTIVE },
      relations: ['user', 'user.role'],
    });

    if (!session || session.expiresAt < new Date()) {
      throw new UnauthorizedException('Invalid or expired refresh token');
    }

    // Revoke old session
    session.status = SessionStatus.INACTIVE;
    await this.sessionRepo.save(session);

    // Generate new pair
    const tokens = await this.generateTokenPair(session.user, session.user.role.roleName, meta);

    return {
      ...tokens,
      user: session.user,
      roleName: session.user.role.roleName,
    };
  }

  async revokeSession(refreshToken: string): Promise<void> {
    if (!refreshToken) return;
    const tokenHash = this.crypto.hashToken(refreshToken);
    await this.sessionRepo.update({ tokenHash }, { status: SessionStatus.INACTIVE });
  }
}
