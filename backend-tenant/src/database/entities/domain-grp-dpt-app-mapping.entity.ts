import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { User } from './user.entity';
import { Domain } from './domain.entity';
import { Group } from './group.entity';
import { Department } from './department.entity';
import { Application } from './application.entity';

@Entity('domain_grp_dpt_app_mapping')
@Index(['domainId'])
@Index(['groupId'])
@Index(['departmentId'])
@Index(['appId'])
@Index(['assignedBy'])
@Index(['status'])
@Index(['domainId', 'status'])
@Index(['domainId', 'groupId', 'status'])
@Index(['domainId', 'departmentId', 'status'])
@Index(['domainId', 'appId', 'status'])
@Index(['assignedBy', 'createdAt'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class DomainGrpDptAppMapping {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'domain_id', type: 'uuid' })
  domainId: string;

  @Column({ name: 'group_id', type: 'uuid', nullable: true })
  groupId: string;

  @Column({ name: 'department_id', type: 'uuid', nullable: true })
  departmentId: string;

  @Column({ name: 'app_id', type: 'uuid', nullable: true })
  appId: string;

  @Column({ name: 'assigned_by', type: 'uuid' })
  assignedBy: string;

  @Column()
  status: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @ManyToOne(() => Domain, (domain) => domain.domainGrpDptAppMappings)
  @JoinColumn({ name: 'domain_id' })
  domain: Relation<Domain>;

  @ManyToOne(() => Group, (group) => group.domainGrpDptAppMappings, { nullable: true })
  @JoinColumn({ name: 'group_id', referencedColumnName: 'id' })
  group: Relation<Group>;

  @ManyToOne(() => Department, (dept) => dept.domainGrpDptAppMappings, { nullable: true })
  @JoinColumn({ name: 'department_id' })
  department: Relation<Department>;

  @ManyToOne(() => Application, (app) => app.domainGrpDptAppMappings, { nullable: true })
  @JoinColumn({ name: 'app_id' })
  application: Relation<Application>;

  @ManyToOne(() => User, (user) => user.assignedByDomainMapping)
  @JoinColumn({ name: 'assigned_by' })
  assignedByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.createdDomainMappings)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedDomainMappings)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
