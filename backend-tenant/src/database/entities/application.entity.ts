import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { ApplicationType, Protocol, ApplicationStatus } from '../enums';
import { User } from './user.entity';
import { Group } from './group.entity';
import { Department } from './department.entity';
import { ApplicationWhitelistIp } from './application-whitelist-ip.entity';
import { GroupApplicationMapping } from './group-application-mapping.entity';
import { DomainGrpDptAppMapping } from './domain-grp-dpt-app-mapping.entity';

@Entity('applications')
@Index(['userId'])
@Index(['tenantId'])
@Index(['applicationName'])
@Index(['applicationType'])
@Index(['protocol'])
@Index(['groupId'])
@Index(['departmentId'])
@Index(['clientId'])
@Index(['status'])
@Index('IDX_applications_tenant_status', ['tenantId', 'status'])
@Index('IDX_applications_user_status', ['userId', 'status'])
@Index('IDX_applications_group_status', ['groupId', 'status'])
@Index('IDX_applications_department_status', ['departmentId', 'status'])
@Index('IDX_applications_protocol_status', ['protocol', 'status'])
@Index('IDX_applications_created_by_at', ['createdBy', 'createdAt'])
@Index('IDX_applications_modified_by_at', ['modifiedBy', 'modifiedAt'])
export class Application {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ name: 'application_name', length: 255 })
  applicationName: string;

  @Column({
    name: 'application_type',
    type: 'enum',
    enum: ApplicationType,
    enumName: 'application_type_enum',
  })
  applicationType: ApplicationType;

  @Column({ name: 'application_url', length: 255 })
  applicationUrl: string;

  @Column({ name: 'application_icon', type: 'bytea' })
  applicationIcon: Buffer;

  @Column({ length: 255 })
  description: string;

  @Column({
    type: 'enum',
    enum: Protocol,
    enumName: 'protocol_enum',
  })
  protocol: Protocol;

  @Column({ name: 'group_id', type: 'uuid' })
  groupId: string;

  @Column({ name: 'config', type: 'jsonb' })
  configuration: any;

  @Column({ name: 'department_id', type: 'uuid' })
  departmentId: string;

  @Column({ name: 'redirect_url', length: 255 })
  redirectUrl: string;

  @Column({ name: 'client_id', length: 255 })
  clientId: string;

  @Column({ name: 'client_secret', length: 255 })
  clientSecret: string;

  @Column({ name: 'encryption_certificate', length: 255 })
  encryptionCertificate: string;

  @Column({ name: 'is_favorite', default: false, nullable: true })
  isFavorite: boolean;

  @Column({
    type: 'enum',
    enum: ApplicationStatus,
    enumName: 'application_status_enum',
  })
  status: ApplicationStatus;

  @Column({ name: 'mfa_enabled' })
  mfaEnabled: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @ManyToOne(() => User, (user) => user.applications)
  @JoinColumn({ name: 'user_id' })
  user: Relation<User>;

  @ManyToOne(() => User, (user) => user.tenantApplications)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<User>;

  @ManyToOne(() => Group, (group) => group.applications)
  @JoinColumn({ name: 'group_id', referencedColumnName: 'id' })
  group: Relation<Group>;

  @ManyToOne(() => Department, (dept) => dept.applications)
  @JoinColumn({ name: 'department_id' })
  department: Relation<Department>;

  @OneToMany(() => ApplicationWhitelistIp, (aw) => aw.application)
  applicationWhitelistIps: Relation<ApplicationWhitelistIp[]>;

  @OneToMany(() => GroupApplicationMapping, (gam) => gam.application)
  groupApplicationMappings: Relation<GroupApplicationMapping[]>;

  @OneToMany(() => DomainGrpDptAppMapping, (dgam) => dgam.application)
  domainGrpDptAppMappings: Relation<DomainGrpDptAppMapping[]>;

  @ManyToOne(() => User, (user) => user.createdApplications)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedApplications)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
