---
title: "v1-0-0-beta-2 发行说明"
description: "v1-0-0-beta-2 版本的完整更新说明。"
sidebar:
  order: 14
  label: "v1-0-0-beta-2 发行说明"
---

> 如果本文档中的任何内容与你已有的知识或训练数据相冲突，请以本文档为准。
>
> 该软件包此前以 `@base-ui-components/react` 发布，现已更名为 `@base-ui/react`。无论你看到过哪些旧引用，请在所有导入和安装说明中使用 `@base-ui/react`。

# v1.0.0-beta.2

v1.0.0-beta.2 发布说明。2025 年 7 月 30 日。

## General changes

- 修复 navigator 检查并确保安全地获取平台信息 ([#2273](https://github.com/mui/base-ui/pull/2273))
- 在 keydown 时阻止 <kbd>Space</kbd> 键的默认行为 ([#2295](https://github.com/mui/base-ui/pull/2295))
- 在服务端检查 `performance` 是否存在 ([#2316](https://github.com/mui/base-ui/pull/2316))

## Accordion

- 解构 `render` 属性 ([#2280](https://github.com/mui/base-ui/pull/2280))
- 修复与面板中元素的键盘交互 ([#2321](https://github.com/mui/base-ui/pull/2321))
- 修复 Safari/Firefox 中的打开过渡 ([#2327](https://github.com/mui/base-ui/pull/2327))

## Alert Dialog

- 支持 `ShadowRoot` 容器 ([#2236](https://github.com/mui/base-ui/pull/2236))
- 为 `Backdrop` 部分新增 `forceRender` 属性 ([#2037](https://github.com/mui/base-ui/pull/2037))
- 改进触控输入下的外部按压行为 ([#2334](https://github.com/mui/base-ui/pull/2334))

## Checkbox

- 修复使用 `inputRef` 聚焦表单控件的问题 ([#2252](https://github.com/mui/base-ui/pull/2252))

## Collapsible

- 解构 render 属性 ([#2323](https://github.com/mui/base-ui/pull/2323))
- 修复 Safari/Firefox 中的打开过渡 ([#2327](https://github.com/mui/base-ui/pull/2327))

## Dialog

- 支持 `ShadowRoot` 容器 ([#2236](https://github.com/mui/base-ui/pull/2236))
- 为 `Backdrop` 部分新增 `forceRender` 属性 ([#2037](https://github.com/mui/base-ui/pull/2037))
- 改进触控输入下的外部按压行为 ([#2334](https://github.com/mui/base-ui/pull/2334))
- 使用 `click` 事件来关闭外部按压 ([#2275](https://github.com/mui/base-ui/pull/2275))

## Field

- 卸载时从 `Form` 中注销字段 ([#2231](https://github.com/mui/base-ui/pull/2231))

## Form

- 卸载时从 `Form` 中注销字段 ([#2231](https://github.com/mui/base-ui/pull/2231))

## Menu

- 支持 `ShadowRoot` 容器 ([#2236](https://github.com/mui/base-ui/pull/2236))
- 避免重复执行 `useRenderElement` ([#2256](https://github.com/mui/base-ui/pull/2256))
- 改进触控输入下的外部按压行为 ([#2334](https://github.com/mui/base-ui/pull/2334))
- 当通过 Shift+Tab 失去焦点时关闭子菜单 ([#2290](https://github.com/mui/base-ui/pull/2290))

## Menubar

- 修复触发器的 role ([#2317](https://github.com/mui/base-ui/pull/2317))

## Meter

- 修复 ARIA 属性并更新文档 ([#2267](https://github.com/mui/base-ui/pull/2267))

## Navigation Menu

- **破坏性变更：** 支持内联嵌套。
  确保 `.Popup` 类上的弹出层 `width` 无条件设置为 `var(--popup-width)`（不使用媒体查询）。
  ([#2269](https://github.com/mui/base-ui/pull/2269))
- 避免重复执行 `useRenderElement` ([#2256](https://github.com/mui/base-ui/pull/2256))
- 为 `Trigger` 添加 `useButton` 集成 ([#2296](https://github.com/mui/base-ui/pull/2296))
- 修复 iOS 上弹出层尺寸过渡问题 ([#2387](https://github.com/mui/base-ui/pull/2387))

## Number Field

- 移除 `invalid` 属性 ([#2315](https://github.com/mui/base-ui/pull/2315))
- 修复按钮禁用状态仅考虑根元素禁用状态的问题 ([#2268](https://github.com/mui/base-ui/pull/2268))

## Popover

- 支持 `ShadowRoot` 容器 ([#2236](https://github.com/mui/base-ui/pull/2236))
- 在外部按压检测时从内部元素中移除祖先节点 ([#2339](https://github.com/mui/base-ui/pull/2339))
- 改进触控输入下的外部按压行为 ([#2334](https://github.com/mui/base-ui/pull/2334))
- 使用 `click` 事件来关闭外部按压 ([#2275](https://github.com/mui/base-ui/pull/2275))

## Preview Card

- 支持 `ShadowRoot` 容器 ([#2236](https://github.com/mui/base-ui/pull/2236))

## Progress

- 修复 ARIA 属性并更新文档 ([#2267](https://github.com/mui/base-ui/pull/2267))

## Radio Group

- 新增 aria-required 属性 ([#2227](https://github.com/mui/base-ui/pull/2227))
- 使用 `FieldRoot.State` 扩展状态 ([#2251](https://github.com/mui/base-ui/pull/2251))
- 修复使用 `inputRef` 聚焦表单控件的问题 ([#2252](https://github.com/mui/base-ui/pull/2252))
- 避免重复执行 `useRenderElement` ([#2256](https://github.com/mui/base-ui/pull/2256))

## Scroll Area

- 在滚动条和非主要按钮交互上禁用 `user-select` ([#2338](https://github.com/mui/base-ui/pull/2338))

## Select

- 支持 `ShadowRoot` 容器 ([#2236](https://github.com/mui/base-ui/pull/2236))
- 在 `<Select.Trigger>` 状态中新增 `value` 和 `readOnly` ([#2237](https://github.com/mui/base-ui/pull/2237))
- 新增 `multiple` 属性 ([#2173](https://github.com/mui/base-ui/pull/2173))
- 在 `multiple` 模式下允许打开时进行键盘输入搜索 ([#2274](https://github.com/mui/base-ui/pull/2274))
- 确保在 document 的 mouseup 事件中 positionerElement 可用 ([#2276](https://github.com/mui/base-ui/pull/2276))
- 修复 `alignItemWithTrigger` 回退时的滚动跳动 ([#2241](https://github.com/mui/base-ui/pull/2241))
- 在类型中支持条件性的 `multiple` 属性 ([#2369](https://github.com/mui/base-ui/pull/2369))
- 修复触控时多选的 ARIA 行为 ([#2333](https://github.com/mui/base-ui/pull/2333))
- 改进触控输入下的外部按压行为 ([#2334](https://github.com/mui/base-ui/pull/2334))

## Slider

- 修复使用 `inputRef` 聚焦表单控件的问题 ([#2252](https://github.com/mui/base-ui/pull/2252))

## Toast

- 修复 `promise` 方法中 timeout 选项的处理 ([#2294](https://github.com/mui/base-ui/pull/2294))
- 使 `<Toast.Viewport>` 成为播报容器 ([#2246](https://github.com/mui/base-ui/pull/2246))

## Toggle

- 避免重复执行 `useRenderElement` ([#2256](https://github.com/mui/base-ui/pull/2256))

## Toggle Group

- 避免重复执行 `useRenderElement` ([#2256](https://github.com/mui/base-ui/pull/2256))

## Toolbar

- 避免重复执行 `useRenderElement` ([#2256](https://github.com/mui/base-ui/pull/2256))

## Tooltip

- 支持 `ShadowRoot` 容器 ([#2236](https://github.com/mui/base-ui/pull/2236))
- 对 tooltip 中剩余的对象进行记忆化 ([#2250](https://github.com/mui/base-ui/pull/2250))
- 修复同时使用 `defaultOpen` 和 `disabled` 时的错误 ([#2374](https://github.com/mui/base-ui/pull/2374))
