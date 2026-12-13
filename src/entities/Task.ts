import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Category } from './Category';
import { User } from './User';
import { Team } from './Team';
import { TaskStatus } from './enums/TaskStatus';

@Entity('task')
export class Task {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: 'varchar' })
  title!: string;

  @Column({ type: 'text' })
  detail!: string;

  @Column({
    type: 'varchar',
    default: TaskStatus.TODO,
  })
  status!: TaskStatus;

  @Column({
    type: 'boolean',
    default: false,
  })
  isImportant!: boolean;

  @Column({
    type: 'boolean',
    default: false,
  })
  isUrgent!: boolean;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  // カテゴリー
  @ManyToOne(() => Category, (category) => category.tasks, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'categoryId' })
  category!: Category;

  @Column({ type: 'int' })
  categoryId!: number;


  // タスク作成者
  @ManyToOne(() => User, (user) => user.createdTasks, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'createdBy' })
  creator!: User;

  @Column({ type: 'int' })
  createdBy!: number;


  // タスク担当者
  @ManyToOne(() => User, (user) => user.assignedTasks, {
    onDelete: 'SET NULL',
    nullable: true,
  })
  @JoinColumn({ name: 'assigneeId' })
  assignee!: User | null;

  @Column({ type: 'int', nullable: true })
  assigneeId!: number | null;

  // チーム
  @ManyToOne(() => Team, (team) => team.tasks, {
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'teamId' })
  team!: Team | null;

  @Column({ type: 'int', nullable: true })
  teamId!: number | null;
}