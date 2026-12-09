// 员工档案页：以界面形态演示产品功能——档案单页、关系时间轴、AI 维护的个人主页、双模式
const relationTimeline = [
  { stage: '入职', date: '2024-03', done: true },
  { stage: '试用期通过', date: '2024-09', done: true },
  { stage: '晋升', date: '2025-07', done: true },
  { stage: '续期评估', date: '2026-03', done: false },
]

const homeFeed = [
  { title: '导出流水线重构', tag: '绩效已同步' },
  { title: '带教 2 名实习生', tag: '培训已同步' },
  { title: '招聘初筛 36 份简历', tag: '员工关系已同步' },
]

const modules = ['档案', '员工关系', '培训', '绩效', '薪酬']

function Profile() {
  return (
    <main className="profile">
      <div className="window">
        <div className="window-bar">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
          <span className="window-title">人事云 · 员工档案</span>
        </div>

        <header className="profile-head">
          <div className="avatar">档</div>
          <div className="identity">
            <h2>示例员工</h2>
            <div className="identity-tags">
              <span className="tag">全栈工程师</span>
              <span className="tag">职级 P6</span>
              <span className="badge badge-on">在职</span>
            </div>
          </div>
          <div className="head-stats">
            <div className="stat">
              <b>12</b>
              <span>培训课时</span>
            </div>
            <div className="stat">
              <b>A</b>
              <span>绩效</span>
            </div>
            <div className="stat">
              <b>2年</b>
              <span>司龄</span>
            </div>
          </div>
        </header>

        <nav className="profile-tabs">
          {modules.map((name, i) => (
            <span key={name} className={i === 0 ? 'tab active' : 'tab'}>
              {name}
            </span>
          ))}
        </nav>

        <div className="profile-body">
          <section className="panel">
            <h3>员工关系</h3>
            <ul className="timeline">
              {relationTimeline.map((item) => (
                <li key={item.stage} className={item.done ? 'done' : 'pending'}>
                  <span className="node" />
                  <span className="stage">{item.stage}</span>
                  <span className="date">{item.date}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h3>个人主页</h3>
              <span className="badge badge-ai">AI 实时更新</span>
            </div>
            <ul className="feed">
              {homeFeed.map((item) => (
                <li key={item.title}>
                  <span className="feed-title">{item.title}</span>
                  <span className="feed-tag">{item.tag}</span>
                </li>
              ))}
            </ul>
            <div className="panel-foot">
              <span className="link-chip">主页链接 · 对外可分享</span>
            </div>
          </section>
        </div>

        <footer className="mode-row">
          <span className="mode-label">使用场景</span>
          <div className="segment">
            <span className="seg active">内部管理</span>
            <span className="seg">课堂实践</span>
          </div>
        </footer>
      </div>
    </main>
  )
}

export default Profile
