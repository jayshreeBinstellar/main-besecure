import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { GroupStatus } from '../enums';
import { User } from './user.entity';
import { GroupType } from './group-type.entity';
import { UserGroupMapping } from './user-group-mapping.entity';
import { Application } from './application.entity';
import { AuditLog } from './audit-log.entity';
import { GroupApplicationMapping } from './group-application-mapping.entity';
import { DomainGrpDptAppMapping } from './domain-grp-dpt-app-mapping.entity';
import { ClientAuditLog } from './client-audit-log.entity';

@Entity('groups')
@Index(['name'])
@Index(['groupTypeId'])
@Index(['status'])
@Index(['groupTypeId', 'status'])
@Index(['status', 'assignUsers'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class Group {
  @PrimaryGeneratedColumn('uuid', { name: 'group_id' })
  id: string;

  @Column({ unique: true, length: 255 })
  name: string;

  @Column({ name: 'group_type_id', type: 'uuid' })
  groupTypeId: string;

  @Column({ name: 'group_type_name', length: 255 })
  groupTypeName: string;

  @Column({ name: 'assign_users', default: 0, nullable: true })
  assignUsers: number;

  @Column({
    type: 'enum',
    enum: GroupStatus,
    enumName: 'group_status_enum',
    nullable: true,
  })
  status: GroupStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @ManyToOne('GroupType', 'groups')
  @JoinColumn({ name: 'group_type_id' })
  groupType: Relation<GroupType>;

  @OneToMany('UserGroupMapping', 'group')
  userGroupMappings: Relation<UserGroupMapping[]>;

  @OneToMany('Application', 'group')
  applications: Relation<Application[]>;

  @OneToMany('AuditLog', 'group')
  auditLogs: Relation<AuditLog[]>;

  @OneToMany('GroupApplicationMapping', 'group')
  groupApplicationMappings: Relation<GroupApplicationMapping[]>;

  @OneToMany('User', 'group')
  usersInGroup: Relation<User[]>;

  @OneToMany('DomainGrpDptAppMapping', 'group')
  domainGrpDptAppMappings: Relation<DomainGrpDptAppMapping[]>;

  @OneToMany('ClientAuditLog', 'group')
  clientAuditLogsGroups: Relation<ClientAuditLog[]>;

  @ManyToOne('User', 'createdGroups')
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne('User', 'modifiedGroups')
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
