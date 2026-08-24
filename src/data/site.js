// 站点数据 —— 基于 Base UI v1.7.0(2026-08-04 发布)与 npm / GitHub 官方数据

export const VERSION = '1.7.0'
export const RELEASE_DATE = '2026-08-04'

export const STATS = [
  { num: 37, dec: 0, unit: '个', label: '生产级组件', en: 'COMPONENTS' },
  { num: 1046, dec: 0, unit: '万+', label: 'npm 周下载', en: 'WEEKLY DOWNLOADS' },
  { num: 10.7, dec: 1, unit: 'k', label: 'GitHub Stars', en: 'STARS' },
  { raw: 'v1.7', unit: '.0', label: '当前发行版 · MIT', en: 'RELEASE' },
]

// 官方全部组件(docs 导航顺序),含中文标注与分类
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
  { slug: 'radio', zh: '单选框', cat: 'form' },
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
].map((c) => ({ ...c, docs: `https://base-ui.com/react/components/${c.slug}` }))

export const FEATURES = [
  {
    no: '01',
    title: '无样式，即自由',
    en: 'HEADLESS',
    body:
      'Base UI 不注入任何预设视觉。组件状态通过 data-* 属性暴露——[data-open]、[data-checked]、[data-highlighted]——你的 CSS 永远是唯一真相源。',
    span: 7,
    chip: '.SelectPopup[data-open] { … }',
  },
  {
    no: '02',
    title: '无障碍开箱即用',
    en: 'ACCESSIBLE',
    body:
      'WAI-ARIA 完整语义、键盘导航、焦点圈定与归还、屏幕阅读器实时播报、滚动锁定——这些最难做对的部分，在第一行代码之前就已就绪。',
    span: 5,
  },
  {
    no: '03',
    title: '一个 render 属性，换掉任何元素',
    en: 'COMPOSITION',
    body:
      '把任意自定义组件直接交给 render,Base UI 的行为原样叠加其上；v1.7 起回调类型随渲染元素自动推导。',
    span: 4,
    code: true,
  },
  {
    no: '04',
    title: '生产级弹出层引擎',
    en: 'FLOATING UI',
    body:
      '由 Floating UI 驱动的定位系统：碰撞检测与自动翻转、虚拟锚点、模态滚动锁定、嵌套层级管理，v1.7 进一步缩减 popup 与 store 包体。',
    span: 8,
  },
  {
    no: '05',
    title: '完整表单体系',
    en: 'FORMS',
    body:
      'Field 自动关联 label、description 与错误信息；Form 提交与校验语义内建；NumberField、Combobox、OTP Field 覆盖一切录入场景。',
    span: 8,
  },
  {
    no: '06',
    title: '性能抠到字节',
    en: 'PERFORMANCE',
    body:
      '单包全量发布、按需 tree-shaking;交互级挂载拆分让弹窗挂载提速至 50%、卸载提速至 85%(v1.5 起)。',
    span: 4,
  },
]

export const RELEASE_HIGHLIGHTS = [
  {
    tag: 'TypeScript',
    title: 'render 回调类型化',
    desc: 'render 回调的 props 类型现在跟随实际渲染元素推导，组合自定义组件时获得完整的编辑器智能提示。',
    ref: '#5104',
  },
  {
    tag: 'Bundle',
    title: 'popup / store 包体缩减',
    desc: '共享弹出层代码路径与内部 store 多轮瘦身，升级即减负，无需改动任何业务代码。',
    ref: '#5233 #5250 #5192',
  },
  {
    tag: 'A11y',
    title: '跨浏览器焦点修复',
    desc: '修复 Safari 与 Firefox 下键盘关闭弹层后可见焦点丢失的问题，键盘用户不再「失明」。',
    ref: '#5093',
  },
  {
    tag: 'Positioning',
    title: '定位精度打磨',
    desc: 'collisionPadding 边界差一、封顶滚动内容误翻转、左侧锚定 autoResize 原点等一批定位边角修复。',
    ref: '#5120 #5143 #5370',
  },
  {
    tag: 'Types',
    title: 'd.ts 去噪',
    desc: '从发布的 .d.ts 中剥离仅实现使用的类型声明，安装产物更干净、类型检查更快。',
    ref: '#5165',
  },
  {
    tag: 'Compat',
    title: 'React 兼容性',
    desc: '修复 React 17 下打开弹层时子树未同步挂载的问题，渐进迁移更安心。',
    ref: '#5309',
  },
]

export const PAST_RELEASES = [
  { v: 'v1.6.0', date: '2026-06-18', note: 'Accordion 键盘导航对齐 APG;弹出层 viewport morphing 修复' },
  { v: 'v1.5.0', date: '2026-05-19', note: '交互拆分重构：弹窗挂载性能提升至 50%,卸载提升至 85%' },
  { v: 'v1.0.0', date: '2025', note: '正式版发布：由 Radix、Floating UI 与 Material UI 团队联手打造' },
]
