import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import type { User } from './user.entity';

@Entity('widgets')
@Index(['widgetCode'])
@Index(['widgetName', 'moduleName', 'status'])
@Index(['createdBy', 'createdAt'])
export class Widget {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'widget_name', length: 255 })
  widgetName: string;

  @Column({ name: 'widget_code', unique: true, length: 255 })
  widgetCode: string;

  @Column({ name: 'module_name', length: 255 })
  moduleName: string;

  @Column({ name: 'api_endpoint', length: 255 })
  apiEndpoint: string;

  @Column({ type: 'varchar', length: 255, nullable: true })
  description: string;

  @Column({ type: 'boolean', nullable: true })
  status: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid', nullable: true })
  createdBy: string;

  @UpdateDateColumn({ name: 'modified_at' })
  modifiedAt: Date;

  @Column({ name: 'modified_by', type: 'uuid', nullable: true })
  modifiedBy: string;

  @ManyToOne('User', 'widgetsCreatedBy')
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;

  @ManyToOne('User', 'widgetsModifiedBy')
  @JoinColumn({ name: 'modified_by' })
  modifiedByUser: Relation<User>;
}
