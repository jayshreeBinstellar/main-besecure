import { Injectable } from '@nestjs/common';
import { TenantPrismaService } from '../../core/prisma/tenant-prisma.service';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { UserContextService } from '../../common/context/user-context.service';

@Injectable()
export class UsersService {
  constructor(
    private tenantPrisma: TenantPrismaService,
    private userContext: UserContextService,
  ) {}

  private splitName(fullName: string): { first: string; last: string; full: string } {
    const parts = (fullName || '').trim().split(/\s+/).filter(Boolean);
    const first = parts[0] || 'User';
    const last = parts.slice(1).join(' ') || 'Account';
    return { first, last, full: `${first} ${last}`.trim() };
  }

  async create(data: any) {
    const client = await this.tenantPrisma.getWriteClient();
    const name = this.splitName(data.name);
    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await (client as any).users.create({
      data: {
        first_name: name.first,
        last_name: name.last,
        full_name: name.full,
        login_name: data.login_name || data.email,
        user_type: data.user_type || 'END_USER',
        email: data.email,
        phone_number: data.phone_number || '0000000000',
        country_code: data.country_code || '+00',
        employee_id: data.employee_id || crypto.randomUUID(),
        city: data.city || 'NA',
        country: data.country || 'NA',
        location: data.location || 'NA',
        timezone: data.timezone || 'UTC',
        password_hash: hashedPassword,
        forgot_password_token: crypto.randomUUID(),
        status: data.status ?? true,
      },
      select: { id: true, email: true, full_name: true, user_type: true, created_at: true },
    });

    return {
      id: user.id,
      email: user.email,
      name: user.full_name,
      userType: user.user_type,
      createdAt: user.created_at,
    };
  }

  async findByEmail(email: string) {
    const client = await this.tenantPrisma.getReadClient();
    return (client as any).users.findUnique({ where: { email } });
  }

  async findAll() {
    const client = await this.tenantPrisma.getReadClient();
    const users = await (client as any).users.findMany({
      select: { id: true, email: true, full_name: true, user_type: true, created_at: true, status: true },
      orderBy: { created_at: 'desc' },
    });

    return users.map((u: any) => ({
      id: u.id,
      email: u.email,
      name: u.full_name,
      userType: u.user_type,
      createdAt: u.created_at,
      status: u.status,
    }));
  }
}
