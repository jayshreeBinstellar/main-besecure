import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { User } from './user.entity';

@Entity('account_lockout_history')
@Index(['userId'])
@Index(['tenantId'])
@Index(['failedAttemptCount'])
@Index(['lockedAt'])
@Index(['status'])
@Index(['userId', 'status', 'lockedAt'])
@Index(['tenantId', 'status'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class AccountLockoutHistory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ name: 'failed_attempt_count' })
  failedAttemptCount: number;

  @Column({ name: 'last_failed_at', nullable: true })
  lastFailedAt: Date;

  @Column({ name: 'lockout_duration', nullable: true })
  lockoutDuration: number;

  @Column({ name: 'locked_at', nullable: true })
  lockedAt: Date;

  @Column({ name: 'unlock_at', nullable: true })
  unlockAt: Date;

  @Column({ name: 'lockout_reason', nullable: true })
  lockoutReason: string;

  @Column({ name: 'metadata', type: 'jsonb', nullable: true })
  metadata: any;

  @Column({ default: true, nullable: true })
  status: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @ManyToOne(() => User, (user) => user.accountLockoutHistories)
  @JoinColumn({ name: 'user_id' })
  user: Relation<User>;

  @ManyToOne(() => User, (user) => user.tenantLockoutHistories)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<User>;

  @ManyToOne(() => User, (user) => user.createdLockoutHistories)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedLockoutHistories)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
