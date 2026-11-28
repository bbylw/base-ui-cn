# Base UI 中文站

**Base UI** 是一套由 Radix UI、Floating UI 与 Material UI 团队联手打造的无样式(headless)React 组件库——把状态机、键盘导航、焦点管理与 WAI-ARIA 语义全部做对,把像素的最终解释权完整交还给你的设计系统。

> [!NOTE]
> 本仓库是 Base UI 的**非官方中文展示站**:线上地址 [base-ui.ndjp.net](https://base-ui.ndjp.net)。页面上的每一个交互元素都由真实的 `@base-ui/react` 组件驱动——看页面,就是在看演示。

![Version](https://img.shields.io/badge/%40base--ui%2Freact-v1.9.0-d97757) ![License](https://img.shields.io/badge/license-MIT-141413) ![Downloads](https://img.shields.io/badge/npm%20周下载-2899%2B%20万-d97757) ![Stars](https://img.shields.io/badge/GitHub%20Stars-11.5k-141413)

---

## 为什么是 Base UI

| 能力 | 说明 |
| --- | --- |
| **无样式,即自由** | 不注入任何预设视觉。组件状态通过 `data-*` 属性暴露——`[data-open]`、`[data-checked]`、`[data-highlighted]`——你的 CSS 永远是唯一真相源 |
| **无障碍开箱即用** | WAI-ARIA 完整语义、键盘导航、焦点圈定与归还、屏幕阅读器播报、滚动锁定,在第一行代码之前就已就绪 |
| **一个 render 属性** | 把任意自定义组件直接交给 `render`,Base UI 的行为原样叠加其上;回调类型随渲染元素自动推导,`CssVariables` 与 `DataAttributes` 亦可导出复用 |
| **生产级弹出层引擎** | 由 Floating UI 驱动:碰撞检测与自动翻转、虚拟锚点、模态滚动锁定、嵌套层级管理 |
| **完整表单体系** | Field 自动关联 label / description / 错误信息;Form 提交与校验语义内建;NumberField、Combobox、OTP Field 覆盖一切录入场景 |
| **性能抠到字节** | 单包全量发布、按需 tree-shaking;交互级挂载拆分让弹窗挂载提速 50%、卸载提速 85%,v1.9 合并 item store 订阅 |

## 37 个组件 · 全员到齐

**弹出层(8)** — [警告对话框](https://base-ui.com/react/components/alert-dialog) · [右键菜单](https://base-ui.com/react/components/context-menu) · [对话框](https://base-ui.com/react/components/dialog) · [抽屉](https://base-ui.com/react/components/drawer) · [菜单](https://base-ui.com/react/components/menu) · [气泡卡片](https://base-ui.com/react/components/popover) · [预览卡片](https://base-ui.com/react/components/preview-card) · [工具提示](https://base-ui.com/react/components/tooltip)

**表单控件(14)** — [自动补全](https://base-ui.com/react/components/autocomplete) · [复选框](https://base-ui.com/react/components/checkbox) · [复选框组](https://base-ui.com/react/components/checkbox-group) · [组合框](https://base-ui.com/react/components/combobox) · [字段](https://base-ui.com/react/components/field) · [字段集](https://base-ui.com/react/components/fieldset) · [表单](https://base-ui.com/react/components/form) · [输入框](https://base-ui.com/react/components/input) · [数字输入](https://base-ui.com/react/components/number-field) · [验证码输入](https://base-ui.com/react/components/otp-field) · [单选框](https://base-ui.com/react/components/radio) · [选择器](https://base-ui.com/react/components/select) · [滑块](https://base-ui.com/react/components/slider) · [开关](https://base-ui.com/react/components/switch)

**导航(5)** — [手风琴](https://base-ui.com/react/components/accordion) · [折叠面板](https://base-ui.com/react/components/collapsible) · [菜单栏](https://base-ui.com/react/components/menubar) · [导航菜单](https://base-ui.com/react/components/navigation-menu) · [标签页](https://base-ui.com/react/components/tabs)

**数据展示(6)** — [头像](https://base-ui.com/react/components/avatar) · [计量条](https://base-ui.com/react/components/meter) · [进度条](https://base-ui.com/react/components/progress) · [滚动区域](https://base-ui.com/react/components/scroll-area) · [分隔线](https://base-ui.com/react/components/separator) · [通知](https://base-ui.com/react/components/toast)

**操作(4)** — [按钮](https://base-ui.com/react/components/button) · [切换按钮](https://base-ui.com/react/components/toggle) · [切换按钮组](https://base-ui.com/react/components/toggle-group) · [工具栏](https://base-ui.com/react/components/toolbar)

另有 `Direction Provider`、`CSP Provider`、`mergeProps` 与 `useRender` 等 utils 随包附赠。

## v1.9.0 亮点(2026-10-09)

- **Menu 过滤(预览)** — `Menu.FilterProvider` 与 `Menu.Input` 让菜单自带搜索框,`onItemHighlighted` 汇报高亮项,命令面板开箱即用([#5527](https://github.com/mui/base-ui/pull/5527))
- **卸载时机自主可控** — 在 `onOpenChange` 中调用 `eventDetails.preventUnmountOnClose()`,即可退出弹出层的自动卸载([#5734](https://github.com/mui/base-ui/pull/5734))
- **Combobox createItems** — 新增集合 API,大型数据集一次注册、多次复用,配合订阅合并([#5326](https://github.com/mui/base-ui/pull/5326) [#5863](https://github.com/mui/base-ui/pull/5863))
- **类型正式导出** — `CssVariables` 与 `DataAttributes` 对外开放,主题 token 与 `data-*` 状态可类型化引用([#5243](https://github.com/mui/base-ui/pull/5243))
- **表单校验更稳** — 异步校验进行中发布中性有效性;多个字段同时变化时 `clearErrors` 不再丢更新([#5600](https://github.com/mui/base-ui/pull/5600) [#5446](https://github.com/mui/base-ui/pull/5446))
- **无障碍与触控细节** — 复选框 / 单选 / 开关优先 `aria-label`;抽屉修正 iOS 虚拟键盘与 120Hz 滑动;手风琴在 `beforematch` 时同步展开([#5787](https://github.com/mui/base-ui/pull/5787) [#5845](https://github.com/mui/base-ui/pull/5845))

## v1.8.0 要点(2026-09-04)

- Avatar 新增 `keepMounted`;Toast 支持基于当前通知的函数式更新
- 修复悬停 / 焦点交互、roving focus、触发器挂载性能与被动触摸监听

## 快速上手

```bash
npm install @base-ui/react
```

按子路径导入,tree-shaking 自动生效:

```jsx
import { Select } from '@base-ui/react/select'

<Select.Root items={regions}>
  <Select.Trigger />
  <Select.Portal>
    <Select.Positioner sideOffset={8}>
      <Select.Popup />
    </Select.Positioner>
  </Select.Portal>
</Select.Root>
```

样式完全由你接管,状态即类名:

```css
.SelectPopup[data-open] {
  outline: 2px solid var(--accent);
}
```

## 资源

- [官方文档](https://base-ui.com/react/overview/quick-start) · [GitHub 仓库](https://github.com/mui/base-ui) · [发布日志](https://github.com/mui/base-ui/releases)
- [npm](https://www.npmjs.com/package/@base-ui/react) · [Discord](https://discord.com/invite/mui) · [X / Twitter](https://x.com/base_ui)

---

## 关于本站

本站即 Base UI 能力的活演示:导航、标签页、通知、包管理器切换等全部由 `@base-ui/react@1.9.0` 真实组件驱动,样式为手写单文件 CSS(纸墨编辑风设计系统)。

```bash
npm install     # 安装依赖
npm run dev     # 本地开发
npm run build   # 生产构建 → dist/
```

部署:GitHub Actions 自动构建并发布到 GitHub Pages,自定义域 `base-ui.ndjp.net`(推送 `main` 即生效)。`shots.cjs` / `shots-sections.cjs` 为 Playwright 视觉走查脚本。

## 声明

本项目为社区维护的非官方展示站,与 Base UI 官方无关;Base UI 名称与商标归其各自所有者所有。页面数据(npm 周下载、Stars、组件列表、发行说明)采集于 2026-11。
