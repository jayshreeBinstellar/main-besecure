import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, OneToOne, type Relation } from 'typeorm';
import { SubscriptionNotificationDuration } from '../enums';
import type { Tenant } from './tenant.entity';

@Entity('tenant_general_configs')
@Index(['tenantId'])
@Index(['createdBy', 'createdAt'])
export class TenantGeneralConfig {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_id', type: 'uuid', unique: true, nullable: true })
  tenantId: string;

  @Column({ name: '2fa_disable', type: 'boolean', nullable: true })
  twoFaDisable: boolean;

  @Column({
    name: 'subscription_notification_duration',
    type: 'enum',
    enum: SubscriptionNotificationDuration,
    enumName: 'tenant_general_configs_subscription_notification_duration_enum',
    nullable: true,
  })
  subscriptionNotificationDuration: SubscriptionNotificationDuration;

  @Column({ name: 'subscription_email_notification', type: 'boolean', nullable: true })
  subscriptionEmailNotification: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid', nullable: true })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid', nullable: true })
  modifiedBy: string;

  @OneToOne('Tenant', 'tenantGeneralConfig')
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<Tenant>;

  @ManyToOne('Tenant', 'createdTenantGeneralConfigs', { nullable: true })
  @JoinColumn({ name: 'created_by' })
  createdByTenant: Relation<Tenant>;

  @ManyToOne('Tenant', 'modifiedTenantGeneralConfigs', { nullable: true })
  @JoinColumn({ name: 'modified_by' })
  modifiedByTenant: Relation<Tenant>;
}
