import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, JoinColumn, Index, type Relation } from 'typeorm';
import { InvoiceType, InvoiceStatus, CurrentPlan, InvoiceBillingFrequency } from '../enums';
import type { Tenant } from './tenant.entity';
import type { TenantSubscriptionHistory } from './tenant-subscription-history.entity';
import type { Payment } from './payment.entity';
import type { InvoiceSchedulerHistory } from './invoice-scheduler-history.entity';
import type { InvoiceStatusLog } from './invoice-status-log.entity';

@Entity('tenant_invoices_history')
@Index(['tenantId', 'status', 'generatedDate'])
@Index(['tenantName', 'invoiceCode'])
@Index(['subscriptionHistoryId'])
@Index(['totalAmount', 'taxableAmount', 'gstAmount'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class TenantInvoiceHistory {
  @PrimaryGeneratedColumn('uuid', { name: 'invoice_number' })
  invoiceNumber: string;

  @Column({ name: 'tenant_id', type: 'uuid', unique: true })
  tenantId: string;

  @Column({ name: 'tenant_name', length: 255 })
  tenantName: string;

  @Column({ name: 'invoice_code', length: 255 })
  invoiceCode: string;

  @Column({
    name: 'invoice_type',
    type: 'enum',
    enum: InvoiceType,
    enumName: 'invoice_type_enum',
    nullable: true,
  })
  invoiceType: InvoiceType;

  @Column({ name: 'subscription_history_id', type: 'uuid', nullable: true })
  subscriptionHistoryId: string;

  @Column({
    name: 'current_plan',
    type: 'enum',
    enum: CurrentPlan,
    enumName: 'current_plan_enum',
    nullable: true,
  })
  currentPlan: CurrentPlan;

  @Column({
    name: 'billing_frequency',
    type: 'enum',
    enum: InvoiceBillingFrequency,
    enumName: 'invoice_billing_frequency_enum',
    nullable: true,
  })
  billingFrequency: InvoiceBillingFrequency;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @CreateDateColumn({ name: 'generated_date' })
  generatedDate: Date;

  @Column({ name: 'last_payment_date', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  lastPaymentDate: Date;

  @Column({ name: 'invoice_paid_date', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  invoicePaidDate: Date;

  @Column({ name: 'start_date', type: 'timestamp' })
  startDate: Date;

  @Column({ name: 'end_date', type: 'timestamp' })
  endDate: Date;

  @Column({ name: 'total_amount', type: 'decimal', precision: 10, scale: 2 })
  totalAmount: number;

  @Column({ name: 'taxable_amount', type: 'decimal', precision: 10, scale: 2 })
  taxableAmount: number;

  @Column({ name: 'gst_amount', type: 'decimal', precision: 10, scale: 2 })
  gstAmount: number;

  @Column({ name: 'net_amount', type: 'decimal', precision: 10, scale: 2 })
  netAmount: number;

  @Column({ name: 'discount_amount', type: 'decimal', precision: 10, scale: 2, nullable: true })
  discountAmount: number;

  @Column({
    type: 'enum',
    enum: InvoiceStatus,
    enumName: 'invoice_status_enum',
    nullable: true,
  })
  status: InvoiceStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid', nullable: true })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid', nullable: true })
  modifiedBy: string;

  @ManyToOne('Tenant', 'tenantInvoicesHistory')
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<Tenant>;

  @ManyToOne('TenantSubscriptionHistory', 'invoices', { nullable: true })
  @JoinColumn({ name: 'subscription_history_id' })
  subscriptionHistory: Relation<TenantSubscriptionHistory>;

  @OneToMany('Payment', 'invoice')
  payments: Relation<Payment[]>;

  @OneToMany('InvoiceSchedulerHistory', 'invoiceHistory')
  invoiceSchedulerHistory: Relation<InvoiceSchedulerHistory[]>;

  @OneToMany('InvoiceStatusLog', 'invoiceHistory')
  invoiceStatusLog: Relation<InvoiceStatusLog[]>;
}
