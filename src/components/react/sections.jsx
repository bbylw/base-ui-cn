import { useEffect, useState } from 'react'
import { Menu } from '@base-ui/react/menu'
import { Tabs } from '@base-ui/react/tabs'
import {
  STATS,
  FEATURES,
  VERSION,
  RELEASE_DATE,
  RELEASE_HIGHLIGHTS,
  PAST_RELEASES,
  CATEGORIES,
  COMPONENTS,
  UTILS,
} from './data/site.js'
import {
  Tk,
  CodeWindow,
  MiniCode,
  InstallChip,
  ScrollProgress,
} from './ui/bits.jsx'
import {
  HeroWorkbench,
  PmTabs,
  DialogDemo,
  SelectDemo,
  MenuDemo,
  FeedbackDemo,
  ConsoleDemo,
  TabsDemo,
  AccordionDemo,
  ToastDemo,
  ChevronDown,
} from './demos.jsx'

const NAV_LINKS = [
  ['features', '核心能力'],
  ['demos', '现场演示'],
  ['render', '组合之道'],
  ['quickstart', '快速开始'],
  ['components', '组件全景'],
]

const SPY_SECTIONS = ['features', 'demos', 'render', 'quickstart', 'release', 'components']

function smoothTo(hash) {
  const el = document.querySelector(hash)
  if (!el) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}

/* ---------- 品牌 ---------- */

export function LogoMark({ size = 22 }) {
  return (
    <svg width={size * 0.71} height={size} viewBox="0 0 17 24" fill="currentColor" aria-hidden="true">
      <path d="M9.5001 7.01537C9.2245 6.99837 9 7.22385 9 7.49999V23C13.4183 23 17 19.4183 17 15C17 10.7497 13.6854 7.27351 9.5001 7.01537Z" />
      <path d="M8 9.8V12V23C3.58172 23 0 19.0601 0 14.2V12V1C4.41828 1 8 4.93989 8 9.8Z" />
    </svg>
  )
}

/* ---------- 导航 ---------- */

export function Nav() {
  const [active, setActive] = useState('')

  useEffect(() => {
    let raf = 0
    const computeActive = () => {
      const first = document.getElementById(SPY_SECTIONS[0])
      if (first && first.getBoundingClientRect().top > window.innerHeight * 0.45) {
        setActive('')
        return
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 40) {
        setActive('components')
        return
      }
      const threshold = window.innerHeight * 0.4
      let current = ''
      for (const id of SPY_SECTIONS) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = id
        }
      }
      setActive(current)
    }

    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(computeActive)
    }

    computeActive()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <header className="nav">
      <ScrollProgress />
      <div className="wrap navInner">
        <a className="brand" href="#top" aria-label="Base UI — 返回顶部">
          <LogoMark />
          <span className="brandEn">Base UI</span>
        </a>
        <nav className="navLinks" aria-label="页面导航">
          {NAV_LINKS.map(([id, zh]) => (
            <a
              key={id}
              href={`#${id}`}
              className={active === id ? 'active' : undefined}
              aria-current={active === id ? 'true' : undefined}
            >
              {zh}
            </a>
          ))}
        </nav>
        <div className="navRight">
          <a
            className={`versionPill${active === 'release' ? ' active' : ''}`}
            href="#release"
            aria-current={active === 'release' ? 'true' : undefined}
            aria-label={`查看 v${VERSION} 发行说明`}
          >
            <i aria-hidden="true" /> v{VERSION}
          </a>
          <a className="navDocs" href="/react/overview/">
            文档
          </a>
          <a className="navGh" href="https://github.com/mui/base-ui" target="_blank" rel="noreferrer">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
            </svg>
            <span className="ghTxt">GitHub</span>
          </a>
          <Menu.Root>
            <Menu.Trigger className="navBurger" aria-label="打开导航菜单">
              <svg width="17" height="14" viewBox="0 0 17 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                <path d="M1 1h15M1 7h15M1 13h9" />
              </svg>
            </Menu.Trigger>
            <Menu.Portal>
              <Menu.Positioner className="popPositioner" align="end" sideOffset={10}>
                <Menu.Popup className="menuPopup navMenuPopup">
                  {NAV_LINKS.map(([id, zh]) => (
                    <Menu.Item key={id} className="menuItem" onClick={() => smoothTo(`#${id}`)}>
                      {zh}
                    </Menu.Item>
                  ))}
                  <Menu.Item className="menuItem" onClick={() => smoothTo('#release')}>
                    v{VERSION} 发行说明
                  </Menu.Item>
                  <Menu.Separator className="selSep" />
                  <Menu.Item className="menuItem" onClick={() => { window.location.href = '/react/overview/' }}>
                    文档
                  </Menu.Item>
                  <Menu.Item
                    className="menuItem"
                    onClick={() => window.open('https://github.com/mui/base-ui', '_blank', 'noopener')}
                  >
                    GitHub 仓库
                    <span className="sc">↗</span>
                  </Menu.Item>
                </Menu.Popup>
              </Menu.Positioner>
            </Menu.Portal>
          </Menu.Root>
        </div>
      </div>
    </header>
  )
}

/* ---------- Hero ---------- */

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="heroDots" aria-hidden="true" />
      <div className="wrap heroGrid">
        <div>
          <p className="kicker">Radix · Floating UI · MUI 团队联合打造</p>
          <h1 className="heroH1">
            把交互与无障碍，
            <span className="l2">
              交给 <span className="en">Base UI</span><span>.</span>
            </span>
          </h1>
          <p className="heroSub">
            一套<strong>无样式（Headless）React 组件库</strong>
            ——37 个生产级组件不携带一行预设视觉，
            却内置完整的键盘导航、焦点管理与 WAI-ARIA 语义。
            像素的最终解释权，交还给你的设计系统。
          </p>
          <div className="heroCtas">
            <a className="btn btn-accent" href="/react/overview/quick-start/">
              快速开始
            </a>
            <InstallChip cmd="npm install @base-ui/react" />
            <a className="btn btn-ghost" href="#demos">
              现场演示
              <ChevronDown width="14" height="14" />
            </a>
          </div>
          <div className="heroStats">
            {STATS.map((s) => (
              <div className="stat" key={s.en}>
                <b>
                  {s.num != null
                    ? s.num.toLocaleString('en-US', {
                        minimumFractionDigits: s.dec,
                        maximumFractionDigits: s.dec,
                      })
                    : s.raw}
                  <small>{s.unit}</small>
                </b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <HeroWorkbench />
      </div>
    </section>
  )
}

/* ---------- 跑马灯 ---------- */

export function Ticker() {
  const [paused, setPaused] = useState(false)
  const names = COMPONENTS.map((c) => c.slug)

  return (
    <div className="ticker" data-paused={paused ? 'true' : undefined}>
      <div className="tickerTrack" aria-hidden="true">
        {[0, 1].map((seq) => (
          <div className="tickerSeq" key={seq}>
            {names.map((n) => (
              <span className="tickerItem" key={`${seq}-${n}`}>{n}</span>
            ))}
          </div>
        ))}
      </div>
      <button
        type="button"
        className="tickerPause"
        onClick={() => setPaused((p) => !p)}
        aria-pressed={paused}
        aria-label={paused ? '继续组件跑马灯' : '暂停组件跑马灯'}
      >
        {paused ? (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            <path d="M3 2.2v7.6L9.5 6 3 2.2Z" />
          </svg>
        ) : (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
            <rect x="2.5" y="2" width="2.4" height="8" rx="0.6" />
            <rect x="7.1" y="2" width="2.4" height="8" rx="0.6" />
          </svg>
        )}
      </button>
    </div>
  )
}

/* ---------- 能力矩阵 ---------- */

const ATTR_PILLS = ['data-open', 'data-highlighted', 'data-checked', 'data-selected', 'data-disabled']

function AttrInteractiveDemo() {
  const [active, setActive] = useState(['data-open', 'data-selected'])

  const toggle = (attr) => {
    setActive((prev) =>
      prev.includes(attr) ? prev.filter((item) => item !== attr) : [...prev, attr],
    )
  }

  const previewAttrs = Object.fromEntries(active.map((a) => [a, '']))

  return (
    <div className="attrInteractive">
      <div className="attrDemo" role="group" aria-label="交互式切换状态属性">
        {ATTR_PILLS.map((attr) => {
          const isOn = active.includes(attr)
          return (
            <button
              key={attr}
              type="button"
              className={`attrPill${isOn ? ' on' : ''}`}
              aria-pressed={isOn}
              onClick={() => toggle(attr)}
            >
              {attr}
            </button>
          )
        })}
      </div>
      <div className="attrLiveRow">
        <div className="attrPreviewNode" {...previewAttrs}>
          <span className="attrPreviewDot" aria-hidden="true" />
          <span>预览项 · 上海节点</span>
        </div>
        <div className="attrSelectorPreview" aria-live="polite">
          <code>
            {active.length > 0
              ? `.Item${active.map((a) => `[${a}]`).join('')} { … }`
              : '.Item { /* 点击上方属性组合选择器 */ }'}
          </code>
        </div>
      </div>
    </div>
  )
}

const SIDES = ['top', 'right', 'bottom', 'left']

function FloatingPlacementDemo() {
  const [side, setSide] = useState('top')
  return (
    <div className="floatDemoWrap">
      <div className="floatSideBar" role="group" aria-label="切换弹出层方位">
        {SIDES.map((s) => (
          <button
            key={s}
            type="button"
            className={`attrPill${side === s ? ' on' : ''}`}
            aria-pressed={side === s}
            onClick={() => setSide(s)}
          >
            {s}
          </button>
        ))}
      </div>
      <div className="floatDemoStage" data-side={side}>
        <div className="floatAnchor">Anchor</div>
        <div className="floatPopover" data-side={side} aria-live="polite">
          Popup · {side}
        </div>
      </div>
      <p className="floatDemoMeta">
        <code>data-side="{side}" · sideOffset={'{8}'} · 边界自动翻转</code>
      </p>
    </div>
  )
}

function FeatureExtras({ id }) {
  if (id === 'headless') return <AttrInteractiveDemo />

  if (id === 'accessible') {
    return (
      <div className="a11yKeys" aria-label="内置键盘与无障碍特性">
        <span className="a11yChip"><kbd>Tab</kbd> 焦点圈定</span>
        <span className="a11yChip"><kbd>Esc</kbd> 安全归还</span>
        <span className="a11yChip"><kbd>↑↓</kbd> 列表导航</span>
        <span className="a11yChip">WAI-ARIA 自动关联</span>
      </div>
    )
  }

  if (id === 'composition') {
    return (
      <div className="featChipCode">
        <MiniCode>
          <Tk.c>{'// 行为叠加在你的组件上'}</Tk.c>
          {'\n'}
          {'<'}
          <Tk.t>Dialog.Trigger</Tk.t>
          {' '}
          <Tk.a>render</Tk.a>
          {Tk.p('={')}
          {'<'}<Tk.t>MyButton</Tk.t> {'/>'}
          {Tk.p('}')}
          {' />'}
        </MiniCode>
      </div>
    )
  }

  if (id === 'floating') return <FloatingPlacementDemo />

  if (id === 'forms') {
    return (
      <div className="formAnatomy">
        <div className="formAnatomyHead">
          <code>Field.Root</code>
          <span>自动绑定可访问性 ID</span>
        </div>
        <div className="formAnatomyGrid">
          <span className="formNode"><code>Label</code><small>for</small></span>
          <span className="formNode"><code>Control</code><small>aria-describedby</small></span>
          <span className="formNode"><code>Description</code><small>辅助说明</small></span>
          <span className="formNode"><code>Error</code><small>aria-invalid</small></span>
        </div>
      </div>
    )
  }

  if (id === 'performance') {
    return (
      <div className="perfBars">
        <div className="perfRow">
          <div className="perfHead">
            <span>弹窗挂载耗时下降</span>
            <b>至高 50%</b>
          </div>
          <div className="perfTrack" aria-hidden="true">
            <span className="perfFill" style={{ width: '50%' }} />
          </div>
        </div>
        <div className="perfRow">
          <div className="perfHead">
            <span>弹窗卸载耗时下降</span>
            <b>至高 85%</b>
          </div>
          <div className="perfTrack" aria-hidden="true">
            <span className="perfFill" style={{ width: '85%' }} />
          </div>
        </div>
        <p className="perfFoot">v1.5+ 交互级挂载拆分 · 单包 tree-shaking</p>
      </div>
    )
  }

  return null
}

function FeatureCard({ f, idx }) {
  return (
    <article
      className={`featCard span${f.span}`}
      data-reveal
      style={{ '--rd': idx % 2 }}
    >
      <div className="featMeta">
        <span className="featTag">{f.tag}</span>
        <a className="featLink" href={f.href} aria-label={`阅读 ${f.title} 文档`}>
          文档 ↗
        </a>
      </div>
      <h3>{f.title}</h3>
      <p>{f.body}</p>
      <FeatureExtras id={f.id} />
    </article>
  )
}

export function Features() {
  return (
    <section className="features" id="features">
      <div className="wrap">
        <div className="sectionHead" data-reveal>
          <div className="sectionIndex" aria-hidden="true">01</div>
          <div className="sectionTitle">
            <h2>为什么是无头？</h2>
            <p>
              组件库替你做对「难而正确」的部分——状态机、可访问性、定位引擎；
              视觉从第一天起就 100% 属于你。这不是妥协，而是分工。
            </p>
          </div>
        </div>
        <div className="featGrid">
          {FEATURES.map((f, i) => (
            <FeatureCard f={f} idx={i} key={f.id} />
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------- 现场演示 ---------- */

const TILES = [
  {
    id: 'dialog',
    tag: 'DIALOG',
    zh: '对话框',
    span: 5,
    foot: 'FOCUS TRAP · ESC 关闭 · 滚动锁定',
    docHref: '/react/components/dialog/',
    Comp: DialogDemo,
  },
  {
    id: 'console',
    tag: 'CONSOLE',
    zh: '控制台',
    span: 7,
    foot: 'SWITCH · CHECKBOX · SLIDER · NUMBER-FIELD',
    docHref: '/react/components/number-field/',
    Comp: ConsoleDemo,
    full: true,
  },
  {
    id: 'tabs',
    tag: 'TABS',
    zh: '标签页',
    span: 6,
    foot: 'INDICATOR 由 STATE 驱动 · 自动跟随',
    docHref: '/react/components/tabs/',
    Comp: TabsDemo,
    full: true,
  },
  {
    id: 'accordion',
    tag: 'ACCORDION',
    zh: '手风琴',
    span: 6,
    foot: 'APG 键盘规范 · 平滑高度过渡',
    docHref: '/react/components/accordion/',
    Comp: AccordionDemo,
    full: true,
  },
  {
    id: 'select',
    tag: 'SELECT',
    zh: '选择器',
    span: 4,
    foot: '类型预筛 · 隐藏 input 收值',
    docHref: '/react/components/select/',
    Comp: SelectDemo,
  },
  {
    id: 'menu',
    tag: 'MENU',
    zh: '菜单',
    span: 4,
    foot: 'CHECKBOX ITEM · 分隔线',
    docHref: '/react/components/menu/',
    Comp: MenuDemo,
  },
  {
    id: 'feedback',
    tag: 'FEEDBACK',
    zh: '反馈组',
    span: 4,
    foot: 'TOOLTIP + POPOVER · FLOATING UI',
    docHref: '/react/components/popover/',
    Comp: FeedbackDemo,
    full: true,
  },
]

function Tile({ t, idx }) {
  const { Comp } = t
  return (
    <article className={`tile span${t.span}`} data-reveal style={{ '--rd': idx % 3 }}>
      <header className="tileHead">
        <span className="tileTag">{t.tag}</span>
        <div className="tileHeadRight">
          <span className="tileZh">{t.zh}</span>
          <a className="tileDocLink" href={t.docHref} aria-label={`查看 ${t.zh} 文档`}>
            文档 ↗
          </a>
        </div>
      </header>
      <div
        className="tileBody"
        style={
          t.full
            ? { justifyContent: 'center' }
            : undefined
        }
      >
        <Comp />
      </div>
      <footer className="tileFoot">{t.foot}</footer>
    </article>
  )
}

export function Gallery() {
  return (
    <section className="gallery" id="demos">
      <div className="wrap">
        <div className="sectionHead" data-reveal>
          <div className="sectionIndex" aria-hidden="true">02</div>
          <div className="sectionTitle">
            <h2>现场演示：本页由 Base UI 驱动</h2>
            <p>
              下方每一个可交互元素都是 <strong>@base-ui/react@{VERSION}</strong> 的真实组件——
              包括这个页面的导航、标签页与通知。不是截图，不是仿制，就是它本尊。
            </p>
          </div>
        </div>
        <div className="demoGrid">
          {TILES.map((t, i) => (
            <Tile t={t} idx={i} key={t.id} />
          ))}
          <article className="tile span12" data-reveal>
            <header className="tileHead">
              <span className="tileTag">TOAST</span>
              <div className="tileHeadRight">
                <span className="tileZh">通知</span>
                <a className="tileDocLink" href="/react/components/toast/" aria-label="查看通知文档">
                  文档 ↗
                </a>
              </div>
            </header>
            <div className="tileBody toastTileBody">
              <div className="toastCopy">
                <b>Provider / Manager 双 API</b>
                <p>
                  useToastManager 负责入队与限时，Viewport 渲染在根节点之外——
                  点击右侧按钮试试，连续点击可体验多条通知堆叠队列。
                </p>
              </div>
              <ToastDemo />
            </div>
            <footer className="tileFoot">QUEUE · AUTO-DISMISS · SWIPE</footer>
          </article>
        </div>
      </div>
    </section>
  )
}

/* ---------- render API 暗色带 ---------- */

const RENDER_PROTOCOLS = [
  {
    id: 'element',
    title: 'render 元素',
    desc: '把 Trigger 直接换成你的按钮组件，事件处理、aria 属性与 ref 原样合并注入。',
    file: 'dialog-trigger.tsx',
    lang: 'react',
    code: (
      <>
        <Tk.c>{'/* 你的按钮，它的行为 */'}</Tk.c>
        {'\n'}
        {'<'}<Tk.t>Dialog.Root</Tk.t>{'>'}
        {'\n  '}
        {'<'}<Tk.t>Dialog.Trigger</Tk.t> <Tk.a>render</Tk.a>{Tk.p('=')}
        {'{'}
        {'<'}<Tk.t>MyButton</Tk.t> <Tk.a>variant</Tk.a>{Tk.p('="')}<Tk.s>cta</Tk.s>{Tk.p('"')}{' />'}
        {Tk.p('}')}
        {'>'}
        {'\n    '}
        打开偏好设置
        {'\n  '}
        {'</'}<Tk.t>Dialog.Trigger</Tk.t>{'>'}
        {'\n  '}
        {'<'}<Tk.t>Dialog.Portal</Tk.t>{'>'}
        {'\n    '}
        {'<'}<Tk.t>Dialog.Backdrop</Tk.t> <Tk.a>className</Tk.a>{Tk.p('="')}<Tk.s>veil</Tk.s>{Tk.p('"')}{' />'}
        {'\n    '}
        {'<'}<Tk.t>Dialog.Popup</Tk.t> <Tk.a>className</Tk.a>{Tk.p('="')}<Tk.s>sheet</Tk.s>{Tk.p('"')}{'>'}
        {'\n      '}
        …
        {'\n    '}
        {'</'}<Tk.t>Dialog.Popup</Tk.t>{'>'}
        {'\n  '}
        {'</'}<Tk.t>Dialog.Portal</Tk.t>{'>'}
        {'\n'}
        {'</'}<Tk.t>Dialog.Root</Tk.t>{'>'}
      </>
    ),
  },
  {
    id: 'fn',
    title: 'render 函数',
    desc: '(props, state) => ReactElement——拿到组件内部状态，再由你决定如何渲染分支。',
    file: 'render-fn.tsx',
    lang: 'react',
    code: (
      <>
        <Tk.c>{'/* 根据组件 state 定制渲染内容 */'}</Tk.c>
        {'\n'}
        {'<'}<Tk.t>Switch.Root</Tk.t>
        {'\n  '}
        <Tk.a>render</Tk.a>{Tk.p('={')}
        <Tk.p>(</Tk.p><Tk.a>props</Tk.a>{Tk.p(', ')}<Tk.a>state</Tk.a><Tk.p>{') => ('}</Tk.p>
        {'\n    '}
        {'<'}<Tk.t>button</Tk.t> {'{'}...<Tk.a>props</Tk.a>{'}'} <Tk.a>className</Tk.a>{Tk.p('="')}<Tk.s>pill-btn</Tk.s>{Tk.p('"')}{'>'}
        {'\n      '}
        {'{'}<Tk.a>state</Tk.a>.<Tk.n>checked</Tk.n> ? <Tk.s>'已启用'</Tk.s> : <Tk.s>'已暂停'</Tk.s>{'}'}
        {'\n    '}
        {'</'}<Tk.t>button</Tk.t>{'>'}
        {'\n  '}
        <Tk.p>{')}'}</Tk.p>
        {'\n'}
        {'/>'}
      </>
    ),
  },
  {
    id: 'hook',
    title: 'useRender Hook',
    desc: '让你自己封装的设计系统组件，也能原生支持与 Base UI 完全一致的 render 协议。',
    file: 'use-render.ts',
    lang: 'hook',
    code: (
      <>
        <Tk.k>import</Tk.k> {'{ '} <Tk.t>useRender</Tk.t> {' } '} <Tk.k>from</Tk.k> <Tk.s>'@base-ui/react/use-render'</Tk.s>{Tk.p(';')}
        {'\n\n'}
        <Tk.k>export function</Tk.k> <Tk.t>ActionButton</Tk.t>{Tk.p('({ ')}<Tk.a>render</Tk.a>{Tk.p(', ...')}<Tk.a>other</Tk.a>{Tk.p(' }) {')}
        {'\n  '}
        <Tk.k>return</Tk.k> <Tk.t>useRender</Tk.t>{Tk.p('({')}
        {'\n    '}
        <Tk.a>defaultTagName</Tk.a>{Tk.p(': ')}<Tk.s>'button'</Tk.s>{Tk.p(',')}
        {'\n    '}
        <Tk.a>render</Tk.a>{Tk.p(',')}
        {'\n    '}
        <Tk.a>props</Tk.a>{Tk.p(': { className: ')}<Tk.s>'ds-btn'</Tk.s>{Tk.p(', ...')}<Tk.a>other</Tk.a>{Tk.p(' },')}
        {'\n  '}
        {Tk.p('});')}
        {'\n'}
        {Tk.p('}')}
      </>
    ),
  },
  {
    id: 'types',
    title: '类型推导与导出',
    desc: '回调参数类型随被渲染元素自动收窄；v1.9 起 CssVariables 与 DataAttributes 可直接导入。',
    file: 'types-v19.ts',
    lang: 'ts',
    code: (
      <>
        <Tk.k>import type</Tk.k> {'{ '}
        <Tk.t>Select</Tk.t>{Tk.p(', ')}
        <Tk.t>CssVariables</Tk.t>{Tk.p(', ')}
        <Tk.t>DataAttributes</Tk.t>
        {' } '} <Tk.k>from</Tk.k> <Tk.s>'@base-ui/react/select'</Tk.s>{Tk.p(';')}
        {'\n\n'}
        <Tk.k>type</Tk.k> <Tk.t>PopupVars</Tk.t> = <Tk.t>CssVariables</Tk.t>{'<'}<Tk.t>Select.Positioner.CssVars</Tk.t>{'>'}{Tk.p(';')}
        {'\n'}
        <Tk.k>type</Tk.k> <Tk.t>ItemAttrs</Tk.t> = <Tk.t>DataAttributes</Tk.t>{'<'}<Tk.t>Select.Item.DataAttributes</Tk.t>{'>'}{Tk.p(';')}
        {'\n\n'}
        <Tk.c>{'// 主题 token 与 data-* 状态首次获得完整类型检查'}</Tk.c>
      </>
    ),
  },
]

export function RenderApi() {
  return (
    <section className="renderApi" id="render">
      <div className="renderApiGridBg" aria-hidden="true" />
      <div className="wrap">
        <div className="sectionHead" data-reveal>
          <div className="sectionIndex" aria-hidden="true">03</div>
          <div className="sectionTitle">
            <h2>一个 render 属性，统一一切</h2>
            <p>
              不需要克隆元素、不需要 context 钻取、不需要放弃你已有的按钮组件。
              Base UI 用一条协议解决了「行为库」与「设计系统」的对接问题。{' '}
              <a className="renderGuideLink" href="/react/handbook/composition/">
                阅读组合指南 ↗
              </a>
            </p>
          </div>
        </div>
        <Tabs.Root defaultValue="element" orientation="vertical" className="renderApiGrid">
          <Tabs.List className="renderBullets" aria-label="render 协议用法切换" data-reveal>
            {RENDER_PROTOCOLS.map((item) => (
              <Tabs.Tab key={item.id} value={item.id} className="renderBulletTab">
                <span className="renderBulletGem" aria-hidden="true" />
                <span className="renderBulletCopy">
                  <b>{item.title}</b>
                  <span>{item.desc}</span>
                </span>
              </Tabs.Tab>
            ))}
          </Tabs.List>
          <div className="renderPanels" data-reveal style={{ '--rd': 1 }}>
            {RENDER_PROTOCOLS.map((item) => (
              <Tabs.Panel key={item.id} value={item.id} className="renderPanel">
                <CodeWindow file={item.file} lang={item.lang}>
                  {item.code}
                </CodeWindow>
              </Tabs.Panel>
            ))}
          </div>
        </Tabs.Root>
      </div>
    </section>
  )
}

/* ---------- 快速开始 ---------- */

const SELECT_SNIPPET = (
  <>
    <Tk.k>import</Tk.k>
    {' { '}
    <Tk.t>Select</Tk.t>
    {' } '}
    <Tk.k>from</Tk.k>
    {' '}
    <Tk.s>'@base-ui/react/select'</Tk.s>
    {Tk.p(';')}
    {'\n\n'}
    {'<'}<Tk.t>Select.Root</Tk.t> <Tk.a>items</Tk.a>{Tk.p('={regions}')}{'>'}
    {'\n  '}
    {'<'}<Tk.t>Select.Trigger</Tk.t>{'>'}
    {'\n    '}
    {'<'}<Tk.t>Select.Value</Tk.t> {'/>'}
    {'\n  '}
    {'</'}<Tk.t>Select.Trigger</Tk.t>{'>'}
    {'\n  '}
    {'<'}<Tk.t>Select.Portal</Tk.t>{'>'}
    {'\n    '}
    {'<'}<Tk.t>Select.Positioner</Tk.t> <Tk.a>sideOffset</Tk.a>{Tk.p('={')}<Tk.n>8</Tk.n>{Tk.p('}')}{'>'}
    {'\n      '}
    {'<'}<Tk.t>Select.Popup</Tk.t>{'>'}
    {'\n        '}
    {'{regions.map((r) => ('}
    {'\n          '}
    {'<'}<Tk.t>Select.Item</Tk.t> <Tk.a>key</Tk.a>{Tk.p('={r.value}')} <Tk.a>value</Tk.a>{Tk.p('={r.value}')}{'>'}
    {'\n            '}
    {'<'}<Tk.t>Select.ItemText</Tk.t>{'>'}{'{r.label}'}{'</'}<Tk.t>Select.ItemText</Tk.t>{'>'}
    {'\n          '}
    {'</'}<Tk.t>Select.Item</Tk.t>{'>'}
    {'\n        '}
    {'}))}'}
    {'\n      '}
    {'</'}<Tk.t>Select.Popup</Tk.t>{'>'}
    {'\n    '}
    {'</'}<Tk.t>Select.Positioner</Tk.t>{'>'}
    {'\n  '}
    {'</'}<Tk.t>Select.Portal</Tk.t>{'>'}
    {'\n'}
    {'</'}<Tk.t>Select.Root</Tk.t>{'>'}
  </>
)

export function QuickStart() {
  return (
    <section className="quickstart" id="quickstart">
      <div className="wrap">
        <div className="sectionHead" data-reveal>
          <div className="sectionIndex" aria-hidden="true">04</div>
          <div className="sectionTitle">
            <h2>三步接入现有工程</h2>
            <p>
              没有 provider 森林，没有主题配置文件，没有 CSS 重置要求。
              一个包，一行安装，即刻可用。
            </p>
          </div>
        </div>
        <div className="qsSteps">
          <div className="qsStep" data-reveal>
            <div>
              <span className="qsNo">STEP 01</span>
              <h3>安装</h3>
              <p className="qsDesc">
                全部 37 个组件都在同一个包里。tree-shaking 保证最终产物只包含你用到的部分。
              </p>
            </div>
            <PmTabs />
          </div>
          <div className="qsStep" data-reveal>
            <div>
              <span className="qsNo">STEP 02</span>
              <h3>为 Portal 准备层叠上下文</h3>
              <p className="qsDesc">
                弹出层通过 Portal 渲染到布局根之外。给应用根容器一行 CSS，
                即可保证它们始终覆盖整页，不被局部 z-index 遮挡。
              </p>
            </div>
            <CodeWindow file="styles.css" lang="css">
              <Tk.t>.root</Tk.t>
              {' '}
              {Tk.p('{')}
              {'\n  '}
              <Tk.a>isolation</Tk.a>
              {Tk.p(':')} <Tk.n>isolate</Tk.n>{Tk.p(';')}
              {'\n'}
              {Tk.p('}')}
            </CodeWindow>
          </div>
          <div className="qsStep" data-reveal>
            <div>
              <span className="qsNo">STEP 03</span>
              <h3>组装第一个组件</h3>
              <p className="qsDesc">
                所有弹出类组件共享同一套五件套结构：Root → Trigger → Portal → Positioner → Popup。
                学会一个，触类旁通。
              </p>
            </div>
            <CodeWindow file="region-select.tsx" lang="react">
              {SELECT_SNIPPET}
            </CodeWindow>
          </div>
        </div>
        <p className="qsMore" data-reveal>
          <a href="/react/overview/quick-start/">
            查看完整快速开始指南（含 Tailwind / CSS Modules 示例与 iOS 26 Safari 适配） ↗
          </a>
        </p>
      </div>
    </section>
  )
}

/* ---------- 发行亮点 ---------- */

export function Release() {
  return (
    <section className="release" id="release">
      <div className="wrap">
        <div className="sectionHead" data-reveal>
          <div className="sectionIndex" aria-hidden="true">05</div>
          <div className="sectionTitle">
            <div className="relHero">
              <h2 className="relVer">
                v{VERSION.replace('.0', '')}
                <small>.0</small>
              </h2>
              <span className="relDate">发布于 {RELEASE_DATE}</span>
              <a className="relLink" href="/react/overview/releases/v1-9-0/">
                查看 v{VERSION} 中文说明
              </a>
            </div>
            <p className="relSummary">
              最新发行版把控制权继续交回调用方：<strong>弹层卸载时机</strong>可由
              preventUnmountOnClose 自行决定、<strong>Menu 过滤</strong>进入预览、
              <strong>Combobox createItems</strong> 重做集合注册与订阅。
              升级无需改动业务代码。
            </p>
          </div>
        </div>
        <ul className="relList" data-reveal>
          {RELEASE_HIGHLIGHTS.map((r) => (
            <li className="relItem" key={r.title}>
              <span className="relTag">{r.tag}</span>
              <b>{r.title}</b>
              <p>{r.desc}</p>
              <span className="relRef">{r.ref}</span>
            </li>
          ))}
        </ul>
        <div className="pastRels" data-reveal>
          {PAST_RELEASES.map((p) => (
            <a className="pastRelRow pastRelLink" key={p.v} href={p.href}>
              <span className="pv">{p.v}</span>
              <span className="pd">{p.date}</span>
              <span className="pn">{p.note}</span>
            </a>
          ))}
          <div className="pastRelRow pastRelFoot">
            <span className="pv pastRelAll">→ 全部</span>
            <span className="pd">CHANGELOG</span>
            <span className="pn pastRelLinks">
              <a href="/react/overview/releases/">查看全部中文发行说明</a>
              <span className="pastRelSep" aria-hidden="true">·</span>
              <a href="https://github.com/mui/base-ui/releases" target="_blank" rel="noreferrer">
                GitHub Releases ↗
              </a>
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 组件全景 ---------- */

export function Panorama() {
  const [cat, setCat] = useState('all')
  const [query, setQuery] = useState('')
  const normalized = query.trim().toLowerCase()

  const shown = COMPONENTS.filter((c) => {
    const matchesCat = cat === 'all' || c.cat === cat
    if (!matchesCat) return false
    if (!normalized) return true
    return c.zh.toLowerCase().includes(normalized) || c.slug.includes(normalized)
  })

  return (
    <section className="panorama" id="components">
      <div className="wrap">
        <div className="sectionHead" data-reveal>
          <div className="sectionIndex" aria-hidden="true">06</div>
          <div className="sectionTitle">
            <h2>组件全景 · 37 席全员到齐</h2>
            <p>
              从对话框到 OTP 输入，从工具栏到滚动区。每个组件都直达本站完整中文文档。
            </p>
          </div>
        </div>
        <div className="panoramaControls" data-reveal>
          <div className="catRow" role="group" aria-label="按分类筛选">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-pressed={cat === c.id}
                className={`catBtn${cat === c.id ? ' active' : ''}`}
                onClick={() => setCat(c.id)}
              >
                {c.name}
                <em>{c.id === 'all' ? COMPONENTS.length : COMPONENTS.filter((x) => x.cat === c.id).length}</em>
              </button>
            ))}
          </div>
          <div className="compSearchWrap">
            <svg className="compSearchIco" width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
              <circle cx="7" cy="7" r="4.8" />
              <path d="m10.8 10.8 3.2 3.2" />
            </svg>
            <input
              id="comp-search"
              name="comp-search"
              type="search"
              className="compSearch"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜索组件名或 slug…"
              aria-label="按名称或英文标识搜索组件"
            />
            {query && (
              <button
                type="button"
                className="compSearchClear"
                onClick={() => setQuery('')}
                aria-label="清空搜索"
              >
                ×
              </button>
            )}
          </div>
        </div>
        <p className="compCount" aria-live="polite">
          显示 {shown.length} / {COMPONENTS.length} 个组件
        </p>
        {shown.length > 0 ? (
          <div className="compCloud" data-reveal>
            {shown.map((c) => (
              <a
                key={c.slug}
                className="compChip"
                href={c.docs}
              >
                <b>{c.zh}</b>
                <span>{c.slug}</span>
              </a>
            ))}
          </div>
        ) : (
          <div className="compEmpty" data-reveal>
            <p>没有找到与「{query}」匹配的组件</p>
            <button
              type="button"
              className="btnSm btnSmGhost"
              onClick={() => {
                setCat('all')
                setQuery('')
              }}
            >
              重置筛选
            </button>
          </div>
        )}
        <p className="panoramaFoot" data-reveal>
          <span>{'// 另有 '}</span>
          {UTILS.map((u, idx) => (
            <span key={u.href}>
              <a href={u.href}>{u.label}</a>
              {idx < UTILS.length - 1 ? '、' : ''}
            </span>
          ))}
          <span>{' 等 utils 随包附赠'}</span>
        </p>
      </div>
    </section>
  )
}

/* ---------- CTA ---------- */

export function Cta() {
  return (
    <section className="cta">
      <div className="wrap">
        <div className="ctaBlock" data-reveal>
          <svg className="ctaMark" viewBox="0 0 17 24" fill="none" stroke="currentColor" strokeWidth="0.7" aria-hidden="true">
            <path d="M9.5001 7.01537C9.2245 6.99837 9 7.22385 9 7.49999V23C13.4183 23 17 19.4183 17 15C17 10.7497 13.6854 7.27351 9.5001 7.01537Z" />
            <path d="M8 9.8V12V23C3.58172 23 0 19.0601 0 14.2V12V1C4.41828 1 8 4.93989 8 9.8Z" />
          </svg>
          <p className="kicker ctaKicker">准备好了吗 · READY TO BUILD</p>
          <h2>
            样式的主权，
            <br />
            <span className="en">现在拿回去。</span>
          </h2>
          <div className="ctaActions">
            <a className="btn btn-accent" href="/react/overview/quick-start/">
              阅读中文文档
            </a>
            <InstallChip cmd="npm install @base-ui/react" dark />
            <a className="btn btn-dark-ghost" href="https://github.com/mui/base-ui" target="_blank" rel="noreferrer">
              GitHub 仓库
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- 页脚 ---------- */

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footerGrid">
          <div className="footerBrand">
            <a className="brand" href="#top" aria-label="Base UI — 返回顶部">
              <LogoMark />
              <span className="brandEn">Base UI</span>
            </a>
            <p>
              本站为 Base UI 的非官方中文展示与文档站点，由社区维护，用于向中文开发者介绍这一优秀的开源组件库。
              项目名称与商标归其各自所有者所有。
            </p>
          </div>
          <nav className="footerCol" aria-label="社区">
            <p className="footerColTitle">社区</p>
            <ul>
              <li><a href="https://github.com/mui/base-ui" target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a href="https://base-ui.com/r/discord" target="_blank" rel="noreferrer">Discord</a></li>
              <li><a href="https://x.com/base_ui" target="_blank" rel="noreferrer">X / Twitter</a></li>
              <li><a href="https://www.npmjs.com/package/@base-ui/react" target="_blank" rel="noreferrer">npm</a></li>
            </ul>
          </nav>
        </div>
        <div className="footerBottom">
          <span>© 2026 Base UI · 非官方社区项目 · MIT Licensed</span>
          <code>built with @base-ui/react@{VERSION} — 本页交互即演示</code>
        </div>
      </div>
    </footer>
  )
}
