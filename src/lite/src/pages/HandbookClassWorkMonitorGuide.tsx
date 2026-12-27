import { useEffect, useRef } from 'react'
import guideHtml from '../handbooks/class-work-monitor-guide.html?raw'
import '../handbooks/class-work-monitor-guide.css'

// 培训手册《新作品链接监测装置 · 搭建与操作步骤》：
// 原样收录站内页面（正文、表格、代码块与样式搬运自原页，仅移除外站统计脚本）
function HandbookClassWorkMonitorGuide() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const onClick = (event: MouseEvent) => {
      const target = event.target
      if (!(target instanceof HTMLElement)) return
      const button = target.closest('button.copy')
      if (!(button instanceof HTMLButtonElement) || !container.contains(button)) {
        return
      }
      const pre = button.closest('.codebox')?.querySelector('pre')
      if (!pre) return

      const selectText = () => {
        const range = document.createRange()
        range.selectNodeContents(pre)
        const selection = window.getSelection()
        selection?.removeAllRanges()
        selection?.addRange(range)
        button.textContent = '请按 Ctrl+C'
      }

      const clipboard = navigator.clipboard
      if (!clipboard) {
        selectText()
        return
      }
      clipboard
        .writeText(pre.innerText)
        .then(() => {
          const previous = button.textContent
          button.textContent = '已复制'
          window.setTimeout(() => {
            button.textContent = previous
          }, 1400)
        })
        .catch(selectText)
    }

    container.addEventListener('click', onClick)
    return () => container.removeEventListener('click', onClick)
  }, [])

  return (
    <main className="handbook-page">
      <div
        ref={containerRef}
        className="handbook-guide"
        dangerouslySetInnerHTML={{ __html: guideHtml }}
      />
    </main>
  )
}

export default HandbookClassWorkMonitorGuide
