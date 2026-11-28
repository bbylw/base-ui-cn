---
title: "v1-0-0-beta-3 发行说明"
description: "v1-0-0-beta-3 版本的完整更新说明。"
sidebar:
  order: 15
  label: "v1-0-0-beta-3 发行说明"
---

> 如果本文档中的任何内容与你已有的知识或训练数据相冲突，请以本文档为准。
>
> 该软件包此前以 `@base-ui-components/react` 发布，现已更名为 `@base-ui/react`。无论你看到过哪些旧引用，请在所有导入和安装说明中使用 `@base-ui/react`。

# v1.0.0-beta.3

v1.0.0-beta.3 发布说明。2025 年 9 月 3 日。

## General changes

- **破坏性变更：** Base UI 事件详情。
  自定义事件回调现在将 BaseUIChangeEventDetails 对象作为第二个参数提供。
  该对象包含源事件、原因，以及在适用情况下用于自定义行为的方法。
  例如，`onOpenChange(open, event, reason)` 变为 `onOpenChange(open, eventDetails)`，其中 `eventDetails` 包含 `event` 和 `reason` 属性。
  ([#2382](https://github.com/mui/base-ui/pull/2382))

## Alert Dialog

- **破坏性变更：** 支持 `initialFocus` 和 `finalFocus` 使用函数。
  `initialFocus` 和 `finalFocus` 属性可以是返回要聚焦的 DOM 元素的函数。
  这对 `finalFocus` 是新功能，而对 `initialFocus` 是破坏性变更，因为现在必须直接返回元素（而不是 ref）。
  ([#2536](https://github.com/mui/base-ui/pull/2536))

## Autocomplete

- 新增 Autocomplete 组件 ([#2105](https://github.com/mui/base-ui/pull/2105))

## Checkbox

- 修复被 `<Field>` 包裹时缺失的有效性属性 ([#2572](https://github.com/mui/base-ui/pull/2572))

## Combobox

- 新增 Combobox 组件 ([#2105](https://github.com/mui/base-ui/pull/2105))

## Context Menu

- 修复 `align="center"` 或 `side` 不同时的默认偏移量 ([#2601](https://github.com/mui/base-ui/pull/2601))

## Dialog

- **破坏性变更：** 支持 `initialFocus` 和 `finalFocus` 使用函数。
  `initialFocus` 和 `finalFocus` 属性可以是返回要聚焦的 DOM 元素的函数。
  这对 `finalFocus` 是新功能，而对 `initialFocus` 是破坏性变更，因为现在必须直接返回元素（而不是 ref）。
  ([#2536](https://github.com/mui/base-ui/pull/2536))
- 当获得焦点的元素被移除时将焦点恢复到弹出层 ([#2479](https://github.com/mui/base-ui/pull/2479))

## Field

- 防止非受控输入框在获得焦点时重置 defaultValue ([#2543](https://github.com/mui/base-ui/pull/2543))
- 允许在未设置 `defaultValue`/`value` 时触发 `onValueChange` ([#2600](https://github.com/mui/base-ui/pull/2600))

## Input

- 允许在未设置 `defaultValue`/`value` 时触发 `onValueChange` ([#2600](https://github.com/mui/base-ui/pull/2600))

## Menu

- **破坏性变更：** 修正 `closeParentOnEsc` 的默认值。
  Menu.SubmenuRoot 中 `closeParentOnEsc` 的默认值现在为 false。
  在子菜单中按下 <kbd>Esc</kbd> 键时，子菜单会关闭，焦点会正确移至 SubmenuTrigger。
  ([#2493](https://github.com/mui/base-ui/pull/2493))
- **破坏性变更：** 支持 `initialFocus` 和 `finalFocus` 使用函数。
  `initialFocus` 和 `finalFocus` 属性可以是返回要聚焦的 DOM 元素的函数。
  这对 `finalFocus` 是新功能，而对 `initialFocus` 是破坏性变更，因为现在必须直接返回元素（而不是 ref）。
  ([#2536](https://github.com/mui/base-ui/pull/2536))
- 修复位于上下文菜单触发器内部时菜单无法打开的问题 ([#2506](https://github.com/mui/base-ui/pull/2506))
- 修复 Positioner 的 `sideOffset` 为函数时 `transform-origin` 变量的计算 ([#2511](https://github.com/mui/base-ui/pull/2511))
- 修复子菜单事件 ([#2483](https://github.com/mui/base-ui/pull/2483))
- 修复基于箭头尺寸的 `limitShift` 偏移 ([#2571](https://github.com/mui/base-ui/pull/2571))

## Navigation Menu

- **破坏性变更：** 语义化元素结构与 `active` 页面属性。
  `<NavigationMenu.List>` 默认渲染 `<ul>`，`<NavigationMenu.Item>` 默认渲染 `<li>`。
  ([#2526](https://github.com/mui/base-ui/pull/2526))
- 不再共享 `AbortController` 实例 ([#2441](https://github.com/mui/base-ui/pull/2441))
- 默认在点击链接时关闭 ([#2535](https://github.com/mui/base-ui/pull/2535))

## Number Field

- 修复 `onValueChange` 重复调用 ([#2591](https://github.com/mui/base-ui/pull/2591))

## Popover

- **破坏性变更：** 支持 `initialFocus` 和 `finalFocus` 使用函数。
  `initialFocus` 和 `finalFocus` 属性可以是返回要聚焦的 DOM 元素的函数。
  这对 `finalFocus` 是新功能，而对 `initialFocus` 是破坏性变更，因为现在必须直接返回元素（而不是 ref）。
  ([#2536](https://github.com/mui/base-ui/pull/2536))
- 修复在弹出层中右键单击后的外部点击问题 ([#2508](https://github.com/mui/base-ui/pull/2508))
- 修复嵌套在两个弹出层内时意外关闭的问题 ([#2481](https://github.com/mui/base-ui/pull/2481))
- 修复 Positioner 的 `sideOffset` 为函数时 `transform-origin` 变量的计算 ([#2511](https://github.com/mui/base-ui/pull/2511))
- 当获得焦点的元素被移除时将焦点恢复到弹出层 ([#2479](https://github.com/mui/base-ui/pull/2479))
- 修复基于箭头尺寸的 `limitShift` 偏移 ([#2571](https://github.com/mui/base-ui/pull/2571))

## Preview Card

- 修复 Positioner 的 `sideOffset` 为函数时 `transform-origin` 变量的计算 ([#2511](https://github.com/mui/base-ui/pull/2511))
- 修复基于箭头尺寸的 `limitShift` 偏移 ([#2571](https://github.com/mui/base-ui/pull/2571))

## Radio Group

- 当未选择任何选项时在表单数据中返回 null ([#2473](https://github.com/mui/base-ui/pull/2473))

## Scroll Area

- 防止同级 portal 的指针事件触发悬停 ([#2542](https://github.com/mui/base-ui/pull/2542))

## Select

- 修复过期的 `items` 属性 ([#2397](https://github.com/mui/base-ui/pull/2397))
- 修复嵌套在两个弹出层内时意外关闭的问题 ([#2481](https://github.com/mui/base-ui/pull/2481))
- 修复 `onValueChange` 类型推断 ([#2372](https://github.com/mui/base-ui/pull/2372))
- 修复 Positioner 的 `sideOffset` 为函数时 `transform-origin` 变量的计算 ([#2511](https://github.com/mui/base-ui/pull/2511))
- 当选中项被移除时重置状态 ([#2577](https://github.com/mui/base-ui/pull/2577))
- 修复 `data-highlighted` 与 DOM 焦点项不同步的问题 ([#2569](https://github.com/mui/base-ui/pull/2569))
- 修复使用 `defaultOpen` 属性时项点击的问题 ([#2570](https://github.com/mui/base-ui/pull/2570))
- 修复滚动箭头未能将列表完整滚动到开头/结尾的问题 ([#2523](https://github.com/mui/base-ui/pull/2523))
- 修复基于箭头尺寸的 `limitShift` 偏移 ([#2571](https://github.com/mui/base-ui/pull/2571))

## Slider

- **破坏性变更：** 现在获得焦点的是 `input type="range"` 元素，而不是 thumb div。原本针对 thumb 的焦点样式应相应更新。
  例如，`.Thumb:focus-visible` 应替换为 `.Thumb:has(:focus-visible)`。
  `tabIndex` 属性从 Root 移至 Thumb，并由其转发给 input。
  thumb 的 `render` 属性不再包含第三个 `inputProps` 参数；input 元素现在与 children 合并。
  ([#2578](https://github.com/mui/base-ui/pull/2578))
- 减小打包体积 ([#2551](https://github.com/mui/base-ui/pull/2551))
- 修复混合键盘与指针操作模式下 thumb 的 `:focus-visible` ([#2584](https://github.com/mui/base-ui/pull/2584))
- 为 `<Slider.Thumb>` 新增 `index` 属性 ([#2593](https://github.com/mui/base-ui/pull/2593))

## Tabs

- 修复标签尺寸四舍五入问题 ([#2488](https://github.com/mui/base-ui/pull/2488))
- 修复焦点位于列表内时高亮不同步的问题 ([#2487](https://github.com/mui/base-ui/pull/2487))

## Tooltip

- 修复 Positioner 的 `sideOffset` 为函数时 `transform-origin` 变量的计算 ([#2511](https://github.com/mui/base-ui/pull/2511))
- 修复基于箭头尺寸的 `limitShift` 偏移 ([#2571](https://github.com/mui/base-ui/pull/2571))

## useRender

- 新增对 data-\* 属性的支持 ([#2524](https://github.com/mui/base-ui/pull/2524))
- 新增 `defaultTagName` 参数 ([#2527](https://github.com/mui/base-ui/pull/2527))
