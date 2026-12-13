import Loader from '@/app/(main)/Loader';
import { Suspense } from 'react';

import TaskCreateFormWrapper from './TaskCreateFormWrapper';

export default async function TaskCreatePage() {
  return (
    <>
      <h1 className="page-title">タスク作成</h1>

      <Suspense fallback={<Loader />}>
        <TaskCreateFormWrapper />
      </Suspense>
    </>
  );
}
