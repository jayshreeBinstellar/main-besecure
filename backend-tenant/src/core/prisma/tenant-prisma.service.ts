import {
  Injectable,
  Scope,
  Inject,
  InternalServerErrorException,
} from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import axios from 'axios';
import { PrismaClient } from '@prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

type TenantDbResolution = {
  subdomain: string;
  dbUrl: string;
  // Future: add dbUrlRead for read replicas
  dbUrlRead?: string;
  status?: any;
};

// Cache prisma clients per connection string to avoid leaking connection pools.
const writeClientCache = new Map<string, PrismaClient>();
const readClientCache = new Map<string, PrismaClient>();

// Cache tenant DB resolution (subdomain -> dbUrl)
const tenantResolutionCache = new Map<string, TenantDbResolution>();

@Injectable({ scope: Scope.REQUEST })
export class TenantPrismaService {
  private prismaWrite: PrismaClient | null = null;
  private prismaRead: PrismaClient | null = null;

  constructor(@Inject(REQUEST) private readonly request: any) {}

  private getSubdomainFromHost(): string {
    const hostHeader = (this.request.get('host') || '') as string;
    const hostNoPort = hostHeader.split(':')[0] || '';
    const parts = hostNoPort.split('.').filter(Boolean);

    // Examples:
    // - acme.localhost => subdomain acme
    // - tenantA.example.com => subdomain tenantA
    const subdomain = parts.length > 1 ? parts[0] : '';

    if (!subdomain || subdomain === 'localhost' || subdomain === 'www') {
      throw new InternalServerErrorException('Invalid or missing tenant subdomain');
    }

    return subdomain;
  }

  private buildDbName(subdomain: string): string {
    return `tenant_${subdomain.replace(/[^a-zA-Z0-9]/g, '_')}`;
  }

  private buildDbUrlFromTemplate(dbName: string): string {
    const template = process.env.TENANT_DB_URL_TEMPLATE;
    if (!template) {
      throw new InternalServerErrorException('TENANT_DB_URL_TEMPLATE is not configured');
    }

    return template.replace('{dbName}', dbName);
  }

  private async resolveTenantDb(subdomain: string): Promise<TenantDbResolution> {
    const cached = tenantResolutionCache.get(subdomain);
    if (cached) return cached;

    const superAdminUrl = process.env.SUPERADMIN_URL;
    const internalKey = process.env.INTERNAL_API_KEY || '';

    // Try superadmin resolve endpoint first (scalable approach).
    if (superAdminUrl) {
      try {
        const resp = await axios.get(`${superAdminUrl}/tenants/resolve/${subdomain}`,
          {
            timeout: 1500,
            headers: internalKey ? { 'x-internal-api-key': internalKey } : undefined,
          },
        );

        if (resp.data?.dbUrl) {
          const resolution: TenantDbResolution = {
            subdomain,
            dbUrl: resp.data.dbUrl,
            // Future: dbUrlRead: resp.data.dbUrlRead,
            status: resp.data.status,
          };

          tenantResolutionCache.set(subdomain, resolution);
          return resolution;
        }
      } catch (_) {
        // Fall back to template-based DB URL for local/dev.
      }
    }

    const dbName = this.buildDbName(subdomain);
    const resolution: TenantDbResolution = {
      subdomain,
      dbUrl: this.buildDbUrlFromTemplate(dbName),
    };

    tenantResolutionCache.set(subdomain, resolution);
    return resolution;
  }

  private async getOrCreateClient(cache: Map<string, PrismaClient>, dbUrl: string): Promise<PrismaClient> {
    const cached = cache.get(dbUrl);
    if (cached) return cached;

    const pool = new Pool({ connectionString: dbUrl });
    const adapter = new PrismaPg(pool);
    const client = new PrismaClient({ adapter });

    await client.$connect();

    cache.set(dbUrl, client);
    return client;
  }

  async getWriteClient(): Promise<PrismaClient> {
    if (this.prismaWrite) return this.prismaWrite;

    const subdomain = this.getSubdomainFromHost();
    const resolution = await this.resolveTenantDb(subdomain);

    try {
      this.prismaWrite = await this.getOrCreateClient(writeClientCache, resolution.dbUrl);
      return this.prismaWrite;
    } catch (e) {
      console.error(`Failed to connect to tenant write DB for [${subdomain}]`, e);
      throw new InternalServerErrorException('Could not connect to tenant database');
    }
  }

  async getReadClient(): Promise<PrismaClient> {
    if (this.prismaRead) return this.prismaRead;

    const subdomain = this.getSubdomainFromHost();
    const resolution = await this.resolveTenantDb(subdomain);

    // If/when superadmin returns dbUrlRead, this will become a true read-replica client.
    const readUrl = resolution.dbUrlRead || resolution.dbUrl;

    try {
      this.prismaRead = await this.getOrCreateClient(readClientCache, readUrl);
      return this.prismaRead;
    } catch (e) {
      console.error(`Failed to connect to tenant read DB for [${subdomain}]`, e);
      throw new InternalServerErrorException('Could not connect to tenant database');
    }
  }

  // Backwards-compat alias
  async getClient(): Promise<PrismaClient> {
    return this.getWriteClient();
  }
}
