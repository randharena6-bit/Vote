import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn,
  ManyToOne, JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Candidate } from '../../candidates/entities/candidate.entity';

@Entity('votes')
export class Vote {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => User, (user) => user.votes)
  @JoinColumn({ name: 'voterId' })
  voter: User;

  @Column({ nullable: true })
  voterId?: string;

  @Column({ nullable: true })
  voterDeviceId?: string;

  @Column({ nullable: true })
  voterIp?: string;

  @ManyToOne(() => Candidate, (candidate) => candidate.votes)
  @JoinColumn({ name: 'candidateId' })
  candidate: Candidate;

  @Column()
  candidateId: string;

  @Column({ nullable: true })
  proofPhoto?: string;

  @Column({ default: false })
  hasPhoto: boolean;

  @CreateDateColumn()
  createdAt: Date;
}
