import Loader from '@/app/(main)/Loader';
import TaskDetailEditWrapper from './TaskDetailEditWrapper';
import { Suspense } from 'react';

export default function TaskDetailEditPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <>
      <h1 className="page-title">タスク編集</h1>
      <Suspense fallback={<Loader />}>
        <TaskDetailEditWrapper params={params} />
      </Suspense>
    </>
  );
}
