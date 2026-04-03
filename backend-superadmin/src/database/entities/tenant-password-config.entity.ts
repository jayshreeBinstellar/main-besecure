import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, OneToOne, type Relation } from 'typeorm';
import type { Tenant } from './tenant.entity';

@Entity('tenant_password_configs')
@Index(['tenantId', 'status'])
@Index(['passwordHistoryCount', 'maxFailedAttempts'])
@Index(['lockoutDuration'])
@Index(['createdBy', 'createdAt'])
export class TenantPasswordConfig {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_id', type: 'uuid', unique: true, nullable: true })
  tenantId: string;

  @Column({ name: 'password_min_length', type: 'integer', default: 8 })
  passwordMinLength: number;

  @Column({ name: 'password_expiry_days', type: 'integer', default: 90 })
  passwordExpiryDays: number;

  @Column({ name: 'require_special_character', type: 'boolean', nullable: true })
  requireSpecialCharacter: boolean;

  @Column({ name: 'password_history_count', type: 'integer' })
  passwordHistoryCount: number;

  @Column({ name: 'require_uppercase_letter', type: 'boolean', nullable: true })
  requireUppercaseLetter: boolean;

  @Column({ name: 'require_lowercase_letter', type: 'boolean', nullable: true })
  requireLowercaseLetter: boolean;

  @Column({ name: 'max_failed_attempts', type: 'integer' })
  maxFailedAttempts: number;

  @Column({ name: 'require_number', type: 'boolean', nullable: true })
  requireNumber: boolean;

  @Column({ name: 'allowed_special_characters', length: 255, nullable: true })
  allowedSpecialCharacters: string;

  @Column({ name: 'lockout_duration', type: 'integer', default: 30 })
  lockoutDuration: number;

  @Column({ name: 'block_common_password', type: 'boolean', nullable: true })
  blockCommonPassword: boolean;

  @Column({ name: 'disallow_username', type: 'boolean', nullable: true })
  disallowUsername: boolean;

  @Column({ type: 'boolean', nullable: true })
  status: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid', nullable: true })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid', nullable: true })
  modifiedBy: string;

  @OneToOne('Tenant', 'tenantPasswordConfig')
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<Tenant>;

  @ManyToOne('Tenant', 'createdTenantPasswordConfigs', { nullable: true })
  @JoinColumn({ name: 'created_by' })
  createdByTenant: Relation<Tenant>;

  @ManyToOne('Tenant', 'modifiedTenantPasswordConfigs', { nullable: true })
  @JoinColumn({ name: 'modified_by' })
  modifiedByTenant: Relation<Tenant>;
}
