import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { DepartmentStatus } from '../enums';
import { User } from './user.entity';
import { Application } from './application.entity';
import { AuditLog } from './audit-log.entity';
import { DomainGrpDptAppMapping } from './domain-grp-dpt-app-mapping.entity';
import { ClientAuditLog } from './client-audit-log.entity';

@Entity('departments')
@Index(['userId'])
@Index(['tenantId'])
@Index(['departmentName'])
@Index(['departmentCode'])
@Index(['status'])
@Index(['tenantId', 'status'])
@Index(['status', 'departmentName'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class Department {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ name: 'department_name', length: 255 })
  departmentName: string;

  @Column({ name: 'department_code', unique: true, length: 255, nullable: true })
  departmentCode: string;

  @Column({ length: 255 })
  description: string;

  @Column({
    type: 'enum',
    enum: DepartmentStatus,
    enumName: 'department_status_enum',
  })
  status: DepartmentStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @ManyToOne(() => User, (user) => user.departments)
  @JoinColumn({ name: 'user_id' })
  user: Relation<User>;

  @ManyToOne(() => User, (user) => user.tenantDepartments)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<User>;

  @OneToMany('Application', 'department')
  applications: Relation<Application[]>;

  @OneToMany('AuditLog', 'department')
  auditLogs: Relation<AuditLog[]>;

  @OneToMany('User', 'department')
  usersInDepartment: Relation<User[]>;

  @OneToMany('DomainGrpDptAppMapping', 'department')
  domainGrpDptAppMappings: Relation<DomainGrpDptAppMapping[]>;

  @OneToMany('ClientAuditLog', 'department')
  clientAuditLogsDepartments: Relation<ClientAuditLog[]>;

  @ManyToOne('User', 'createdDepartments')
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne('User', 'modifiedDepartments')
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
