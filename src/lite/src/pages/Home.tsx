import { ROUTE_PATHS } from '../routes'

// 当前轻量端只有培训模块；其余模块（总览、计划、招聘、绩效、薪酬、关系）待在 Studio 之外补齐
const modules = [
  {
    name: '培训',
    description: '主线任务进度、带教反馈与培训手册——以真实业务为教材。',
    path: ROUTE_PATHS.training,
  },
]

function Home() {
  return (
    <main className="home">
      <header className="home-head">
        <h1>人事云 · 轻量端</h1>
        <p>按模块查看人事云：培训主线任务、带教反馈与经验沉淀的手册。</p>
      </header>
      <div className="module-grid">
        {modules.map((item) => (
          <a key={item.name} className="module-card" href={item.path}>
            <h2>{item.name}</h2>
            <p>{item.description}</p>
            <span className="module-go">进入模块 →</span>
          </a>
        ))}
      </div>
    </main>
  )
}

export default Home
