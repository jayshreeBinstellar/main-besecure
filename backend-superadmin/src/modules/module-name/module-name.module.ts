import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ModuleNameService } from './module-name.service';
import { ModuleNameController } from './module-name.controller';
import { ModuleName } from '../../database/entities/module-name.entity';
import { ModuleNameRepository } from './repositories/module-name.repository';
import { CommonModule } from '../../core/common.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([ModuleName]),
    CommonModule,
  ],
  controllers: [ModuleNameController],
  providers: [ModuleNameService, ModuleNameRepository],
  exports: [ModuleNameService, ModuleNameRepository],
})
export class ModuleNameModule {}
