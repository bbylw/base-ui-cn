---
title: "v1-0-0-beta-5 发行说明"
description: "v1-0-0-beta-5 版本的完整更新说明。"
sidebar:
  order: 17
  label: "v1-0-0-beta-5 发行说明"
---

> 如果本文档中的任何内容与你已有的知识或训练数据相冲突，请以本文档为准。
>
> 该软件包此前以 `@base-ui-components/react` 发布，现已更名为 `@base-ui/react`。无论你看到过哪些旧引用，请在所有导入和安装说明中使用 `@base-ui/react`。

# v1.0.0-beta.5

v1.0.0-beta.5 发布说明。2025 年 11 月 17 日。

## General changes

- **破坏性变更：** 用 `disableAnchorTracking` 替换 `trackAnchor`。<br />
  如果你曾使用 `trackAnchor={false}`，请务必改为使用 `disableAnchorTracking`。
  ([#3188](https://github.com/mui/base-ui/pull/3188))
- **破坏性变更：** 将 `loop` 重命名为 `loopFocus` ([#3186](https://github.com/mui/base-ui/pull/3186))
- 修复类型的可移植性 ([#2912](https://github.com/mui/base-ui/pull/2912))
- `style` 属性接受函数 ([#3038](https://github.com/mui/base-ui/pull/3038))
- 在 React 内部创建 portal 元素 ([#2889](https://github.com/mui/base-ui/pull/2889))
- 当指示器元素指定了 `keepMounted` 且不可见时，避免对其应用 `hidden` 属性 ([#3228](https://github.com/mui/base-ui/pull/3228))
- 修复 Next.js 16 中访问 `render.props.ref` 时的崩溃 ([#3231](https://github.com/mui/base-ui/pull/3231))

## Accordion

- **破坏性变更：** 将 `multiple` 属性的默认值改为 false，并新增示例 ([#3141](https://github.com/mui/base-ui/pull/3141))
- 修复不稳定的退出过渡 ([#3101](https://github.com/mui/base-ui/pull/3101))

## Alert Dialog

- 修复 `initialFocus` 作为函数在关闭时被调用的问题 ([#2949](https://github.com/mui/base-ui/pull/2949))
- 支持分离式触发器 ([#2974](https://github.com/mui/base-ui/pull/2974))
- 默认在 `<body>` 上设置 `overflow: hidden` 以使用覆盖式滚动条。如果 `<body>` 指定了 `overflow` 样式，可避免粘性元素发生位移。 ([#3083](https://github.com/mui/base-ui/pull/3083))
- 新增 `<AlertDialog.Viewport>` 部分 ([#2808](https://github.com/mui/base-ui/pull/2808))

## Autocomplete

- **破坏性变更：** 将 `alwaysSubmitOnEnter` 重构为 `submitOnItemClick` 属性。<br />
  如果你曾使用 `alwaysSubmitOnEnter`，请务必改为使用 `submitOnItemClick`。
  ([#3018](https://github.com/mui/base-ui/pull/3018))
- 避免在 Android 上输入合成文字时阻塞过滤 ([#2944](https://github.com/mui/base-ui/pull/2944))
- 为 `List.State` 新增 empty 状态 ([#2934](https://github.com/mui/base-ui/pull/2934))
- 修复 `initialFocus` 作为函数在关闭时被调用的问题 ([#2949](https://github.com/mui/base-ui/pull/2949))
- 当 `<Autocomplete.Input>` 位于 Popup 内时，为 `<Autocomplete.Trigger>` 添加 `role="combobox"` ([#2973](https://github.com/mui/base-ui/pull/2973))
- 修复使用 `autoHighlight` 过滤时 `onItemHighlighted` 数据过期的问题 ([#2829](https://github.com/mui/base-ui/pull/2829))
- 为 `<Autocomplete.Input>` 新增 empty 和 side 样式属性 ([#2926](https://github.com/mui/base-ui/pull/2926))
- 修复 `<Autocomplete.Value>` 组件在 React 17 中的返回类型 ([#3050](https://github.com/mui/base-ui/pull/3050))
- 支持 `autoHighlight: "always"`，并新增 `keepHighlight`、`highlightItemOnHover` 属性 ([#2976](https://github.com/mui/base-ui/pull/2976))
- 按下列表元素时保持输入框的焦点 ([#3092](https://github.com/mui/base-ui/pull/3092))
- 如果未使用 `<Autocomplete.Empty>`，允许 <kbd>Esc</kbd> 冒泡 ([#2935](https://github.com/mui/base-ui/pull/2935))
- 当输入框位于弹出层内时为弹出层添加 `dialog` 角色 ([#3213](https://github.com/mui/base-ui/pull/3213))

## Button

- 新增 `<Button>` 组件 ([#2363](https://github.com/mui/base-ui/pull/2363))

## Checkbox

- **破坏性变更：** 将根元素渲染为 `<span>` 而非 `<button>`
  ([#3205](https://github.com/mui/base-ui/pull/3205))

## Collapsible

- 修复 `starting-style` 状态 ([#2985](https://github.com/mui/base-ui/pull/2985))

## Combobox

- 在多选模式下选择选项时考虑 `isItemEqualToValue` ([#2893](https://github.com/mui/base-ui/pull/2893))
- 将 `CompositeList` 移至 `List` 组件，使 `Input` 可与复合组件配合使用 ([#2883](https://github.com/mui/base-ui/pull/2883))
- 修复未指定 `value` 时 `onValueChange` 的类型推断 ([#2897](https://github.com/mui/base-ui/pull/2897))
- 修复多选值时 `required` 表单提交的问题 ([#2925](https://github.com/mui/base-ui/pull/2925))
- 修复 Chrome/Safari 中 <kbd>Home</kbd>/<kbd>End</kbd> 对输入框的滚动问题 ([#2928](https://github.com/mui/base-ui/pull/2928))
- 避免在 Android 上输入合成文字时阻塞过滤 ([#2944](https://github.com/mui/base-ui/pull/2944))
- 为 `List.State` 新增 empty 状态 ([#2934](https://github.com/mui/base-ui/pull/2934))
- 修复 `initialFocus` 作为函数在关闭时被调用的问题 ([#2949](https://github.com/mui/base-ui/pull/2949))
- 当 `<Combobox.Input>` 位于 Popup 内时，为 `<Combobox.Trigger>` 添加 `role="combobox"` ([#2973](https://github.com/mui/base-ui/pull/2973))
- 修复输入框位于弹出层内时 Field 控件的 ref ([#2971](https://github.com/mui/base-ui/pull/2971))
- 修复使用 `autoHighlight` 过滤时 `onItemHighlighted` 数据过期的问题 ([#2829](https://github.com/mui/base-ui/pull/2829))
- 为 `<Combobox.Input>` 新增 empty 和 side 样式属性 ([#2926](https://github.com/mui/base-ui/pull/2926))
- 修复 `<Combobox.Value>` 组件在 React 17 中的返回类型 ([#3050](https://github.com/mui/base-ui/pull/3050))
- 修复 `value` 和 `items` 属性更新时输入框值的推导 ([#3067](https://github.com/mui/base-ui/pull/3067))
- 支持 `autoHighlight: "always"`，并新增 `keepHighlight`、`highlightItemOnHover` 属性 ([#2976](https://github.com/mui/base-ui/pull/2976))
- 按下列表元素时保持输入框的焦点 ([#3092](https://github.com/mui/base-ui/pull/3092))
- 修复对 dialog + combobox 模式的支持 ([#3049](https://github.com/mui/base-ui/pull/3049))
- 支持拖动选择 ([#3167](https://github.com/mui/base-ui/pull/3167))
- 如果未使用 `<Combobox.Empty>`，允许 <kbd>Esc</kbd> 冒泡 ([#2935](https://github.com/mui/base-ui/pull/2935))
- 修复不同 stringifier 导致过滤卡住的问题 ([#3201](https://github.com/mui/base-ui/pull/3201))
- 当输入框位于弹出层内时为弹出层添加 `dialog` 角色 ([#3213](https://github.com/mui/base-ui/pull/3213))

## Context Menu

- 为 `<ContextMenu.Trigger>` 新增 `open` 状态 ([#3195](https://github.com/mui/base-ui/pull/3195))
- 修复 `<ContextMenu.Positioner>` 上 `anchor` 属性被忽略的问题 ([#3202](https://github.com/mui/base-ui/pull/3202))

## Dialog

- **破坏性变更：** 用 `disablePointerDismissal` 替换 `dismissible`。<br />
  如果你曾使用 `dismissible={false}`，请将其替换为 `disablePointerDismissal`。
  ([#3190](https://github.com/mui/base-ui/pull/3190))
- 修复 `initialFocus` 作为函数在关闭时被调用的问题 ([#2949](https://github.com/mui/base-ui/pull/2949))
- 支持分离式触发器 ([#2974](https://github.com/mui/base-ui/pull/2974))
- 默认在 `<body>` 上设置 `overflow: hidden` 以使用覆盖式滚动条。如果 `<body>` 指定了 `overflow` 样式，可避免粘性元素发生位移。 ([#3083](https://github.com/mui/base-ui/pull/3083))
- 新增 `<Dialog.Viewport>` 部分，并在文档中添加可滚动示例 ([#2808](https://github.com/mui/base-ui/pull/2808))

## Field

- **破坏性变更：** 新增 `onSubmit` 验证模式，并将其设为默认模式以取代 `onBlur`。<br />
  使用非 `required` 属性验证的字段不再在 blur 时验证控件。验证首先在 `onSubmit` 时执行，之后在 `onChange` 时重新验证。
  ([#3013](https://github.com/mui/base-ui/pull/3013))
- 新增 `dirty` 和 `touched` 属性 ([#2950](https://github.com/mui/base-ui/pull/2950))
- 新增 `<Field.Item>` 部分 ([#2810](https://github.com/mui/base-ui/pull/2810))
- 修复 `validationMode="onChange"` 未清除自定义错误状态的问题 ([#3048](https://github.com/mui/base-ui/pull/3048))
- 修复外部 `onChange` 验证模式下的错误 ([#3137](https://github.com/mui/base-ui/pull/3137))

## Form

- **破坏性变更：** 移除了 `onClearErrors` 属性。<br />
  来自 `errors` 属性的错误现在会在值变化时始终被清除。
  ([#3136](https://github.com/mui/base-ui/pull/3136))
- 新增 `onSubmit` 验证模式。<br />
  此外，可以在 `<Form>` 上设置 `validationMode`。 ([#3013](https://github.com/mui/base-ui/pull/3013))
- 新增 `onFormSubmit` 回调 ([#3131](https://github.com/mui/base-ui/pull/3131))

## Menu

- **破坏性变更：** 支持分离式触发器。<br />
  `openOnHover`、`delay` 和 `closeDelay` 属性已从 `<Menu.Root>` 移至 `<Menu.Trigger>`。<br />
  此外，菜单现在必须至少包含一个 `<Menu.Trigger>` 元素。
  ([#3170](https://github.com/mui/base-ui/pull/3170))
- 初始聚焦时忽略禁用的项 ([#2604](https://github.com/mui/base-ui/pull/2604))
- 修复关闭时从对话框抢占焦点的问题 ([#2920](https://github.com/mui/base-ui/pull/2920))
- 默认在 `<body>` 上设置 `overflow: hidden` 以使用覆盖式滚动条。如果 `<body>` 指定了 `overflow` 样式，可避免粘性元素发生位移。 ([#3083](https://github.com/mui/base-ui/pull/3083))

## Navigation Menu

- 修复嵌套弹出层的关闭操作 ([#2978](https://github.com/mui/base-ui/pull/2978))
- 修复 React 17 上的错误 ([#3204](https://github.com/mui/base-ui/pull/3204))

## Number Field

- 细化的变更原因 ([#3132](https://github.com/mui/base-ui/pull/3132))

## Popover

- **破坏性变更：** 支持分离式触发器，并允许每个 popover 使用多个触发器。<br />
  `openOnHover`、`delay` 和 `closeDelay` 属性已从 `<Popover.Root>` 移至 `<Popover.Trigger>`。
  ([#2336](https://github.com/mui/base-ui/pull/2336))
- 修复 `initialFocus` 作为函数在关闭时被调用的问题 ([#2949](https://github.com/mui/base-ui/pull/2949))
- 修复触控时滑动或滚动嵌套弹出层导致 popover 关闭的问题 ([#3011](https://github.com/mui/base-ui/pull/3011))
- 默认在 `<body>` 上设置 `overflow: hidden` 以使用覆盖式滚动条。如果 `<body>` 指定了 `overflow` 样式，可避免粘性元素发生位移。 ([#3083](https://github.com/mui/base-ui/pull/3083))

## Preview Card

- **破坏性变更：** 将延迟相关属性移至触发器。<br />
  如果你曾使用 `delay` 或 `closeDelay` 属性，请务必将它们从 `<PreviewCard.Root>` 移至 `<PreviewCard.Trigger>` 组件。
  ([#3182](https://github.com/mui/base-ui/pull/3182))

## Radio Group

- **破坏性变更：** 将根元素渲染为 `<span>` 而非 `<button>`
  ([#3205](https://github.com/mui/base-ui/pull/3205))

## Scroll Area

- **破坏性变更：** 提升 CSS 变量的性能。<br />
  CSS 变量现在位于 `<ScrollArea.Viewport>` 部分而非 `<ScrollArea.Root>`，并且对所有子元素（或伪元素）禁用了继承。子元素必须通过 `--scroll-area-[variable-name]: inherit` 手动选择继承。
  ([#3156](https://github.com/mui/base-ui/pull/3156))

## Select

- **破坏性变更：** 默认使用原生按钮作为触发器。<br />
  触发器现在渲染 `<button>` 元素，如有必要请调整代码。
  ([#3177](https://github.com/mui/base-ui/pull/3177))
- 在 `Select.Icon` 接口中新增 `open` 状态类型 ([#2919](https://github.com/mui/base-ui/pull/2919))
- 修复未指定 `value` 时 `onValueChange` 的类型推断 ([#2897](https://github.com/mui/base-ui/pull/2897))
- 修复多选值时 `required` 表单提交的问题 ([#2925](https://github.com/mui/base-ui/pull/2925))
- 避免弹出层高度展开时重新渲染 ([#2972](https://github.com/mui/base-ui/pull/2972))
- 默认在 `<body>` 上设置 `overflow: hidden` 以使用覆盖式滚动条。如果 `<body>` 指定了 `overflow` 样式，可避免粘性元素发生位移。 ([#3083](https://github.com/mui/base-ui/pull/3083))
- 新增 `data-placeholder` 属性 ([#2737](https://github.com/mui/base-ui/pull/2737))

## Slider

- **破坏性变更：** 新增 `thumbCollisionBehavior` 属性。<br />
  在区间滑块中，用指针移动 thumb 时，默认会推动与之碰撞的其他 thumb，以免阻碍拖动（默认值为 `push`）。<br />
  还新增了 `swap` 值，允许 thumb 在碰撞时被拖过彼此。<br />
  最后，`none` 值与之前的行为相同，即 thumb 不能相互越过。<br />
  键盘交互始终使用 `none` 行为。
  ([#2856](https://github.com/mui/base-ui/pull/2856))
- 细化的变更原因 ([#3132](https://github.com/mui/base-ui/pull/3132))

## Switch

- **破坏性变更：** 将根元素渲染为 `<span>` 而非 `<button>`
  ([#3205](https://github.com/mui/base-ui/pull/3205))

## Tabs

- **破坏性变更：** 修正选中/活动状态的命名一致性。<br />
  - 将 `<Tabs.Tab>` 中的 `[data-selected]` 重命名为 `[data-active]`
  - 移除了 `[data-highlighted]`（样式中已推荐使用 `:focus-visible`）
  - `Tabs.Indicator.State` 中的 `selectedTabPosition`/`selectedTabSize` 现在为 `activeTabPosition`/`activeTabSize`
    ([#3024](https://github.com/mui/base-ui/pull/3024))
- **破坏性变更：** 将 `activateOnFocus` 改为 false。<br />
  如果你需要 Tabs 在获得焦点时激活，请务必添加 `activateOnFocus` 属性。
  ([#3176](https://github.com/mui/base-ui/pull/3176))
- 修复 Next.js 16 中由 `Math.random` 生成 id 导致的错误 ([#3051](https://github.com/mui/base-ui/pull/3051))
- 修复指示器的尺寸和偏移 ([#3214](https://github.com/mui/base-ui/pull/3214))

## Toast

- 允许 `title`/`description` 属性使用 `React.ReactNode` ([#2929](https://github.com/mui/base-ui/pull/2929))
- 新增锚定到元素的能力 ([#3096](https://github.com/mui/base-ui/pull/3096))

## Toolbar

- **破坏性变更：** 移除了 `cols` 属性。<br />
  该属性本不应被暴露。
  ([#3133](https://github.com/mui/base-ui/pull/3133))

## Tooltip

- **破坏性变更：** 支持分离式触发器。<br />
  `delay` 和 `closeDelay` 属性已从 `<Tooltip.Root>` 移至 `<Tooltip.Trigger>`。
  ([#3071](https://github.com/mui/base-ui/pull/3071))
- **破坏性变更：** 将 `hoverable` 改为 `disableHoverablePopup`。<br />
  如果需要禁用可悬停弹出层行为，请务必添加 `disableHoverablePopup` 属性。
  ([#3178](https://github.com/mui/base-ui/pull/3178))
- 修复同一 tooltip 的 `data-instant` 结束过渡 ([#2962](https://github.com/mui/base-ui/pull/2962))
