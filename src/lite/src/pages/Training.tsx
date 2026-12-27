import { HANDBOOKS } from '../data/training'

// 培训模块：主线任务进度、带教反馈（待接入数据源）与培训手册
function Training() {
  return (
    <main className="training">
      <header className="training-head">
        <h1>培训</h1>
        <p>以真实业务为教材，进度即授权阶段；培养的终点是沉淀为手册、教别人干。</p>
      </header>

      <section className="panel" aria-labelledby="tasks-title">
        <h2 id="tasks-title">主线任务进度</h2>
        <p className="empty-hint">暂无数据，待接入培训数据源。</p>
      </section>

      <section className="panel" aria-labelledby="feedback-title">
        <h2 id="feedback-title">带教反馈</h2>
        <p className="empty-hint">暂无数据，待接入培训数据源。</p>
      </section>

      <section className="panel" aria-labelledby="handbooks-title">
        <h2 id="handbooks-title">培训手册</h2>
        <ul className="handbook-list">
          {HANDBOOKS.map((handbook) => (
            <li key={handbook.id} className="handbook-item">
              <a className="handbook-title" href={handbook.url}>
                {handbook.title}
              </a>
              <span className="handbook-source">{handbook.source}</span>
              <p className="handbook-summary">{handbook.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

export default Training
