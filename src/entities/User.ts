import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { Post } from './Post';
import { Task } from './Task';
import { TeamMember } from './TeamMember';

@Entity('user')
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar' })
  userName!: string;

  @Column({ type: 'varchar' })
  email!: string;

  @Column({ type: 'varchar' })
  password!: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;


  // 投稿
  @OneToMany(() => Post, (post) => post.user)
  posts!: Post[];


  // 作成したタスク
  @OneToMany(() => Task, (task) => task.creator)
  createdTasks!: Task[];


  // 担当しているタスク
  @OneToMany(() => Task, (task) => task.assignee)
  assignedTasks!: Task[];

  // 所属チーム
  @OneToMany(() => TeamMember, (teamMember) => teamMember.user)
  teamMembers!: TeamMember[];
}