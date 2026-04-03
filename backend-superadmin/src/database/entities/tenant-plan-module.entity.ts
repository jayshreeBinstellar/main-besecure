import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { PlanModuleStatus } from '../enums';
import type { Plan } from './plan.entity';
import type { User } from './user.entity';

@Entity('tenant_plan_modules')
@Index(['planId', 'name', 'status'])
@Index(['createdBy', 'createdAt'])
export class TenantPlanModule {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'plan_id', type: 'uuid', nullable: true })
  planId: string;

  @Column({ unique: true, length: 255 })
  name: string;

  @Column({ type: 'jsonb' })
  features: any;

  @Column({
    type: 'enum',
    enum: PlanModuleStatus,
    enumName: 'plan_module_status_enum',
    nullable: true,
  })
  status: PlanModuleStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid', nullable: true })
  modifiedBy: string;

  @ManyToOne('Plan', 'tenantPlanModules')
  @JoinColumn({ name: 'plan_id' })
  plan: Relation<Plan>;

  @ManyToOne('User', 'tenantPlanModulesCreatedBy')
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne('User', 'tenantPlanModulesModifiedBy', { nullable: true })
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
