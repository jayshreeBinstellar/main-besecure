import { Injectable, NotFoundException, ConflictException, UnauthorizedException } from '@nestjs/common';
import { ModuleNameRepository } from './repositories/module-name.repository';
import { CreateModuleNameDto, UpdateModuleNameDto, ModuleNameQueryDto } from './dto/index';
import { applyQueryHelpers } from '../../core/helpers/query.helper';
import { UserContextService } from '../../core/context/user-context.service';

@Injectable()
export class ModuleNameService {
  constructor(
    private readonly moduleNameRepository: ModuleNameRepository,
    private readonly userContext: UserContextService,
  ) {}

  async create(createModuleNameDto: CreateModuleNameDto) {
    const existing = await this.moduleNameRepository.findByName(createModuleNameDto.name);

    if (existing) {
      throw new ConflictException(`Module with name ${createModuleNameDto.name} already exists`);
    }

    const userId = this.userContext.getUserId();
    if (!userId) {
      throw new UnauthorizedException('User context not found');
    }
  
    const moduleName = this.moduleNameRepository.createWithAudit(createModuleNameDto);

    return await this.moduleNameRepository.save(moduleName);
  }

  async findAll(query: ModuleNameQueryDto) {
    const queryBuilder = this.moduleNameRepository.getModulesQueryBuilder();

    const options = {
      ...query,
      filter: {
        status: query.status,
      },
    };

    return await applyQueryHelpers(queryBuilder, options, ['name']);
  }

  async findOne(id: string) {
    const moduleName = await this.moduleNameRepository.findById(id);

    if (!moduleName) {
      throw new NotFoundException(`Module with ID ${id} not found`);
    }

    return moduleName;
  }

  async update(id: string, updateModuleNameDto: UpdateModuleNameDto) {
    const moduleName = await this.findOne(id);
    const userId = this.userContext.getUserId();
    if (!userId) {
      throw new UnauthorizedException('User context not found');
    }

    if (updateModuleNameDto.name && updateModuleNameDto.name !== moduleName.name) {
      const existing = await this.moduleNameRepository.findByName(updateModuleNameDto.name);
      if (existing) {
        throw new ConflictException(`Module with name ${updateModuleNameDto.name} already exists`);
      }
    }

    Object.assign(moduleName, {
      ...updateModuleNameDto,
      modifiedBy: userId,
    });

    return await this.moduleNameRepository.save(moduleName);
  }

  async remove(id: string) {
    const moduleName = await this.findOne(id);
    await this.moduleNameRepository.remove(moduleName);
    return { success: true };
  }
}
