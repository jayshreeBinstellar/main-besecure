import { Injectable, NotFoundException, ConflictException, UnauthorizedException } from '@nestjs/common';
import { RolePermissionRepository } from './repositories/role-permission.repository';
import { RoleRepository } from '../role/repositories/role.repository';
import { ModuleNameRepository } from '../module-name/repositories/module-name.repository';
import { CreateRolePermissionDto, UpdateRolePermissionDto, RolePermissionQueryDto } from './dto/index';
import { applyQueryHelpers } from '../../core/helpers/query.helper';
import { UserContextService } from '../../core/context/user-context.service';

@Injectable()
export class RolePermissionService {
  constructor(
    private readonly permissionRepository: RolePermissionRepository,
    private readonly roleRepository: RoleRepository,
    private readonly moduleNameRepository: ModuleNameRepository,
    private readonly userContext: UserContextService,
  ) {}

  async create(createRolePermissionDto: CreateRolePermissionDto) {
    // Verify role exists
    const role = await this.roleRepository.findWithPermissions(createRolePermissionDto.roleId);
    if (!role) {
      throw new NotFoundException(`Role with ID ${createRolePermissionDto.roleId} not found`);
    }

    // Verify module exists
    const module = await this.moduleNameRepository.findById(createRolePermissionDto.moduleId);
    if (!module) {
      throw new NotFoundException(`Module with ID ${createRolePermissionDto.moduleId} not found`);
    }

    // Check for duplicate permission
    const existing = await this.permissionRepository.findByRoleAndModule(
      createRolePermissionDto.roleId,
      createRolePermissionDto.moduleId,
      createRolePermissionDto.permissionLevel,
    );
    if (existing) {
      throw new ConflictException(`Permission level ${createRolePermissionDto.permissionLevel} already assigned for role ${role.roleName} on module ${module.name}`);
    }

    const userId = this.userContext.getUserId();
    if (!userId) {
      throw new UnauthorizedException('User context not found');
    }
 
    const permission = this.permissionRepository.createWithAudit({
      ...createRolePermissionDto,
      roleName: role.roleName,
      moduleName: module.name,
    });

    return await this.permissionRepository.save(permission);
  }

  async findAll(query: RolePermissionQueryDto) {
    const queryBuilder = this.permissionRepository.getPermissionsQueryBuilder();

    const options = {
      ...query,
      filter: {
        roleId: query.roleId,
        moduleId: query.moduleId,
        moduleName: query.moduleName,
        permissionLevel: query.permissionLevel,
        status: query.status,
      },
    };

    return await applyQueryHelpers(queryBuilder, options, ['roleName', 'moduleName']);
  }

  async findOne(id: string) {
    const permission = await this.permissionRepository.findWithRelations(id);

    if (!permission) {
      throw new NotFoundException(`Permission with ID ${id} not found`);
    }

    return permission;
  }

  async update(id: string, updateRolePermissionDto: UpdateRolePermissionDto) {
    const permission = await this.findOne(id);
    const userId = this.userContext.getUserId();
    if (!userId) {
      throw new UnauthorizedException('User context not found');
    }

    // If roleId or moduleName is updated, verify they exist
    if (updateRolePermissionDto.roleId && updateRolePermissionDto.roleId !== permission.roleId) {
        const role = await this.roleRepository.findByName(updateRolePermissionDto.roleId);
        if (!role) throw new NotFoundException('Role not found');
        permission.roleName = role.roleName;
    }

    if (updateRolePermissionDto.moduleId && updateRolePermissionDto.moduleId !== permission.moduleId) {
        const module = await this.moduleNameRepository.findById(updateRolePermissionDto.moduleId);
        if (!module) throw new NotFoundException('Module not found');
        permission.moduleName = module.name;
    }

    Object.assign(permission, {
      ...updateRolePermissionDto,
      modifiedBy: userId,
    });

    return await this.permissionRepository.save(permission);
  }

  async remove(id: string) {
    const permission = await this.findOne(id);
    await this.permissionRepository.remove(permission);
    return { success: true };
  }
}
