// 培训契约（对齐 studio 培训页 models/training.dart）：
// 页面主体 = 主线任务进度（任务、起止时间、状态），带教反馈辅助呈现；
// 培训手册 = 以真实业务为教材的经验沉淀，指向可照做的搭建与操作步骤。

export type TaskStatus = 'todo' | 'doing' | 'done'

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  todo: '未开始',
  doing: '进行中',
  done: '已完成',
}

export interface TrainingTask {
  id: string
  title: string
  startDate: string | null
  endDate: string | null
  status: TaskStatus
  note: string | null
}

export interface TrainingFeedback {
  mentor: string
  content: string
  next: string | null
}

export interface Training {
  id: string
  trainee: string
  identity: string
  phase: string
  cycle: string
  mentor: string
  tasks: TrainingTask[]
  feedback: TrainingFeedback
}

export interface Handbook {
  id: string
  title: string
  source: string
  summary: string
  url: string
}

/** 主线任务起止时间的展示文案：未排期显示「待安排」 */
export function taskDateText(task: TrainingTask): string {
  if (task.startDate === null && task.endDate === null) return '待安排'
  if (task.startDate === task.endDate || task.endDate === null) return task.startDate ?? ''
  return `${task.startDate} 至 ${task.endDate}`
}
