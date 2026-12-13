import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { TeamMember } from './TeamMember';
import { Task } from './Task';

@Entity('team')
export class Team {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar' })
  name!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  // チームメンバー
  @OneToMany(() => TeamMember, (teamMember: TeamMember) => teamMember.team)
  members!: TeamMember[];

  // チームのタスク
  @OneToMany(() => Task, (task) => task.team)
  tasks!: Task[];
}