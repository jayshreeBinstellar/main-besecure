import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { BaseRepository } from '../../../core/repositories/base.repository';
import { Role } from '../../../database/entities/role.entity';
import { UserContextService } from '../../../core/context/user-context.service';

@Injectable()
export class RoleRepository extends BaseRepository<Role> {
  constructor(dataSource: DataSource, userContext: UserContextService) {
    super(Role, dataSource, userContext);
  }

  /**
   * Find a role by its unique name.
   */
  async findByName(roleName: string): Promise<Role | null> {
    return this.findOne({ where: { roleName } });
  }

  /**
   * Find a role by its ID with assigned permissions.
   */
  async findWithPermissions(roleId: string): Promise<Role | null> {
    return this.findOne({
      where: { roleId },
      relations: ['rolePermissions'],
    });
  }

  /**
   * Create a standard query builder for roles.
   */
  getRolesQueryBuilder() {
    return this.createQueryBuilder('role');
  }
}
