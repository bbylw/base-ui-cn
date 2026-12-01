# 开发说明

本文件记录站点当前的技术栈、开发命令与文档翻译流程。项目介绍与 Base UI 组件能力说明请见 [README.md](./README.md)。

## 技术栈

| 层 | 选型 |
| --- | --- |
| 框架 | [Nimbus](https://nimbus-docs.com/) 0.20 · Astro 7.4 |
| 语言 | TypeScript 6.0 |
| UI | React 19 + `@astrojs/react` |
| 组件 | `@base-ui/react` 1.9.0 |
| 样式 | Tailwind CSS 4（文档）/ 手写纸墨设计系统（落地页） |
| 包管理 | pnpm |

## 本地开发

```bash
pnpm install
pnpm run dev       # http://localhost:4321
pnpm run build     # 静态产物 → dist/
pnpm run preview
pnpm run lint:docs # 文档检查
```

预览统一通过 portless 对外提供 `https://<name>.localhost` 地址，不使用裸端口链接。静态产物用 portless 的静态站模式启动：

```bash
portless base-ui-cn npx -y serve dist
# -> https://base-ui-cn.localhost
```

## 站点结构

- `src/pages/index.astro` —— 落地页（独立 Astro 路由 + React 岛屿）
- `src/components/react/` —— 落地页 React 组件，交互由真实 Base UI 组件实现
- `src/content/docs/react/` —— 完整中文文档，路由为 `/react/...`
  - `overview/` —— 快速开始、无障碍、发行版、关于、社区
  - `handbook/` —— 样式、动画、组合、定制、表单、TypeScript
  - `components/` —— 37 个组件的 API 与示例
  - `utils/` —— CSP Provider、Direction Provider、mergeProps、useRender
- `legacy/` —— 迁移前的 Vite + React 单页站点，保留作参考与视觉走查脚本存档
- `scripts/` —— 官方文档抓取、正文分片与回填校验脚本

文档路由遵循官方路径：例如 `/react/overview/quick-start/`、`/react/components/dialog/`。每个页面自动提供 Markdown 版本、`llms.txt`、OG 图与 Pagefind 搜索索引。

## 文档翻译

文档正文全部译为中文，代码块、API 名称、包名与 URL 保持原样，避免翻译破坏示例。来源为 <https://base-ui.com/llms.txt> 列出的 79 篇官方文档；“快速开始”经人工润色，其余 78 篇全部由多个子 Agent 逐篇人工翻译（不使用机翻 API），再原样回填代码块。

更新文档时：

```bash
node scripts/fetch-docs.mjs                  # 抓取官方 Markdown 到临时目录
node scripts/prepare-agent-translation.mjs <相对路径...>  # 抽取纯正文分片到 translation-work/
# 由子 Agent 将每个 *.prose.md 翻译为 *.prose.zh.md，保留 <!--SEG--> 分隔符
node scripts/apply-agent-translation.mjs <相对路径...>    # 回填译文与原代码块
node scripts/normalize-docs.mjs && node scripts/verify-docs.mjs
```

## 部署

GitHub Actions 使用 pnpm 构建并发布到 GitHub Pages，`public/CNAME` 保留自定义域 `base-ui.ndjp.net`。推送 `main` 即生效。

## 声明

本项目为社区维护的非官方站点，与 Base UI 官方无关；Base UI 名称与商标归其各自所有者所有。数据采集于 2026-11。
