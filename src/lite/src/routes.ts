// 路由路径与链接地址的唯一来源
export const ROUTE_PATHS = {
  home: '/',
  training: '/training',
} as const

// 站外连接：studio（人事云工作台）与培训手册
export const EXTERNAL_LINKS = {
  studio: 'https://studio.human.cloud.quanttide.com',
  classWorkMonitorGuide:
    'https://class-work-monitor-guide.app.workbuddy.host/?sharecode=6H26AACKC4',
} as const
