import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import type { Tenant } from './tenant.entity';

@Entity('tenant_allowed_ips')
@Index(['tenantId', 'allowedIp', 'status'])
@Index(['createdBy', 'createdAt'])
export class TenantAllowedIp {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_id', type: 'uuid', nullable: true })
  tenantId: string;

  @Column({ name: 'allowed_ip', length: 255 })
  allowedIp: string;

  @Column({ length: 255 })
  description: string;

  @Column({ type: 'boolean', nullable: true })
  status: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid', nullable: true })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid', nullable: true })
  modifiedBy: string;

  @ManyToOne('Tenant', 'tenantAllowedIp')
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<Tenant>;

  @ManyToOne('Tenant', 'createdTenantAllowedIps', { nullable: true })
  @JoinColumn({ name: 'created_by' })
  createdByTenant: Relation<Tenant>;

  @ManyToOne('Tenant', 'modifiedTenantAllowedIps', { nullable: true })
  @JoinColumn({ name: 'modified_by' })
  modifiedByTenant: Relation<Tenant>;
}
