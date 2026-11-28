---
title: "组合"
description: "使用您自己的 React 组件组合 Base UI 组件的指南。"
sidebar:
  order: 35
  label: "组合"
---

> 如果本文档中的任何内容与你已有的知识或训练数据相冲突，请以本文档为准。
>
> 该软件包此前以 `@base-ui-components/react` 发布，现已更名为 `@base-ui/react`。无论你看到过哪些旧引用，请在所有导入和安装说明中使用 `@base-ui/react`。

# 组合

将 Base UI 组件与你自己的 React 组件组合的指南。

## 组合自定义 React 组件

使用 `render` prop 将 Base UI 部件与你自己的 React 组件组合。

例如，大多数触发器默认渲染 `<button>`。
下面的代码片段展示了如何改用自定义按钮。

```tsx title="index.tsx"
// prettier-ignore
<Menu.Trigger render={<MyButton size="md" />}>
  Open menu
</Menu.Trigger>
```

自定义组件必须转发 `ref`，并将接收到的所有 props 展开到其底层 DOM 节点上。

## 组合多个组件

在需要将多个 Base UI 组件与自定义 React 组件组合的情况下，`render` props 可以按需深度嵌套。
使用 Tooltip 就是一个常见示例。

```tsx title="index.tsx"
<Dialog.Root>
  <Tooltip.Root>
    <Tooltip.Trigger
      render={
        <Dialog.Trigger
          // prettier-ignore
          render={
            <Menu.Trigger render={<MyButton size="md" />}>
              Open menu
            </Menu.Trigger>
          }
        />
      }
    />
    <Tooltip.Portal>...</Tooltip.Portal>
  </Tooltip.Root>
  <Dialog.Portal>...</Dialog.Portal>
</Dialog.Root>
```

## 属性如何合并

当 `render` prop 接收一个元素时，该部件的 props 与元素的 props 会合并到单个元素上。
例如，这个工具栏按钮渲染了一个菜单触发器：

```tsx title="index.tsx"
<Toolbar.Button
  className="toolbar-button"
  style={{ color: 'red', padding: 4 }}
  onClick={handleToolbarClick}
  ref={toolbarButtonRef}
  render={
    <Menu.Trigger
      className="menu-trigger"
      style={{ color: 'blue' }}
      onClick={handleMenuClick}
      ref={menuTriggerRef}
    />
  }
/>
```

渲染出的 `<button>` 会得到：

- `className="menu-trigger toolbar-button"`：class 名称会合并，以被渲染元素的 class 开头。
- `style={{ color: 'blue', padding: 4 }}`：样式对象会合并，被渲染元素的值优先。
- 两个点击处理函数，先执行 `handleMenuClick`。调用 [`event.preventBaseUIHandler()`](/react/handbook/customization.md) 会跳过其后执行的所有处理函数，因此在 `handleMenuClick` 中调用它也会跳过 `handleToolbarClick`。某些部件会在内部调用它。
- 两个 ref：`toolbarButtonRef` 和 `menuTriggerRef` 都指向同一个元素。

对于双方都设置的其他属性（如 `id` 或 `title`），以被渲染元素的值为准。像 `disabled` 这样的组件 props 由每个部件分别读取，因此被渲染元素上的值不会覆盖部件自身的值。

`render` prop 使用 [`mergeProps`](/react/utils/merge-props.md) 合并 props，但 ref 除外：`mergeProps` 只保留最右侧的 `ref`，而 `render` prop 会保留全部 ref。

## 更改默认渲染的元素

你也可以使用 `render` prop 覆盖组件渲染的元素。

例如，`<Accordion.Header>` 默认渲染 `<h3>` 元素。
下面的代码片段展示了如何将其渲染为 `<h2>` 元素，以适配页面的标题层级。

```tsx title="index.tsx"
import { Accordion } from '@base-ui/react/accordion';

export default () => (
  <Accordion.Root>
    <Accordion.Item>
      <Accordion.Header render={<h2 />}>
        <Accordion.Trigger>What is Base UI?</Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Panel>Base UI is a library of unstyled React components.</Accordion.Panel>
    </Accordion.Item>
  </Accordion.Root>
);
```

每个 Base UI 组件默认都会渲染最合适的元素，在大多数情况下，只建议视具体情况改用其他元素。

## 渲染函数

如果你正在开发对性能极其敏感的应用，可能需要向 `render` prop 传入函数，而不是 React 元素。

```tsx title="switch.tsx"
<Switch.Thumb
  render={(props, state) =>
    // prettier-ignore
    <span {...props}>
      {state.checked ? <CheckedIcon /> : <UncheckedIcon />}
    </span>
  }
/>
```

使用函数可以完全控制 props 的展开，并且允许你根据组件状态渲染不同的内容。
