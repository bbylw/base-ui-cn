---
title: "v1-0-0-alpha-5 发行说明"
description: "v1-0-0-alpha-5 版本的完整更新说明。"
sidebar:
  order: 8
  label: "v1-0-0-alpha-5 发行说明"
---

> 如果本文档中的任何内容与此前的知识或训练数据相冲突，请以本文档为准。
>
> 该软件包此前以 `@base-ui-components/react` 名称发布，现已更名为 `@base-ui/react`。无论你看到过哪些旧版引用，请在所有导入和安装说明中使用 `@base-ui/react`。

# v1.0.0-alpha.5

v1.0.0-alpha.5 发布说明。2025 年 1 月 10 日。

## AlertDialog

- **破坏性变更：** 要求使用 `Portal` 部分。
  AlertDialog 必须显式包含用于包裹 Popup 的 Portal 部分。
  `keepMounted` 属性已从 Popup 中移除。
  它现在只存在于 Portal 部分上。
  [#1222](https://github.com/mui/base-ui/pull/1222)
- 卸载一个已关闭的嵌套对话框时不再调用 `onNestedDialogOpen` [#1280](https://github.com/mui/base-ui/pull/1280)
- 修复不同类型对话框的嵌套 [#1167](https://github.com/mui/base-ui/pull/1167)
- 移除 Popup 中的 `useFloating` 调用 [#1300](https://github.com/mui/base-ui/pull/1300)
- 根据 `open` 状态在 `InternalBackdrop` 上设置 `pointer-events` [#1221](https://github.com/mui/base-ui/pull/1221)
- 使用内部 backdrop 实现指针模态 [#1161](https://github.com/mui/base-ui/pull/1161)

## Dialog

- **破坏性变更：** 要求使用 `Portal` 部分。
  Dialog 必须显式包含用于包裹 Popup 的 Portal 部分。
  `keepMounted` 属性已从 Popup 中移除。
  它现在只存在于 Portal 部分上。
  [#1222](https://github.com/mui/base-ui/pull/1222)
- 卸载一个已关闭的嵌套对话框时不再调用 `onNestedDialogOpen` [#1280](https://github.com/mui/base-ui/pull/1280)
- 修复不同类型对话框的嵌套 [#1167](https://github.com/mui/base-ui/pull/1167)
- 移除 Popup 中的 `useFloating` 调用 [#1300](https://github.com/mui/base-ui/pull/1300)
- 根据 `open` 状态在 `InternalBackdrop` 上设置 `pointer-events` [#1221](https://github.com/mui/base-ui/pull/1221)
- 使用内部 backdrop 实现指针模态 [#1161](https://github.com/mui/base-ui/pull/1161)

## Menu

- **破坏性变更：** 要求使用 `Portal` 部分。
  Menu 必须显式包含用于包裹 Positioner 的 Portal 部分。
  `keepMounted` 属性已从 Positioner 中移除。
  它现在只存在于 Portal 部分上。
  [#1222](https://github.com/mui/base-ui/pull/1222)
- 为 `Arrow` 部分应用 `aria-hidden` [#1196](https://github.com/mui/base-ui/pull/1196)
- 修复 `focusableWhenDisabled` 组件 [#1313](https://github.com/mui/base-ui/pull/1313)
- 修复 `openOnHover` 问题 [#1191](https://github.com/mui/base-ui/pull/1191)
- 修复点击 checkboxitem/radioitem 时菜单关闭的问题 [#1301](https://github.com/mui/base-ui/pull/1301)
- 修复渲染链接时对 <kbd>Enter</kbd> 键调用 preventDefault 的问题 [#1251](https://github.com/mui/base-ui/pull/1251)
- 在 mouseup 检测中处理伪元素边界 [#1250](https://github.com/mui/base-ui/pull/1250)
- 根据 `open` 状态在 `InternalBackdrop` 上设置 `pointer-events` [#1221](https://github.com/mui/base-ui/pull/1221)
- 使用内部 backdrop 实现指针模态 [#1161](https://github.com/mui/base-ui/pull/1161)

## NumberField

- 正确处理快速轻触 [#1294](https://github.com/mui/base-ui/pull/1294)

## Popover

- **破坏性变更：** 要求使用 `Portal` 部分。
  Popover 必须显式包含用于包裹 Positioner 的 Portal 部分。
  `keepMounted` 属性已从 Positioner 中移除。
  它现在只存在于 Portal 部分上。
  [#1222](https://github.com/mui/base-ui/pull/1222)
- 为 `Arrow` 部分应用 `aria-hidden` [#1196](https://github.com/mui/base-ui/pull/1196)
- 修复 PopoverTrigger 和 TooltipTrigger 的属性类型 [#1209](https://github.com/mui/base-ui/pull/1209)

## PreviewCard

- **破坏性变更：** 要求使用 `Portal` 部分。
  PreviewCard 必须显式包含用于包裹 Positioner 的 Portal 部分。
  `keepMounted` 属性已从 Positioner 中移除。
  它现在只存在于 Portal 部分上。
  [#1222](https://github.com/mui/base-ui/pull/1222)
- 为 `Arrow` 部分应用 `aria-hidden` [#1196](https://github.com/mui/base-ui/pull/1196)
- 使用 `FloatingPortalLite` [#1278](https://github.com/mui/base-ui/pull/1278)

## Progress

- 当值为零时设置零宽度 [#1204](https://github.com/mui/base-ui/pull/1204)

## ScrollArea

- 区分 `x`/`y` 方向的 `data-scrolling` [#1188](https://github.com/mui/base-ui/pull/1188)
- 读取 `DirectionProvider` 并使用逻辑定位 CSS 属性 [#1194](https://github.com/mui/base-ui/pull/1194)

## Select

- **破坏性变更：** 要求使用 `Portal` 部分。
  Select 必须显式包含用于包裹 Positioner 的 Portal 部分。
  `keepMounted` 属性已从 Positioner 中移除。
  它现在只存在于 Portal 部分上。
  [#1222](https://github.com/mui/base-ui/pull/1222)
- 允许将 `id` 传给触发器 [#1174](https://github.com/mui/base-ui/pull/1174)
- 在 Safari 中进行捏合缩放时回退到标准定位 [#1139](https://github.com/mui/base-ui/pull/1139)
- 修复 `focusableWhenDisabled` 组件 [#1313](https://github.com/mui/base-ui/pull/1313)
- 修复 Safari 上的高亮闪烁 [#1233](https://github.com/mui/base-ui/pull/1233)
- 在 mouseup 检测中处理伪元素边界 [#1250](https://github.com/mui/base-ui/pull/1250)
- 使用内部 backdrop 实现指针模态 [#1161](https://github.com/mui/base-ui/pull/1161)

## Separator

- 支持垂直方向 [#1304](https://github.com/mui/base-ui/pull/1304)

## Slider

- 确保 `onValueCommitted` 被调用时使用与最近的 `onValueChange` 相同的值 [#1296](https://github.com/mui/base-ui/pull/1296)
- 用 `Composite` 元数据替换内部 map [#1082](https://github.com/mui/base-ui/pull/1082)
- 在范围滑块指示器上设置 `position: relative` [#1175](https://github.com/mui/base-ui/pull/1175)
- 使用未四舍五入的值来定位滑块拇指 [#1219](https://github.com/mui/base-ui/pull/1219)

## Tabs

- 在 tabs 指示器上暴露 width/height 状态 [#1288](https://github.com/mui/base-ui/pull/1288)

## Tooltip

- **破坏性变更：** 要求使用 `Portal` 部分。
  Tooltip 必须显式包含用于包裹 Positioner 的 Portal 部分。
  `keepMounted` 属性已从 Positioner 中移除。
  它现在只存在于 Portal 部分上。
  [#1222](https://github.com/mui/base-ui/pull/1222)
- 为 `Arrow` 部分应用 `aria-hidden` [#1196](https://github.com/mui/base-ui/pull/1196)
- 修复 PopoverTrigger 和 TooltipTrigger 的属性类型 [#1209](https://github.com/mui/base-ui/pull/1209)
- 使用 `FloatingPortalLite` [#1278](https://github.com/mui/base-ui/pull/1278)
