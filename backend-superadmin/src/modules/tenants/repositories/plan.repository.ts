import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { BaseRepository } from '../../../core/repositories/base.repository';
import { Plan } from '../../../database/entities/plan.entity';
import { UserContextService } from '../../../core/context/user-context.service';

@Injectable()
export class PlanRepository extends BaseRepository<Plan> {
  constructor(dataSource: DataSource, userContext: UserContextService) {
    super(Plan, dataSource, userContext);
  }
}
