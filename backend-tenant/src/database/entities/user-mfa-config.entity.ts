import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { MfaMethodType, MfaEnforcementLevel } from '../enums';
import { User } from './user.entity';

@Entity('user_mfa_configs')
@Index(['userId'])
@Index(['tenantId'])
@Index(['policyName'])
@Index(['methodType'])
@Index(['userId', 'tenantId', 'status'])
@Index(['tenantId', 'methodType', 'enforcementLevel'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class UserMfaConfig {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ name: 'policy_name', length: 255 })
  policyName: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    name: 'method_type',
    type: 'enum',
    enum: MfaMethodType,
    enumName: 'mfa_method_type_enum',
  })
  methodType: MfaMethodType;

  @Column({ length: 255 })
  provider: string;

  @Column({ name: 'is_method_enabled', default: true, nullable: true })
  isMethodEnabled: boolean;

  @Column({
    name: 'enforcement_level',
    type: 'enum',
    enum: MfaEnforcementLevel,
    enumName: 'mfa_enforcement_level_enum',
  })
  enforcementLevel: MfaEnforcementLevel;

  @Column({ name: 'device_trust_required', default: false, nullable: true })
  deviceTrustRequired: boolean;

  @Column({ name: 'session_timeout_minutes', default: 30, nullable: true })
  sessionTimeoutMinutes: number;

  @Column()
  status: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @ManyToOne(() => User, (user) => user.userMfaConfigs)
  @JoinColumn({ name: 'user_id' })
  user: Relation<User>;

  @ManyToOne(() => User, (user) => user.tenantUserMfaConfigs)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<User>;

  @ManyToOne(() => User, (user) => user.createdUserMfaConfigs)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedUserMfaConfigs)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
