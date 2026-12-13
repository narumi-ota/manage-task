export enum TaskStatus {
  TODO = 'TODO',
  IN_PROGRESS = 'IN_PROGRESS',
  DONE = 'DONE',
}

export const TaskStatusLabel: Record<TaskStatus, string> = {
  [TaskStatus.TODO]: '未着手',
  [TaskStatus.IN_PROGRESS]: '進行中',
  [TaskStatus.DONE]: '完了',
};