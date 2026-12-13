import { getTaskDetail } from '@/actions/task';
import TaskDetailEdit from './TaskDetailEdit';
import { Task } from '@/entities/Task';
import { getCategories } from '@/actions/category';

export default async function TaskDetailEditWrapper({params}:{params: Promise<{id: string}>}) {
    const {id} = await params;
    const task = await getTaskDetail(Number(id));
    const categories = await getCategories();
    
    if (!task) {
        return <div>Task not found</div>;
    }

    return (
        <TaskDetailEdit task={task as unknown as Task} id={id} categories={categories}/>
    )
}