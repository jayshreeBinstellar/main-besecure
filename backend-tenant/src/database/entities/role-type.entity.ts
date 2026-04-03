import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { RoleTypeStatus } from '../enums';
import { User } from './user.entity';
import { Role } from './role.entity';

@Entity('role_types')
@Index(['name'])
@Index(['status'])
@Index(['status', 'name'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class RoleType {
  @PrimaryGeneratedColumn('uuid', { name: 'role_type_id' })
  id: string;

  @Column({ unique: true, length: 255 })
  name: string;

  @Column({ length: 255 })
  description: string;

  @Column({
    type: 'enum',
    enum: RoleTypeStatus,
    enumName: 'role_type_status_enum',
  })
  status: RoleTypeStatus;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @OneToMany(() => Role, (role) => role.roleType)
  roles: Relation<Role[]>;

  @ManyToOne(() => User, (user) => user.createdRoleTypes)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedRoleTypes)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
