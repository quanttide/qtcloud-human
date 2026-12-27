import { ROUTE_PATHS } from '../routes'
import type { Handbook } from '../models/training'

// 培训手册：把真实业务里的经验沉淀为可照做的步骤（站内页面，内容原样收录于 src/handbooks/）
export const HANDBOOKS: Handbook[] = [
  {
    id: 'class-work-monitor-guide',
    title: '新作品链接监测装置 · 搭建与操作步骤',
    source: '量潮课堂 · 运营工具搭建手册',
    summary:
      '把「群里发作品链接 → 自动识别 → 去重查库 → 私聊确认是否收录」这套流程，做成任何人都能照着搭起来的标准步骤。不用写代码，照着复制粘贴即可。',
    url: ROUTE_PATHS.handbookClassWorkMonitorGuide,
  },
]
