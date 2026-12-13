import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-sky-500 text-white shadow-sm">
      <div className="mx-auto flex max-w-3xl items-center gap-4 px-4 py-3">
        <Link href="/" className="text-lg font-semibold tracking-tight">
          Manage Task
        </Link>
        <nav className="ml-auto flex gap-1">
          <Link href="/" className="nav-link">
            TOP
          </Link>
          <Link href="/task/create" className="nav-link">
            新規作成
          </Link>
        </nav>
      </div>
    </header>
  );
}