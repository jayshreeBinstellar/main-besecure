import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { RoleStatus } from '../enums';
import { User } from './user.entity';
import { RoleType } from './role-type.entity';
import { RolePermission } from './role-permission.entity';

@Entity('roles')
@Index(['name'])
@Index(['roleTypeId'])
@Index(['status'])
@Index(['roleTypeId', 'status'])
@Index(['status', 'assignedUsers'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class Role {
  @PrimaryGeneratedColumn('uuid', { name: 'role_id' })
  id: string;

  @Column({ unique: true, length: 255 })
  name: string;

  @Column({ name: 'role_type_id', type: 'uuid' })
  roleTypeId: string;

  @Column({ name: 'role_type_name', length: 255 })
  roleTypeName: string;

  @Column({ length: 255 })
  description: string;

  @Column({ name: 'assigned_users', default: 0, nullable: true })
  assignedUsers: number;

  @Column({ name: 'assigned_groups', default: 0, nullable: true })
  assignedGroups: number;

  @Column({
    type: 'enum',
    enum: RoleStatus,
    enumName: 'role_status_enum',
  })
  status: RoleStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @ManyToOne('RoleType', 'roles')
  @JoinColumn({ name: 'role_type_id' })
  roleType: Relation<RoleType>;

  @OneToMany('RolePermission', 'role')
  rolePermissions: Relation<RolePermission[]>;

  @OneToMany('User', 'role')
  usersInRole: Relation<User[]>;

  @ManyToOne('User', 'createdRoles')
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne('User', 'modifiedRoles')
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
