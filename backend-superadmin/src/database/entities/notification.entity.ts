import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { NotificationType } from '../enums';
import type { Tenant } from './tenant.entity';

@Entity('notifications')
@Index(['tenantId', 'isRead', 'date'])
@Index(['tenantName', 'notificationType'])
export class Notification {
  @PrimaryGeneratedColumn('uuid', { name: 'notification_id' })
  notificationId: string;

  @Column({
    name: 'notification_type',
    type: 'enum',
    enum: NotificationType,
    enumName: 'notification_type_enum',
    nullable: true,
  })
  notificationType: NotificationType;

  @Column({ name: 'tenant_id', type: 'uuid', nullable: true })
  tenantId: string;

  @Column({ name: 'tenant_name', length: 255 })
  tenantName: string;

  @Column({ type: 'varchar', length: 255 })
  description: string;

  @Column({ name: 'is_read', type: 'boolean', default: false })
  isRead: boolean;

  @Column({ name: 'is_archive', type: 'boolean', default: true })
  isArchive: boolean;

  @CreateDateColumn({ name: 'date' })
  date: Date;

  @ManyToOne('Tenant', 'notifications')
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<Tenant>;
}
