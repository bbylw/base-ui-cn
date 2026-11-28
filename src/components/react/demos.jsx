import { useRef, useState } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { Popover } from '@base-ui/react/popover'
import { Tooltip } from '@base-ui/react/tooltip'
import { Select } from '@base-ui/react/select'
import { Menu } from '@base-ui/react/menu'
import { Switch } from '@base-ui/react/switch'
import { Checkbox } from '@base-ui/react/checkbox'
import { Slider } from '@base-ui/react/slider'
import { NumberField } from '@base-ui/react/number-field'
import { Tabs } from '@base-ui/react/tabs'
import { Accordion } from '@base-ui/react/accordion'
import { Toast } from '@base-ui/react/toast'
import { CodeWindow } from './ui/bits.jsx'

/* ---------- 小图标 ---------- */

export const ChevronDown = (p) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="M3.5 6l4.5 4.5L12.5 6" />
  </svg>
)

export const Check = (p) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    <path d="M2.5 8.5 6 12l7.5-8" />
  </svg>
)

/* ============================================================
   Hero 浮动卡（真实组件）
   ============================================================ */

export function AutoSaveSwitch({ defaultChecked = true, checked, onCheckedChange }) {
  const controlled = checked !== undefined
  return (
    <Switch.Root
      className="swRoot"
      {...(controlled ? { checked, onCheckedChange } : { defaultChecked })}
      aria-label="自动保存"
    >
      <Switch.Thumb className="swThumb" />
    </Switch.Root>
  )
}

export function VolumeSlider({ defaultValue = 62, value: controlledValue, onValueChange, showValue = false }) {
  const [innerVal, setInnerVal] = useState(defaultValue)
  const val = controlledValue !== undefined ? controlledValue : innerVal
  const handleChange = onValueChange ?? setInnerVal

  const slider = (
    <div className="slWrap">
      <Slider.Root className="slRoot" value={val} onValueChange={handleChange} min={0} max={100}>
        <Slider.Control className="slControl">
          <Slider.Track className="slTrack">
            <div className="slFill" style={{ width: `${val}%` }} />
            <Slider.Thumb className="slThumb" aria-label="透明度" />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    </div>
  )
  if (!showValue) return slider
  return (
    <div className="floatRow" style={{ width: '100%' }}>
      {slider}
      <span className="sliderVal">{val}%</span>
    </div>
  )
}

export function HoverTip() {
  return (
    <Tooltip.Provider>
      <Tooltip.Root>
        <Tooltip.Trigger className="tipBtn">悬停我</Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Positioner className="popPositioner" sideOffset={9}>
            <Tooltip.Popup className="tooltipPopup">
              我由 Base UI 渲染 · 无一行定位代码
            </Tooltip.Popup>
          </Tooltip.Positioner>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  )
}

/* ============================================================
   演示瓦片
   ============================================================ */

function DialogDemo() {
  const [status, setStatus] = useState('')
  return (
    <div className="demoStack">
      <Dialog.Root>
        <Dialog.Trigger className="btnSm btnSmGhost">
          删除生产环境…
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Backdrop className="dlgBackdrop" />
          <Dialog.Popup className="dlgPopup">
            <Dialog.Close className="dlgX" aria-label="关闭">
              <svg viewBox="0 0 16 16" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /></svg>
            </Dialog.Close>
            <div className="dlgIcon" aria-hidden="true">
              <svg viewBox="0 0 16 16" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M2 4h12M5.5 4V2.8c0-.4.4-.8.8-.8h3.4c.4 0 .8.4.8.8V4M3.5 4l.7 9.2c0 .5.4.8.9.8h5.8c.5 0 .9-.3.9-.8L12.5 4M6.5 7v4M9.5 7v4" /></svg>
            </div>
            <Dialog.Title className="dlgTitle">删除 production 环境？</Dialog.Title>
            <Dialog.Description className="dlgDesc">
              该操作将下线 3 个实例并清除关联的环境变量。焦点已被圈定在对话框内，
              按 Esc 或点击遮罩即可安全返回。
            </Dialog.Description>
            <div className="dlgActions">
              <Dialog.Close
                className="btnSm btnSmGhost"
                onClick={() => setStatus('已取消操作')}
              >
                取消
              </Dialog.Close>
              <Dialog.Close
                className="btnSm btnSmDanger"
                onClick={() => setStatus('已模拟删除 production 环境')}
              >
                确认删除
              </Dialog.Close>
            </div>
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
      {status && (
        <p className="demoFeedback" role="status">
          {status}
        </p>
      )}
    </div>
  )
}

const REGIONS = [
  { value: 'beijing', label: '北京 · cn-north-1' },
  { value: 'shanghai', label: '上海 · cn-east-2' },
  { value: 'singapore', label: '新加坡 · ap-se-1' },
  { value: 'frankfurt', label: '法兰克福 · eu-ce-3' },
]

function SelectDemo() {
  const [region, setRegion] = useState('shanghai')
  return (
    <Select.Root items={REGIONS} value={region} onValueChange={setRegion}>
      <Select.Trigger className="selTrigger" aria-label="部署区域">
        <Select.Value className="selVal" placeholder="选择部署区域" />
        <Select.Icon className="selIcon">
          <ChevronDown width="15" height="15" />
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner className="popPositioner" sideOffset={7}>
          <Select.Popup className="selPopup">
            <Select.List className="selList">
              {REGIONS.map((r) => (
                <Select.Item key={r.value} value={r.value} className="selItem">
                  <Select.ItemIndicator className="selItemInd">
                    <Check width="14" height="14" />
                  </Select.ItemIndicator>
                  <Select.ItemText>{r.label}</Select.ItemText>
                </Select.Item>
              ))}
              <Select.Separator className="selSep" />
              <div className="selHint">
                ↑↓ 导航 · Enter 选择 · Esc 关闭
              </div>
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  )
}

function MenuDemo() {
  const [annotate, setAnnotate] = useState(true)
  const [lastAction, setLastAction] = useState('')
  return (
    <div className="demoStack">
      <Menu.Root>
        <Menu.Trigger className="btnSm btnSmGhost">
          导出画布
          <ChevronDown width="13" height="13" />
        </Menu.Trigger>
        <Menu.Portal>
          <Menu.Positioner className="popPositioner" align="start" sideOffset={7}>
            <Menu.Popup className="menuPopup">
              <Menu.Item className="menuItem" onClick={() => setLastAction('已选择导出 PNG')}>
                导出为 PNG
                <span className="sc">⌘E</span>
              </Menu.Item>
              <Menu.Item className="menuItem" onClick={() => setLastAction('已选择导出 SVG')}>
                导出为 SVG
              </Menu.Item>
              <Menu.CheckboxItem
                className="menuItem menuCheckboxItem"
                checked={annotate}
                onCheckedChange={(v) => setAnnotate(Boolean(v))}
                closeOnClick={false}
              >
                <Menu.CheckboxItemIndicator className="menuCheckInd">
                  <Check width="13" height="13" />
                </Menu.CheckboxItemIndicator>
                附带设计标注
              </Menu.CheckboxItem>
              <Menu.Separator className="selSep" />
              <Menu.Item className="menuItem menuItemDanger" onClick={() => setLastAction('已触发清空回收站')}>
                清空回收站…
              </Menu.Item>
            </Menu.Popup>
          </Menu.Positioner>
        </Menu.Portal>
      </Menu.Root>
      <p className="demoFeedback" role="status">
        {lastAction ? `${lastAction}（标注：${annotate ? '开' : '关'}）` : `设计标注：${annotate ? '已启用' : '已关闭'}`}
      </p>
    </div>
  )
}

const SOCIALS = [
  { key: 'GH', label: 'GitHub' },
  { key: 'DC', label: 'Discord' },
  { key: 'X', label: 'X / Twitter' },
]

function FeedbackDemo() {
  return (
    <div className="feedbackStack">
      <div className="fbRow">
        <span className="fbName">Tooltip · 悬停提示</span>
        <Tooltip.Provider delay={120}>
          <div className="iconBtns">
            {SOCIALS.map((s) => (
              <Tooltip.Root key={s.key}>
                <Tooltip.Trigger
                  render={<button type="button" className="iconBtn iconBtnMono" aria-label={s.label} />}
                >
                  {s.key}
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Positioner className="popPositioner" sideOffset={8}>
                    <Tooltip.Popup className="tooltipPopup">{s.label}</Tooltip.Popup>
                  </Tooltip.Positioner>
                </Tooltip.Portal>
              </Tooltip.Root>
            ))}
          </div>
        </Tooltip.Provider>
      </div>
      <div className="fbRow">
        <span className="fbName">Popover · 气泡卡片</span>
        <Popover.Root>
          <Popover.Trigger className="btnSm btnSmGhost">无头是什么？</Popover.Trigger>
          <Popover.Portal>
            <Popover.Positioner className="popPositioner" sideOffset={10}>
              <Popover.Popup className="popPopup">
                <Popover.Arrow className="popArrow" width="14" height="7" />
                <Popover.Title className="popTitle">「无头」= 行为与视觉分离</Popover.Title>
                <Popover.Description className="popDesc">
                  组件负责状态机、键盘与语义，你用普通 CSS 决定一切像素——
                  包括这个气泡的箭头。
                </Popover.Description>
                <Popover.Close className="popClose">知道了</Popover.Close>
              </Popover.Popup>
            </Popover.Positioner>
          </Popover.Portal>
        </Popover.Root>
      </div>
    </div>
  )
}

/* ---------- 控制台 ---------- */

function StatelessSlider({ value, onChange, label }) {
  return (
    <div className="slWrap">
      <Slider.Root className="slRoot" value={value} onValueChange={onChange} min={0} max={100}>
        <Slider.Control className="slControl">
          <Slider.Track className="slTrack">
            <div className="slFill" style={{ width: `${value}%` }} />
            <Slider.Thumb className="slThumb" aria-label={label} />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
    </div>
  )
}

function ConsoleDemo() {
  const [opacity, setOpacity] = useState(64)
  const [subscribed, setSubscribed] = useState(true)
  return (
    <div className="consoleRows">
      <div className="consoleRow">
        <div className="crLabel">
          <b>自动同步</b>
          <small>本地变更实时推送至远端</small>
        </div>
        <AutoSaveSwitch />
      </div>
      <div className="consoleRow">
        <div className="crLabel">
          <b>订阅版本更新</b>
          <small>新发行版发布时收到通知</small>
        </div>
        <Checkbox.Root
          className="cbRoot"
          checked={subscribed}
          onCheckedChange={(v) => setSubscribed(Boolean(v))}
          aria-label="订阅版本更新"
        >
          <Check />
        </Checkbox.Root>
      </div>
      <div className="consoleRow">
        <div className="crLabel">
          <b>界面透明度</b>
          <small>拖动滑块实时预览</small>
        </div>
        <div className="floatRow" style={{ flex: 'none', gap: 14 }}>
          <StatelessSlider value={opacity} onChange={setOpacity} label="界面透明度" />
          <span className="sliderVal">{opacity}%</span>
        </div>
      </div>
      <div className="consoleRow">
        <div className="crLabel">
          <b>预览实例数</b>
          <small>支持键盘 ↑↓ 与直接输入</small>
        </div>
        <NumberField.Root defaultValue={3} min={0} max={16}>
          <NumberField.Group className="nfGroup">
            <NumberField.Decrement className="nfBtn" aria-label="减少">−</NumberField.Decrement>
            <NumberField.Input id="instance-count" name="instance-count" className="nfInput" aria-label="实例数" />
            <NumberField.Increment className="nfBtn" aria-label="增加">+</NumberField.Increment>
          </NumberField.Group>
        </NumberField.Root>
      </div>
    </div>
  )
}

/* ---------- 标签页 ---------- */

const TAB_PANELS = {
  overview: (
    <>
      37 个组件共享同一套组合约定：<code>Root</code> 承载状态、
      <code>Trigger</code> 接管交互、<code>Portal + Positioner + Popup</code>
      {' '}负责弹出层。学会一个，等于学会全部。
    </>
  ),
  spec: (
    <>
      单包发布、全量 tree-shaking；React 17–19 兼容；SSR 安全；
      TypeScript 编写并提供完整类型；MIT 许可，商用零负担。
    </>
  ),
  log: (
    <>
      v1.9.0 菜单过滤预览、createItems 集合与类型导出；
      v1.8.0 Avatar keepMounted、Toast 函数式更新；
      v1.5.0 弹窗挂载提速至 50%、卸载提速至 85%。
    </>
  ),
}

function TabsIndicator() {
  return (
    <Tabs.Indicator
      className="tabsIndicator"
      style={(state) =>
        state.activeTabPosition && state.activeTabSize
          ? {
              transform: `translateX(${state.activeTabPosition.left}px)`,
              width: state.activeTabSize.width,
            }
          : undefined
      }
    />
  )
}

function TabsDemo() {
  return (
    <Tabs.Root defaultValue="overview">
      <Tabs.List className="tabsList">
        <Tabs.Tab className="tabsTab" value="overview">概览</Tabs.Tab>
        <Tabs.Tab className="tabsTab" value="spec">规格</Tabs.Tab>
        <Tabs.Tab className="tabsTab" value="log">更新日志</Tabs.Tab>
        <TabsIndicator />
      </Tabs.List>
      {Object.entries(TAB_PANELS).map(([value, node]) => (
        <Tabs.Panel key={value} className="tabsPanel" value={value}>
          {node}
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  )
}

/* ---------- 手风琴 ---------- */

const FAQ = [
  {
    q: '和 Radix UI 是什么关系？',
    a: 'Base UI 由 Radix 原班团队与 Material UI、Floating UI 团队联合打造，吸收了 Radix 的无头哲学与 MUI 的工程质量体系，定位是下一代社区共建的无头基座。',
  },
  {
    q: '不写样式，那我还要写多少 CSS？',
    a: '只写视觉本身：布局、颜色、字体、动效。交互态已通过 data-* 属性暴露（data-checked、data-highlighted……），一个属性选择器就是一个状态，不需要任何 JS。',
  },
  {
    q: '可以商用吗？',
    a: 'MIT 许可，可自由用于商业项目。所有组件均为独立包内导出，tree-shaking 后只为实际使用的组件付出体积代价。',
  },
]

function AccordionDemo() {
  return (
    <Accordion.Root className="accRoot" multiple={false}>
      {FAQ.map((item) => (
        <Accordion.Item key={item.q} className="accItem">
          <Accordion.Header className="accHeader">
            <Accordion.Trigger className="accTrigger">
              {item.q}
              <ChevronDown className="accChevron" />
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="accPanel">
            <div className="accPanelInner">{item.a}</div>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  )
}

/* ---------- 通知 ---------- */

const TOAST_SAMPLES = [
  { title: '命令执行成功', description: 'deploy --prod · base-ui@1.9.0' },
  { title: '组件已更新', description: 'Menu.FilterProvider · 预览就绪' },
  { title: '缓存已刷新', description: 'pagefind · 83 pages indexed' },
]

function ToastInner() {
  const manager = Toast.useToastManager()
  const indexRef = useRef(0)
  return (
    <button
      type="button"
      className="btnSm btnSmInk"
      onClick={() => {
        const sample = TOAST_SAMPLES[indexRef.current % TOAST_SAMPLES.length]
        indexRef.current += 1
        manager.add(sample)
      }}
    >
      触发一条通知
    </button>
  )
}

function ToastList() {
  const { toasts } = Toast.useToastManager()
  return (
    <Toast.Portal>
      <Toast.Viewport className="toastViewport">
        {toasts.map((toast) => (
          <Toast.Root key={toast.id} toast={toast} className="toast">
            <div>
              <Toast.Title className="toastT" />
              <Toast.Description className="toastD" />
            </div>
            <Toast.Close className="toastX" aria-label="关闭">
              <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /></svg>
            </Toast.Close>
          </Toast.Root>
        ))}
      </Toast.Viewport>
    </Toast.Portal>
  )
}

function ToastDemo() {
  return (
    <Toast.Provider>
      <ToastInner />
      <ToastList />
    </Toast.Provider>
  )
}

/* ---------- 包管理器切换（真 Tabs） ---------- */

const PKG_MANAGERS = [
  { id: 'pnpm', cmd: 'pnpm add @base-ui/react' },
  { id: 'npm', cmd: 'npm install @base-ui/react' },
  { id: 'yarn', cmd: 'yarn add @base-ui/react' },
  { id: 'bun', cmd: 'bun add @base-ui/react' },
]

export function PmTabs() {
  return (
    <Tabs.Root defaultValue="pnpm">
      <div className="pmTabs">
        <Tabs.List className="tabsList">
          {PKG_MANAGERS.map((m) => (
            <Tabs.Tab key={m.id} className="tabsTab" value={m.id}>
              {m.id}
            </Tabs.Tab>
          ))}
          <TabsIndicator />
        </Tabs.List>
      </div>
      {PKG_MANAGERS.map((m) => (
        <Tabs.Panel key={m.id} value={m.id}>
          <CodeWindow file="terminal" lang="shell">
            <span className="tk-k" style={{ userSelect: 'none' }}>$ </span>
            {m.cmd}
          </CodeWindow>
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  )
}

/* ---------- 导出汇总 ---------- */

export {
  DialogDemo,
  SelectDemo,
  MenuDemo,
  FeedbackDemo,
  ConsoleDemo,
  TabsDemo,
  AccordionDemo,
  ToastDemo,
}
