import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { GroupAppMappingStatus } from '../enums';
import { User } from './user.entity';
import { Group } from './group.entity';
import { Application } from './application.entity';

@Entity('group_application_mapping')
@Index(['groupId'])
@Index(['appId'])
@Index(['status'])
@Index('IDX_group_app_mapping_group_app_status', ['groupId', 'appId', 'status'])
@Index('IDX_group_app_mapping_app_group', ['appId', 'groupId'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class GroupApplicationMapping {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'group_id', type: 'uuid' })
  groupId: string;

  @Column({ name: 'app_id', type: 'uuid' })
  appId: string;

  @Column({
    type: 'enum',
    enum: GroupAppMappingStatus,
    enumName: 'group_app_mapping_status_enum',
  })
  status: GroupAppMappingStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @ManyToOne(() => Group, (group) => group.groupApplicationMappings)
  @JoinColumn({ name: 'group_id', referencedColumnName: 'id' })
  group: Relation<Group>;

  @ManyToOne(() => Application, (app) => app.groupApplicationMappings)
  @JoinColumn({ name: 'app_id' })
  application: Relation<Application>;

  @ManyToOne(() => User, (user) => user.createdGroupAppMappings)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedGroupAppMappings)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
