import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { User } from './user.entity';

@Entity('email_templates')
@Index(['tenantId'])
@Index(['subject'])
@Index(['status'])
@Index(['tenantId', 'status'])
@Index(['subject', 'status'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class EmailTemplate {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'tenant_id', type: 'uuid' })
  tenantId: string;

  @Column({ length: 255 })
  subject: string;

  @Column({ name: 'email_to', length: 255 })
  emailTo: string;

  @Column({ name: 'email_cc', nullable: true })
  emailCc: string;

  @Column({ name: 'email_bcc', nullable: true })
  emailBcc: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ default: true, nullable: true })
  status: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid', nullable: true })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid', nullable: true })
  modifiedBy: string;

  @ManyToOne(() => User, (user) => user.tenantEmailTemplates)
  @JoinColumn({ name: 'tenant_id' })
  tenant: Relation<User>;

  @ManyToOne(() => User, (user) => user.createdEmailTemplates)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne(() => User, (user) => user.modifiedEmailTemplates)
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
