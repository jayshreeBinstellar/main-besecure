import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { SchedulerBillingFrequency, SchedulerStatus } from '../enums';
import type { Tenant } from './tenant.entity';
import type { TenantInvoiceHistory } from './invoice.entity';
import type { Plan } from './plan.entity';
import type { EmailTemplate } from './email-template.entity';
import type { User } from './user.entity';

@Entity('invoice_scheduler_history')
@Index(['tenantId', 'status', 'nextRun'])
@Index(['invoiceHistoryId', 'frequency'])
@Index(['planId', 'startDate'])
@Index(['emailTemplateId'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class InvoiceSchedulerHistory {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ name: 'invoice_history_id', type: 'uuid' })
  invoiceHistoryId: string;

  @Column({ name: 'plan_id', type: 'uuid' })
  planId: string;

  @Column({ name: 'schedule_name', length: 255 })
  scheduleName: string;

  @Column({
    type: 'enum',
    enum: SchedulerBillingFrequency,
    enumName: 'scheduler_billing_frequency_enum',
    nullable: true,
  })
  frequency: SchedulerBillingFrequency;

  @Column({ name: 'start_date', type: 'timestamp' })
  startDate: Date;

  @Column({ name: 'end_date', type: 'timestamp', nullable: true })
  endDate: Date;

  @Column({ name: 'last_run', type: 'timestamp', nullable: true })
  lastRun: Date;

  @Column({ name: 'next_run', type: 'timestamp' })
  nextRun: Date;

  @Column({ name: 'email_template_id', type: 'uuid', nullable: true })
  emailTemplateId: string;

  @Column({
    type: 'enum',
    enum: SchedulerStatus,
    enumName: 'scheduler_status_enum',
    nullable: true,
  })
  status: SchedulerStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid', nullable: true })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at', nullable: true })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid', nullable: true })
  modifiedBy: string;

  @ManyToOne('Tenant', 'invoiceSchedulerHistory')
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<Tenant>;

  @ManyToOne('TenantInvoiceHistory', 'invoiceSchedulerHistory')
  @JoinColumn({ name: 'invoice_history_id' })
  invoiceHistory: Relation<TenantInvoiceHistory>;

  @ManyToOne('Plan', 'invoiceSchedulerHistory')
  @JoinColumn({ name: 'plan_id' })
  plan: Relation<Plan>;

  @ManyToOne('EmailTemplate', 'invoiceSchedulerHistory')
  @JoinColumn({ name: 'email_template_id' })
  emailTemplate: Relation<EmailTemplate>;

  @ManyToOne('User', 'invoiceSchedulerHistoryCreatedBy')
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne('User', 'invoiceSchedulerHistoryModifiedBy')
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
