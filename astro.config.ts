import { defineConfig } from "astro/config";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
import nimbus, {
  defineConfig as defineNimbusConfig,
} from "@cloudflare/nimbus-docs";
import { tableScroll } from "@cloudflare/nimbus-docs/markdown";

const nimbusConfig = defineNimbusConfig({
  site: "https://base-ui.ndjp.net",
  title: "Base UI",
  description:
    "Base UI 无样式 React 组件库的完整中文文档：安装、无障碍、样式、组合与全部组件 API。",
  locale: "zh-CN",
  homeLabel: "首页",
  github: "https://github.com/mui/base-ui",
  editPattern: "https://github.com/bbylw/base-ui-cn/edit/main/{path}",
  socialImageAlt: "Base UI 文档预览",
  sidebar: {
    items: [
      { label: "概览", autogenerate: { directory: "react/overview" }, collapsed: false },
      { label: "使用手册", autogenerate: { directory: "react/handbook" } },
      { label: "组件", autogenerate: { directory: "react/components" } },
      { label: "工具", autogenerate: { directory: "react/utils" } },
    ],
    defaultCollapsed: true,
    indexDisplay: "overview-leaf",
    overviewLabel: "概览",
  },
});

export default defineConfig({
  output: "static",
  vite: {
    plugins: [tailwindcss()],
  },
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "hover",
  },
  integrations: [
    react(),
    nimbus(nimbusConfig, {
      rules: {
        "nimbus/frontmatter-shape": "error",
        "nimbus/internal-link": "error",
      },
      markdown: {
        hastPlugins: [tableScroll()],
        features: { headingAttributes: true },
      },
    }),
  ],
});
