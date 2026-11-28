import { useEffect, useRef, useState } from 'react'

/* ---------- 代码高亮原子 ---------- */

const tokSpan = (cls) => (arg) => {
  // 兼容两种用法:<Tk.p>…</Tk.p>(props 对象)与 {Tk.p('…')}(字符串)
  const children = typeof arg === 'string' ? arg : arg?.children
  return <span className={cls}>{children}</span>
}

export const Tk = {
  k: tokSpan('tk-k'), // keyword
  t: tokSpan('tk-t'), // tag / component
  a: tokSpan('tk-a'), // attr
  s: tokSpan('tk-s'), // string
  n: tokSpan('tk-n'), // number / accent
  c: tokSpan('tk-c'), // comment
  p: tokSpan('tk-p'), // punctuation
}

export function CodeWindow({ file, lang = 'tsx', children }) {
  const preRef = useRef(null)
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    const text = preRef.current ? preRef.current.innerText : ''
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      /* 剪贴板不可用时静默 */
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className="codeWin">
      <div className="codeWinBar">
        <span className="codeWinFile">{file}</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
          <button type="button" className={`codeCopy${copied ? ' copied' : ''}`} onClick={copy}>
            {copied ? '已复制 ✓' : '复制'}
          </button>
          <span className="codeWinLang">{lang}</span>
        </span>
      </div>
      <pre ref={preRef}>
        <code>{children}</code>
      </pre>
    </div>
  )
}

export function MiniCode({ children }) {
  return (
    <div className="miniCodeWin">
      <pre>
        <code>{children}</code>
      </pre>
    </div>
  )
}

/* ---------- 复制安装命令 ---------- */

export function InstallChip({ cmd = 'npm install @base-ui/react', dark = false }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(cmd)
    } catch {
      /* 剪贴板不可用时静默 */
    }
    setCopied(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setCopied(false), 1600)
  }

  return (
    <button
      type="button"
      className={`${dark ? 'installDark' : 'installChip'}${copied ? ' copied' : ''}`}
      onClick={copy}
      aria-label={`复制 ${cmd}`}
    >
      <span className="cmdTxt">{cmd}</span>
      {copied ? (
        <svg className="copyIco" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 8.5 6 12l7.5-8" /></svg>
      ) : (
        <svg className="copyIco" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><rect x="5.5" y="5.5" width="8" height="9" rx="1.6" /><path d="M10.5 3.5v-.7A1.8 1.8 0 0 0 8.7 1H4.3a1.8 1.8 0 0 0-1.8 1.8v6.4A1.8 1.8 0 0 0 4.3 11h.7" /></svg>
      )}
    </button>
  )
}

/* ---------- 滚动显现 ---------- */

export function useRevealOnScroll() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const els = Array.from(document.querySelectorAll('[data-reveal]'))

    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('revealed'))
      return undefined
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )

    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}

/* ---------- 卡片聚光灯(指针跟随,委托单监听) ---------- */

export function useSpotlight() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover)').matches) return undefined

    const onMove = (e) => {
      const el = e.target.closest?.('.featCard, .tile')
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
    }

    document.addEventListener('pointermove', onMove, { passive: true })
    return () => document.removeEventListener('pointermove', onMove)
  }, [])
}

/* ---------- 顶部滚动进度条 ---------- */

export function ScrollProgress() {
  const ref = useRef(null)

  useEffect(() => {
    if (window.CSS?.supports?.('animation-timeline', 'scroll()')) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      if (ref.current) ref.current.style.display = 'none'
      return undefined
    }

    let raf = 0
    const update = () => {
      const h = document.documentElement
      const max = h.scrollHeight - h.clientHeight
      const p = max > 0 ? h.scrollTop / max : 0
      if (ref.current) ref.current.style.transform = `scaleX(${p})`
    }
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(update)
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    update()
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <div className="scrollProgress" ref={ref} aria-hidden="true" />
}

/* ---------- 数字滚动(进入视口触发) ---------- */

export function CountUp({ to, decimals = 0, duration = 1300 }) {
  const ref = useRef(null)
  const [val, setVal] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced || !('IntersectionObserver' in window)) {
      setVal(to)
      return undefined
    }

    let raf = 0
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          io.disconnect()
          const t0 = performance.now()
          const tick = (now) => {
            const p = Math.min(1, (now - t0) / duration)
            const eased = 1 - Math.pow(1 - p, 3)
            setVal(to * eased)
            if (p < 1) raf = requestAnimationFrame(tick)
          }
          raf = requestAnimationFrame(tick)
        })
      },
      { threshold: 0.6 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [to, duration])

  return <span ref={ref}>{val.toFixed(decimals)}</span>
}
