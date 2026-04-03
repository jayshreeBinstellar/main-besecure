import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { SessionType, SessionStatus } from '../enums';
import { User } from './user.entity';

@Entity('sessions')
@Index(['userId'])
@Index(['tokenHash'])
@Index(['sessionType'])
@Index(['ipAddress'])
@Index(['status'])
@Index(['expiresAt'])
@Index(['createdAt'])
@Index('IDX_sessions_user_status_expires', ['userId', 'status', 'expiresAt'])
@Index('IDX_sessions_user_created', ['userId', 'createdAt'])
@Index('IDX_sessions_ip_status', ['ipAddress', 'status'])
@Index('IDX_sessions_created_by_at', ['createdBy', 'createdAt'])
export class Session {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id', type: 'uuid' })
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

  @Column({ name: 'is_revoked', default: false, nullable: true })
  isRevoked: boolean;

  @Column({ name: 'revoked_at', default: () => 'CURRENT_TIMESTAMP', nullable: true })
  revokedAt: Date;

  @Column({
    type: 'enum',
    enum: SessionStatus,
    enumName: 'session_status_enum',
  })
  status: SessionStatus;

  @Column({ name: 'expires_at' })
  expiresAt: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @Column({ name: 'created_by', type: 'uuid' })
  createdBy: string;

  @ManyToOne(() => User, (user) => user.sessions)
  @JoinColumn({ name: 'user_id' })
  user: Relation<User>;

  @ManyToOne(() => User, (user) => user.sessionsCreated)
  @JoinColumn({ name: 'created_by' })
  createdByUser: Relation<User>;
}
