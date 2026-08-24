# Base UI 中文站

Base UI([base-ui.com](https://base-ui.com))的非官方中文展示网站,基于最新发行版 **@base-ui/react v1.7.0**(2026-08-04)构建。

> 本站最大的特点:**页面上的每一个交互元素都是 Base UI 真实组件**——导航、标签页、通知、包管理器切换全部由 `@base-ui/react` 驱动,不是截图,不是仿制。看页面,就是在看演示。

## 快速开始

```bash
npm install     # 安装依赖(含 @base-ui/react@1.7.0)
npm run dev     # 开发服务器
npm run build   # 生产构建 → dist/
npm run preview # 预览生产构建
```

## 页面结构

| 区块 | 内容 |
| --- | --- |
| Hero | 主标语 + 真实组件浮动卡(Switch / Slider / Tooltip)+ npm / GitHub 数据条 |
| 跑马灯 | 全部 37 个组件名滚动 |
| 01 核心能力 | 六宫格:无样式哲学、无障碍、render 组合、弹出层引擎、表单体系、性能 |
| 02 现场演示 | Dialog、控制台(Switch+Checkbox+Slider+NumberField)、Tabs、Accordion、Select、Menu、Tooltip+Popover、Toast,共 8 组真实交互 |
| 03 组合之道 | render 属性 / useRender Hook 深讲(暗色代码窗口) |
| 04 快速开始 | 安装(真 Tabs 切换 pnpm/npm/yarn/bun)、Portal 配置、五件套示例 |
| 05 发行亮点 | v1.7.0 六大更新 + 历史版本时间线 |
| 06 组件全景 | 37 个组件分类筛选,全部链接官方文档 |
| CTA / 页脚 | 安装命令一键复制、非官方声明 |

## 技术要点

- **Vite 8 + React 19**,无其他运行时依赖;样式为单文件手写 CSS(设计令牌见 `src/styles.css` 顶部)
- 设计方向:编辑部 / 瑞士国际主义 × 纸墨质感(纸 `#faf9f5` · 墨 `#141413` · 焦橙 `#d97757`)
- Space Grotesk 可变字体已本地化打包(22KB,离线可用);中文走系统字体栈
- 弹出层状态样式基于 Base UI 的 `data-*` 属性约定(`[data-open]`、`[data-checked]`、`[data-highlighted]`…)
- 滚动显现基于 IntersectionObserver,`prefers-reduced-motion` 下自动降级
- Tabs 指示器通过 `style={(state) => …}` 读取 `activeTabPosition/Size` 实现自动跟随

## 视觉走查

`shots.cjs` / `shots-sections.cjs` 为 Playwright 截图脚本(依赖本机 ms-playwright 缓存的 Chromium):

```bash
node shots.cjs           # 全页 + 交互态(Dialog/Select/Menu/Toast)+ 移动端
node shots-sections.cjs  # 各区块高清截图 → shots/
```

## 声明

本项目为社区维护的非官方中文展示站,Base UI 名称与商标归其各自所有者所有。数据(npm 周下载、Stars、组件列表、发行说明)采集于 2026-08。
