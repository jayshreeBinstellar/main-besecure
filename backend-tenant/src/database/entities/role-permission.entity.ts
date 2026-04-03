import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { RolePermissionStatus } from '../enums';
import { User } from './user.entity';
import { Role } from './role.entity';

@Entity('role_permissions')
@Index(['roleId'])
@Index(['moduleName'])
@Index(['permissionLevel'])
@Index(['status'])
@Index(['roleId', 'moduleName', 'status'])
@Index(['moduleName', 'permissionLevel'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class RolePermission {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'role_id', type: 'uuid' })
  roleId: string;

  @Column({ name: 'module_name', length: 255 })
  moduleName: string;

  @Column()
  permissionType: string;

  @Column()
  permissionLevel: string;

  @Column({
    type: 'enum',
    enum: RolePermissionStatus,
    enumName: 'role_permission_status_enum',
  })
  status: RolePermissionStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @ManyToOne(() => Role, (role) => role.rolePermissions)
  @JoinColumn({ name: 'role_id' })
  role: Relation<Role>;

  @ManyToOne(() => User, (user) => user.createdRolePermissions)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedRolePermissions)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
