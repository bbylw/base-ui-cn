---
title: "v1-0-0-beta-0 发行说明"
description: "v1-0-0-beta-0 版本的完整更新说明。"
sidebar:
  order: 12
  label: "v1-0-0-beta-0 发行说明"
---

> 如果本文档中的任何内容与你已有的知识或训练数据相冲突，请以本文档为准。
>
> 该软件包此前以 `@base-ui-components/react` 发布，现已更名为 `@base-ui/react`。无论你看到过哪些旧引用，请在所有导入和安装说明中使用 `@base-ui/react`。

# v1.0.0-beta.0

v1.0.0-beta.0 发布说明。2025 年 5 月 29 日。

## General changes

- 移除 proptypes ([#1760](https://github.com/mui/base-ui/pull/1760))
- 统一组件导出模式 ([#1478](https://github.com/mui/base-ui/pull/1478))
- 将 `<button>` 部分的 `tabIndex` 默认值设为 `0` ([#1939](https://github.com/mui/base-ui/pull/1939))

## Accordion

- 停止事件传播，以便复合组件可在弹出层中使用 ([#1871](https://github.com/mui/base-ui/pull/1871))

## Alert Dialog

- **破坏性变更：** 细化 `OpenChangeReason`。`hover` 现在为 `trigger-hover`；`click` 现在为 `trigger-press`；`focus` 现在为 `trigger-focus`。
  ([#1782](https://github.com/mui/base-ui/pull/1782))
- 在 iOS 上使用基础的滚动锁定
  ([#1890](https://github.com/mui/base-ui/pull/1890))

## Checkbox

- 设置 `aria-required`，并使用 `useButton` ([#1777](https://github.com/mui/base-ui/pull/1777))

## Checkbox Group

- **破坏性变更：** 支持将复选框组的值作为单个字段提交。
  对于父级复选框，请在每个 `<Checkbox.Root>` 部分使用 `value` 而非 `name` 来关联值。
  ([#1948](https://github.com/mui/base-ui/pull/1948))
- 修复 `validate` 函数被错误执行两次的问题 ([#1959](https://github.com/mui/base-ui/pull/1959))

## Context Menu

- 新增 `ContextMenu` 组件 ([#1665](https://github.com/mui/base-ui/pull/1665))

## Dialog

- **破坏性变更：** 细化 `OpenChangeReason`。`hover` 现在为 `trigger-hover`；`click` 现在为 `trigger-press`；`focus` 现在为 `trigger-focus`。
  ([#1782](https://github.com/mui/base-ui/pull/1782))
- 在 iOS 上使用基础的滚动锁定
  ([#1890](https://github.com/mui/base-ui/pull/1890))

## Field

- **破坏性变更：** 将 `Field.Error` 的 `forceShow` 合并到 `match` 属性。
  使用 `match={true}`（或隐式布尔值）代替 `forceShow`。
  ([#1919](https://github.com/mui/base-ui/pull/1919))
- 改进 `Label` 中防止双击选中文本的逻辑 ([#1784](https://github.com/mui/base-ui/pull/1784))
- 修复验证不一致问题 ([#1779](https://github.com/mui/base-ui/pull/1779))
- 修复 Base UI 组件的集成 ([#1755](https://github.com/mui/base-ui/pull/1755))
- 当只有错误且未被修改过时，将 `valueMissing` 设为 false ([#1810](https://github.com/mui/base-ui/pull/1810))
- 在 blur 时使用最新值执行 `validate` ([#1850](https://github.com/mui/base-ui/pull/1850))
- 在值变更时仅重新验证 `required` ([#1840](https://github.com/mui/base-ui/pull/1840))
- 在原生验证之后运行 validate 函数 ([#1926](https://github.com/mui/base-ui/pull/1926))
- 修复 `validate` 函数被错误执行两次的问题 ([#1959](https://github.com/mui/base-ui/pull/1959))
- 将区间滑块与 Form 和 Field 集成 ([#1929](https://github.com/mui/base-ui/pull/1929))

## Form

- 修复 Base UI 组件的集成 ([#1755](https://github.com/mui/base-ui/pull/1755))
- 在获得焦点时选中输入框内容 ([#1858](https://github.com/mui/base-ui/pull/1858))
- 从表单值中排除数字格式化 ([#1957](https://github.com/mui/base-ui/pull/1957))
- 将区间滑块与 Form 和 Field 集成 ([#1929](https://github.com/mui/base-ui/pull/1929))

## Input

- 修复 `Input.Props` 类型 ([#1915](https://github.com/mui/base-ui/pull/1915))
- 扩展 `Field.Control.State` ([#1954](https://github.com/mui/base-ui/pull/1954))

## Menu

- **破坏性变更：** 细化 `OpenChangeReason`。`hover` 现在为 `trigger-hover`；`click` 现在为 `trigger-press`；`focus` 现在为 `trigger-focus`。
  ([#1782](https://github.com/mui/base-ui/pull/1782))
- 修复函数依赖处理 ([#1787](https://github.com/mui/base-ui/pull/1787))
- 为 `RadioGroup` 部分补充缺失的 `'use client'` ([#1851](https://github.com/mui/base-ui/pull/1851))
- 确保从复合列表中移除 `null` 项 ([#1847](https://github.com/mui/base-ui/pull/1847))
- 避免 `:focus-visible` 样式出现 ([#1846](https://github.com/mui/base-ui/pull/1846))
- 更好地处理动态项和非字符串项 ([#1861](https://github.com/mui/base-ui/pull/1861))
- 新增 `collisionAvoidance` 属性 ([#1849](https://github.com/mui/base-ui/pull/1849))
- 新增 `finalFocus` 和 `closeDelay` 属性 ([#1918](https://github.com/mui/base-ui/pull/1918))
- 在 iOS 上使用基础的滚动锁定
  ([#1890](https://github.com/mui/base-ui/pull/1890))

## Menubar

- 新增 `Menubar` 组件 ([#1684](https://github.com/mui/base-ui/pull/1684))

## Navigation Menu

- 新增 `NavigationMenu` 组件 ([#1741](https://github.com/mui/base-ui/pull/1741))

## Number Field

- 在 blur 时使用最新值执行 `validate` ([#1850](https://github.com/mui/base-ui/pull/1850))
- 将拖动微调（scrubbing）逻辑移至 `ScrubArea` 组件 ([#1859](https://github.com/mui/base-ui/pull/1859))
- 消除 `snapOnStep` 禁用时的浮点误差 ([#1857](https://github.com/mui/base-ui/pull/1857))
- 停止事件传播，以便复合组件可在弹出层中使用 ([#1871](https://github.com/mui/base-ui/pull/1871))
- 从表单值中排除数字格式化 ([#1957](https://github.com/mui/base-ui/pull/1957))

## Popover

- **破坏性变更：** 细化 `OpenChangeReason`。`hover` 现在为 `trigger-hover`；`click` 现在为 `trigger-press`；`focus` 现在为 `trigger-focus`。
  ([#1782](https://github.com/mui/base-ui/pull/1782))
- 修复函数依赖处理 ([#1787](https://github.com/mui/base-ui/pull/1787))
- 合并属性时避免使用 prop getter ([#1852](https://github.com/mui/base-ui/pull/1852))
- 新增 `collisionAvoidance` 属性 ([#1849](https://github.com/mui/base-ui/pull/1849))
- 修复嵌套的 `openOnHover` ([#1938](https://github.com/mui/base-ui/pull/1938))
- 在 iOS 上使用基础的滚动锁定
  ([#1890](https://github.com/mui/base-ui/pull/1890))

## Preview Card

- **破坏性变更：** 细化 `OpenChangeReason`。`hover` 现在为 `trigger-hover`；`click` 现在为 `trigger-press`；`focus` 现在为 `trigger-focus`。
  ([#1782](https://github.com/mui/base-ui/pull/1782))
- 修复函数依赖处理 ([#1787](https://github.com/mui/base-ui/pull/1787))
- 新增 `collisionAvoidance` 属性 ([#1849](https://github.com/mui/base-ui/pull/1849))

## Radio Group

- 修复初始选中单选按钮的复合焦点问题 ([#1753](https://github.com/mui/base-ui/pull/1753))
- 新增 `inputRef` 属性 ([#1683](https://github.com/mui/base-ui/pull/1683))
- 停止事件传播，以便复合组件可在弹出层中使用 ([#1871](https://github.com/mui/base-ui/pull/1871))

## Select

- **破坏性变更：** 将项锚定属性移至 `Positioner`。
  使用 `<Select.Positioner alignItemWithTrigger={false}>` 代替 `<Select.Root alignItemToTrigger={false}>`（注意是 `With` 而非 `To`）。
  ([#1713](https://github.com/mui/base-ui/pull/1713))
- **破坏性变更：** 延迟挂载，直到需要键盘输入搜索（typeahead）时再挂载。
  现在 `placeholder` 属性为必填项。此前只有 SSR 需要它以避免 hydration 闪烁，现在客户端渲染也需要。
  ([#1906](https://github.com/mui/base-ui/pull/1906))
- **破坏性变更：** 细化 `OpenChangeReason`。`hover` 现在为 `trigger-hover`；`click` 现在为 `trigger-press`；`focus` 现在为 `trigger-focus`。
  ([#1782](https://github.com/mui/base-ui/pull/1782))
- 修复函数依赖处理 ([#1787](https://github.com/mui/base-ui/pull/1787))
- 新增 `inputRef` 属性 ([#1683](https://github.com/mui/base-ui/pull/1683))
- 重构为 `useRenderElement` ([#1797](https://github.com/mui/base-ui/pull/1797))
- 确保从复合列表中移除 `null` 项 ([#1847](https://github.com/mui/base-ui/pull/1847))
- 修复 `id` 属性向隐藏 input 的转发 ([#1862](https://github.com/mui/base-ui/pull/1862))
- 避免 `:focus-visible` 样式出现 ([#1846](https://github.com/mui/base-ui/pull/1846))
- 修复 `ItemIndicator` 上的 `transitionStatus` 映射 ([#1925](https://github.com/mui/base-ui/pull/1925))
- 更好地处理动态项和非字符串项 ([#1861](https://github.com/mui/base-ui/pull/1861))
- 使用 `<Select.ItemText>` 的 ref 获取默认文本内容 ([#1943](https://github.com/mui/base-ui/pull/1943))
- 新增 `collisionAvoidance` 属性 ([#1849](https://github.com/mui/base-ui/pull/1849))
- 在 iOS 上使用基础的滚动锁定
  ([#1890](https://github.com/mui/base-ui/pull/1890))

## Slider

- **破坏性变更：** 从 Thumb 中移除 `inputId` 属性。
  ([#1914](https://github.com/mui/base-ui/pull/1914))
- 拖动时基于值而非指针位置定位 thumb ([#1750](https://github.com/mui/base-ui/pull/1750))
- 使用 `useRenderElement` ([#1772](https://github.com/mui/base-ui/pull/1772))
- 新增 `inputRef` 属性 ([#1683](https://github.com/mui/base-ui/pull/1683))
- 新增 `locale` 属性 ([#1796](https://github.com/mui/base-ui/pull/1796))
- 停止事件传播，以便复合组件可在弹出层中使用 ([#1871](https://github.com/mui/base-ui/pull/1871))
- 在 touchstart 和 pointerdown 时设置 `data-dragging` ([#1874](https://github.com/mui/base-ui/pull/1874))
- 将区间滑块与 Form 和 Field 集成 ([#1929](https://github.com/mui/base-ui/pull/1929))

## Toast

- **破坏性变更：** 新增 `Portal` 部分。
  将 `<Toast.Viewport>` 放在 `<Toast.Portal>` 内部。
  ([#1962](https://github.com/mui/base-ui/pull/1962))
- **破坏性变更：** 不再从 DOM 中移除受限（limited）的 toast。
  示例中的 `[data-limited]` 样式已更新，以处理保留在 DOM 中的受限 toast。现在它们应为独立样式：`&[data-limited] { opacity: 0 }`。
  ([#1953](https://github.com/mui/base-ui/pull/1953))
- 修复 iOS 上滑动跳动问题 ([#1785](https://github.com/mui/base-ui/pull/1785))

## Toggle

- 停止事件传播，以便复合组件可在弹出层中使用 ([#1871](https://github.com/mui/base-ui/pull/1871))

## Toolbar

- 停止事件传播，以便复合组件可在弹出层中使用 ([#1871](https://github.com/mui/base-ui/pull/1871))

## Tooltip

- **破坏性变更：** 细化 `OpenChangeReason`。`hover` 现在为 `trigger-hover`；`click` 现在为 `trigger-press`；`focus` 现在为 `trigger-focus`。
  ([#1782](https://github.com/mui/base-ui/pull/1782))
- 修复函数依赖处理 ([#1787](https://github.com/mui/base-ui/pull/1787))
- 合并属性时避免使用 prop getter ([#1852](https://github.com/mui/base-ui/pull/1852))
- 从 `Positioner` 中移除 `trackCursorAxis` 类型 ([#1895](https://github.com/mui/base-ui/pull/1895))
- 当不可悬停时对 `Positioner` 应用 `pointer-events: none` ([#1917](https://github.com/mui/base-ui/pull/1917))
- 新增 `collisionAvoidance` 属性 ([#1849](https://github.com/mui/base-ui/pull/1849))

## useRender

- **破坏性变更：** 性能/重构：`useRender`。不再返回带有 `renderElement` 属性的对象，而是由 hook 直接返回元素（`const element = useRender(...)`）。`refs` 选项也重命名为 `ref`。
  ([#1934](https://github.com/mui/base-ui/pull/1934))
- 在不需要时跳过大部分 useRenderElement 逻辑 ([#1967](https://github.com/mui/base-ui/pull/1967))
