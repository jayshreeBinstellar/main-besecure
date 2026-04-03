import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, JoinColumn, Index, type Relation } from 'typeorm';
import { UserStatus } from '../enums';
import type { Role } from './role.entity';
import type { RolePermission } from './role-permission.entity';
import type { Session } from './session.entity';
import type { Tenant } from './tenant.entity';
import type { ModuleName } from './module-name.entity';
import type { TenantPlanModule } from './tenant-plan-module.entity';
import type { Widget } from './widget.entity';
import type { TenantSubscriptionHistory } from './tenant-subscription-history.entity';
import type { TenantInvoiceHistory } from './invoice.entity';
import type { Payment } from './payment.entity';
import type { SupportAccessRequest } from './support-access-request.entity';
import type { DbChangeLog } from './db-change-log.entity';
import type { EmailTemplate } from './email-template.entity';
import type { InvoiceSchedulerHistory } from './invoice-scheduler-history.entity';
import type { InvoiceStatusLog } from './invoice-status-log.entity';
import type { AuditLog } from './audit-log.entity';
// Removed SupportTicket import

@Entity('users')
@Index(['fullName', 'email'])
@Index(['roleId', 'status'])
@Index(['rolePermissionId'])
@Index(['status', 'lastLogin'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'first_name', length: 255 })
  firstName: string;

  @Column({ name: 'last_name', length: 255 })
  lastName: string;

  @Column({ name: 'full_name', length: 255 })
  fullName: string;

  @Column({ name: 'role_id', type: 'uuid' })
  roleId: string;

  @Column({ name: 'role_permission_id', type: 'uuid' })
  rolePermissionId: string;

  @Column({ unique: true, length: 255 })
  email: string;

  @Column({ length: 255 })
  city: string;

  @Column({ length: 255 })
  country: string;

  @Column({ length: 64, nullable: true, default: 'UTC' })
  timezone: string;

  @Column({ name: 'phone_number', length: 255 })
  phoneNumber: string;

  @Column({ name: 'password_hash', length: 255, nullable: true })
  passwordHash: string;

  @Column({ name: 'is_2fa_enabled', type: 'boolean', nullable: true })
  is2faEnabled: boolean;

  @Column({
    type: 'enum',
    enum: UserStatus,
    enumName: 'user_status_enum',
    nullable: true,
  })
  status: UserStatus;

  @Column({ name: 'last_login', type: 'timestamp', nullable: true })
  lastLogin: Date;

  @Column({ name: 'reset_password_token', length: 255, nullable: true })
  resetPasswordToken: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid', nullable: true })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid', nullable: true })
  modifiedBy: string;

  @ManyToOne('Role', 'users')
  @JoinColumn({ name: 'role_id' })
  role: Relation<Role>;

  @ManyToOne('RolePermission', 'users')
  @JoinColumn({ name: 'role_permission_id' })
  rolePermission: Relation<RolePermission>;

  @ManyToOne('User', 'createdUsers', { nullable: true })
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne('User', 'modifiedUsers', { nullable: true })
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;

  @OneToMany('User', 'createdByUser')
  createdUsers: Relation<User[]>;

  @OneToMany('User', 'modifiedByUser')
  modifiedUsers: Relation<User[]>;

  @OneToMany('Session', 'user')
  sessions: Relation<Session[]>;

  @OneToMany('Session', 'createdByUser')
  sessionsCreatedBy: Relation<Session[]>;

  @OneToMany('Tenant', 'createdByUser')
  tenantsCreatedBy: Relation<Tenant[]>;

  @OneToMany('Tenant', 'modifiedByUser')
  tenantsModifiedBy: Relation<Tenant[]>;

  @OneToMany('Role', 'createdByUser')
  rolesCreatedBy: Relation<Role[]>;

  @OneToMany('Role', 'modifiedByUser')
  rolesModifiedBy: Relation<Role[]>;

  @OneToMany('RolePermission', 'createdByUser')
  rolePermissionsCreatedBy: Relation<RolePermission[]>;

  @OneToMany('RolePermission', 'modifiedByUser')
  rolePermissionsModifiedBy: Relation<RolePermission[]>;

  @OneToMany('ModuleName', 'createdByUser')
  moduleNamesCreatedBy: Relation<ModuleName[]>;

  @OneToMany('ModuleName', 'modifiedByUser')
  moduleNamesModifiedBy: Relation<ModuleName[]>;

  @OneToMany('TenantPlanModule', 'createdByUser')
  tenantPlanModulesCreatedBy: Relation<TenantPlanModule[]>;

  @OneToMany('TenantPlanModule', 'modifiedByUser')
  tenantPlanModulesModifiedBy: Relation<TenantPlanModule[]>;

  @OneToMany('Widget', 'createdByUser')
  widgetsCreatedBy: Relation<Widget[]>;

  @OneToMany('Widget', 'modifiedByUser')
  widgetsModifiedBy: Relation<Widget[]>;

  @OneToMany('TenantSubscriptionHistory', 'createdByUser')
  tenantSubscriptionsHistoryCreatedBy: Relation<TenantSubscriptionHistory[]>;

  @OneToMany('TenantInvoiceHistory', 'createdBy')
  tenantInvoicesHistoryCreatedBy: Relation<TenantInvoiceHistory[]>;

  @OneToMany('TenantInvoiceHistory', 'modifiedBy')
  tenantInvoicesHistoryModifiedBy: Relation<TenantInvoiceHistory[]>;

  @OneToMany('Payment', 'createdByUser')
  paymentsCreatedBy: Relation<Payment[]>;

  @OneToMany('Payment', 'modifiedByUser')
  paymentsModifiedBy: Relation<Payment[]>;

  @OneToMany('SupportAccessRequest', 'modifiedByUser')
  supportAccessRequestsModifiedAt: Relation<SupportAccessRequest[]>;

  @OneToMany('DbChangeLog', 'executedByUser')
  dbChangeLogsExecutedBy: Relation<DbChangeLog[]>;

  @OneToMany('EmailTemplate', 'createdByUser')
  emailTemplatesCreatedBy: Relation<EmailTemplate[]>;

  @OneToMany('EmailTemplate', 'modifiedByUser')
  emailTemplatesModifiedBy: Relation<EmailTemplate[]>;

  @OneToMany('InvoiceSchedulerHistory', 'createdByUser')
  invoiceSchedulerHistoryCreatedBy: Relation<InvoiceSchedulerHistory[]>;

  @OneToMany('InvoiceSchedulerHistory', 'modifiedByUser')
  invoiceSchedulerHistoryModifiedBy: Relation<InvoiceSchedulerHistory[]>;

  @OneToMany('InvoiceStatusLog', 'createdByUser')
  invoiceStatusLogCreatedBy: Relation<InvoiceStatusLog[]>;

  @OneToMany('InvoiceStatusLog', 'modifiedByUser')
  invoiceStatusLogModifiedBy: Relation<InvoiceStatusLog[]>;
}
