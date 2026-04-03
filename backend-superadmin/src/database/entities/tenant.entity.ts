import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, OneToMany, OneToOne, type Relation } from 'typeorm';
import { TenantStatus } from '../enums';
import type { User } from './user.entity';
import type { Plan } from './plan.entity';
import type { AdditionalContactDetail } from './additional-contact-detail.entity';
import type { TenantPasswordConfig } from './tenant-password-config.entity';
import type { TenantGeneralConfig } from './tenant-general-config.entity';
import type { TenantAllowedIp } from './tenant-allowed-ip.entity';
import type { TenantSmtpDetail } from './tenant-smtp-detail.entity';
import type { TenantSubscriptionHistory } from './tenant-subscription-history.entity';
import type { Payment } from './payment.entity';
import type { SupportAccessRequest } from './support-access-request.entity';
import type { AuditLog } from './audit-log.entity';
import type { DbChangeLog } from './db-change-log.entity';
import type { InvoiceSchedulerHistory } from './invoice-scheduler-history.entity';
import type { Notification } from './notification.entity';
import type { TenantInvoiceHistory } from './invoice.entity';

@Entity('tenants')
@Index(['tenantName', 'status'])
@Index(['fullName', 'email'])
@Index(['tenantCode'])
@Index(['planId', 'status'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
@Index(['deletedAt'])
export class Tenant {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_name', length: 255 })
  tenantName: string;

  @Column({ name: 'first_name', length: 255 })
  firstName: string;

  @Column({ name: 'last_name', length: 255 })
  lastName: string;

  @Column({ name: 'full_name', length: 255 })
  fullName: string;

  @Column({ type: 'date', nullable: true })
  dob: Date;

  @Column({ name: 'tenant_code', unique: true, length: 255, nullable: true })
  tenantCode: string;

  @Column({ name: 'billing_address', length: 255 })
  billingAddress: string;

  @Column({ name: 'phone_number', length: 255 })
  phoneNumber: string;

  @Column({ name: 'plan_id', type: 'uuid', nullable: true })
  planId: string;

  @Column({ name: 'plan_name', length: 255, nullable: true })
  planName: string;

  @Column({ length: 255 })
  email: string;

  @Column({ name: 'password_hash', length: 255 })
  passwordHash: string;

  @Column({ length: 255, nullable: true, default: 'UTC' })
  timezone: string;

  @Column({ length: 255, nullable: true, default: 'en' })
  locale: string;

  @Column({ name: 'origin_country', length: 255 })
  originCountry: string;

  @Column({ name: 'allowed_countries', type: 'jsonb' })
  allowedCountries: any;

  @Column({
    type: 'enum',
    enum: TenantStatus,
    enumName: 'tenant_status_enum',
    name: 'is_active',
    nullable: true,
  })
  status: TenantStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @Column({ name: 'deleted_at', type: 'timestamp', nullable: true })
  deletedAt: Date;

  @ManyToOne('User', 'tenantsCreatedBy')
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne('User', 'tenantsModifiedBy')
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;

  @ManyToOne('Plan', 'tenants', { nullable: true })
  @JoinColumn({ name: 'plan_id' })
  plan: Relation<Plan>;

  @ManyToOne('Plan', 'tenantsByName', { nullable: true })
  @JoinColumn({ name: 'plan_name', referencedColumnName: 'planName' })
  planByName: Relation<Plan>;

  @OneToMany('AdditionalContactDetail', 'tenant')
  additionalContactDetails: Relation<AdditionalContactDetail[]>;

  @OneToOne('TenantPasswordConfig', 'tenant')
  tenantPasswordConfig: Relation<TenantPasswordConfig>;

  @OneToOne('TenantGeneralConfig', 'tenant')
  tenantGeneralConfig: Relation<TenantGeneralConfig>;

  @OneToMany('TenantAllowedIp', 'tenant')
  tenantAllowedIp: Relation<TenantAllowedIp[]>;

  @OneToOne('TenantSmtpDetail', 'tenant')
  tenantSmtpDetails: Relation<TenantSmtpDetail>;

  @OneToMany('Plan', 'createdByTenant')
  plansCreatedBy: Relation<Plan[]>;

  @OneToMany('Plan', 'modifiedByTenant')
  plansModifiedBy: Relation<Plan[]>;

  @OneToMany('TenantSubscriptionHistory', 'tenant')
  tenantSubscriptionsHistory: Relation<TenantSubscriptionHistory[]>;

  @OneToMany('TenantInvoiceHistory', 'tenant')
  tenantInvoicesHistory: Relation<TenantInvoiceHistory[]>;

  @OneToMany('Payment', 'tenant')
  payments: Relation<Payment[]>;

  @OneToMany('SupportAccessRequest', 'tenant')
  supportAccessRequests: Relation<SupportAccessRequest[]>;

  @OneToMany('AuditLog', 'tenant')
  auditLogs: Relation<AuditLog[]>;

  @OneToMany('DbChangeLog', 'tenant')
  dbChangeLogs: Relation<DbChangeLog[]>;

  @OneToMany('InvoiceSchedulerHistory', 'tenant')
  invoiceSchedulerHistory: Relation<InvoiceSchedulerHistory[]>;

  @OneToMany('Notification', 'tenant')
  notifications: Relation<Notification[]>;

  @OneToMany('AdditionalContactDetail', 'createdByTenant')
  createdAdditionalContactDetails: Relation<AdditionalContactDetail[]>;

  @OneToMany('AdditionalContactDetail', 'modifiedByTenant')
  modifiedAdditionalContactDetails: Relation<AdditionalContactDetail[]>;

  @OneToMany('TenantPasswordConfig', 'createdByTenant')
  createdTenantPasswordConfigs: Relation<TenantPasswordConfig[]>;

  @OneToMany('TenantPasswordConfig', 'modifiedByTenant')
  modifiedTenantPasswordConfigs: Relation<TenantPasswordConfig[]>;

  @OneToMany('TenantGeneralConfig', 'createdByTenant')
  createdTenantGeneralConfigs: Relation<TenantGeneralConfig[]>;

  @OneToMany('TenantGeneralConfig', 'modifiedByTenant')
  modifiedTenantGeneralConfigs: Relation<TenantGeneralConfig[]>;

  @OneToMany('TenantAllowedIp', 'createdByTenant')
  createdTenantAllowedIps: Relation<TenantAllowedIp[]>;

  @OneToMany('TenantAllowedIp', 'modifiedByTenant')
  modifiedTenantAllowedIps: Relation<TenantAllowedIp[]>;

  @OneToMany('TenantSmtpDetail', 'createdByTenant')
  createdTenantSmtpDetails: Relation<TenantSmtpDetail[]>;

  @OneToMany('TenantSmtpDetail', 'modifiedByTenant')
  modifiedTenantSmtpDetails: Relation<TenantSmtpDetail[]>;

  @OneToMany('SupportAccessRequest', 'createdByTenant')
  createdSupportAccessRequests: Relation<SupportAccessRequest[]>;

  @OneToMany('AuditLog', 'createdByTenant')
  createdAuditLogs: Relation<AuditLog[]>;
}
