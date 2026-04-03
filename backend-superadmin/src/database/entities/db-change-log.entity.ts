import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { EventType, ChangeLevel, ExecutedByType, ExecutionStatus } from '../enums';
import type { Tenant } from './tenant.entity';
import type { User } from './user.entity';

@Entity('db_change_logs')
@Index(['tenantId', 'eventType', 'affectedTable'])
@Index(['changeLevel', 'executionStatus', 'createdTimestamp'])
@Index(['executedById', 'executedByType'])
@Index(['transactionId'])
export class DbChangeLog {
  @PrimaryGeneratedColumn('uuid', { name: 'change_log_id' })
  changeLogId: string;

  @Column({ name: 'tenant_id', type: 'uuid', nullable: true })
  tenantId: string;

  @Column({
    name: 'event_type',
    type: 'enum',
    enum: EventType,
    enumName: 'event_type_enum',
  })
  eventType: EventType;

  @Column({
    name: 'change_level',
    type: 'enum',
    enum: ChangeLevel,
    enumName: 'change_level_enum',
  })
  changeLevel: ChangeLevel;

  @Column({ name: 'affected_table', length: 255 })
  affectedTable: string;

  @Column({ name: 'record_identifier', length: 255, nullable: true })
  recordIdentifier: string;

  @Column({ name: 'previous_data', type: 'jsonb', nullable: true })
  previousData: any;

  @Column({ name: 'current_data', type: 'jsonb', nullable: true })
  currentData: any;

  @Column({ name: 'changed_columns', type: 'jsonb', nullable: true })
  changedColumns: any;

  @Column({ name: 'executed_by_id', type: 'uuid', nullable: true })
  executedById: string;

  @Column({
    name: 'executed_by_type',
    type: 'enum',
    enum: ExecutedByType,
    enumName: 'executed_by_type_enum',
  })
  executedByType: ExecutedByType;

  @Column({ name: 'request_source', length: 255, nullable: true })
  requestSource: string;

  @Column({ name: 'transaction_id', length: 255, nullable: true })
  transactionId: string;

  @Column({
    name: 'execution_status',
    type: 'enum',
    enum: ExecutionStatus,
    enumName: 'execution_status_enum',
  })
  executionStatus: ExecutionStatus;

  @Column({ name: 'failure_details', length: 255, nullable: true })
  failureDetails: string;

  @Column({ name: 'execution_time_ms', type: 'integer', nullable: true })
  executionTimeMs: number;

  @CreateDateColumn({ name: 'created_timestamp' })
  createdTimestamp: Date;

  @ManyToOne('Tenant', 'dbChangeLogs')
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<Tenant>;

  @ManyToOne('User', 'dbChangeLogsExecutedBy')
  @JoinColumn({ name: 'executed_by_id' })
  executedByUser: Relation<User>;
}
