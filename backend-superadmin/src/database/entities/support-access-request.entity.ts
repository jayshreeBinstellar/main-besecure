import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { IssueCategory, ApprovalStatus, RequestStatus } from '../enums';
import type { Tenant } from './tenant.entity';
import type { User } from './user.entity';

@Entity('support_access_request')
@Index(['tenantId', 'approvalStatus', 'status'])
@Index(['tenantName', 'email'])
@Index(['accessToken'])
@Index(['issueCategory', 'requestDuration'])
@Index(['createdBy', 'createdAt'])
export class SupportAccessRequest {
  @PrimaryGeneratedColumn('uuid', { name: 'support_access_request_id' })
  supportAccessRequestId: string;

  @Column({ name: 'tenant_id', type: 'uuid', nullable: true })
  tenantId: string;

  @Column({ name: 'tenant_name', length: 255, nullable: true })
  tenantName: string;

  @Column({ length: 255 })
  email: string;

  @Column({ name: 'access_token', unique: true, length: 255 })
  accessToken: string;

  @Column({
    name: 'issue_category',
    type: 'enum',
    enum: IssueCategory,
    enumName: 'issue_category_enum',
  })
  issueCategory: IssueCategory;

  @Column({ name: 'request_summary', length: 255 })
  requestSummary: string;

  @Column({ name: 'request_duration', type: 'timestamp' })
  requestDuration: Date;

  @Column({
    name: 'approval_status',
    type: 'enum',
    enum: ApprovalStatus,
    enumName: 'approval_status_enum',
    nullable: true,
  })
  approvalStatus: ApprovalStatus;

  @Column({ name: 'approved_by', length: 255 })
  approvedBy: string;

  @Column({ name: 'approval_date', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  approvalDate: Date;

  @Column({ name: 'rejection_reason', length: 255, nullable: true })
  rejectionReason: string;

  @Column({
    type: 'enum',
    enum: RequestStatus,
    enumName: 'request_status_enum',
    nullable: true,
  })
  status: RequestStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid', nullable: true })
  createdBy: string;

  @Column({ name: 'modified_by', type: 'uuid', nullable: true })
  modifiedBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @ManyToOne('Tenant', 'supportAccessRequests')
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<Tenant>;

  @ManyToOne('Tenant', 'createdSupportAccessRequests', { nullable: true })
  @JoinColumn({ name: 'created_by' })
  createdByTenant: Relation<Tenant>;

  @ManyToOne('Tenant', 'modifiedSupportAccessRequests', { nullable: true })
  @JoinColumn({ name: 'modified_by' })
  modifiedByTenant: Relation<Tenant>;
}
