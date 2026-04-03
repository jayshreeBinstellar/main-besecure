import { Injectable, ConflictException, UnauthorizedException } from '@nestjs/common';
import { ProvisioningService } from '../../provisioning/provisioning.service';
import { Pool } from 'pg';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { buildTenantDbName, buildTenantDbUrlFromTemplate } from '../../core/helpers/tenant-db.helper';
import { UserContextService } from '../../core/context/user-context.service';
import { TenantStatus } from '../../database/enums';
import { applyQueryHelpers } from '../../core/helpers/query.helper';
import { ExportService } from '../../core/services/export.service';
import { TenantRepository } from './repositories/tenant.repository';
import { PlanRepository } from './repositories/plan.repository';

@Injectable()
export class TenantsService {
  constructor(
    private readonly tenantRepository: TenantRepository,
    private readonly planRepository: PlanRepository,
    private provisioning: ProvisioningService,
    private userContext: UserContextService,
    private exportService: ExportService,
  ) { }

  private splitName(fullName: string): { first: string; last: string; full: string } {
    const parts = (fullName || '').trim().split(/\s+/).filter(Boolean);
    const first = parts[0] || 'Admin';
    const last = parts.slice(1).join(' ') || 'User';
    return { first, last, full: `${first} ${last}`.trim() };
  }

  async createTenant(data: {
    name: string;
    subdomain: string;
    adminEmail?: string;
    adminName?: string;
    adminPassword?: string;
  }, actorId?: string) {
    const tenantCode = data.subdomain;

    // Check if subdomain already exists
    const existing = await this.tenantRepository.findBySubdomain(tenantCode);
    if (existing) {
      throw new ConflictException(`Subdomain ${tenantCode} is already taken`);
    }

    // 1. Provision the tenant database (creates DB and runs migrations)
    const dbName = buildTenantDbName(tenantCode);
    const dbUrl = await this.provisioning.createTenantDatabase(dbName);

    // 2. Create tenant record in master DB
    if (!actorId) {
      const contextId = this.userContext.getUserId();
      if (!contextId) {
        throw new UnauthorizedException('User context not found');
      }
      actorId = contextId;
    }
    const adminName = this.splitName(data.adminName || 'Admin User');

    const passwordHash = data.adminPassword ? await bcrypt.hash(data.adminPassword, 10) : await bcrypt.hash('ChangeMe123!', 10);

    const tenant = this.tenantRepository.createWithAudit({
      tenantName: data.name,
      tenantCode: tenantCode,
      firstName: adminName.first,
      lastName: adminName.last,
      fullName: adminName.full,
      billingAddress: 'NA',
      phoneNumber: '0000000000',
      email: data.adminEmail || `${tenantCode}@example.com`,
      passwordHash: passwordHash,
      originCountry: 'NA',
      allowedCountries: [],
      status: TenantStatus.ACTIVE,
    });

    await this.tenantRepository.save(tenant);

    // 3. Seed initial admin user in the new Tenant DB if provided
    if (data.adminEmail && data.adminPassword) {
      await this.seedInitialUser(dbUrl, {
        email: data.adminEmail,
        name: data.adminName || 'Admin',
        password: data.adminPassword,
      });
    }

    return {
      id: tenant.id,
      name: tenant.tenantName,
      subdomain: tenant.tenantCode,
      status: tenant.status,
    };
  }

  private async seedInitialUser(dbUrl: string, user: { email: string; name: string; password: string }) {
    const pool = new Pool({ connectionString: dbUrl });

    try {
      const name = this.splitName(user.name);
      const hashedPassword = await bcrypt.hash(user.password, 10);

      const id = crypto.randomUUID();
      const employeeId = crypto.randomUUID();
      const forgotToken = crypto.randomUUID();

      await pool.query(
        'INSERT INTO "users" (id, first_name, last_name, full_name, user_type, email, phone_number, country_code, employee_id, city, country, location, password_hash, forgot_password_token, status, created_at, modified_at)\n' +
        'VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,NOW(),NOW())',
        [
          id,
          name.first,
          name.last,
          name.full,
          'ADMIN',
          user.email,
          '0000000000',
          '+00',
          employeeId,
          'NA',
          'NA',
          'NA',
          hashedPassword,
          forgotToken,
          true,
        ],
      );
    } catch (error) {
      console.error('Failed to seed initial tenant admin user:', error);
    } finally {
      await pool.end();
    }
  }

  async findAll(options: any) {
    const queryBuilder = this.tenantRepository.getTenantsQueryBuilder();
    
    const result = await applyQueryHelpers(queryBuilder, options, ['tenantName', 'tenantCode', 'email']);

    return {
      items: result.items.map((t) => ({
        id: t.id,
        name: t.tenantName,
        subdomain: t.tenantCode,
        status: t.status,
        plan: t.planName,
        subscriptionStatus: null,
        planExpiry: null,
      })),
      meta: result.meta,
    };
  }

  async findBySubdomain(subdomain: string) {
    const tenant = await this.tenantRepository.findBySubdomain(subdomain);

    if (!tenant) return null;

    return {
      id: tenant.id,
      name: tenant.tenantName,
      subdomain: tenant.tenantCode,
      plan: tenant.planName,
      subscriptionStatus: null,
      planExpiry: null,
      status: tenant.status,
    };
  }

  async resolveTenantDb(subdomain: string) {
    const tenant = await this.tenantRepository.findForDbResolution(subdomain);

    if (!tenant) return null;

    const dbName = buildTenantDbName(tenant.tenantCode || '');
    const dbUrl = buildTenantDbUrlFromTemplate(dbName);

    return {
      id: tenant.id,
      subdomain: tenant.tenantCode,
      dbName,
      dbUrl,
      status: tenant.status,
    };
  }

  async updateTenant(
    id: string,
    data: Partial<{ name: string; plan: any; subscriptionStatus: any; status: any }>,
  ) {
    await this.tenantRepository.update(id, {
      tenantName: data.name ?? undefined,
      status: data.status ?? undefined,
    });

    const updated = await this.tenantRepository.findOne({ where: { id } });
    if (!updated) return null;

    return {
      id: updated.id,
      name: updated.tenantName,
      subdomain: updated.tenantCode,
      status: updated.status,
    };
  }

  async deleteTenant(id: string) {
    const tenant = await this.tenantRepository.findOne({ where: { id } });
    if (!tenant) return null;

    const dbName = buildTenantDbName(tenant.tenantCode || '');
    await this.provisioning.deleteTenantDatabase(dbName);

    await this.tenantRepository.delete(id);
    return { id };
  }

  async exportExcel(query: any) {
    const result = await this.findAll({ ...query, page: 1, limit: 10000 });
    return this.exportService.generateExcel({
      title: 'Tenants Export',
      columns: [
        { key: 'name', header: 'Tenant Name', width: 30 },
        { key: 'subdomain', header: 'Subdomain', width: 20 },
        { key: 'status', header: 'Status', width: 15 },
        { key: 'plan', header: 'Plan', width: 15 },
      ],
      data: result.items as any[],
    });
  }

  async exportPdf(query: any) {
    const result = await this.findAll({ ...query, page: 1, limit: 10000 });
    return this.exportService.generatePdf({
      title: 'Tenants Export',
      columns: [
        { key: 'name', header: 'Tenant Name' },
        { key: 'subdomain', header: 'Subdomain' },
        { key: 'status', header: 'Status' },
        { key: 'plan', header: 'Plan' },
      ],
      data: result.items as any[],
    });
  }
}




