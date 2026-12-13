'use client';

import { useState } from 'react';
import { TaskStatus, TaskStatusLabel } from '@/entities/enums/TaskStatus';
import { createTask } from '@/actions/task';

type CategoryOption = {
  id: number;
  name: string;
};

type TaskCreateFormProps = {
  categories: CategoryOption[];
};

export default function TaskCreateForm({ categories }: TaskCreateFormProps) {
  const [error, setError] = useState<string | null>(null);
  const handleSubmit = async (formData: FormData) => {
    const result = await createTask(formData);
    if (result?.error) {
      setError(Array.isArray(result.error) ? result.error.join(', ') : result.error);
    }
  };

  return (
    <form className="card form-stack" action={handleSubmit}>
      <div className="field">
        <label className="label">タイトル</label>
        <input className="input" name="title" type="text" placeholder="title" />
      </div>

      <div className="field">
        <label className="label">詳細</label>
        <textarea className="input" rows={5} name="detail" id="detail" />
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
                defaultChecked={status === TaskStatus.TODO}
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
            <input type="radio" name="isImportant" id="isImportant_true" value="1" />
            はい
          </label>
          <label htmlFor="isImportant_false" className="radio-label">
            <input type="radio" name="isImportant" id="isImportant_false" value="0" />
            いいえ
          </label>
        </div>
      </div>

      <div className="field">
        <label className="label">緊急</label>
        <div className="radio-group">
          <label htmlFor="isUrgent_true" className="radio-label">
            <input type="radio" name="isUrgent" id="isUrgent_true" value="1" />
            はい
          </label>
          <label htmlFor="isUrgent_false" className="radio-label">
            <input type="radio" name="isUrgent" id="isUrgent_false" value="0" />
            いいえ
          </label>
        </div>
      </div>

      <div className="field">
        <label className="label" htmlFor="categoryId">
          カテゴリー
        </label>
        <select name="categoryId" id="categoryId" className="input">
          <option value="">選択してください</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button className="btn-primary mt-2 w-full sm:w-auto" type="submit">
        作成
      </button>
    </form>
  );
}
