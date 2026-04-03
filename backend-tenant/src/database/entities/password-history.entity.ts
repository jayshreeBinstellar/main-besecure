import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { User } from './user.entity';
import { TenantPasswordConfig } from './tenant-password-config.entity';

@Entity('password_history')
@Index(['userId'])
@Index(['tenantPasswordConfigId'])
@Index(['userId', 'createdAt'])
@Index(['tenantPasswordConfigId', 'userId', 'status'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class PasswordHistory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_password_config_id', type: 'uuid', nullable: true })
  tenantPasswordConfigId: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'password_hash', length: 255 })
  passwordHash: string;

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

  @ManyToOne(() => User, (user) => user.passwordHistories)
  @JoinColumn({ name: 'user_id' })
  user: Relation<User>;

  @ManyToOne('TenantPasswordConfig', 'passwordHistories')
  @JoinColumn({ name: 'tenant_password_config_id' })
  tenantPasswordConfig: Relation<TenantPasswordConfig>;

  @ManyToOne(() => User, (user) => user.passwordHistoryCreated)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.passwordHistoryModified)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
