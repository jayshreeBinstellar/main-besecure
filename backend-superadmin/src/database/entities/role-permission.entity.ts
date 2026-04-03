import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, OneToMany, JoinColumn, Index, type Relation } from 'typeorm';
import { PermissionType, PermissionLevel, PermissionStatus } from '../enums';
import type { Role } from './role.entity';
import type { ModuleName } from './module-name.entity';
import type { User } from './user.entity';

@Entity('role_permissions')
@Index(['roleId', 'moduleId', 'permissionLevel'])
@Index(['roleId', 'moduleName', 'permissionLevel'])
@Index(['roleName', 'status'])
@Index(['createdBy', 'createdAt'])
export class RolePermission {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'role_id', type: 'uuid' })
  roleId: string;

  @Column({ name: 'role_name', length: 255 })
  roleName: string;

  @Column({ name: 'module_name', length: 255, nullable: false })
  moduleName: string;

  @Column({ name: 'module_id', type: 'uuid', nullable: false })
  moduleId: string;

  @Column({
    name: 'permission_type',
    type: 'enum',
    enum: PermissionType,
    enumName: 'permission_type_enum',
    nullable: true,
  })
  permissionType: PermissionType;

  @Column({
    name: 'permission_level',
    type: 'enum',
    enum: PermissionLevel,
    enumName: 'permission_level_enum',
    nullable: true,
  })
  permissionLevel: PermissionLevel;

  @Column({
    type: 'enum',
    enum: PermissionStatus,
    enumName: 'permission_status_enum',
    nullable: true,
  })
  status: PermissionStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid', nullable: true })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid', nullable: true })
  modifiedBy: string;

  @ManyToOne('Role', 'rolePermissions')
  @JoinColumn({ name: 'role_id' })
  role: Relation<Role>;

  @ManyToOne('Role', 'rolePermissionsByName')
  @JoinColumn({ name: 'role_name', referencedColumnName: 'roleName' })
  roleByName: Relation<Role>;

  @ManyToOne('ModuleName', 'rolePermissions')
  @JoinColumn({ name: 'module_id' })
  module: Relation<ModuleName>;

  @ManyToOne('ModuleName', 'rolePermissionsByName')
  @JoinColumn({ name: 'module_name', referencedColumnName: 'name' })
  moduleByName: Relation<ModuleName>;

  @OneToMany('User', 'rolePermission')
  users: Relation<User[]>;

  @ManyToOne('User', 'rolePermissionsCreatedBy', { nullable: true })
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne('User', 'rolePermissionsModifiedBy', { nullable: true })
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
