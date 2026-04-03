import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { UserType, UserStatus } from '../enums';
import { Session } from './session.entity';
import { PasswordHistory } from './password-history.entity';
import { UserGroupMapping } from './user-group-mapping.entity';
import { UserMfaConfig } from './user-mfa-config.entity';
import { Application } from './application.entity';
import { AuditLog } from './audit-log.entity';
import { HelpAndSupport } from './help-and-support.entity';
import { Notification } from './notification.entity';
import { ReportScheduler } from './report-scheduler.entity';
import { Domain } from './domain.entity';
import { Policy } from './policy.entity';
import { AccountLockoutHistory } from './account-lockout-history.entity';
import { SecurityAlert } from './security-alert.entity';
import { DirectoryIntegration } from './directory-integration.entity';
import { ClientAuditLog } from './client-audit-log.entity';
import { TenantPasswordConfig } from './tenant-password-config.entity';
import { TenantGeneralConfig } from './tenant-general-config.entity';
import { Department } from './department.entity';
import { Group } from './group.entity';
import { Role } from './role.entity';
import { ApplicationWhitelistIp } from './application-whitelist-ip.entity';
import { EmailTemplate } from './email-template.entity';
import { ClientUser } from './client-user.entity';
import { DomainGrpDptAppMapping } from './domain-grp-dpt-app-mapping.entity';
import { ClientMfaConfig } from './client-mfa-config.entity';
import { GroupApplicationMapping } from './group-application-mapping.entity';

@Entity('users')
@Index(['fullName'])
@Index(['email'])
@Index(['loginName'])
@Index(['status'])
@Index(['lastLogin'])
@Index(['createdAt'])
@Index(['createdBy'])
@Index(['modifiedBy'])
@Index('IDX_users_status_last_login', ['status', 'lastLogin'])
@Index('IDX_users_email_status', ['email', 'status'])
@Index('IDX_users_created_by_at', ['createdBy', 'createdAt'])
@Index('IDX_users_user_type_status', ['userType', 'status'])
@Index('IDX_users_role_status', ['roleId', 'status'])
@Index('IDX_users_group_status', ['groupId', 'status'])
@Index('IDX_users_department_status', ['departmentId', 'status'])
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'first_name', length: 255 })
  firstName: string;

  @Column({ name: 'last_name', length: 255 })
  lastName: string;

  @Column({ name: 'full_name', length: 255 })
  fullName: string;

  @Column({ name: 'login_name', unique: true, length: 255, nullable: true })
  loginName: string;

  @Column({
    name: 'user_type',
    type: 'enum',
    enum: UserType,
    enumName: 'user_type_enum',
    nullable: true,
  })
  userType: UserType;

  @Column({ unique: true, length: 255 })
  email: string;

  @Column({ name: 'phone_number', length: 255 })
  phoneNumber: string;

  @Column({ name: 'country_code', length: 255 })
  countryCode: string;

  @Column({ type: 'date', nullable: true })
  dob: Date;

  @Column({ name: 'employee_id', type: 'uuid' })
  employeeId: string;

  @Column({ name: 'department_id', type: 'uuid', nullable: true })
  departmentId: string;

  @Column({ name: 'group_id', type: 'uuid', nullable: true })
  groupId: string;

  @Column({ name: 'role_id', type: 'uuid', nullable: true })
  roleId: string;

  @Column({ length: 255 })
  city: string;

  @Column({ length: 255 })
  country: string;

  @Column({ length: 255 })
  location: string;

  @Column({ length: 255, default: 'UTC', nullable: true })
  timezone: string;

  @Column({ name: 'password_hash', length: 255 })
  passwordHash: string;

  @Column({ name: 'is_2fa_enabled', default: false, nullable: true })
  is2faEnabled: boolean;

  @Column({
    type: 'enum',
    enum: UserStatus,
    enumName: 'user_status_enum',
    default: UserStatus.ACTIVE,
    nullable: true,
  })
  status: UserStatus;

  @Column({ name: 'last_login', nullable: true })
  lastLogin: Date;

  @Column({ name: 'forgot_password_token', unique: true, length: 255 })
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

  // Relations
  @ManyToOne(() => User, (user) => user.usersICreated)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.usersIModified)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;

  @OneToMany(() => User, (user) => user.createdByUser)
  usersICreated: Relation<User[]>;

  @OneToMany(() => User, (user) => user.modifiedByUser)
  usersIModified: Relation<User[]>;

  @ManyToOne('Department', 'usersInDepartment', { nullable: true })
  @JoinColumn({ name: 'department_id' })
  department: Relation<Department>;

  @ManyToOne('Group', 'usersInGroup', { nullable: true })
  @JoinColumn({ name: 'group_id' })
  group: Relation<Group>;

  @ManyToOne('Role', 'usersInRole', { nullable: true })
  @JoinColumn({ name: 'role_id' })
  role: Relation<Role>;

  @OneToMany('Department', 'user')
  departments: Relation<Department[]>;

  @OneToMany('Department', 'tenant')
  tenantDepartments: Relation<Department[]>;

  @OneToMany('Session', 'user')
  sessions: Relation<Session[]>;

  @OneToMany('Session', 'createdByUser')
  sessionsCreated: Relation<Session[]>;

  @OneToMany('PasswordHistory', 'user')
  passwordHistories: Relation<PasswordHistory[]>;

  @OneToMany('PasswordHistory', 'createdByUser')
  passwordHistoryCreated: Relation<PasswordHistory[]>;

  @OneToMany('PasswordHistory', 'modifiedByUser')
  passwordHistoryModified: Relation<PasswordHistory[]>;

  @OneToMany('UserGroupMapping', 'user')
  userGroupMappings: Relation<UserGroupMapping[]>;

  @OneToMany('UserGroupMapping', 'createdByUser')
  createdUserGroupMappings: Relation<UserGroupMapping[]>;

  @OneToMany('UserGroupMapping', 'modifiedByUser')
  modifiedUserGroupMappings: Relation<UserGroupMapping[]>;

  @OneToMany('UserMfaConfig', 'user')
  userMfaConfigs: Relation<UserMfaConfig[]>;

  @OneToMany('UserMfaConfig', 'tenant')
  tenantUserMfaConfigs: Relation<UserMfaConfig[]>;

  @OneToMany('UserMfaConfig', 'createdByUser')
  createdUserMfaConfigs: Relation<UserMfaConfig[]>;

  @OneToMany('UserMfaConfig', 'modifiedByUser')
  modifiedUserMfaConfigs: Relation<UserMfaConfig[]>;

  @OneToMany('Application', 'user')
  applications: Relation<Application[]>;

  @OneToMany('Application', 'tenant')
  tenantApplications: Relation<Application[]>;

  @OneToMany('Application', 'createdByUser')
  createdApplications: Relation<Application[]>;

  @OneToMany('Application', 'modifiedByUser')
  modifiedApplications: Relation<Application[]>;

  @OneToMany('GroupApplicationMapping', 'createdByUser')
  createdGroupAppMappings: Relation<GroupApplicationMapping[]>;

  @OneToMany('GroupApplicationMapping', 'modifiedByUser')
  modifiedGroupAppMappings: Relation<GroupApplicationMapping[]>;

  @OneToMany('AuditLog', 'user')
  auditLogs: Relation<AuditLog[]>;

  @OneToMany('AuditLog', 'createdByUser')
  createdAuditLogs: Relation<AuditLog[]>;

  @OneToMany('HelpAndSupport', 'requesterUser')
  helpAndSupportTickets: Relation<HelpAndSupport[]>;

  @OneToMany('Notification', 'user')
  notificationsSent: Relation<Notification[]>;

  @OneToMany('Notification', 'tenant')
  notificationTenants: Relation<Notification[]>;

  @OneToMany('ReportScheduler', 'user')
  reportSchedulers: Relation<ReportScheduler[]>;

  @OneToMany('ReportScheduler', 'tenant')
  tenantReportSchedulers: Relation<ReportScheduler[]>;

  @OneToMany('ReportScheduler', 'createdByUser')
  createdReportSchedulers: Relation<ReportScheduler[]>;

  @OneToMany('ReportScheduler', 'modifiedByUser')
  modifiedReportSchedulers: Relation<ReportScheduler[]>;

  @OneToMany('Domain', 'user')
  domains: Relation<Domain[]>;

  @OneToMany('Domain', 'tenant')
  tenantDomains: Relation<Domain[]>;

  @OneToMany('Domain', 'createdByUser')
  createdDomains: Relation<Domain[]>;

  @OneToMany('Domain', 'modifiedByUser')
  modifiedDomains: Relation<Domain[]>;

  @OneToMany('Policy', 'user')
  policies: Relation<Policy[]>;

  @OneToMany('Policy', 'tenant')
  tenantPolicies: Relation<Policy[]>;

  @OneToMany('Policy', 'createdByUser')
  createdPolicies: Relation<Policy[]>;

  @OneToMany('Policy', 'modifiedByUser')
  modifiedPolicies: Relation<Policy[]>;

  @OneToMany('AccountLockoutHistory', 'user')
  accountLockoutHistories: Relation<AccountLockoutHistory[]>;

  @OneToMany('AccountLockoutHistory', 'tenant')
  tenantLockoutHistories: Relation<AccountLockoutHistory[]>;

  @OneToMany('AccountLockoutHistory', 'createdByUser')
  createdLockoutHistories: Relation<AccountLockoutHistory[]>;

  @OneToMany('AccountLockoutHistory', 'modifiedByUser')
  modifiedLockoutHistories: Relation<AccountLockoutHistory[]>;

  @OneToMany('SecurityAlert', 'user')
  securityAlerts: Relation<SecurityAlert[]>;

  @OneToMany('SecurityAlert', 'tenant')
  tenantSecurityAlerts: Relation<SecurityAlert[]>;

  @OneToMany('SecurityAlert', 'createdByUser')
  createdSecurityAlerts: Relation<SecurityAlert[]>;

  @OneToMany('SecurityAlert', 'modifiedByUser')
  modifiedSecurityAlerts: Relation<SecurityAlert[]>;

  @OneToMany('DirectoryIntegration', 'user')
  directoryIntegrations: Relation<DirectoryIntegration[]>;

  @OneToMany('DirectoryIntegration', 'tenant')
  tenantDirectoryIntegrations: Relation<DirectoryIntegration[]>;

  @OneToMany('DirectoryIntegration', 'createdByUser')
  createdDirectoryIntegrations: Relation<DirectoryIntegration[]>;

  @OneToMany('DirectoryIntegration', 'modifiedByUser')
  modifiedDirectoryIntegrations: Relation<DirectoryIntegration[]>;

  @OneToMany('TenantPasswordConfig', 'tenant')
  tenantPasswordConfigs: Relation<TenantPasswordConfig[]>;

  @OneToMany('TenantPasswordConfig', 'createdByUser')
  createdTenantPasswordConfigs: Relation<TenantPasswordConfig[]>;

  @OneToMany('TenantPasswordConfig', 'modifiedByUser')
  modifiedTenantPasswordConfigs: Relation<TenantPasswordConfig[]>;

  @OneToMany('TenantGeneralConfig', 'tenant')
  tenantGeneralConfigs: Relation<TenantGeneralConfig[]>;

  @OneToMany('TenantGeneralConfig', 'createdByUser')
  createdTenantGeneralConfigs: Relation<TenantGeneralConfig[]>;

  @OneToMany('TenantGeneralConfig', 'modifiedByUser')
  modifiedTenantGeneralConfigs: Relation<TenantGeneralConfig[]>;

  @OneToMany('ApplicationWhitelistIp', 'tenant')
  tenantWhitelistIps: Relation<ApplicationWhitelistIp[]>;

  @OneToMany('ApplicationWhitelistIp', 'createdByUser')
  createdAppWhitelistIps: Relation<ApplicationWhitelistIp[]>;

  @OneToMany('ApplicationWhitelistIp', 'modifiedByUser')
  modifiedAppWhitelistIps: Relation<ApplicationWhitelistIp[]>;

  @OneToMany('EmailTemplate', 'tenant')
  tenantEmailTemplates: Relation<EmailTemplate[]>;

  @OneToMany('EmailTemplate', 'createdByUser')
  createdEmailTemplates: Relation<EmailTemplate[]>;

  @OneToMany('EmailTemplate', 'modifiedByUser')
  modifiedEmailTemplates: Relation<EmailTemplate[]>;

  @OneToMany('DomainGrpDptAppMapping', 'assignedByUser')
  assignedByDomainMapping: Relation<DomainGrpDptAppMapping[]>;

  @OneToMany('DomainGrpDptAppMapping', 'createdByUser')
  createdDomainMappings: Relation<DomainGrpDptAppMapping[]>;

  @OneToMany('DomainGrpDptAppMapping', 'modifiedByUser')
  modifiedDomainMappings: Relation<DomainGrpDptAppMapping[]>;

  @OneToMany('ClientUser', 'tenant')
  clientUsersTenant: Relation<ClientUser[]>;

  @OneToMany('ClientUser', 'createdByUser')
  createdClientUsers: Relation<ClientUser[]>;

  @OneToMany('ClientUser', 'modifiedByUser')
  modifiedClientUsers: Relation<ClientUser[]>;

  @OneToMany('ClientMfaConfig', 'tenantUser')
  clientMfaConfigsAsTenant: Relation<ClientMfaConfig[]>;

  @OneToMany('ClientMfaConfig', 'createdByUser')
  createdClientMfaConfigs: Relation<ClientMfaConfig[]>;

  @OneToMany('ClientMfaConfig', 'modifiedByUser')
  modifiedClientMfaConfigs: Relation<ClientMfaConfig[]>;

  @OneToMany('ClientAuditLog', 'createdByUser')
  clientAuditLogsCreatedBy: Relation<ClientAuditLog[]>;

  @OneToMany('RoleType', 'createdByUser')
  createdRoleTypes: Relation<any[]>;

  @OneToMany('RoleType', 'modifiedByUser')
  modifiedRoleTypes: Relation<any[]>;

  @OneToMany('Role', 'createdByUser')
  createdRoles: Relation<Role[]>;

  @OneToMany('Role', 'modifiedByUser')
  modifiedRoles: Relation<Role[]>;

  @OneToMany('RolePermission', 'createdByUser')
  createdRolePermissions: Relation<any[]>;

  @OneToMany('RolePermission', 'modifiedByUser')
  modifiedRolePermissions: Relation<any[]>;

  @OneToMany('ModuleName', 'createdByUser')
  createdModuleNames: Relation<any[]>;

  @OneToMany('ModuleName', 'modifiedByUser')
  modifiedModuleNames: Relation<any[]>;

  @OneToMany('GroupType', 'createdByUser')
  createdGroupTypes: Relation<any[]>;

  @OneToMany('GroupType', 'modifiedByUser')
  modifiedGroupTypes: Relation<any[]>;

  @OneToMany('Group', 'createdByUser')
  createdGroups: Relation<Group[]>;

  @OneToMany('Group', 'modifiedByUser')
  modifiedGroups: Relation<Group[]>;

  @OneToMany('Department', 'createdByUser')
  createdDepartments: Relation<Department[]>;

  @OneToMany('Department', 'modifiedByUser')
  modifiedDepartments: Relation<Department[]>;
}
