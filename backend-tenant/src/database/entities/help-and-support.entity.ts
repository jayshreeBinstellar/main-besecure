import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Index, type Relation } from 'typeorm';
import { User } from './user.entity';

@Entity('help_and_support')
@Index(['id'])
@Index(['email'])
@Index(['requestedBy'])
@Index(['requesterUserId'])
@Index(['requesterUserId', 'date'])
@Index(['email', 'date'])
export class HelpAndSupport {
  @PrimaryGeneratedColumn('uuid', { name: 'ticket_id' })
  id: string;

  @Column({ name: 'ticket_code', length: 255 })
  ticketCode: string;

  @Column({ length: 255 })
  description: string;

  @Column({ length: 255 })
  email: string;

  @Column({ name: 'phone_number', length: 255 })
  phoneNumber: string;

  @Column({ name: 'requested_by', length: 255 })
  requestedBy: string;

  @Column({ name: 'requested_user_type' })
  requestedUserType: string;

  @Column({ name: 'requester_user_id', type: 'uuid' })
  requesterUserId: string;

  @Column({ name: 'document_upload', type: 'bytea' })
  documentUpload: Buffer;

  @CreateDateColumn({ name: 'date' })
  date: Date;

  @ManyToOne(() => User, (user) => user.helpAndSupportTickets)
  @JoinColumn({ name: 'requester_user_id' })
  requesterUser: Relation<User>;
}
