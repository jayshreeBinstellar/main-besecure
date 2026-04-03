import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { BaseRepository } from '../../../core/repositories/base.repository';
import { ModuleName } from '../../../database/entities/module-name.entity';
import { UserContextService } from '../../../core/context/user-context.service';

@Injectable()
export class ModuleNameRepository extends BaseRepository<ModuleName> {
  constructor(dataSource: DataSource, userContext: UserContextService) {
    super(ModuleName, dataSource, userContext);
  }

  async findByName(name: string): Promise<ModuleName | null> {
    return this.findOne({ where: { name } });
  }

  async findById(id: string): Promise<ModuleName | null> {
    return this.findOne({ where: { id } });
  }

  getModulesQueryBuilder() {
    return this.createQueryBuilder('module');
  }
}
