import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { exec } from 'child_process';
import { promisify } from 'util';
import * as path from 'path';
import { buildTenantDbUrlFromTemplate } from '../core/helpers/tenant-db.helper';

const execPromise = promisify(exec);

@Injectable()
export class ProvisioningService {
  constructor(private dataSource: DataSource) {}

  async createTenantDatabase(dbName: string) {
    try {
      // 1) Create DB
      await this.dataSource.query(`CREATE DATABASE "${dbName}"`);

      // 2) Push tenant schema into the new DB
      // NOTE: this expects sibling folder structure:
      //   backend-superadmin/..
      //   backend-tenant/prisma/schema.prisma
      const tenantPrismaSchema = path.resolve(process.cwd(), '..', 'backend-tenant', 'prisma', 'schema.prisma');
      const dbUrl = buildTenantDbUrlFromTemplate(dbName);

      const { stderr } = await execPromise(`npx prisma db push --schema="${tenantPrismaSchema}"`, {
        env: { ...process.env, DATABASE_URL: dbUrl },
      });

      if (stderr && !stderr.includes('Your database is now in sync')) {
        console.error('Migration error:', stderr);
      }

      return dbUrl;
    } catch (error) {
      console.error('Provisioning failed:', error);
      throw new InternalServerErrorException('Failed to provision tenant database');
    }
  }

  async deleteTenantDatabase(dbName: string) {
    try {
      await this.dataSource.query(`DROP DATABASE IF EXISTS "${dbName}"`);
    } catch (error) {
      console.error('Database deletion failed:', error);
    }
  }
}

