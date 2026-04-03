import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { PlanType, PlanBillingFrequency, Currency, PlanStatus } from '../enums';
import type { Tenant } from './tenant.entity';
import type { TenantPlanModule } from './tenant-plan-module.entity';
import type { TenantSubscriptionHistory } from './tenant-subscription-history.entity';
import type { InvoiceSchedulerHistory } from './invoice-scheduler-history.entity';

@Entity('plans')
@Index(['planName', 'status'])
@Index(['userLimit', 'billingFrequency'])
@Index(['allowedCountries'])
@Index(['createdBy', 'createdAt'])
export class Plan {
  @PrimaryGeneratedColumn('uuid', { name: 'plan_id' })
  planId: string;

  @Column({ name: 'plan_name', unique: true, length: 255 })
  planName: string;

  @Column({
    name: 'plan_type',
    type: 'enum',
    enum: PlanType,
    enumName: 'plan_type_enum',
    nullable: true,
  })
  planType: PlanType;

  @Column({ name: 'user_limit', type: 'integer' })
  userLimit: number;

  @Column({ type: 'jsonb' })
  features: any;

  @Column({
    name: 'billing_frequency',
    type: 'enum',
    enum: PlanBillingFrequency,
    enumName: 'plan_billing_frequency_enum',
    nullable: true,
  })
  billingFrequency: PlanBillingFrequency;

  @Column({ name: 'allowed_countries', type: 'jsonb' })
  allowedCountries: any;

  @Column({
    type: 'enum',
    enum: Currency,
    enumName: 'plan_currency_enum',
    nullable: true,
  })
  currency: Currency;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({
    type: 'enum',
    enum: PlanStatus,
    enumName: 'plan_status_enum',
    nullable: true,
  })
  status: PlanStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid', nullable: true })
  modifiedBy: string;

  @ManyToOne('Tenant', 'plansCreatedBy')
  @JoinColumn({ name: 'created_by' })
  createdByTenant: Relation<Tenant>;

  @ManyToOne('Tenant', 'plansModifiedBy', { nullable: true })
  @JoinColumn({ name: 'modified_by' })
  modifiedByTenant: Relation<Tenant>;

  @OneToMany('Tenant', 'plan')
  tenants: Relation<Tenant[]>;

  @OneToMany('Tenant', 'planByName')
  tenantsByName: Relation<Tenant[]>;

  @OneToMany('TenantPlanModule', 'plan')
  tenantPlanModules: Relation<TenantPlanModule[]>;

  @OneToMany('TenantSubscriptionHistory', 'plan')
  tenantSubscriptionsHistory: Relation<TenantSubscriptionHistory[]>;

  @OneToMany('InvoiceSchedulerHistory', 'plan')
  invoiceSchedulerHistory: Relation<InvoiceSchedulerHistory[]>;
}
