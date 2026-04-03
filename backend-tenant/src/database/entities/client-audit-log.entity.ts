import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { User } from './user.entity';
import { ClientUser } from './client-user.entity';
import { Group } from './group.entity';
import { Department } from './department.entity';

@Entity('client_audit_logs')
@Index(['id'])
@Index(['clientUserId'])
@Index(['ipAddress'])
@Index(['status'])
@Index(['groupId'])
@Index(['departmentId'])
@Index('IDX_client_audit_logs_user_created', ['clientUserId', 'createdAt'])
@Index('IDX_client_audit_logs_group_created', ['groupId', 'createdAt'])
@Index('IDX_client_audit_logs_dept_created', ['departmentId', 'createdAt'])
@Index('IDX_client_audit_logs_module_status_created', ['module', 'status', 'createdAt'])
@Index('IDX_client_audit_logs_created_by_created_at', ['createdBy', 'createdAt'])
@Index('IDX_client_audit_logs_ip_status', ['ipAddress', 'status'])
export class ClientAuditLog {
  @PrimaryGeneratedColumn('uuid', { name: 'audit_log_id' })
  id: string;

  @Column({ name: 'client_user_id', type: 'uuid' })
  clientUserId: string;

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

  @Column()
  status: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @ManyToOne(() => ClientUser, (user) => user.clientAuditLogs)
  @JoinColumn({ name: 'client_user_id' })
  clientUser: Relation<ClientUser>;

  @ManyToOne(() => Group, (group) => group.clientAuditLogsGroups)
  @JoinColumn({ name: 'group_id', referencedColumnName: 'id' })
  group: Relation<Group>;

  @ManyToOne(() => Department, (dept) => dept.clientAuditLogsDepartments)
  @JoinColumn({ name: 'department_id' })
  department: Relation<Department>;

  @ManyToOne(() => User, (user) => user.clientAuditLogsCreatedBy)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;
}
