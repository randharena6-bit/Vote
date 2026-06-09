import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { Event } from '../../events/entities/event.entity';
import { Vote } from '../../votes/entities/vote.entity';
import { Candidate } from '../../candidates/entities/candidate.entity';

export enum UserRole {
  ADMIN = 'admin',
  CANDIDATE = 'candidate',
  VOTER = 'voter',
}

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  email: string;

  @Column()
  @Exclude()
  password: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ nullable: true })
  avatar?: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.VOTER,
  })
  role: UserRole;

  @Column({ nullable: true })
  deviceId?: string;

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(() => Event, (event) => event.createdBy)
  events: Event[];

  @OneToMany(() => Candidate, (candidate) => candidate.user)
  candidates: Candidate[];

  @OneToMany(() => Vote, (vote) => vote.voter)
  votes: Vote[];

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
