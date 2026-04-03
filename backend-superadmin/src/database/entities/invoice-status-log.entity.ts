import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { LogInvoiceStatus, StatusChangeSource } from '../enums';
import type { TenantInvoiceHistory } from './invoice.entity';
import type { User } from './user.entity';

@Entity('invoice_status_logs')
@Index(['invoiceHistoryId', 'newStatus', 'createdAt'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class InvoiceStatusLog {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'invoice_history_id', type: 'uuid', nullable: true })
  invoiceHistoryId: string;

  @Column({
    name: 'old_status',
    type: 'enum',
    enum: LogInvoiceStatus,
    enumName: 'invoice_log_status_enum',
    nullable: true,
  })
  oldStatus: LogInvoiceStatus;

  @Column({
    name: 'new_status',
    type: 'enum',
    enum: LogInvoiceStatus,
    enumName: 'invoice_log_status_enum',
  })
  newStatus: LogInvoiceStatus;

  @Column({
    name: 'change_source',
    type: 'enum',
    enum: StatusChangeSource,
    enumName: 'status_change_source_enum',
    nullable: true,
  })
  changeSource: StatusChangeSource;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid', nullable: true })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid', nullable: true })
  modifiedBy: string;

  @ManyToOne('TenantInvoiceHistory', 'invoiceStatusLog')
  @JoinColumn({ name: 'invoice_history_id' })
  invoiceHistory: Relation<TenantInvoiceHistory>;

  @ManyToOne('User', 'invoiceStatusLogCreatedBy')
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne('User', 'invoiceStatusLogModifiedBy')
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
