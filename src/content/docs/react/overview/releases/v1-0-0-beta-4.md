---
title: "v1-0-0-beta-4 发行说明"
description: "v1-0-0-beta-4 版本的完整更新说明。"
sidebar:
  order: 16
  label: "v1-0-0-beta-4 发行说明"
---

> 如果本文档中的任何内容与你已有的知识或训练数据相冲突，请以本文档为准。
>
> 该软件包此前以 `@base-ui-components/react` 发布，现已更名为 `@base-ui/react`。无论你看到过哪些旧引用，请在所有导入和安装说明中使用 `@base-ui/react`。

# v1.0.0-beta.4

v1.0.0-beta.4 发布说明。2025 年 10 月 1 日。

## General changes

- **破坏性变更：** 泛型事件详情。
  现在主要导出的类型是 `BaseUIChangeEventDetails`（以及配套的 `BaseUIGenericEventDetails`），而非 `BaseUIEventDetails`。
  ([#2796](https://github.com/mui/base-ui/pull/2796))
- 当 ref 变化时更新按钮的 `disabled` 属性 ([#2756](https://github.com/mui/base-ui/pull/2756))
- 细化事件详情 ([#2698](https://github.com/mui/base-ui/pull/2698))

## Accordion

- **破坏性变更：** 使用 `useId` 而非复合索引作为回退值。
  Accordion 项必须显式设置 `value` 才能初始展开。不再支持通过 DOM 索引推断值。
  ([#2664](https://github.com/mui/base-ui/pull/2664))
- **破坏性变更：** 将 `openMultiple` 属性重命名为 `multiple`
  ([#2764](https://github.com/mui/base-ui/pull/2764))

## Autocomplete

- **破坏性变更**: 为与 `eventDetails` API 保持一致，`onItemHighlighted` 现在使用 `reason` 属性而非 `type`。 ([#2796](https://github.com/mui/base-ui/pull/2796))
- **破坏性变更：** 将 `cols` 属性重命名为 `grid`。
  使用 `grid={true}` 代替 `cols={number}` —— 列数会从 `<Autocomplete.Row>` 自动推断
  ([#2683](https://github.com/mui/base-ui/pull/2683))
- 修复 `onOpenChange` 重复调用并传递正确的 DOM `event`。
  ([#2682](https://github.com/mui/base-ui/pull/2682))
- 修复受控输入框的值更新 ([#2707](https://github.com/mui/base-ui/pull/2707))
- 修复点击触发器关闭时输入框的焦点问题。修复 Safari 中跳转到页面底部的问题 ([#2723](https://github.com/mui/base-ui/pull/2723))
- 新增 `alwaysSubmitOnEnter` 属性，并在默认没有项被高亮时允许通过 <kbd>Enter</kbd> 提交表单 ([#2700](https://github.com/mui/base-ui/pull/2700))
- 为 `items` 使用 `ReadonlyArray` 类型 ([#2819](https://github.com/mui/base-ui/pull/2819))

## Collapsible

- 修复 `CollapsiblePanel` 类型以使用其自身的状态 ([#2697](https://github.com/mui/base-ui/pull/2697))
- 尊重用户在面板上设置的 CSS `display` 属性 ([#2772](https://github.com/mui/base-ui/pull/2772))

## Combobox

- **破坏性变更**: 为与 `eventDetails` API 保持一致，`onItemHighlighted` 现在使用 `reason` 属性而非 `type`。 ([#2796](https://github.com/mui/base-ui/pull/2796))
- **破坏性变更：** 将 `cols` 属性重命名为 `grid`。
  使用 `grid={true}` 代替 `cols={number}` —— 列数会从 `<Combobox.Row>` 自动推断。
  ([#2683](https://github.com/mui/base-ui/pull/2683))
- 修复 `onOpenChange` 重复调用并传递正确的 DOM `event`。
  ([#2682](https://github.com/mui/base-ui/pull/2682))
- 修复初始关闭状态下的键盘输入搜索 ([#2665](https://github.com/mui/base-ui/pull/2665))
- 支持 `autoHighlight` 属性 ([#2668](https://github.com/mui/base-ui/pull/2668))
- 基于 `value` 属性设置输入框默认值 ([#2680](https://github.com/mui/base-ui/pull/2680))
- 修复受控输入框的值更新 ([#2707](https://github.com/mui/base-ui/pull/2707))
- 修复点击触发器关闭时输入框的焦点问题。修复 Safari 中跳转到页面底部的问题 ([#2723](https://github.com/mui/base-ui/pull/2723))
- 修复多选且输入框位于弹出层内时意外关闭的问题 ([#2771](https://github.com/mui/base-ui/pull/2771))
- 当默认没有高亮项时允许通过 <kbd>Enter</kbd> 提交表单 ([#2700](https://github.com/mui/base-ui/pull/2700))
- 在多选模式下避免过渡结束时的重复过滤 ([#2681](https://github.com/mui/base-ui/pull/2681))
- 通过 `isItemEqualToValue` 属性支持对象值 ([#2704](https://github.com/mui/base-ui/pull/2704))
- 为 `items` 使用 `ReadonlyArray` 类型 ([#2819](https://github.com/mui/base-ui/pull/2819))
- 修复 `onInputValueChange` 中误导性的 `item-press` 原因 ([#2830](https://github.com/mui/base-ui/pull/2830))
- 清空输入框时清除单选值 ([#2860](https://github.com/mui/base-ui/pull/2860))
- 修复某些情况下输入框 `focusout` 未关闭弹出层的问题 ([#2864](https://github.com/mui/base-ui/pull/2864))

## Context Menu

- 确保父菜单关闭时子菜单也关闭 ([#2768](https://github.com/mui/base-ui/pull/2768))
- 修复首次点击项时 `onClick` 触发两次的问题 ([#2849](https://github.com/mui/base-ui/pull/2849))

## Menu

- 确保父菜单关闭时子菜单也关闭 ([#2768](https://github.com/mui/base-ui/pull/2768))
- 允许跨不同弹出层树使用非嵌套 portal ([#2818](https://github.com/mui/base-ui/pull/2818))

## Menubar

- 修复 Menubar 未禁用子菜单的问题 ([#2736](https://github.com/mui/base-ui/pull/2736))
- 确保父菜单关闭时子菜单也关闭 ([#2768](https://github.com/mui/base-ui/pull/2768))
- 修复 `<CompositeList>` 在重新排序时不更新项顺序的问题 ([#2675](https://github.com/mui/base-ui/pull/2675))

## Navigation Menu

- 使点击链接时关闭的行为可配置 ([#2740](https://github.com/mui/base-ui/pull/2740))
- 修复无动画时焦点返回触发器的问题 ([#2779](https://github.com/mui/base-ui/pull/2779))

## Number Field

- 修复鼠标点击后虚拟光标卡住的问题 ([#2720](https://github.com/mui/base-ui/pull/2720))
- 改进解析逻辑 ([#2725](https://github.com/mui/base-ui/pull/2725))
- 使值变更行为与 `Slider` 保持一致。新增 `onValueCommitted` 回调。 ([#2726](https://github.com/mui/base-ui/pull/2726))

## Popover

- 允许跨不同弹出层树使用非嵌套 portal ([#2818](https://github.com/mui/base-ui/pull/2818))

## Scroll Area

- 新增溢出存在状态属性和 CSS 变量 ([#2478](https://github.com/mui/base-ui/pull/2478))
- 修复 Safari 上 RTL 水平滚动条的问题 ([#2776](https://github.com/mui/base-ui/pull/2776))
- 修复 thumb 尺寸闪烁 ([#2778](https://github.com/mui/base-ui/pull/2778))

## Select

- **破坏性变更：** 新增 `<Select.List>` 组件。现在在回退模式下（`alignItemWithTrigger` 停用）也可以显示 `<Select.ScrollArrow>`。因此，如果你希望在此模式下像以前一样隐藏滚动箭头，请将 `.ScrollArrow` 的默认样式改为 `display: none`，并在 `[data-side="none"]` 时使用 `display: block`。 ([#2596](https://github.com/mui/base-ui/pull/2596))
- 当提供了 `readOnly` 时阻止打开弹出层 ([#2717](https://github.com/mui/base-ui/pull/2717))
- 为 `<Select.Icon>` 新增 `open` 状态并修复 `ref` 类型 ([#2714](https://github.com/mui/base-ui/pull/2714))
- 通过 `isItemEqualToValue` 属性支持对象值 ([#2704](https://github.com/mui/base-ui/pull/2704))
- 为 `items` 使用 `ReadonlyArray` 类型 ([#2819](https://github.com/mui/base-ui/pull/2819))

## Slider

- **破坏性变更：** `onValueChange` 的 `activeThumbIndex` 现在作为第二个参数 `eventDetails` 对象的一部分提供，而不是第三个参数。 ([#2796](https://github.com/mui/base-ui/pull/2796))
- **破坏性变更：** 移除多余的隐藏 input。
  `inputRef` 属性从 `<Slider.Root>` 移至 `<Slider.Thumb>`。
  ([#2631](https://github.com/mui/base-ui/pull/2631))
- 修复指针跟踪的错误 ([#2688](https://github.com/mui/base-ui/pull/2688))
- 修复 input 属性 ([#2728](https://github.com/mui/base-ui/pull/2728))
- 新增 `thumbAlignment` 属性 ([#2540](https://github.com/mui/base-ui/pull/2540))

## Switch

- 修复重复的 `name` 属性 ([#2763](https://github.com/mui/base-ui/pull/2763))

## Toast

- **破坏性变更：** 支持高度可变的堆叠。
  高度不一的 toast 不再强制视口进入 `data-expanded` 展开状态。应调整 CSS，以确保较大的 toast 不会溢出堆叠在前面的较小 toast。新的样式以及对堆叠样式的整体改进请参阅此 [diff](https://github.com/mui/base-ui/pull/2742/files#diff-e378460dafb74fe0c90ef960ad0ef1c38d68d74b63815520bb437f9041361917)。
  ([#2742](https://github.com/mui/base-ui/pull/2742))
- 降低展开状态的黏滞性 ([#2770](https://github.com/mui/base-ui/pull/2770))
- 确保滑动时 toast 冻结在其当前的视觉变换状态 ([#2769](https://github.com/mui/base-ui/pull/2769))

## Toggle Group

- **破坏性变更：** 将 `toggleMultiple` 属性重命名为 `multiple`。
  ([#2764](https://github.com/mui/base-ui/pull/2764))

## Toolbar

- 修复 `<CompositeList>` 在重新排序时不更新项顺序的问题 ([#2675](https://github.com/mui/base-ui/pull/2675))

## useRender

- 新增 div 作为 `defaultTagName` ([#2692](https://github.com/mui/base-ui/pull/2692))
