import { describe, it, expect, afterEach } from 'vitest'
import { render, screen, cleanup } from '@testing-library/react'
import '@testing-library/jest-dom/vitest'
import App from './App'

// 冒烟：个人主页必须渲染出界面，未知路由回首页。白屏会在这里失败
describe('页面渲染冒烟', () => {
  it('渲染个人主页', () => {
    window.history.pushState({}, '', '/')
    render(<App />)
    expect(screen.getAllByText(/个人主页/).length).toBeGreaterThan(0)
  })

  it('未知路径重定向到首页', () => {
    window.history.pushState({}, '', '/whatever')
    render(<App />)
    expect(screen.getAllByText(/个人主页/).length).toBeGreaterThan(0)
  })

  it('主页含擅长、协作习惯与 AI 动态', () => {
    window.history.pushState({}, '', '/')
    render(<App />)
    expect(screen.getByText('擅长')).toBeInTheDocument()
    expect(screen.getByText('文档先行，异步可回')).toBeInTheDocument()
    expect(screen.getByText('AI 实时更新')).toBeInTheDocument()
    expect(screen.getByText('课堂实践')).toBeInTheDocument()
  })

  it('擅长项带佐证', () => {
    window.history.pushState({}, '', '/')
    render(<App />)
    expect(screen.getByText('数据管道')).toBeInTheDocument()
    expect(screen.getByText('作品 3')).toBeInTheDocument()
  })

  it('导航含 studio 连接引用', () => {
    window.history.pushState({}, '', '/')
    render(<App />)
    const studio = screen.getByRole('link', { name: 'Studio' })
    expect(studio).toHaveAttribute('href', 'https://studio.human.cloud.quanttide.com')
    expect(studio).toHaveAttribute('target', '_blank')
  })
})

afterEach(cleanup)
