import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { ModuleNameStatus } from '../enums';
import type { RolePermission } from './role-permission.entity';
import type { User } from './user.entity';
import type { TenantPlanModule } from './tenant-plan-module.entity';

@Entity('module_names')
@Index(['name', 'status'])
@Index(['createdBy', 'createdAt'])
export class ModuleName {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true, length: 255 })
  name: string;

  @Column({
    type: 'enum',
    enum: ModuleNameStatus,
    enumName: 'module_name_status_enum',
    nullable: true,
  })
  status: ModuleNameStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @OneToMany('RolePermission', 'module')
  rolePermissions: Relation<RolePermission[]>;

  @OneToMany('RolePermission', 'moduleByName')
  rolePermissionsByName: Relation<RolePermission[]>;

  @ManyToOne('User')
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne('User')
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
