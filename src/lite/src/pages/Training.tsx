import { HANDBOOKS, TRAINING } from '../data/training'
import { TASK_STATUS_LABELS, taskDateText } from '../models/training'

// 培训模块：主线任务进度（主体）+ 带教反馈 + 培训手册
function Training() {
  const { trainee, identity, phase, cycle, mentor, tasks, feedback } = TRAINING
  return (
    <main className="training">
      <header className="training-head">
        <h1>培训</h1>
        <p>以真实业务为教材，进度即授权阶段；培养的终点是沉淀为手册、教别人干。</p>
      </header>

      <section className="panel" aria-labelledby="summary-title">
        <h2 id="summary-title" className="sr-only">
          培训对象
        </h2>
        <h3 className="trainee-name">{trainee}</h3>
        <div className="summary-tags">
          <span className="tag">{identity}</span>
          <span className="tag">{phase}</span>
          <span className="tag">{cycle}</span>
          <span className="tag">带教人 · {mentor}</span>
        </div>
      </section>

      <section className="panel" aria-labelledby="tasks-title">
        <h2 id="tasks-title">主线任务进度</h2>
        <ol className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className="task-item">
              <div className="task-head">
                <span className="task-title">{task.title}</span>
                <span className={`status status-${task.status}`}>
                  {TASK_STATUS_LABELS[task.status]}
                </span>
              </div>
              <div className="task-meta">
                <span className="task-date">{taskDateText(task)}</span>
                {task.note && <span className="task-note">{task.note}</span>}
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="panel" aria-labelledby="feedback-title">
        <h2 id="feedback-title">带教反馈</h2>
        <p className="feedback-content">{feedback.content}</p>
        {feedback.next && <p className="feedback-next">下一步：{feedback.next}</p>}
        <p className="feedback-mentor">—— {feedback.mentor}</p>
      </section>

      <section className="panel" aria-labelledby="handbooks-title">
        <h2 id="handbooks-title">培训手册</h2>
        <ul className="handbook-list">
          {HANDBOOKS.map((handbook) => (
            <li key={handbook.id} className="handbook-item">
              <a
                className="handbook-title"
                href={handbook.url}
                target="_blank"
                rel="noreferrer"
              >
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
