'use server';

import { redirect } from 'next/navigation';
import { revalidateTag, cacheTag, updateTag } from 'next/cache';
import { AppDataSource, getRepository } from '@/utils/data-source';
import { Task } from '@/entities/Task';
import { TaskStatus } from '@/entities/enums/TaskStatus';
import { verifySession } from '@/utils/session';
import { User } from '@/entities/User';

export async function createTask(formData: FormData) {
    const title = formData.get('title') as string;
    const detail = formData.get('detail') as string;
    const status = formData.get('status') as TaskStatus;
    const isImportant = formData.get('isImportant') === '1';
    const isUrgent = formData.get('isUrgent') === '1';
    const categoryId =  Number(formData.get('categoryId'));

    const errors = [];

    if(!title){
      errors.push('タイトルを入力してください')
    }
    if(!categoryId){
      errors.push('カテゴリーを選択してください')
    }
    if(errors.length > 0) {
      return { error: errors }
    }

  try {
      const session = await verifySession();

      if(!session || !session.userId){
          return { error: 'ログインしてください'}
      }

      const taskRepository = await getRepository(Task);
      const userRepository = await getRepository(User);

      // ユーザーの取得（リレーションのため）
      const user = await userRepository.findOneBy({ id: Number(session.userId) });
      if (!user) {
        return { error: 'ユーザーが見つかりません' };
      }

      const newTask = taskRepository.create({
        title,
        detail,
        status,
        isImportant,
        isUrgent,
        categoryId,
        createdBy: user.id,
        creator: user,
        //チームを入れるまでは"自分で担当"がデフォルト
        assigneeId: user.id,
        assignee: user
      });

      await taskRepository.save(newTask);

      revalidateTag(`tasks:${user.id}`,'max');
    //   updateTag('tasks');
    
  } catch (e) {
    console.error(e);
    return { error: 'タスクの作成中にエラーが発生しました' };
  }

  redirect('/');
}

export async function getTasks(assigneeId: number) {
  'use cache';
  cacheTag(`tasks:${assigneeId}`);
    
  const taskRepository = await getRepository(Task);

  const tasks = await taskRepository.find({
    where: {
      assigneeId,
    },
    relations: {
      assignee: true,
    },
    order: {
      createdAt: 'DESC',
    },
  });

  return tasks.map((task) => ({
    id: task.id,
    title: task.title,
    detail: task.detail,
    status: task.status,
    isImportant: task.isImportant,
    isUrgent: task.isUrgent,
    categoryId: task.categoryId,
    assigneeId: task.assigneeId,
    assigneeName: task.assignee?.userName ?? '',
  }));
}

export async function getTaskDetail(id: number) {
  const taskRepository = await getRepository(Task);
  const task = await taskRepository.findOne({
    where: { id },
    relations: {
      category: true,
      assignee: true,
    },
  });

  return {
    id: task?.id,
    title: task?.title,
    detail: task?.detail,
    status: task?.status,
    isImportant: task?.isImportant,
    isUrgent: task?.isUrgent,
    categoryId: task?.categoryId,
    categoryName: task?.category?.name ?? '',
    assigneeId: task?.assigneeId,
    assigneeName: task?.assignee?.userName ?? '',
  };
}

export async function editTask(id: number, formData: FormData) {
  const title = formData.get('title') as string;
  const detail = formData.get('detail') as string;
  const status = formData.get('status') as string;
  const isImportant = formData.get('isImportant') as string;
  const isUrgent = formData.get('isUrgent') as string;
  const categoryId =  Number(formData.get('categoryId'));
  console.log(categoryId)
  // const assigneeName = formData.get('assigneeName') as string;

  const taskRepository = await getRepository(Task);
  const task = await taskRepository.findOneBy({ id: Number(id) });

  if (!task) {
    return { error: 'Task not found' };
  }

  task.title = title as string;
  task.detail = detail as string;
  task.status = status as TaskStatus;
  task.isImportant = isImportant === '1' ? true : false;
  task.isUrgent = isUrgent === '1' ? true : false;
  task.categoryId = categoryId;
  
  await taskRepository.save(task);

  revalidateTag(`tasks:${task.assigneeId}`, 'max');
  
  redirect(`/task/${task.id}`);
}