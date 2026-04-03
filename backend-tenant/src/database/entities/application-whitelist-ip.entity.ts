import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { User } from './user.entity';
import { Application } from './application.entity';

@Entity('application_whitelist_ip')
@Index(['tenantId'])
@Index(['applicationId'])
@Index(['ip'])
@Index(['status'])
@Index(['tenantId', 'applicationId', 'status'])
@Index(['applicationId', 'ip'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class ApplicationWhitelistIp {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ name: 'application_id', type: 'uuid' })
  applicationId: string;

  @Column({ length: 255 })
  ip: string;

  @Column({ nullable: true })
  description: string;

  @Column({ default: true, nullable: true })
  status: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @ManyToOne(() => User, (user) => user.tenantWhitelistIps)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<User>;

  @ManyToOne(() => Application, (app) => app.applicationWhitelistIps)
  @JoinColumn({ name: 'application_id' })
  application: Relation<Application>;

  @ManyToOne(() => User, (user) => user.createdAppWhitelistIps)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedAppWhitelistIps)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
