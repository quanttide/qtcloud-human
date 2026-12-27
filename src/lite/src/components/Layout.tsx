import type { ReactNode } from 'react'
import { EXTERNAL_LINKS, ROUTE_PATHS } from '../routes'

// 站点外框：导航 + 内容区，路由出口由调用方以 children 传入
function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="app">
      <nav className="site-nav">
        <div className="nav-inner">
          <a className="site-brand" href={ROUTE_PATHS.home}>
            量潮人事云 Lite
          </a>
          <div className="site-links">
            <a href={ROUTE_PATHS.training}>培训</a>
            <a href={EXTERNAL_LINKS.studio} target="_blank" rel="noreferrer">
              Studio
            </a>
          </div>
        </div>
      </nav>

      <div className="content">{children}</div>
    </div>
  )
}

export default Layout
