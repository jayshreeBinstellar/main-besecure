import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { User } from './user.entity';
import { PasswordHistory } from './password-history.entity';

@Entity('tenant_password_configs')
@Index(['tenantId'])
@Index(['passwordHistoryCount'])
@Index(['maxFailedAttempts'])
@Index(['lockoutDuration'])
@Index(['tenantId', 'status'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class TenantPasswordConfig {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ name: 'password_min_length', default: 8 })
  passwordMinLength: number;

  @Column({ name: 'password_expiry_days', default: 90 })
  passwordExpiryDays: number;

  @Column({ name: 'allowed_special_characters', nullable: true })
  allowedSpecialCharacters: boolean;

  @Column({ name: 'password_history_count' })
  passwordHistoryCount: number;

  @Column({ name: 'require_uppercase_letter', nullable: true })
  requireUppercaseLetter: boolean;

  @Column({ name: 'require_lowercase_letter', nullable: true })
  requireLowercaseLetter: boolean;

  @Column({ name: 'max_failed_attempts' })
  maxFailedAttempts: number;

  @Column({ name: 'require_number', nullable: true })
  requireNumber: boolean;

  @Column({ name: 'require_special_character', nullable: true })
  requireSpecialCharacter: boolean;

  @Column({ name: 'lockout_duration' })
  lockoutDuration: number;

  @Column({ name: 'block_common_password', nullable: true })
  blockCommonPassword: boolean;

  @Column({ name: 'disallow_username', nullable: true })
  disallowUsername: boolean;

  @Column({ nullable: true })
  status: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @ManyToOne(() => User, (user) => user.tenantPasswordConfigs)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<User>;

  @ManyToOne(() => User, (user) => user.createdTenantPasswordConfigs)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedTenantPasswordConfigs)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;

  @OneToMany(() => PasswordHistory, (history) => history.tenantPasswordConfig)
  passwordHistories: Relation<PasswordHistory[]>;
}
