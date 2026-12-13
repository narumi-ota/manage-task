import { getTaskDetail } from '@/actions/task';
import { TaskStatus, TaskStatusLabel } from '@/entities/enums/TaskStatus';
import Link from 'next/link';

export default async function TaskDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const task = await getTaskDetail(Number(id));

  return (
    <div className="card">
      <h2 className="mb-4 text-xl font-semibold text-slate-900">{task.title}</h2>

      <dl className="space-y-3 text-sm">
        <div>
          <dt className="font-medium text-slate-500">詳細</dt>
          <dd className="mt-1 text-slate-900">{task.detail}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">ステータス</dt>
          <dd className="mt-1 text-slate-900">
            {task.status ? TaskStatusLabel[task.status as TaskStatus] : '-'}
          </dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">重要</dt>
          <dd className="mt-1 text-slate-900">{task.isImportant ? 'はい' : 'いいえ'}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">緊急</dt>
          <dd className="mt-1 text-slate-900">{task.isUrgent ? 'はい' : 'いいえ'}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">カテゴリー</dt>
          <dd className="mt-1 text-slate-900">{task.categoryName || '-'}</dd>
        </div>
        <div>
          <dt className="font-medium text-slate-500">担当者</dt>
          <dd className="mt-1 text-slate-900">{task.assigneeName}</dd>
        </div>
      </dl>

      <div className="mt-6 flex gap-3">
        <Link href={`/task/edit/${id}`} className="btn-primary">
          編集
        </Link>
        <Link href="/" className="btn-secondary">
          一覧に戻る
        </Link>
      </div>
    </div>
  );
}
