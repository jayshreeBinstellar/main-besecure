import { Injectable, NotFoundException, ConflictException, UnauthorizedException } from '@nestjs/common';
import { RoleRepository } from './repositories/role.repository';
import { CreateRoleDto, UpdateRoleDto, RoleQueryDto } from './dto/index';
import { applyQueryHelpers } from '../../core/helpers/query.helper';
import { UserContextService } from '../../core/context/user-context.service';

@Injectable()
export class RoleService {
  constructor(
    private readonly roleRepository: RoleRepository,
    private readonly userContext: UserContextService,
  ) {}

  async create(createRoleDto: CreateRoleDto) {
    const existing = await this.roleRepository.findByName(createRoleDto.roleName);

    if (existing) {
      throw new ConflictException(`Role with name ${createRoleDto.roleName} already exists`);
    }

    const userId = this.userContext.getUserId();
    if (!userId) {
      throw new UnauthorizedException('User context not found');
    }
    
    const role = this.roleRepository.createWithAudit(createRoleDto);

    return await this.roleRepository.save(role);
  }

  async findAll(query: RoleQueryDto) {
    const queryBuilder = this.roleRepository.getRolesQueryBuilder();

    // Apply filters from DTO to query object for helper
    const options = {
      ...query,
      filter: {
        status: query.status,
      },
    };

    const result = await applyQueryHelpers(queryBuilder, options, ['roleName', 'description']);

    return result;
  }

  async findOne(roleId: string) {
    const role = await this.roleRepository.findWithPermissions(roleId);

    if (!role) {
      throw new NotFoundException(`Role with ID ${roleId} not found`);
    }

    return role;
  }

  async update(roleId: string, updateRoleDto: UpdateRoleDto) {
    const role = await this.findOne(roleId);
    const userId = this.userContext.getUserId();
    if (!userId) {
      throw new UnauthorizedException('User context not found');
    }

    if (updateRoleDto.roleName && updateRoleDto.roleName !== role.roleName) {
      const existing = await this.roleRepository.findByName(updateRoleDto.roleName);
      if (existing) {
        throw new ConflictException(`Role with name ${updateRoleDto.roleName} already exists`);
      }
    }

    Object.assign(role, {
      ...updateRoleDto,
      modifiedBy: userId,
    });

    return await this.roleRepository.save(role);
  }

  async remove(roleId: string) {
    const role = await this.findOne(roleId);
    await this.roleRepository.remove(role);
    return { success: true };
  }
}
