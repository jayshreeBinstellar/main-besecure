import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RoleService } from './role.service';
import { RoleController } from './role.controller';
import { Role } from '../../database/entities/role.entity';
import { RoleRepository } from './repositories/role.repository';
import { CommonModule } from '../../core/common.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Role]),
    CommonModule,
  ],
  controllers: [RoleController],
  providers: [RoleService, RoleRepository],
  exports: [RoleService, RoleRepository],
})
export class RoleModule {}
