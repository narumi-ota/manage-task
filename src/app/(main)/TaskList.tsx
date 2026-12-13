import { getTasks } from '@/actions/task';
import { TaskStatus, TaskStatusLabel } from '@/entities/enums/TaskStatus';
import { verifySession } from '@/utils/session';
import Link from 'next/link';

function statusBadgeClass(status: TaskStatus) {
  switch (status) {
    case TaskStatus.IN_PROGRESS:
      return 'badge badge-in-progress';
    case TaskStatus.DONE:
      return 'badge badge-done';
    default:
      return 'badge badge-todo';
  }
}

export default async function TaskList() {
  const session = await verifySession();

  if (!session || !session.userId) {
    return (
      <div className="card empty-state">
        <p className="mb-4">ログインしてください</p>
        <Link href="/login" className="btn-primary">
          ログイン
        </Link>
      </div>
    );
  }

  const tasks = await getTasks(Number(session.userId));

  if (tasks.length === 0) {
    return (
      <div className="card empty-state">
        <p className="mb-4">タスクがありません</p>
        <Link href="/task/create" className="btn-primary">
          タスクを作成
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">タスク一覧</h1>
      <div className="card overflow-hidden p-0">
        {tasks.map((task) => (
          <Link href={`/task/${task.id}`} key={task.id} className="task-row">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-medium text-slate-900">{task.title}</p>
                <p className="mt-1 text-sm text-slate-500">{task.assigneeName}</p>
              </div>
              <span className={statusBadgeClass(task.status)}>
                {TaskStatusLabel[task.status]}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
