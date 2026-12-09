// 个人主页：以界面形态演示——人自我介绍擅长与协作习惯，动态由 AI 实时更新，双场景可用
const strengths = [
  { name: '数据管道', proofs: ['作品 3', '评审通过 5 次'] },
  { name: '带教新人', proofs: ['带教 2 人'] },
  { name: '跨端联调', proofs: ['联调 4 个项目'] },
]

const habits = [
  { label: '沟通', value: '文档先行，异步可回' },
  { label: '节奏', value: '每日一次同步' },
  { label: '反馈', value: '直接给结论' },
  { label: '深度工作', value: '上午不排会' },
]

const feed = [
  { title: '导出流水线重构上线', tag: '来自项目' },
  { title: '带教第 2 名实习生完成首次交付', tag: '来自培训' },
  { title: '招聘初筛 36 份简历', tag: '来自员工关系' },
]

function Profile() {
  return (
    <main className="profile">
      <div className="window">
        <div className="window-bar">
          <span className="dot" />
          <span className="dot" />
          <span className="dot" />
          <span className="window-title">人事云 · 个人主页</span>
        </div>

        <header className="profile-head">
          <div className="avatar">示</div>
          <div className="identity">
            <h2>示例成员</h2>
            <div className="identity-tags">
              <span className="tag tag-live">正在找协作</span>
              <span className="tag">全栈工程</span>
            </div>
          </div>
          <span className="link-chip">主页链接 · 对外可分享</span>
        </header>

        <div className="profile-body">
          <section className="panel">
            <h3>擅长</h3>
            <ul className="strength-list">
              {strengths.map((item) => (
                <li key={item.name}>
                  <span className="strength-name">{item.name}</span>
                  <span className="proofs">
                    {item.proofs.map((proof) => (
                      <span key={proof} className="proof">
                        {proof}
                      </span>
                    ))}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="panel">
            <div className="panel-head">
              <h3>协作习惯</h3>
              <span className="badge badge-ai">AI 实时更新</span>
            </div>
            <ul className="habit-list">
              {habits.map((item) => (
                <li key={item.label}>
                  <span className="habit-label">{item.label}</span>
                  <span className="habit-value">{item.value}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="panel panel-wide">
          <h3>最近在做</h3>
          <ul className="feed">
            {feed.map((item) => (
              <li key={item.title}>
                <span className="feed-title">{item.title}</span>
                <span className="feed-tag">{item.tag}</span>
              </li>
            ))}
          </ul>
        </section>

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
