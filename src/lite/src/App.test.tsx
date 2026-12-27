import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import App from './App'
import { EXTERNAL_LINKS } from './routes'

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

  it('培训模块渲染主线任务进度与带教反馈', () => {
    window.history.pushState({}, '', '/training')
    render(<App />)
    expect(screen.getByRole('heading', { name: '培训', level: 1 })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '主线任务进度' })).toBeInTheDocument()
    expect(screen.getByText('招聘邮箱初筛实操')).toBeInTheDocument()
    expect(screen.getAllByText('已完成').length).toBeGreaterThan(0)
    expect(screen.getByText('进行中')).toBeInTheDocument()
    expect(screen.getByText('未开始')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: '带教反馈' })).toBeInTheDocument()
    expect(screen.getByText(/不直接转发 AI 原文/)).toBeInTheDocument()
  })

  it('培训手册收录新作品链接监测装置搭建步骤', () => {
    window.history.pushState({}, '', '/training')
    render(<App />)
    expect(screen.getByRole('heading', { name: '培训手册' })).toBeInTheDocument()
    const guide = screen.getByRole('link', { name: '新作品链接监测装置 · 搭建与操作步骤' })
    expect(guide).toHaveAttribute('href', EXTERNAL_LINKS.classWorkMonitorGuide)
    expect(guide).toHaveAttribute('target', '_blank')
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
