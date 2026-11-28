// 站点数据 —— 基于 Base UI v1.9.0（2026-10-09 发布）与 npm / GitHub 官方数据

export const VERSION = '1.9.0'
export const RELEASE_DATE = '2026-10-09'

export const STATS = [
  { num: 37, dec: 0, unit: '个', label: '生产级组件', en: 'COMPONENTS' },
  { num: 2899, dec: 0, unit: '万+', label: 'npm 周下载', en: 'WEEKLY DOWNLOADS' },
  { num: 11.5, dec: 1, unit: 'k', label: 'GitHub Stars', en: 'STARS' },
  { raw: 'v1.9', unit: '.0', label: '当前发行版 · MIT', en: 'RELEASE' },
]

// 官方全部组件（docs 导航顺序），含中文标注与分类
export const CATEGORIES = [
  { id: 'all', name: '全部' },
  { id: 'overlay', name: '弹出层' },
  { id: 'form', name: '表单控件' },
  { id: 'nav', name: '导航' },
  { id: 'data', name: '数据展示' },
  { id: 'action', name: '操作' },
]

export const COMPONENTS = [
  { slug: 'accordion', zh: '手风琴', cat: 'nav' },
  { slug: 'alert-dialog', zh: '警告对话框', cat: 'overlay' },
  { slug: 'autocomplete', zh: '自动补全', cat: 'form' },
  { slug: 'avatar', zh: '头像', cat: 'data' },
  { slug: 'button', zh: '按钮', cat: 'action' },
  { slug: 'checkbox', zh: '复选框', cat: 'form' },
  { slug: 'checkbox-group', zh: '复选框组', cat: 'form' },
  { slug: 'collapsible', zh: '折叠面板', cat: 'nav' },
  { slug: 'combobox', zh: '组合框', cat: 'form' },
  { slug: 'context-menu', zh: '右键菜单', cat: 'overlay' },
  { slug: 'dialog', zh: '对话框', cat: 'overlay' },
  { slug: 'drawer', zh: '抽屉', cat: 'overlay' },
  { slug: 'field', zh: '字段', cat: 'form' },
  { slug: 'fieldset', zh: '字段集', cat: 'form' },
  { slug: 'form', zh: '表单', cat: 'form' },
  { slug: 'input', zh: '输入框', cat: 'form' },
  { slug: 'menu', zh: '菜单', cat: 'overlay' },
  { slug: 'menubar', zh: '菜单栏', cat: 'nav' },
  { slug: 'meter', zh: '计量条', cat: 'data' },
  { slug: 'navigation-menu', zh: '导航菜单', cat: 'nav' },
  { slug: 'number-field', zh: '数字输入', cat: 'form' },
  { slug: 'otp-field', zh: '验证码输入', cat: 'form' },
  { slug: 'popover', zh: '气泡卡片', cat: 'overlay' },
  { slug: 'preview-card', zh: '预览卡片', cat: 'overlay' },
  { slug: 'progress', zh: '进度条', cat: 'data' },
  { slug: 'radio', docSlug: 'radio-group', zh: '单选框', cat: 'form' },
  { slug: 'scroll-area', zh: '滚动区域', cat: 'data' },
  { slug: 'select', zh: '选择器', cat: 'form' },
  { slug: 'separator', zh: '分隔线', cat: 'data' },
  { slug: 'slider', zh: '滑块', cat: 'form' },
  { slug: 'switch', zh: '开关', cat: 'form' },
  { slug: 'tabs', zh: '标签页', cat: 'nav' },
  { slug: 'toast', zh: '通知', cat: 'data' },
  { slug: 'toggle', zh: '切换按钮', cat: 'action' },
  { slug: 'toggle-group', zh: '切换按钮组', cat: 'action' },
  { slug: 'toolbar', zh: '工具栏', cat: 'action' },
  { slug: 'tooltip', zh: '工具提示', cat: 'overlay' },
].map((c) => ({ ...c, docs: `/react/components/${c.docSlug ?? c.slug}/` }))

export const UTILS = [
  { label: 'Direction Provider', href: '/react/utils/direction-provider/' },
  { label: 'CSP Provider', href: '/react/utils/csp-provider/' },
  { label: 'mergeProps', href: '/react/utils/merge-props/' },
  { label: 'useRender', href: '/react/utils/use-render/' },
]

export const FEATURES = [
  {
    id: 'headless',
    tag: 'Headless',
    title: '无样式，即自由',
    body:
      'Base UI 不注入任何预设视觉。组件状态通过 data-* 属性暴露——[data-open]、[data-checked]、[data-highlighted]——你的 CSS 永远是唯一真相源。',
    span: 7,
    href: '/react/handbook/styling/',
  },
  {
    id: 'accessible',
    tag: 'Accessible',
    title: '无障碍开箱即用',
    body:
      'WAI-ARIA 完整语义、键盘导航、焦点圈定与归还、屏幕阅读器实时播报、滚动锁定——这些最难做对的部分，在第一行代码之前就已就绪。',
    span: 5,
    href: '/react/overview/accessibility/',
  },
  {
    id: 'composition',
    tag: 'Composition',
    title: '一个 render 属性，换掉任何元素',
    body:
      '把任意自定义组件直接交给 render，Base UI 的行为原样叠加其上；回调类型随渲染元素自动推导，v1.9 起 CssVariables、DataAttributes 也对外导出。',
    span: 5,
    href: '/react/handbook/composition/',
  },
  {
    id: 'floating',
    tag: 'Floating UI',
    title: '生产级弹出层引擎',
    body:
      '由 Floating UI 驱动的定位系统：碰撞检测与自动翻转、虚拟锚点、模态滚动锁定、嵌套层级管理；v1.9 合并 item store 订阅，长列表少一轮重渲染。',
    span: 7,
    href: '/react/components/popover/',
  },
  {
    id: 'forms',
    tag: 'Forms',
    title: '完整表单体系',
    body:
      'Field 自动关联 label、description 与错误信息；Form 提交与校验语义内建；NumberField、Combobox、OTP Field 覆盖一切录入场景。',
    span: 7,
    href: '/react/handbook/forms/',
  },
  {
    id: 'performance',
    tag: 'Performance',
    title: '性能抠到字节',
    body:
      '单包全量发布、按需 tree-shaking；交互级挂载拆分让弹窗挂载提速至 50%、卸载提速至 85%（v1.5 起），v1.9 继续压缩集合与订阅开销。',
    span: 5,
    href: '/react/overview/releases/v1-5-0/',
  },
]

export const RELEASE_HIGHLIGHTS = [
  {
    tag: 'Preview',
    title: 'Menu 过滤 · 预览 API',
    desc: 'Menu.FilterProvider 与 Menu.Input 让菜单自带搜索框，onItemHighlighted 直接汇报高亮项——命令面板不必再手写过滤逻辑。',
    ref: '#5527 #5840',
  },
  {
    tag: 'Control',
    title: '卸载时机交还给调用方',
    desc: '自动卸载不再受 actionsRef 牵制：在 onOpenChange 里调用 eventDetails.preventUnmountOnClose()，即可保留弹层挂载态（Autocomplete / Combobox / Select）。',
    ref: '#5734',
  },
  {
    tag: 'Collections',
    title: 'Combobox createItems',
    desc: '新增 createItems 集合 API，把大型数据集变成一次注册、多次复用的集合；配合订阅合并，万级列表挂载更快。',
    ref: '#5326 #5863',
  },
  {
    tag: 'Types',
    title: 'CssVariables / DataAttributes',
    desc: '两个类型正式对外导出，主题 token 与 data-* 状态可以直接类型化引用，样式约定第一次能被 TypeScript 检查。',
    ref: '#5243',
  },
  {
    tag: 'Forms',
    title: '异步校验不再误报',
    desc: 'Field 在异步校验进行中发布中性有效性，避免错误样式闪回；Form 的 clearErrors 在多个字段同时变化时不再丢更新。',
    ref: '#5600 #5446',
  },
  {
    tag: 'A11y',
    title: '读屏与触控细节',
    desc: '复选框、单选与开关优先采用 aria-label；抽屉修正 iOS 虚拟键盘与 120Hz 输入下的滑动；手风琴在 beforematch 时同步展开面板。',
    ref: '#5787 #5845 #5514',
  },
]

export const PAST_RELEASES = [
  {
    v: 'v1.8.0',
    date: '2026-09-04',
    note: 'Avatar keepMounted；Toast 函数式更新；悬停、焦点与 roving focus 修复',
    href: '/react/overview/releases/v1-8-0/',
  },
  {
    v: 'v1.7.0',
    date: '2026-08-04',
    note: 'render 回调类型化；popup / store 包体缩减；跨浏览器焦点修复',
    href: '/react/overview/releases/v1-7-0/',
  },
  {
    v: 'v1.6.0',
    date: '2026-06-18',
    note: 'Accordion 键盘导航对齐 APG；弹出层 viewport morphing 修复',
    href: '/react/overview/releases/v1-6-0/',
  },
  {
    v: 'v1.5.0',
    date: '2026-05-19',
    note: '交互拆分重构：弹窗挂载性能提升至 50%，卸载提升至 85%',
    href: '/react/overview/releases/v1-5-0/',
  },
  {
    v: 'v1.0.0',
    date: '2025',
    note: '正式版发布：由 Radix、Floating UI 与 Material UI 团队联手打造',
    href: '/react/overview/releases/v1-0-0/',
  },
]
