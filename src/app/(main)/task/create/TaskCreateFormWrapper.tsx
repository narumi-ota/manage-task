import { getCategories } from '@/actions/category';
import TaskCreateForm from './TaskCreateForm';

export default async function TaskCreateFormWrapper() {
  const categories = await getCategories();

  return <TaskCreateForm categories={categories} />;
}