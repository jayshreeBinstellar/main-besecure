import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { BaseRepository } from '../../../core/repositories/base.repository';
import { RolePermission } from '../../../database/entities/role-permission.entity';
import { UserContextService } from '../../../core/context/user-context.service';
import { PermissionLevel } from '../../../database/enums';

@Injectable()
export class RolePermissionRepository extends BaseRepository<RolePermission> {
  constructor(dataSource: DataSource, userContext: UserContextService) {
    super(RolePermission, dataSource, userContext);
  }

  async findByRoleAndModule(roleId: string, moduleId: string, permissionLevel: PermissionLevel): Promise<RolePermission | null> {
    return this.findOne({
      where: {
        roleId,
        moduleId,
        permissionLevel,
      },
    });
  }

  async findWithRelations(id: string): Promise<RolePermission | null> {
    return this.findOne({
      where: { id },
      relations: ['role', 'module'],
    });
  }

  getPermissionsQueryBuilder() {
    return this.createQueryBuilder('permission');
  }
}
