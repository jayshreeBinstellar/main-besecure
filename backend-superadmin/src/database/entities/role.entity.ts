import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { RoleStatus } from '../enums';
import type { User } from './user.entity';
import type { RolePermission } from './role-permission.entity';

@Entity('roles')
@Index(['roleName', 'status'])
@Index(['createdBy', 'createdAt'])
export class Role {
  @PrimaryGeneratedColumn('uuid', { name: 'role_id' })
  roleId: string;

  @Column({ name: 'role_name', unique: true, length: 255 })
  roleName: string;

  @Column({ type: 'varchar', length: 255 })
  description: string;

  @Column({
    type: 'enum',
    enum: RoleStatus,
    enumName: 'role_status_enum',
    nullable: true,
  })
  status: RoleStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid', nullable: true })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid', nullable: true })
  modifiedBy: string;

  @OneToMany('User', 'role')
  users: Relation<User[]>;

  @OneToMany('RolePermission', 'role')
  rolePermissions: Relation<RolePermission[]>;

  @OneToMany('RolePermission', 'roleByName')
  rolePermissionsByName: Relation<RolePermission[]>;

  @ManyToOne('User', 'rolesCreatedBy', { nullable: true })
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne('User', 'rolesModifiedBy', { nullable: true })
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
