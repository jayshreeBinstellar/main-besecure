import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { PolicyStatus } from '../enums';
import { User } from './user.entity';

@Entity('policies')
@Index(['userId'])
@Index(['tenantId'])
@Index(['name'])
@Index(['type'])
@Index(['status'])
@Index(['tenantId', 'status'])
@Index(['userId', 'type', 'status'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class Policy {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ length: 255 })
  name: string;

  @Column()
  type: string;

  @Column({
    type: 'enum',
    enum: PolicyStatus,
    enumName: 'policy_status_enum',
  })
  status: PolicyStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @ManyToOne(() => User, (user) => user.policies)
  @JoinColumn({ name: 'user_id' })
  user: Relation<User>;

  @ManyToOne(() => User, (user) => user.tenantPolicies)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<User>;

  @ManyToOne(() => User, (user) => user.createdPolicies)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedPolicies)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
