import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { User } from './user.entity';

@Entity('tenant_general_configs')
@Index(['tenantId'])
@Index(['tenantId', 'twoFaDisable'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class TenantGeneralConfig {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ name: 'two_fa_disable', default: false, nullable: true })
  twoFaDisable: boolean;

  @Column({ name: 'subscription_notification_duration', nullable: true })
  subscriptionNotificationDuration: string;

  @Column({ name: 'subscription_email_notification', default: false, nullable: true })
  subscriptionEmailNotification: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @ManyToOne(() => User, (user) => user.tenantGeneralConfigs)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<User>;

  @ManyToOne(() => User, (user) => user.createdTenantGeneralConfigs)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedTenantGeneralConfigs)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
