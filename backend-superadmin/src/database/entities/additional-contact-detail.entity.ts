import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import type { Tenant } from './tenant.entity';

@Entity('additional_contact_details')
@Index(['tenantId', 'email'])
@Index(['createdBy', 'createdAt'])
export class AdditionalContactDetail {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ name: 'contact_label', length: 255, nullable: true })
  contactLabel: string;

  @Column({ name: 'full_name', length: 255, nullable: true })
  fullName: string;

  @Column({ length: 255, nullable: true })
  email: string;

  @Column({ name: 'phone_number', length: 255, nullable: true })
  phoneNumber: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid', nullable: true })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid', nullable: true })
  modifiedBy: string;

  @ManyToOne('Tenant', 'additionalContactDetails')
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<Tenant>;

  @ManyToOne('Tenant', 'createdAdditionalContactDetails', { nullable: true })
  @JoinColumn({ name: 'created_by' })
  createdByTenant: Relation<Tenant>;

  @ManyToOne('Tenant', 'modifiedAdditionalContactDetails', { nullable: true })
  @JoinColumn({ name: 'modified_by' })
  modifiedByTenant: Relation<Tenant>;
}
