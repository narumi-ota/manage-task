'use client';

import Link from 'next/link';
import { useState } from 'react';
import { login } from '@/actions/auth';

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);
  const handleSubmit = async (formData: FormData) => {
    const result = await login(formData);
    if (result?.error) {
      setError(result.error);
    }
  };

  return (
    <div className="card w-full max-w-md">
      <h1 className="page-title mb-4 text-center">ログイン</h1>
      <form className="form-stack" action={handleSubmit}>
        <div className="field">
          <label className="label">ID(メールアドレス)</label>
          <input
            className="input"
            type="email"
            name="email"
            placeholder="example@email.com"
            required
          />
        </div>

        <div className="field">
          <label className="label">パスワード</label>
          <input className="input" name="password" type="password" required />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button className="btn-primary mt-2 w-full" type="submit">
          ログイン
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-slate-500">
        アカウントをお持ちでない方は{' '}
        <Link href="/signup" className="font-medium text-sky-600 hover:text-sky-800">
          新規登録
        </Link>
      </p>
    </div>
  );
}
