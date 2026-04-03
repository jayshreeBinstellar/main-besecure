import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { User } from './user.entity';
import { ClientUser } from './client-user.entity';

@Entity('client_mfa_configs')
@Index(['userId'])
@Index(['tenantId'])
@Index(['policyName'])
@Index(['methodType'])
@Index(['status'])
@Index(['userId', 'tenantId', 'status'])
@Index(['tenantId', 'methodType'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class ClientMfaConfig {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ name: 'policy_name', length: 255 })
  policyName: string;

  @Column({ name: 'method_type' })
  methodType: string;

  @Column({ name: 'is_method_enabled', default: true, nullable: true })
  isMethodEnabled: boolean;

  @Column({ name: 'enforcement_level' })
  enforcementLevel: string;

  @Column({ name: 'device_trust_required', default: false, nullable: true })
  deviceTrustRequired: boolean;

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

  @ManyToOne(() => ClientUser, (user) => user.clientMfaConfigs)
  @JoinColumn({ name: 'user_id' })
  clientUser: Relation<ClientUser>;

  @ManyToOne(() => User, (user) => user.clientMfaConfigsAsTenant)
  @JoinColumn({ name: 'tenant_id' })
  tenantUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.createdClientMfaConfigs)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedClientMfaConfigs)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
