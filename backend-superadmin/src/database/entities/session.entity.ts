import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { SessionType, SessionStatus } from '../enums';
import type { User } from './user.entity';

@Entity('sessions')
@Index(['userId', 'status', 'expiresAt'])
@Index(['tokenHash'])
@Index(['ipAddress', 'sessionType'])
@Index(['createdBy', 'createdAt'])
export class Session {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid', nullable: true })
  userId: string;

  @Column({ name: 'token_hash', unique: true, length: 255, nullable: true })
  tokenHash: string;

  @Column({
    name: 'session_type',
    type: 'enum',
    enum: SessionType,
    enumName: 'session_type_enum',
    nullable: true,
  })
  sessionType: SessionType;

  @Column({ name: 'ip_address', length: 255 })
  ipAddress: string;

  @Column({ name: 'browser_info', length: 255 })
  browserInfo: string;

  @Column({ length: 255 })
  location: string;

  @Column({
    name: 'is_active',
    type: 'enum',
    enum: SessionStatus,
    enumName: 'session_status_enum',
    nullable: true,
  })
  status: SessionStatus;

  @Column({ name: 'expires_at', type: 'timestamp' })
  expiresAt: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid', nullable: true })
  createdBy: string;

  @ManyToOne('User', 'sessions', { nullable: true })
  @JoinColumn({ name: 'user_id' })
  user: Relation<User>;

  @ManyToOne('User', 'sessionsCreatedBy', { nullable: true })
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;
}
