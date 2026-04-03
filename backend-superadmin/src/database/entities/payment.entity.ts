import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { PaymentGateway, PaymentMethod, PaymentStatus } from '../enums';
import type { Tenant } from './tenant.entity';
import type { TenantInvoiceHistory } from './invoice.entity';
import type { TenantSubscriptionHistory } from './tenant-subscription-history.entity';
import type { User } from './user.entity';

@Entity('payments')
@Index(['tenantId', 'status', 'processedAt'])
@Index(['invoiceNumber', 'subscriptionId'])
@Index(['paymentGateway', 'paymentMethodType'])
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ name: 'invoice_number', type: 'uuid' })
  invoiceNumber: string;

  @Column({ name: 'subscription_id', type: 'uuid' })
  subscriptionId: string;

  @Column({
    name: 'payment_gateway',
    type: 'enum',
    enum: PaymentGateway,
    enumName: 'payment_gateway_enum',
    nullable: true,
  })
  paymentGateway: PaymentGateway;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({
    name: 'payment_method_type',
    type: 'enum',
    enum: PaymentMethod,
    enumName: 'payment_method_enum',
    nullable: true,
  })
  paymentMethodType: PaymentMethod;

  @Column({ type: 'jsonb', nullable: true })
  metadata: any;

  @Column({ name: 'processed_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  processedAt: Date;

  @Column({
    type: 'enum',
    enum: PaymentStatus,
    enumName: 'payment_status_enum',
    nullable: true,
  })
  status: PaymentStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid', nullable: true })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid', nullable: true })
  modifiedBy: string;

  @ManyToOne('Tenant', 'payments')
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<Tenant>;

  @ManyToOne('TenantInvoiceHistory', 'payments')
  @JoinColumn({ name: 'invoice_number' })
  invoice: Relation<TenantInvoiceHistory>;

  @ManyToOne('TenantSubscriptionHistory', 'payments')
  @JoinColumn({ name: 'subscription_id' })
  subscription: Relation<TenantSubscriptionHistory>;

  @ManyToOne('User', 'paymentsCreatedBy')
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne('User', 'paymentsModifiedBy')
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
