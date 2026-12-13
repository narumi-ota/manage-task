import Loader from '@/app/(main)/Loader';
import TaskDetail from './TaskDetail';
import { Suspense } from 'react';

export default function TaskDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <>
      <h1 className="page-title">タスク詳細</h1>
      <Suspense fallback={<Loader />}>
        <TaskDetail params={params} />
      </Suspense>
    </>
  );
}
