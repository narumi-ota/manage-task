import bcrypt from 'bcryptjs';
import { AppDataSource } from '@/utils/data-source';
import { Category } from '@/entities/Category';
import { Task } from '@/entities/Task';
import { User } from '@/entities/User';
import { Team } from '@/entities/Team';
import { TeamMember } from '@/entities/TeamMember';
import { TaskStatus } from '@/entities/enums/TaskStatus';
import { TaskCategories } from '@/entities/enums/TaskCategories';

async function seed() {
  await AppDataSource.initialize();

  const categoryRepository = AppDataSource.getRepository(Category);
  const taskRepository = AppDataSource.getRepository(Task);
  const userRepository = AppDataSource.getRepository(User);
  const teamRepository = AppDataSource.getRepository(Team);
  const teamMemberRepository = AppDataSource.getRepository(TeamMember);

  const dummyPassword = 'password';
  const hashedPassword = await bcrypt.hash(dummyPassword, 10);


  // =========================
  // ユーザー作成
  // =========================

  const user = await userRepository.save({
    userName: 'User1',
    email: 'user1@example.com',
    password: hashedPassword,
  });

  const user2 = await userRepository.save({
    userName: 'User2',
    email: 'user2@example.com',
    password: hashedPassword,
  });


  // =========================
  // カテゴリー作成
  // =========================

  const work = await categoryRepository.save({
    name: TaskCategories.JOB,
  });

  const hobby = await categoryRepository.save({
    name: TaskCategories.HOBBY,
  });


  // =========================
  // チーム作成
  // =========================

  const developmentTeam = await teamRepository.save({
    name: '開発チーム',
  });

  const personalTeam = await teamRepository.save({
    name: '個人',
  });


  // =========================
  // チームメンバー作成
  // =========================

  // User1 → 開発チーム
  await teamMemberRepository.save({
    team: developmentTeam,
    teamId: developmentTeam.id,
    user,
    userId: user.id,
  });

  // User2 → 開発チーム
  await teamMemberRepository.save({
    team: developmentTeam,
    teamId: developmentTeam.id,
    user: user2,
    userId: user2.id,
  });

  // User1 → 個人チーム
  await teamMemberRepository.save({
    team: personalTeam,
    teamId: personalTeam.id,
    user,
    userId: user.id,
  });


  // =========================
  // タスク作成
  // =========================

  await taskRepository.save([
    {
      title: '資料作成',
      detail: '資料作成をする',
      status: TaskStatus.TODO,
      isImportant: true,
      isUrgent: true,

      category: work,
      categoryId: work.id,

      // 開発チーム
      team: developmentTeam,
      teamId: developmentTeam.id,

      // User1が作成
      creator: user,
      createdBy: user.id,

      // User2が担当
      assignee: user2,
      assigneeId: user2.id,
    },

    {
      title: '会議',
      detail: '12時から',
      status: TaskStatus.IN_PROGRESS,
      isImportant: true,
      isUrgent: true,

      category: work,
      categoryId: work.id,

      // 開発チーム
      team: developmentTeam,
      teamId: developmentTeam.id,

      // User2が作成
      creator: user2,
      createdBy: user2.id,

      // User2が担当
      assignee: user2,
      assigneeId: user2.id,
    },

    {
      title: '映画を見る',
      detail: 'アマプラで見る',
      status: TaskStatus.TODO,
      isImportant: false,
      isUrgent: false,

      category: hobby,
      categoryId: hobby.id,

      // 個人チーム
      team: personalTeam,
      teamId: personalTeam.id,

      // User1が作成
      creator: user,
      createdBy: user.id,

      // User1が担当
      assignee: user,
      assigneeId: user.id,
    },

    {
      title: 'ゲーム',
      detail: 'あああ',
      status: TaskStatus.DONE,
      isImportant: false,
      isUrgent: false,

      category: hobby,
      categoryId: hobby.id,

      // 個人チーム
      team: personalTeam,
      teamId: personalTeam.id,

      // User1が作成
      creator: user,
      createdBy: user.id,

      // 担当者なし
      assignee: null,
      assigneeId: null,
    },
  ]);


  console.log('Seed completed');

  await AppDataSource.destroy();
}

seed().catch((error) => {
  console.error('Seed failed:', error);
  process.exit(1);
});
