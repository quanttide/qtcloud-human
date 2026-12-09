import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import App from './App'

// 冒烟：档案页必须渲染出界面，未知路由回首页。白屏会在这里失败
describe('页面渲染冒烟', () => {
  it('渲染员工档案', () => {
    window.history.pushState({}, '', '/')
    render(<App />)
    expect(screen.getAllByText(/员工档案/).length).toBeGreaterThan(0)
  })

  it('未知路径重定向到首页', () => {
    window.history.pushState({}, '', '/whatever')
    render(<App />)
    expect(screen.getAllByText(/员工档案/).length).toBeGreaterThan(0)
  })

  it('档案界面含关系时间轴与个人主页', () => {
    window.history.pushState({}, '', '/')
    render(<App />)
    expect(screen.getByText('试用期通过')).toBeInTheDocument()
    expect(screen.getByText('AI 实时更新')).toBeInTheDocument()
    expect(screen.getByText('课堂实践')).toBeInTheDocument()
  })

  it('导航含 studio 连接引用', () => {
    window.history.pushState({}, '', '/')
    render(<App />)
    const studio = screen.getByRole('link', { name: 'Studio' })
    expect(studio).toHaveAttribute('href', 'https://human.cloud.quanttide.com')
    expect(studio).toHaveAttribute('target', '_blank')
  })
})

afterEach(cleanup)
