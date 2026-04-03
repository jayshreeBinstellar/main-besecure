import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, OneToOne, type Relation } from 'typeorm';
import { EncryptionType } from '../enums';
import type { Tenant } from './tenant.entity';

@Entity('tenant_smtp_details')
@Index(['tenantId', 'host', 'status'])
@Index(['emailRateLimit'])
@Index(['createdBy', 'createdAt'])
export class TenantSmtpDetail {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_id', type: 'uuid', unique: true, nullable: true })
  tenantId: string;

  @Column({ length: 255 })
  host: string;

  @Column({ type: 'integer' })
  port: number;

  @Column({ length: 255, nullable: true })
  provider: string;

  @Column({ length: 255 })
  password: string;

  @Column({
    name: 'encryption_type',
    type: 'enum',
    enum: EncryptionType,
    enumName: 'tenant_smtp_details_encryption_type_enum',
    nullable: true,
  })
  encryptionType: EncryptionType;

  @Column({ length: 255 })
  username: string;

  @Column({ name: 'from_email_address', length: 255 })
  fromEmailAddress: string;

  @Column({ name: 'from_display_name', length: 255 })
  fromDisplayName: string;

  @Column({ name: 'email_rate_limit', type: 'integer' })
  emailRateLimit: number;

  @Column({ name: 'allowed_email_domain', length: 255 })
  allowedEmailDomain: string;

  @Column({ length: 255, nullable: true })
  notes: string;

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

  @OneToOne('Tenant', 'tenantSmtpDetails')
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<Tenant>;

  @ManyToOne('Tenant', 'createdTenantSmtpDetails', { nullable: true })
  @JoinColumn({ name: 'created_by' })
  createdByTenant: Relation<Tenant>;

  @ManyToOne('Tenant', 'modifiedTenantSmtpDetails', { nullable: true })
  @JoinColumn({ name: 'modified_by' })
  modifiedByTenant: Relation<Tenant>;
}
