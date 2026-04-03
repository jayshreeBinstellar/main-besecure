import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TenantsService } from './tenants.service';
import { TenantsController } from './tenants.controller';
import { ProvisioningService } from '../../provisioning/provisioning.service';
import { InternalApiKeyGuard } from '../../core/guards/internal-api-key.guard';
import { CommonModule } from '../../core/common.module';
import { Tenant, Plan } from '../../database/entities';
import { TenantRepository } from './repositories/tenant.repository';
import { PlanRepository } from './repositories/plan.repository';

@Module({
  imports: [
    CommonModule,
    TypeOrmModule.forFeature([Tenant, Plan]),
  ],
  providers: [TenantsService, TenantRepository, PlanRepository, ProvisioningService, InternalApiKeyGuard],
  controllers: [TenantsController],
  exports: [TenantsService, TenantRepository, PlanRepository],
})
export class TenantsModule {}
