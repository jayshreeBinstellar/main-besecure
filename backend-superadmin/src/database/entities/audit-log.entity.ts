import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { AuditResult } from '../enums';
import type { Tenant } from './tenant.entity';

@Entity('audit_logs')
@Index(['tenantId', 'module', 'createdAt'])
@Index(['status', 'createdAt'])
@Index(['ipAddress', 'location', 'status'])
@Index(['createdBy', 'createdAt'])
export class AuditLog {
  @PrimaryGeneratedColumn('uuid', { name: 'audit_log_id' })
  auditLogId: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ name: 'actor_name', length: 255 })
  actorName: string;

  @Column({ length: 255 })
  role: string;

  @Column({ length: 255 })
  module: string;

  @Column({ name: 'target_object', length: 255 })
  targetObject: string;

  @Column({ length: 255 })
  description: string;

  @Column({ name: 'ip_address', length: 255 })
  ipAddress: string;

  @Column({ length: 255 })
  location: string;

  @Column({ length: 255, nullable: true })
  browser: string;

  @Column({ name: 'device_type', length: 255, nullable: true })
  deviceType: string;

  @Column({ length: 255, nullable: true })
  os: string;

  @Column({
    type: 'enum',
    enum: AuditResult,
    enumName: 'audit_result_enum',
    name: 'is_active',
  })
  status: AuditResult;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @ManyToOne('Tenant', 'auditLogs')
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<Tenant>;

  @ManyToOne('Tenant', 'createdAuditLogs', { nullable: true })
  @JoinColumn({ name: 'created_by' })
  createdByTenant: Relation<Tenant>;
}
