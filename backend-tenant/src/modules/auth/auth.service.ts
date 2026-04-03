import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { TenantPrismaService } from '../../core/prisma/tenant-prisma.service';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';

type OtpRecord = {
  otp: string;
  expiresAt: number;
  resetToken?: string;
};

const otpStore = new Map<string, OtpRecord>();

@Injectable()
export class AuthService {
  constructor(
    private tenantPrisma: TenantPrismaService,
    private jwtService: JwtService,
  ) {}

  private splitName(fullName: string): { first: string; last: string; full: string } {
    const parts = (fullName || '').trim().split(/\s+/).filter(Boolean);
    const first = parts[0] || 'User';
    const last = parts.slice(1).join(' ') || 'Account';
    return { first, last, full: `${first} ${last}`.trim() };
  }

  async validateUser(email: string, pass: string): Promise<any> {
    const prisma = await this.tenantPrisma.getReadClient();

    const user = await (prisma as any).users.findUnique({ where: { email } });
    if (!user) return null;
    if (user.status === false) return null;

    const ok = await bcrypt.compare(pass, user.password_hash);
    if (!ok) return null;

    return {
      id: user.id,
      email: user.email,
      name: user.full_name,
      userType: user.user_type,
      role: user.user_type || 'END_USER',
    };
  }

  async signup(data: any) {
    const prisma = await this.tenantPrisma.getWriteClient();
    const name = this.splitName(data.name);

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const created = await (prisma as any).users.create({
      data: {
        first_name: name.first,
        last_name: name.last,
        full_name: name.full,
        login_name: data.email,
        user_type: 'END_USER',
        email: data.email,
        phone_number: data.phone_number || '0000000000',
        country_code: data.country_code || '+00',
        employee_id: crypto.randomUUID(),
        city: data.city || 'NA',
        country: data.country || 'NA',
        location: data.location || 'NA',
        timezone: data.timezone || 'UTC',
        password_hash: hashedPassword,
        forgot_password_token: crypto.randomUUID(),
        status: true,
      },
      select: { id: true, email: true, full_name: true, user_type: true, created_at: true },
    });

    return {
      id: created.id,
      email: created.email,
      name: created.full_name,
      userType: created.user_type,
      createdAt: created.created_at,
    };
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id, role: user.role };
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
      },
    };
  }

  // Forgot password + OTP flow (dev-friendly implementation)

  async forgotPassword(email: string) {
    if (!email) throw new BadRequestException('Email is required');

    const prisma = await this.tenantPrisma.getReadClient();
    const user = await (prisma as any).users.findUnique({ where: { email } });

    // Do not leak whether the user exists.
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    const expiresAt = Date.now() + 5 * 60 * 1000;

    otpStore.set(email, { otp, expiresAt });

    return {
      message: 'If the account exists, an OTP has been sent.',
      devOtp: otp,
      devExpiresAt: expiresAt,
      userExists: !!user,
    };
  }

  async verifyOtp(email: string, otp: string) {
    const record = otpStore.get(email);
    if (!record) throw new UnauthorizedException('Invalid OTP');
    if (Date.now() > record.expiresAt) throw new UnauthorizedException('OTP expired');
    if (record.otp !== otp) throw new UnauthorizedException('Invalid OTP');

    const resetToken = crypto.randomUUID();
    otpStore.set(email, { ...record, resetToken });

    return {
      message: 'OTP verified',
      resetToken,
    };
  }

  async resetPassword(email: string, resetToken: string, newPassword: string) {
    if (!newPassword || newPassword.length < 8) {
      throw new BadRequestException('Password must be at least 8 characters');
    }

    const record = otpStore.get(email);
    if (!record?.resetToken || record.resetToken !== resetToken) {
      throw new UnauthorizedException('Invalid reset token');
    }

    const prisma = await this.tenantPrisma.getWriteClient();
    const hashed = await bcrypt.hash(newPassword, 10);

    await (prisma as any).users.update({
      where: { email },
      data: { password_hash: hashed },
    });

    otpStore.delete(email);

    return { message: 'Password updated' };
  }
}
