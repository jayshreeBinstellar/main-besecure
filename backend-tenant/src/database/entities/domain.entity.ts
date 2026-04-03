import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { User } from './user.entity';
import { DomainGrpDptAppMapping } from './domain-grp-dpt-app-mapping.entity';

@Entity('domains')
@Index(['userId'])
@Index(['tenantId'])
@Index(['domainName'])
@Index(['verified'])
@Index(['status'])
@Index(['tenantId', 'status', 'verified'])
@Index(['domainName', 'status'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class Domain {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
  userId: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ name: 'domain_name', unique: true, length: 255 })
  domainName: string;

  @Column({ default: false, nullable: true })
  verified: boolean;

  @Column({ nullable: true })
  status: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @ManyToOne(() => User, (user) => user.domains)
  @JoinColumn({ name: 'user_id' })
  user: Relation<User>;

  @ManyToOne(() => User, (user) => user.tenantDomains)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<User>;

  @OneToMany(() => DomainGrpDptAppMapping, (mapping) => mapping.domain)
  domainGrpDptAppMappings: Relation<DomainGrpDptAppMapping[]>;

  @ManyToOne(() => User, (user) => user.createdDomains)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedDomains)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
