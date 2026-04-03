import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { BaseRepository } from '../../../core/repositories/base.repository';
import { Tenant } from '../../../database/entities/tenant.entity';
import { UserContextService } from '../../../core/context/user-context.service';

@Injectable()
export class TenantRepository extends BaseRepository<Tenant> {
  constructor(dataSource: DataSource, userContext: UserContextService) {
    super(Tenant, dataSource, userContext);
  }

  async findBySubdomain(subdomain: string) {
    return this.findOne({
      where: { tenantCode: subdomain },
      select: ['id', 'tenantName', 'tenantCode', 'planName', 'status'],
    });
  }

  async findForDbResolution(subdomain: string) {
    return this.findOne({
      where: { tenantCode: subdomain },
      select: ['id', 'tenantCode', 'status'],
    });
  }

  getTenantsQueryBuilder() {
    return this.createQueryBuilder('tenant');
  }
}
