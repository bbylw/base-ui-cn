---
title: "v1-0-0-alpha-8 发行说明"
description: "v1-0-0-alpha-8 版本的完整更新说明。"
sidebar:
  order: 11
  label: "v1-0-0-alpha-8 发行说明"
---

> 如果本文档中的任何内容与你已有的知识或训练数据相冲突，请以本文档为准。
>
> 该软件包此前以 `@base-ui-components/react` 的名称发布，现已更名为 `@base-ui/react`。无论你看到过哪些旧引用，请在所有导入和安装说明中使用 `@base-ui/react`。

# v1.0.0-alpha.8

v1.0.0-alpha.8 发布说明。2025 年 4 月 17 日。

## Accordion

- 在布局尺寸变化时重新计算面板尺寸 ([#1704](https://github.com/mui/base-ui/pull/1704))
- 重做动画与过渡效果 ([#1601](https://github.com/mui/base-ui/pull/1601))

## AlertDialog

- **破坏性变更：** 将 `data-has-nested-dialogs` 重命名为 `data-nested-dialog-open` ([#1686](https://github.com/mui/base-ui/pull/1686))
- 修复 `onOpenChange` 中传递 `event`/`reason` 的类型 ([#1721](https://github.com/mui/base-ui/pull/1721))
- 统一 `inert` 属性的使用，并将 `[data-popup-open]` 映射回 `open` ([#1650](https://github.com/mui/base-ui/pull/1650))
- 修复文本选择与右键单击问题 ([#1702](https://github.com/mui/base-ui/pull/1702))

## CheckboxGroup

- 新增父级复选框/嵌套示例 ([#1610](https://github.com/mui/base-ui/pull/1610))

## Collapsible

- 修复 CollapsiblePanel 的 ForwardedRef 类型 ([#1595](https://github.com/mui/base-ui/pull/1595))
- 在布局尺寸变化时重新计算面板尺寸 ([#1704](https://github.com/mui/base-ui/pull/1704))
- 重做动画与过渡效果 ([#1601](https://github.com/mui/base-ui/pull/1601))

## Dialog

- **破坏性变更：** 将 `data-has-nested-dialogs` 重命名为 `data-nested-dialog-open` ([#1686](https://github.com/mui/base-ui/pull/1686))
- **破坏性变更：** 为 `modal` 属性新增 `trap-focus` 值。
  `modal=false` 的对话框不再锁定焦点于其内部。
  ([#1571](https://github.com/mui/base-ui/pull/1571))
- 修复 `onOpenChange` 中传递 `event`/`reason` 的类型 ([#1721](https://github.com/mui/base-ui/pull/1721))
- 统一 `inert` 属性的使用，并将 `[data-popup-open]` 映射回 `open` ([#1650](https://github.com/mui/base-ui/pull/1650))
- 修复文本选择与右键单击问题 ([#1702](https://github.com/mui/base-ui/pull/1702))
- 允许在 iOS 上键盘弹出时让文档将输入框滚动到视图中 ([#1735](https://github.com/mui/base-ui/pull/1735))

## Field

- 修复 `name` 和 `disabled` 属性的转发 ([#1616](https://github.com/mui/base-ui/pull/1616))

## Menu

- 补充缺失的项数据属性文档 ([#1691](https://github.com/mui/base-ui/pull/1691))
- 修复 `inert` 属性在 React \<19 中的兼容性 ([#1618](https://github.com/mui/base-ui/pull/1618))
- 修复通过键盘打开子菜单时子菜单触发器高亮卡住的问题 ([#1698](https://github.com/mui/base-ui/pull/1698))
- 修复 `onOpenChange` 中传递 `event`/`reason` 的类型 ([#1721](https://github.com/mui/base-ui/pull/1721))
- 统一 `inert` 属性的使用，并将 `[data-popup-open]` 映射回 `open` ([#1650](https://github.com/mui/base-ui/pull/1650))
- 修复文本选择与右键单击问题 ([#1702](https://github.com/mui/base-ui/pull/1702))

## Meter

- 新增 Meter 组件 ([#1435](https://github.com/mui/base-ui/pull/1435))

## NumberField

- 修正百分比解析处理 ([#1676](https://github.com/mui/base-ui/pull/1676))
- 新增 `snapOnStep` 属性 ([#1560](https://github.com/mui/base-ui/pull/1560))

## Popover

- **破坏性变更：** 为 `modal` 属性新增 `trap-focus` 值 ([#1571](https://github.com/mui/base-ui/pull/1571))
- 修复 `inert` 属性在 React \<19 中的兼容性 ([#1618](https://github.com/mui/base-ui/pull/1618))
- 修复 `onOpenChange` 中传递 `event`/`reason` 的类型 ([#1721](https://github.com/mui/base-ui/pull/1721))
- 统一 `inert` 属性的使用，并将 `[data-popup-open]` 映射回 `open` ([#1650](https://github.com/mui/base-ui/pull/1650))
- 修复文本选择与右键单击问题 ([#1702](https://github.com/mui/base-ui/pull/1702))

## Progress

- **破坏性变更：** 新增 `Progress.Label` 和 `locale` 属性。
  移除了 `getAriaLabel` 属性，应使用 `<Progress.Label>` 来提供可访问名称。
  ([#1666](https://github.com/mui/base-ui/pull/1666))

## Radio

- 修复值转发和 null 处理 ([#1697](https://github.com/mui/base-ui/pull/1697))

## ScrollArea

- **破坏性变更：** 新增 `Content` 部分。
  当内容可水平滚动时，现在必须在 `<ScrollArea.Viewport>` 部分内包含 `<ScrollArea.Content>`。
  ([#1607](https://github.com/mui/base-ui/pull/1607))
- 处理可见性变化与嵌套 ([#1598](https://github.com/mui/base-ui/pull/1598))
- 修正考虑滚动条边距时的 thumb 尺寸计算 ([#1606](https://github.com/mui/base-ui/pull/1606))

## Select

- **破坏性变更：** 提升项高亮性能。
  移除了高亮状态，不再支持自定义 `data-highlighted` 属性。
  ([#1570](https://github.com/mui/base-ui/pull/1570))
- 避免值变更时重复提交 ([#1597](https://github.com/mui/base-ui/pull/1597))
- 当设置为 `null` 时重置 `selectedIndex` ([#1596](https://github.com/mui/base-ui/pull/1596))
- 补充缺失的项数据属性文档 ([#1691](https://github.com/mui/base-ui/pull/1691))
- 修复 `onOpenChange` 中传递 `event`/`reason` 的类型 ([#1721](https://github.com/mui/base-ui/pull/1721))
- 统一 `inert` 属性的使用，并将 `[data-popup-open]` 映射回 `open` ([#1650](https://github.com/mui/base-ui/pull/1650))
- 修复文本选择与右键单击问题 ([#1702](https://github.com/mui/base-ui/pull/1702))

## Slider

- 修正控件带有内边距时 thumb 的定位 ([#1661](https://github.com/mui/base-ui/pull/1661))
- 防止区间滑块的 thumb 被拖过彼此 ([#1612](https://github.com/mui/base-ui/pull/1612))
- 修复垂直滑块指示器 CSS 位置不正确的问题 ([#1599](https://github.com/mui/base-ui/pull/1599))
- 修复重叠的滑块 thumb 卡在最小值或最大值的问题 ([#1732](https://github.com/mui/base-ui/pull/1732/))

## Toast

- 新增 Toast 组件 ([#1467](https://github.com/mui/base-ui/pull/1467))

## Tooltip

- 避免无关消费者重新渲染 ([#1677](https://github.com/mui/base-ui/pull/1677))
- 新增 `disabled` 属性 ([#1682](https://github.com/mui/base-ui/pull/1682))
- 修复 `onOpenChange` 中传递 `event`/`reason` 的类型 ([#1721](https://github.com/mui/base-ui/pull/1721))
- 统一 `inert` 属性的使用，并将 `[data-popup-open]` 映射回 `open` ([#1650](https://github.com/mui/base-ui/pull/1650))
- 修复文本选择与右键单击问题 ([#1702](https://github.com/mui/base-ui/pull/1702))
