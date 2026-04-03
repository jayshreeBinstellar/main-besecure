import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { ModuleNameStatus } from '../enums';
import { User } from './user.entity';

@Entity('module_names')
@Index(['parentModuleId'])
@Index(['childModuleId'])
@Index(['name'])
@Index(['permissionLevel'])
@Index(['status'])
@Index(['parentModuleId', 'childModuleId', 'status'])
@Index(['name', 'permissionLevel'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class ModuleName {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'parent_module_id', type: 'uuid', default: '00000000-0000-0000-0000-000000000000' })
  parentModuleId: string;

  @Column({ name: 'child_module_id', type: 'uuid', default: '00000000-0000-0000-0000-000000000001' })
  childModuleId: string;

  @Column({ unique: true, length: 255 })
  name: string;

  @Column()
  permissionLevel: string;

  @Column({
    type: 'enum',
    enum: ModuleNameStatus,
    enumName: 'module_name_status_enum',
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

  @ManyToOne(() => User, (user) => user.createdModuleNames)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedModuleNames)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
