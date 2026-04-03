import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { User } from './user.entity';
import { ClientAuditLog } from './client-audit-log.entity';
import { ClientMfaConfig } from './client-mfa-config.entity';

@Entity('client_users')
@Index(['tenantId'])
@Index(['fullName'])
@Index(['email'])
@Index(['status'])
@Index(['deletedAt'])
@Index(['tenantId', 'status'])
@Index(['email', 'status'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class ClientUser {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ name: 'first_name', length: 255 })
  firstName: string;

  @Column({ name: 'last_name', length: 255 })
  lastName: string;

  @Column({ name: 'full_name', length: 255 })
  fullName: string;

  @Column({ length: 255 })
  email: string;

  @Column({ name: 'phone_number', length: 255 })
  phoneNumber: string;

  @Column({ name: 'password_hash', length: 255 })
  passwordHash: string;

  @Column({ name: 'is_2fa_enabled', default: false, nullable: true })
  is2faEnabled: boolean;

  @Column({ default: true, nullable: true })
  status: boolean;

  @Column({ name: 'forgot_password_token', unique: true, length: 255, nullable: true })
  forgotPasswordToken: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid', nullable: true })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid', nullable: true })
  modifiedBy: string;

  @Column({ name: 'deleted_at', nullable: true })
  deletedAt: Date;

  @ManyToOne(() => User, (user) => user.clientUsersTenant)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<User>;

  @OneToMany(() => ClientAuditLog, (log) => log.clientUser)
  clientAuditLogs: Relation<ClientAuditLog[]>;

  @OneToMany(() => ClientMfaConfig, (config) => config.clientUser)
  clientMfaConfigs: Relation<ClientMfaConfig[]>;

  @ManyToOne(() => User, (user) => user.createdClientUsers)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedClientUsers)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
