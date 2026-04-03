import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { GroupTypeStatus } from '../enums';
import { User } from './user.entity';
import { Group } from './group.entity';

@Entity('group_types')
@Index(['name'])
@Index(['status'])
@Index(['status', 'name'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class GroupType {
  @PrimaryGeneratedColumn('uuid', { name: 'group_type_id' })
  id: string;

  @Column({ unique: true, length: 255 })
  name: string;

  @Column({ length: 255 })
  description: string;

  @Column({
    type: 'enum',
    enum: GroupTypeStatus,
    enumName: 'group_type_status_enum',
  })
  status: GroupTypeStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @OneToMany(() => Group, (group) => group.groupType)
  groups: Relation<Group[]>;

  @ManyToOne(() => User, (user) => user.createdGroupTypes)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedGroupTypes)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
