# Manage Task(開発中)

Next.jsを使用して開発しているタスク管理Webアプリケーションです。

個人のタスク管理だけでなく、チームでのタスク共有・管理も視野に入れ、重要度や緊急度をもとに優先順位を判断しやすいアプリケーションを目指しています。

Next.js App Routerを中心に、認証機能やタスクのCRUDなどを実装しながら、実際の業務でも活用できるタスク管理の仕組みを検討・開発しています。

## Features

### Authentication
- ユーザー新規登録
- ログイン
- JWTを利用した認証処理
- セッション管理

### Task Management
- タスク一覧表示
- タスク詳細表示
- タスクの新規作成
- タスクの編集
- カテゴリ管理
- 重要度・緊急度の設定

## Tech Stack

| Technology | Purpose |
| --- | --- |
| Next.js | Web application framework |
| React | UI development |
| TypeScript | Static typing |
| Tailwind CSS | Styling |

## Application Structure

```text
src/
├── actions/
│   ├── auth.ts
│   ├── category.ts
│   ├── post.ts
│   └── task.ts
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   └── signup/
│   ├── (main)/
│   │   ├── task/
│   │   │   ├── [id]/
│   │   │   ├── create/
│   │   │   └── edit/
│   │   ├── TaskList.tsx
│   │   └── page.tsx
│   ├── components/
│   ├── layout.tsx
│   └── globals.css
├── entities/
│   ├── enums/
│   ├── Category.ts
│   ├── Post.ts
│   ├── Task.ts
│   ├── Team.ts
│   ├── TeamMember.ts
│   └── User.ts
└── utils/
    ├── data-source.ts
    ├── jwt.ts
    └── session.ts
```

## Development Roadmap

現在の実装をベースに、以下の順番で機能・UIの改善を進める予定です。

### 1. Task Management UI Improvements

重要度・緊急度を設定できるだけでなく、タスクの優先順位を視覚的に把握できるUIを目指します。

- 重要度・緊急度に応じた視覚的な表示
- 優先順位を把握しやすいタスク一覧の改善
- タスクの分類・絞り込み機能
- タスクの状態や優先度に応じた表示の最適化

### 2. Team Management

複数人でタスクを共有・管理できるように、チーム管理機能を実装する予定です。

- チームの作成・編集
- チームメンバーの管理
- メンバーとタスクの紐付け
- チーム単位でのタスク管理
- メンバーごとのタスク状況の把握

### 3. Usability Improvements

日常的に利用しやすいアプリケーションを目指し、操作性や情報の見やすさを改善します。

- タスク管理画面のUI・UX改善
- 操作手順の簡略化
- タスクの状況を把握しやすい画面設計

## Learning Objectives

開発を通じて、以下の技術・設計について理解を深めることを目的としています。

- Next.js App Routerによるルーティング設計
- Server ComponentsとClient Componentsの使い分け
- Server Actionsを利用したデータ操作
- TypeScriptによる型安全な開発
- JWTを利用した認証・セッション管理
- コンポーネントの責務分離
- ユーザー視点でのUI・UX設計
- チームでのタスク管理を想定したデータ設計

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/narumi-ota/manage-task.git
cd manage-task
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

必要な環境変数を設定してください。

### 4. Start the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## License

This project is for personal learning and development purposes.