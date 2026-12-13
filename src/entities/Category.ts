import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
} from 'typeorm';
import { Task } from './Task';
import { TaskCategories } from './enums/TaskCategories';

@Entity('category')
export class Category {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    type: 'varchar',
    default: TaskCategories.JOB,
  })
  name!: TaskCategories;

  @OneToMany(() => Task, (task) => task.category)
  tasks!: Task[];
}