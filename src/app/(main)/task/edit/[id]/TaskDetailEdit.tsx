'use client';

import { editTask } from '@/actions/task';
import { useState } from 'react';
import { Task } from '@/entities/Task';
import { TaskStatus, TaskStatusLabel } from '@/entities/enums/TaskStatus';

type CategoryOption = {
  id: number;
  name: string;
};

export default function TaskDetailEdit({
  task,
  id,
  categories,
}: {
  task: Task;
  id: string;
  categories: CategoryOption[];
}) {
  const [error, setError] = useState<string | null>(null);

  if (!task) {
    return (
      <div className="card empty-state">
        <p>Task not found</p>
      </div>
    );
  }

  const handleSubmit = async (formData: FormData) => {
    const result = await editTask(Number(id), formData);
    if (result?.error) {
      setError(Array.isArray(result.error) ? result.error.join(', ') : result.error);
    }
  };

  return (
    <form className="card form-stack" action={handleSubmit}>
      <div className="field">
        <label className="label">タイトル</label>
        <input
          className="input"
          name="title"
          type="text"
          placeholder="title"
          defaultValue={task.title}
        />
      </div>

      <div className="field">
        <label className="label">詳細</label>
        <textarea
          className="input"
          rows={5}
          name="detail"
          id="detail"
          defaultValue={task.detail}
        />
      </div>

      <div className="field">
        <label className="label">ステータス</label>
        <div className="radio-group">
          {Object.values(TaskStatus).map((status) => (
            <label key={status} className="radio-label">
              <input
                type="radio"
                name="status"
                value={status}
                defaultChecked={status === task.status}
              />
              {TaskStatusLabel[status]}
            </label>
          ))}
        </div>
      </div>

      <div className="field">
        <label className="label">重要</label>
        <div className="radio-group">
          <label htmlFor="isImportant_true" className="radio-label">
            <input
              type="radio"
              name="isImportant"
              id="isImportant_true"
              value="1"
              defaultChecked={task.isImportant}
            />
            はい
          </label>
          <label htmlFor="isImportant_false" className="radio-label">
            <input
              type="radio"
              name="isImportant"
              id="isImportant_false"
              value="0"
              defaultChecked={!task.isImportant}
            />
            いいえ
          </label>
        </div>
      </div>

      <div className="field">
        <label className="label">緊急</label>
        <div className="radio-group">
          <label htmlFor="isUrgent_true" className="radio-label">
            <input
              type="radio"
              name="isUrgent"
              id="isUrgent_true"
              value="1"
              defaultChecked={task.isUrgent}
            />
            はい
          </label>
          <label htmlFor="isUrgent_false" className="radio-label">
            <input
              type="radio"
              name="isUrgent"
              id="isUrgent_false"
              value="0"
              defaultChecked={!task.isUrgent}
            />
            いいえ
          </label>
        </div>
      </div>

      <div className="field">
        <label className="label" htmlFor="categoryId">
          カテゴリー
        </label>
        <select
          name="categoryId"
          id="categoryId"
          className="input"
          defaultValue={task.categoryId}
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button className="btn-primary mt-2 w-full sm:w-auto" type="submit">
        保存
      </button>
    </form>
  );
}
