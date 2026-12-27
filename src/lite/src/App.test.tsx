import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import App from './App'
import { ROUTE_PATHS } from './routes'

// 冒烟：首页与培训模块必须渲染出界面，未知路由回首页。白屏会在这里失败
describe('页面渲染冒烟', () => {
  it('首页渲染培训模块入口', () => {
    window.history.pushState({}, '', '/')
    render(<App />)
    expect(screen.getByRole('heading', { name: /人事云 · 轻量端/ })).toBeInTheDocument()
    expect(screen.getByText('进入模块 →')).toBeInTheDocument()
  })

  it('未知路径重定向到首页', () => {
    window.history.pushState({}, '', '/whatever')
    render(<App />)
    expect(screen.getByRole('heading', { name: /人事云 · 轻量端/ })).toBeInTheDocument()
  })

  it('培训模块渲染培训手册，不含演示数据', () => {
    window.history.pushState({}, '', '/training')
    render(<App />)
    expect(screen.getByRole('heading', { name: '培训', level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '主线任务进度' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '带教反馈' })).toBeInTheDocument()
    expect(screen.getAllByText(/暂无数据/)).toHaveLength(2)
    expect(screen.queryByText('张同学')).not.toBeInTheDocument()
    expect(screen.queryByText('招聘邮箱初筛实操')).not.toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '培训手册' })).toBeInTheDocument()
    const guide = screen.getByRole('link', {
      name: '新作品链接监测装置 · 搭建与操作步骤',
    })
    expect(guide).toHaveAttribute('href', ROUTE_PATHS.handbookClassWorkMonitorGuide)
    expect(guide).not.toHaveAttribute('target')
  })

  it('培训手册页原样呈现教程内容', () => {
    window.history.pushState({}, '', ROUTE_PATHS.handbookClassWorkMonitorGuide)
    const { container } = render(<App />)
    expect(
      screen.getByRole('heading', { name: '新作品链接监测装置 · 搭建与操作步骤' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: /先弄清这套装置是怎么工作的/ }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /建三张数据表/ })).toBeInTheDocument()
    const text = container.textContent ?? ''
    expect(text).toContain('CREATE TABLE IF NOT EXISTS students')
    expect(text).toContain(
      'FREQ=HOURLY;INTERVAL=1;BYHOUR=9,10,11,12,13,14,15,16,17,18,19,20,21,22;BYMINUTE=10',
    )
    expect(text).toContain('一页速查：搭新装置只需替换这 6 处')
    expect(container.querySelectorAll('button.copy')).toHaveLength(5)
  })

  it('导航含培训入口与 studio 连接引用', () => {
    window.history.pushState({}, '', '/')
    render(<App />)
    expect(screen.getByRole('link', { name: '培训' })).toHaveAttribute('href', '/training')
    const studio = screen.getByRole('link', { name: 'Studio' })
    expect(studio).toHaveAttribute('href', 'https://studio.human.cloud.quanttide.com')
    expect(studio).toHaveAttribute('target', '_blank')
  })
})

afterEach(cleanup)
