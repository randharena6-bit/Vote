import {
  Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn,
  ManyToOne, OneToMany, JoinColumn,
} from 'typeorm';
import { User } from '../../users/entities/user.entity';
import { Event } from '../../events/entities/event.entity';
import { Vote } from '../../votes/entities/vote.entity';

export enum Gender {
  MALE = 'male',
  FEMALE = 'female',
}

@Entity('candidates')
export class Candidate {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({
    type: 'enum',
    enum: Gender,
  })
  gender: Gender;

  @Column({ type: 'int' })
  age: number;

  @Column()
  filiere: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column()
  photo: string;

  @Column({ unique: true })
  candidateNumber: string;

  @Column({ nullable: true })
  qrCode?: string;

  @ManyToOne(() => User, (user) => user.candidates)
  @JoinColumn({ name: 'userId' })
  user: User;

  @Column()
  userId: string;

  @ManyToOne(() => Event, (event) => event.candidates)
  @JoinColumn({ name: 'eventId' })
  event: Event;

  @Column()
  eventId: string;

  @OneToMany(() => Vote, (vote) => vote.candidate)
  votes: Vote[];

  @Column({ default: 0 })
  voteCount: number;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;
}
