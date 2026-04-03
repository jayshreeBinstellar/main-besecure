import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, OneToMany, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import type { User } from './user.entity';
import type { InvoiceSchedulerHistory } from './invoice-scheduler-history.entity';

@Entity('email_templates')
@Index(['status', 'subject'])
@Index(['createdBy', 'createdAt'])
@Index(['modifiedBy', 'modifiedAt'])
export class EmailTemplate {
  @PrimaryGeneratedColumn('uuid', { name: 'template_id' })
  templateId: string;

  @Column({ length: 255 })
  subject: string;

  @Column({ name: 'email_to', length: 255 })
  emailTo: string;

  @Column({ name: 'email_cc', length: 255, nullable: true })
  emailCc: string;

  @Column({ name: 'email_bcc', length: 255, nullable: true })
  emailBcc: string;

  @Column({ length: 255 })
  description: string;

  @Column({ type: 'boolean', default: true })
  status: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid' })
  modifiedBy: string;

  @ManyToOne('User', 'emailTemplatesCreatedBy')
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne('User', 'emailTemplatesModifiedBy')
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
