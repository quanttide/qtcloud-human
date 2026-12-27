import { EXTERNAL_LINKS } from '../routes'
import type { Handbook, Training } from '../models/training'

// 演示数据：与 src/studio/assets/mock/training.json 同源，待培训模块接入 provider API 后替换
export const TRAINING: Training = {
  id: 'train_001',
  trainee: '张同学',
  identity: '实习生',
  phase: '新人期',
  cycle: '2026-07 至 2026-08',
  mentor: '李指导',
  tasks: [
    {
      id: 't1',
      title: '招聘邮箱初筛实操',
      startDate: '2026-07-03',
      endDate: '2026-07-06',
      status: 'done',
      note: '示范操作后独立执行，标签流转零遗漏',
    },
    {
      id: 't2',
      title: '候选人档案整理',
      startDate: '2026-07-10',
      endDate: '2026-07-13',
      status: 'done',
      note: '主动整理档案并留下操作说明',
    },
    {
      id: 't3',
      title: '候选人回访与记录',
      startDate: '2026-07-28',
      endDate: '2026-07-28',
      status: 'done',
      note: '独立完成回访，记录规范',
    },
    {
      id: 't4',
      title: '实训基地任务：招聘政策整理',
      startDate: '2026-07-20',
      endDate: '2026-07-27',
      status: 'doing',
      note: '从一周聊天记录提炼政策草案，评审修订中',
    },
    {
      id: 't5',
      title: '政策手册沉淀（教别人干）',
      startDate: null,
      endDate: null,
      status: 'todo',
      note: '把经验沉淀为手册，验收标准：能教别人干',
    },
  ],
  feedback: {
    mentor: '李指导',
    content:
      '新人期重点是思考习惯与质量底线：交接主动、零遗漏，超出示范要求；政策整理任务中能自己消化再输出，不直接转发 AI 原文。',
    next: '推进政策手册沉淀，验收是否具备"教别人干"的能力',
  },
}

// 培训手册：把真实业务里的经验沉淀为可照做的步骤
export const HANDBOOKS: Handbook[] = [
  {
    id: 'class-work-monitor-guide',
    title: '新作品链接监测装置 · 搭建与操作步骤',
    source: '量潮课堂 · 运营工具搭建手册',
    summary:
      '把「群里发作品链接 → 自动识别 → 去重查库 → 私聊确认是否收录」做成照着步骤就能搭起来的定时巡检装置，零基础可操作。',
    url: EXTERNAL_LINKS.classWorkMonitorGuide,
  },
]
