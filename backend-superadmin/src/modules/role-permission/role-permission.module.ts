import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RolePermissionService } from './role-permission.service';
import { RolePermissionController } from './role-permission.controller';
import { RolePermission, Role, ModuleName } from '../../database/entities';
import { RolePermissionRepository } from './repositories/role-permission.repository';
import { CommonModule } from '../../core/common.module';
import { RoleModule } from '../role/role.module';
import { ModuleNameModule } from '../module-name/module-name.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([RolePermission, Role, ModuleName]),
    CommonModule,
    RoleModule,
    ModuleNameModule,
  ],
  controllers: [RolePermissionController],
  providers: [RolePermissionService, RolePermissionRepository],
  exports: [RolePermissionService, RolePermissionRepository],
})
export class RolePermissionModule {}
