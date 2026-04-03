import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { User } from './user.entity';

@Entity('directory_integration')
@Index(['userId'])
@Index(['tenantId'])
@Index(['directoryName'])
@Index(['directoryType'])
@Index(['status'])
@Index(['tenantId', 'status'])
@Index(['directoryType', 'status'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class DirectoryIntegration {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ name: 'directory_name', length: 255 })
  directoryName: string;

  @Column({ name: 'directory_type' })
  directoryType: string;

  @Column({ name: 'provisioning_mode' })
  provisioningMode: string;

  @Column({ name: 'primary_domain', nullable: true })
  primaryDomain: string;

  @Column({ nullable: true })
  username: string;

  @Column({ name: 'is_default', default: false, nullable: true })
  isDefault: boolean;

  @Column({ name: 'mfa_enforcement', nullable: true })
  mfaEnforcement: string;

  @Column()
  status: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @ManyToOne(() => User, (user) => user.directoryIntegrations)
  @JoinColumn({ name: 'user_id' })
  user: Relation<User>;

  @ManyToOne(() => User, (user) => user.tenantDirectoryIntegrations)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<User>;

  @ManyToOne(() => User, (user) => user.createdDirectoryIntegrations)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedDirectoryIntegrations)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
