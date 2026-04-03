import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Index, OneToMany, type Relation } from 'typeorm';
import { SubscriptionBillingFrequency, SubscriptionStatus } from '../enums';
import type { Tenant } from './tenant.entity';
import type { Plan } from './plan.entity';
import type { User } from './user.entity';
import type { TenantInvoiceHistory } from './invoice.entity';
import type { Payment } from './payment.entity';

@Entity('tenant_subscriptions_history')
@Index(['tenantId', 'status', 'nextPaymentDate'])
@Index(['planId', 'billingFrequency'])
@Index(['createdBy', 'createdAt'])
export class TenantSubscriptionHistory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ name: 'plan_id', type: 'uuid' })
  planId: string;

  @CreateDateColumn({ name: 'subscribed_on' })
  subscribedOn: Date;

  @Column({
    name: 'billing_frequency',
    type: 'enum',
    enum: SubscriptionBillingFrequency,
    enumName: 'subscription_billing_frequency_enum',
    nullable: true,
  })
  billingFrequency: SubscriptionBillingFrequency;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({ name: 'next_payment_date', type: 'timestamp' })
  nextPaymentDate: Date;

  @Column({ name: 'cancelled_at', type: 'timestamp', nullable: true })
  cancelledAt: Date;

  @Column({ name: 'is_latest', type: 'boolean', nullable: true })
  isLatest: boolean;

  @Column({
    type: 'enum',
    enum: SubscriptionStatus,
    enumName: 'subscription_status_enum',
    nullable: true,
  })
  status: SubscriptionStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @ManyToOne('Tenant', 'tenantSubscriptionsHistory')
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<Tenant>;

  @ManyToOne('Plan', 'tenantSubscriptionsHistory')
  @JoinColumn({ name: 'plan_id' })
  plan: Relation<Plan>;

  @ManyToOne('User', 'tenantSubscriptionsHistoryCreatedBy')
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @OneToMany('TenantInvoiceHistory', 'subscriptionHistory')
  invoices: Relation<TenantInvoiceHistory[]>;

  @OneToMany('Payment', 'subscription')
  payments: Relation<Payment[]>;
}
