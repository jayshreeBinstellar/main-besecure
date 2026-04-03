import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { User } from './user.entity';

@Entity('notifications')
@Index(['id'])
@Index(['userId'])
@Index(['tenantId'])
@Index(['tenantName'])
@Index(['isRead'])
@Index(['date'])
@Index('IDX_notifications_user_read_date', ['userId', 'isRead', 'date'])
@Index('IDX_notifications_tenant_date', ['tenantId', 'date'])
@Index('IDX_notifications_type_date', ['notificationType', 'date'])
@Index('IDX_notifications_archive_date', ['isArchive', 'date'])
export class Notification {
  @PrimaryGeneratedColumn('uuid', { name: 'notification_id' })
  id: string;

  @Column({ name: 'notification_type', nullable: true })
  notificationType: string;

  @Column({ name: 'user_id', type: 'uuid', nullable: true })
  userId: string;

  @Column({ name: 'tenant_id', type: 'uuid', nullable: true })
  tenantId: string;

  @Column({ name: 'tenant_name', length: 255 })
  tenantName: string;

  @Column({ length: 255 })
  description: string;

  @Column({ name: 'is_read', default: false, nullable: true })
  isRead: boolean;

  @Column({ name: 'is_archive', default: true, nullable: true })
  isArchive: boolean;

  @CreateDateColumn({ name: 'date' })
  date: Date;

  @ManyToOne(() => User, (user) => user.notificationsSent)
  @JoinColumn({ name: 'user_id' })
  user: Relation<User>;

  @ManyToOne(() => User, (user) => user.notificationTenants)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<User>;
}
