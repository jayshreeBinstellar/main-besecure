import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { Frequency } from '../enums';
import { User } from './user.entity';

@Entity('report_scheduler')
@Index(['userId'])
@Index(['tenantId'])
@Index(['dateRange'])
@Index(['frequency'])
@Index(['nextRun'])
@Index(['status'])
@Index(['tenantId', 'status', 'nextRun'])
@Index(['userId', 'frequency'])
@Index(['emailTemplateId', 'status'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class ReportScheduler {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ type: 'jsonb', nullable: true })
  filters: any;

  @Column({ name: 'date_range' })
  dateRange: Date;

  @Column({
    type: 'enum',
    enum: Frequency,
    enumName: 'frequency_enum',
  })
  frequency: Frequency;

  @Column({ name: 'schedule_time' })
  scheduleTime: Date;

  @Column({ name: 'email_template_id', type: 'uuid' })
  emailTemplateId: string;

  @Column({ name: 'last_run', nullable: true })
  lastRun: Date;

  @Column({ name: 'next_run', nullable: true })
  nextRun: Date;

  @Column()
  status: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid', nullable: true })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid', nullable: true })
  modifiedBy: string;

  @ManyToOne(() => User, (user) => user.reportSchedulers)
  @JoinColumn({ name: 'user_id' })
  user: Relation<User>;

  @ManyToOne(() => User, (user) => user.tenantReportSchedulers)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<User>;

  @ManyToOne(() => User, (user) => user.createdReportSchedulers)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedReportSchedulers)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
