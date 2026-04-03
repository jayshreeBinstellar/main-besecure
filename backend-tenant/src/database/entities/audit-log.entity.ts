import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { User } from './user.entity';
import { Group } from './group.entity';
import { Department } from './department.entity';

@Entity('audit_logs')
@Index(['id'])
@Index(['userId'])
@Index(['groupId'])
@Index(['departmentId'])
@Index(['ipAddress'])
@Index(['status'])
@Index('IDX_audit_logs_user_created', ['userId', 'createdAt'])
@Index('IDX_audit_logs_group_created', ['groupId', 'createdAt'])
@Index('IDX_audit_logs_dept_created', ['departmentId', 'createdAt'])
@Index('IDX_audit_logs_module_status_created', ['module', 'status', 'createdAt'])
@Index('IDX_audit_logs_created_by_created_at', ['createdBy', 'createdAt'])
@Index('IDX_audit_logs_ip_status', ['ipAddress', 'status'])
export class AuditLog {
  @PrimaryGeneratedColumn('uuid', { name: 'audit_log_id' })
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'actor_name', length: 255 })
  actorName: string;

  @Column({ length: 255 })
  role: string;

  @Column({ name: 'group_id', type: 'uuid' })
  groupId: string;

  @Column({ name: 'department_id', type: 'uuid' })
  departmentId: string;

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

  @Column({ type: 'text', nullable: true })
  browser: string;

  @Column({ name: 'device_type', nullable: true })
  deviceType: string;

  @Column({ nullable: true })
  os: string;

  @Column()
  status: string;

  @Column({ name: 'last_login', nullable: true })
  lastLogin: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @ManyToOne(() => User, (user) => user.auditLogs)
  @JoinColumn({ name: 'user_id' })
  user: Relation<User>;

  @ManyToOne(() => Group, (group) => group.auditLogs)
  @JoinColumn({ name: 'group_id', referencedColumnName: 'id' })
  group: Relation<Group>;

  @ManyToOne(() => Department, (dept) => dept.auditLogs)
  @JoinColumn({ name: 'department_id' })
  department: Relation<Department>;

  @ManyToOne(() => User, (user) => user.createdAuditLogs)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;
}
