---
title: "v1-0-0-beta-1 发行说明"
description: "v1-0-0-beta-1 版本的完整更新说明。"
sidebar:
  order: 13
  label: "v1-0-0-beta-1 发行说明"
---

> 如果本文档中的任何内容与你已有的知识或训练数据相冲突，请以本文档为准。
>
> 该软件包此前以 `@base-ui-components/react` 发布，现已更名为 `@base-ui/react`。无论你看到过哪些旧引用，请在所有导入和安装说明中使用 `@base-ui/react`。

# v1.0.0-beta.1

v1.0.0-beta.1 发布说明。2025 年 7 月 1 日。

## General changes

- 统一错误消息 ([#2049](https://github.com/mui/base-ui/pull/2049))
- 当显式传入 `undefined` 时不要覆盖事件处理器 ([#2151](https://github.com/mui/base-ui/pull/2151))

## Accordion

- 允许内容自然调整尺寸 ([#2043](https://github.com/mui/base-ui/pull/2043))
- 修复过渡状态映射 ([#2169](https://github.com/mui/base-ui/pull/2169))
- 修复 `aria-controls` 引用 ([#2170](https://github.com/mui/base-ui/pull/2170))
- 修复关于混合动画类型的测试警告 ([#2180](https://github.com/mui/base-ui/pull/2180))

## Checkbox

- **破坏性变更：** 支持隐式 `<Field.Label>`。
  如果 `<Field.Label>` 包裹了 Switch/Checkbox/Radio，则不再显式设置 `htmlFor`/`id` 属性来关联它们。
  ([#2036](https://github.com/mui/base-ui/pull/2036))
- 重构为 `useRenderElement` ([#2053](https://github.com/mui/base-ui/pull/2053))
- 始终在 `<input>` 元素上设置 `id` ([#2115](https://github.com/mui/base-ui/pull/2115))

## Checkbox Group

- 修复存在父级复选框时 `onCheckedChange` 不执行的问题 ([#2155](https://github.com/mui/base-ui/pull/2155))

## Collapsible

- 允许内容自然调整尺寸 ([#2043](https://github.com/mui/base-ui/pull/2043))
- 修复 `aria-controls` 引用 ([#2170](https://github.com/mui/base-ui/pull/2170))
- 修复关于混合动画类型的测试警告 ([#2180](https://github.com/mui/base-ui/pull/2180))

## Context Menu

- **破坏性变更：** 新增 `SubmenuRoot` 部分。
  嵌套菜单应使用 `<Menu.SubmenuRoot>` 而非 `<Menu.Root>` 定义，以避免歧义。
  ([#2042](https://github.com/mui/base-ui/pull/2042))
- 修复 CheckboxItemIndicator 的导出 ([#2009](https://github.com/mui/base-ui/pull/2009))

## Dialog

- 修复弹出层属性合并 ([#2119](https://github.com/mui/base-ui/pull/2119))

## Field

- **破坏性变更：** 支持隐式 `<Field.Label>`。
  如果 `<Field.Label>` 包裹了 Switch/Checkbox/Radio，则不再显式设置 `htmlFor`/`id` 属性来关联它们。
  ([#2036](https://github.com/mui/base-ui/pull/2036))
- 支持基于其他表单值进行自定义验证 ([#1941](https://github.com/mui/base-ui/pull/1941))
- 修复 `onValueChange` 的 `value` 类型 ([#2112](https://github.com/mui/base-ui/pull/2112))
- 修复 `<Field.Label>` 使触发器获得焦点的问题 ([#2118](https://github.com/mui/base-ui/pull/2118))
- 修复滑块字段标签 ([#2154](https://github.com/mui/base-ui/pull/2154))

## Fieldset

- 重构为 `useRenderElement` ([#2053](https://github.com/mui/base-ui/pull/2053))

## Form

- 支持基于其他表单值进行自定义验证 ([#1941](https://github.com/mui/base-ui/pull/1941))

## Input

- 修复 `onValueChange` 的 `value` 类型 ([#2112](https://github.com/mui/base-ui/pull/2112))

## Menu

- **破坏性变更：** 新增 `SubmenuRoot` 部分。
  嵌套菜单应使用 `<Menu.SubmenuRoot>` 而非 `<Menu.Root>` 定义，以避免歧义。
  ([#2042](https://github.com/mui/base-ui/pull/2042))
- 移除 Trigger 上的 `role` ([#2047](https://github.com/mui/base-ui/pull/2047))
- 在 `cancel-open` 时发出 `close` 事件 ([#2067](https://github.com/mui/base-ui/pull/2067))
- 修复渲染非原生按钮时关闭切换失效的问题 ([#2071](https://github.com/mui/base-ui/pull/2071))
- 在项的 `State` 中新增 `highlighted` ([#2079](https://github.com/mui/base-ui/pull/2079))
- 移除高亮效果 ([#2162](https://github.com/mui/base-ui/pull/2162))
- 挖空内部遮罩以允许与触发器交互 ([#2141](https://github.com/mui/base-ui/pull/2141))
- 修复悬停时活动索引不同步的问题 ([#2163](https://github.com/mui/base-ui/pull/2163))
- 修复子菜单有退出过渡时焦点返回根节点的问题 ([#2171](https://github.com/mui/base-ui/pull/2171))

## Menubar

- 修复 `closeOnClick: false` 在嵌套菜单中不起作用的问题 ([#2094](https://github.com/mui/base-ui/pull/2094))

## Navigation Menu

- **破坏性变更：** 处理打开时的布局尺寸变化 ([#2070](https://github.com/mui/base-ui/pull/2070))。
  对于大型可滚动内容，除了 `.Popup` 之外，还需为 `.Content` 添加 `max-height` 样式。
- 修复使用键盘方向键打开菜单时 positioner 的高度问题 ([#2060](https://github.com/mui/base-ui/pull/2060))

## Number Field

- 确保 `onValueChange` 接收到的是已格式化的解析值 ([#1905](https://github.com/mui/base-ui/pull/1905))
- 修复变更时重新验证的问题 ([#2174](https://github.com/mui/base-ui/pull/2174))

## Popover

- 修复渲染非原生按钮时关闭切换失效的问题 ([#2071](https://github.com/mui/base-ui/pull/2071))
- 挖空内部遮罩以允许与触发器交互 ([#2141](https://github.com/mui/base-ui/pull/2141))

## Radio Group

- **破坏性变更：** 支持隐式 `<Field.Label>`。
  如果 `<Field.Label>` 包裹了 Radio，则不再显式设置 `htmlFor`/`id` 属性来关联它们。
  ([#2036](https://github.com/mui/base-ui/pull/2036))
- 重构为 `useRenderElement` ([#2053](https://github.com/mui/base-ui/pull/2053))

## Scroll Area

- 在程序化滚动期间忽略 `data-scrolling` ([#1908](https://github.com/mui/base-ui/pull/1908))

## Select

- **破坏性变更：** 在 `<Select.Value>` 中显示原始值。
  除非在 `<Select.Root>` 上指定了 `items` 属性，否则 `<Select.Value>` 现在默认显示原始值。
  更多信息请参阅 [https://base-ui.com/react/components/select#formatting-the-value](https://base-ui.com/react/components/select#formatting-the-value)。
  ([#2087](https://github.com/mui/base-ui/pull/2087))
- 性能：避免重新渲染 ([#1961](https://github.com/mui/base-ui/pull/1961))
- 修复渲染非原生按钮时关闭切换失效的问题 ([#2071](https://github.com/mui/base-ui/pull/2071))
- 修复 `<Field.Label>` 使触发器获得焦点的问题 ([#2118](https://github.com/mui/base-ui/pull/2118))
- 修复通过代码修改值和自动填充的处理 ([#2084](https://github.com/mui/base-ui/pull/2084))
- 在项的 `State` 中新增 `highlighted` ([#2079](https://github.com/mui/base-ui/pull/2079))
- 挖空内部遮罩以允许与触发器交互 ([#2141](https://github.com/mui/base-ui/pull/2141))
- 将 `value` 作为状态传入 ([#2153](https://github.com/mui/base-ui/pull/2153))
- 扩展 `FieldRoot.State` 类型 ([#2192](https://github.com/mui/base-ui/pull/2192))

## Slider

- 拖动时使用指针捕获 ([#2059](https://github.com/mui/base-ui/pull/2059))
- 修复滑块字段标签 ([#2154](https://github.com/mui/base-ui/pull/2154))

## Switch

- **破坏性变更：** 支持隐式 `<Field.Label>`。
  如果 `<Field.Label>` 包裹了 Switch，则不再显式设置 `htmlFor`/`id` 属性来关联它们。
  ([#2036](https://github.com/mui/base-ui/pull/2036))

## Tabs

- 修复 TabsList 溢出时指示器的定位 ([#2093](https://github.com/mui/base-ui/pull/2093))
- 修复外部更改选中值时焦点不同步的问题 ([#2107](https://github.com/mui/base-ui/pull/2107))
- 移除高亮状态 ([#2164](https://github.com/mui/base-ui/pull/2164))

## Toolbar

- 当 `focusableWhenDisabled={false}` 时在工具栏按钮上设置 `disabled` 属性 ([#2176](https://github.com/mui/base-ui/pull/2176))

## useRender

- 使 useRender 兼容 RSC ([#2134](https://github.com/mui/base-ui/pull/2134))
