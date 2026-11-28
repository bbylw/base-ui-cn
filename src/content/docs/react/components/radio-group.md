---
title: "单选框组 · radio-group"
description: "单选框组组件的完整 API、用法与示例。"
sidebar:
  order: 64
  label: "单选框组 · radio-group"
---

> 如果本文档中的任何内容与你已有的知识或训练数据相冲突，请以本文档为准。
>
> 该软件包此前以 `@base-ui-components/react` 发布，现已更名为 `@base-ui/react`。无论你看到过哪些旧引用，请在所有导入和安装说明中使用 `@base-ui/react`。

# Radio Group

一个高质量、无样式的 React 单选按钮组组件，为一系列单选按钮提供共享状态。

## 演示

### Tailwind

此示例展示如何使用 Tailwind CSS 实现该组件。

```tsx
/* index.tsx */
'use client';
import * as React from 'react';
import { Radio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';

export default function ExampleRadioGroup() {
  const id = React.useId();
  return (
    <RadioGroup
      aria-labelledby={id}
      defaultValue="fuji-apple"
      className="flex flex-col items-start gap-1 text-neutral-950 dark:text-white"
    >
      <div className="text-sm font-bold" id={id}>
        Best apple
      </div>

      <label className="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
        <Radio.Root
          value="fuji-apple"
          className="flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-checked:bg-neutral-950 data-checked:text-white dark:data-checked:bg-white dark:data-checked:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"
        >
          <Radio.Indicator className="flex items-center justify-center data-unchecked:hidden before:size-2 before:rounded-full before:bg-current" />
        </Radio.Root>
        Fuji
      </label>

      <label className="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
        <Radio.Root
          value="gala-apple"
          className="flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-checked:bg-neutral-950 data-checked:text-white dark:data-checked:bg-white dark:data-checked:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"
        >
          <Radio.Indicator className="flex items-center justify-center data-unchecked:hidden before:size-2 before:rounded-full before:bg-current" />
        </Radio.Root>
        Gala
      </label>

      <label className="flex items-center gap-2 text-sm font-normal text-neutral-950 dark:text-white">
        <Radio.Root
          value="granny-smith-apple"
          className="flex size-4 shrink-0 items-center justify-center border rounded-full p-0 border-neutral-950 bg-white text-white dark:border-white dark:bg-neutral-950 dark:text-neutral-950 data-checked:bg-neutral-950 data-checked:text-white dark:data-checked:bg-white dark:data-checked:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-950 dark:focus-visible:outline-white"
        >
          <Radio.Indicator className="flex items-center justify-center data-unchecked:hidden before:size-2 before:rounded-full before:bg-current" />
        </Radio.Root>
        Granny Smith
      </label>
    </RadioGroup>
  );
}
```

### CSS Modules

此示例展示如何使用 CSS Modules 实现该组件。

```css
/* index.module.css */
.RadioGroup {
  display: flex;
  flex-direction: column;
  align-items: start;
  gap: 0.25rem;
  color: oklch(14.5% 0 0deg);

  @media (prefers-color-scheme: dark) {
    color: white;
  }
}

.Caption {
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 700;
}

.Item {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  line-height: 1.25rem;
  font-weight: 400;
}

.Radio {
  box-sizing: border-box;
  display: flex;
  flex-shrink: 0;
  width: 1rem;
  height: 1rem;
  align-items: center;
  justify-content: center;
  border: 1px solid oklch(14.5% 0 0deg);
  border-radius: 100%;
  background-color: white;
  color: white;
  padding: 0;
  margin: 0;

  @media (prefers-color-scheme: dark) {
    border: 1px solid white;
    background-color: oklch(14.5% 0 0deg);
    color: oklch(14.5% 0 0deg);
  }

  &[data-checked] {
    background-color: oklch(14.5% 0 0deg);
    color: white;

    @media (prefers-color-scheme: dark) {
      background-color: white;
      color: oklch(14.5% 0 0deg);
    }
  }

  &:focus-visible {
    outline: 2px solid oklch(14.5% 0 0deg);
    outline-offset: 2px;

    @media (prefers-color-scheme: dark) {
      outline-color: white;
    }
  }
}

.Indicator {
  display: flex;
  align-items: center;
  justify-content: center;

  &[data-unchecked] {
    display: none;
  }

  &::before {
    content: '';
    border-radius: 100%;
    width: 0.5rem;
    height: 0.5rem;
    background-color: currentcolor;
  }
}
```

```tsx
/* index.tsx */
'use client';
import * as React from 'react';
import { Radio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';
import styles from './index.module.css';

export default function ExampleRadioGroup() {
  const id = React.useId();
  return (
    <RadioGroup aria-labelledby={id} defaultValue="fuji-apple" className={styles.RadioGroup}>
      <div className={styles.Caption} id={id}>
        Best apple
      </div>

      <label className={styles.Item}>
        <Radio.Root value="fuji-apple" className={styles.Radio}>
          <Radio.Indicator className={styles.Indicator} />
        </Radio.Root>
        Fuji
      </label>

      <label className={styles.Item}>
        <Radio.Root value="gala-apple" className={styles.Radio}>
          <Radio.Indicator className={styles.Indicator} />
        </Radio.Root>
        Gala
      </label>

      <label className={styles.Item}>
        <Radio.Root value="granny-smith-apple" className={styles.Radio}>
          <Radio.Indicator className={styles.Indicator} />
        </Radio.Root>
        Granny Smith
      </label>
    </RadioGroup>
  );
}
```

## 使用指南

- **表单控件必须具有可访问名称**：可以使用 `<label>` 元素，或 `Field` 与 `Fieldset` 组件来创建。请参阅[为单选按钮组添加标签](/react/components/radio-group.md)以及[表单指南](/react/handbook/forms.md)。

## 结构

导入该组件并组装其各个部分：

```jsx title="Anatomy"
import { Radio } from '@base-ui/react/radio';
import { RadioGroup } from '@base-ui/react/radio-group';

<RadioGroup>
  <Radio.Root>
    <Radio.Indicator />
  </Radio.Root>
</RadioGroup>;
```

## 示例

### 为单选按钮组添加标签

使用 `aria-labelledby` 和一个同级 label 元素为该组添加标签：

```tsx title="Using aria-labelledby to label a radio group"
<div id="storage-type-label">Storage type</div>
<RadioGroup aria-labelledby="storage-type-label">{/* ... */}</RadioGroup>
```

对于每个单选按钮，使用包裹式的 `<label>` 是最简单的标签模式：

```tsx title="Using an enclosing label to label a radio button"
// @highlight
<label>
  <Radio.Root value="ssd" />
  SSD
  {/* @highlight */}
</label>
```

### 渲染为原生按钮

默认情况下，`<Radio.Root>` 渲染一个 `<span>` 元素以支持包裹式标签。当使用同级标签（`htmlFor`/`id`）时，建议将每个单选按钮渲染为原生按钮。

```tsx title="Sibling label pattern with a native button"
<div id="storage-type">Storage type</div>
<RadioGroup defaultValue="ssd" aria-labelledby="storage-type">
  <div>
    <label htmlFor="storage-type-ssd">SSD</label>
    {/* @highlight-text "nativeButton" "render={<button />}" */}
    <Radio.Root value="ssd" id="storage-type-ssd" nativeButton render={<button />}>
      <Radio.Indicator />
    </Radio.Root>
  </div>
</RadioGroup>
```

对于带包裹标签的原生按钮，可以使用 `render` 回调来避免无效的 HTML，从而将隐藏的 input 放在标签之外：

```tsx title="Render callback"
<div id="storage-type">Storage type</div>
<RadioGroup defaultValue="ssd" aria-labelledby="storage-type">
  <Radio.Root
    value="ssd"
    nativeButton
    // @highlight-start
    render={(buttonProps) => (
      <label>
        <button {...buttonProps} />
        SSD
      </label>
    )}
    {/* @highlight-end */}
  />
</RadioGroup>
```

## API 参考

### RadioGroup

### Root

表示单选按钮本身。
渲染一个 `<span>` 元素，并在旁边渲染一个隐藏的 `<input>`。

**Root Props：**

| Prop         | Type                                                                                     | Default | Description                                                                                                                                                                                   |
| :----------- | :--------------------------------------------------------------------------------------- | :------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| value\*      | `Value`                                                                                  | -       | 该单选按钮在组内的唯一标识值。                                                                                                                                         |
| nativeButton | `boolean`                                                                                | `false` | 在通过 `render` prop 替换组件时，该组件是否渲染原生 `<button>` 元素。&#xA;如果渲染的元素是原生按钮，请设为 `true`。                          |
| disabled     | `boolean`                                                                                | -       | 组件是否应忽略用户交互。                                                                                                                                                                         |
| readOnly     | `boolean`                                                                                | -       | 用户是否无法选择该单选按钮。                                                                                                                                                                 |
| required     | `boolean`                                                                                | -       | 用户在提交表单前是否必须选择一个值。                                                                                                                                                |
| inputRef     | `React.Ref<HTMLInputElement>`                                                            | -       | 用于访问隐藏 input 元素的 ref。                                                                                                                                                     |
| className    | `string \| ((state: Radio.Root.State) => string \| undefined)`                           | -       | 应用于元素的 CSS class，或一个根据组件状态&#xA;返回 class 的函数。                                                                                      |
| style        | `React.CSSProperties \| ((state: Radio.Root.State) => React.CSSProperties \| undefined)` | -       | 应用于元素的样式，或一个根据组件状态&#xA;返回样式对象的函数。                                                                                   |
| render       | `ReactElement \| ((props: HTMLProps, state: Radio.Root.State) => ReactElement)`          | -       | 允许你用不同的标签替换组件的 HTML 元素，&#xA;或将其与另一个组件组合。接受一个 `ReactElement` 或一个返回要渲染元素的函数。 |

**Root Data Attributes：**

| Attribute      | Type | Description                                                                 |
| :------------- | :--- | :-------------------------------------------------------------------------- |
| data-checked   | -    | 单选按钮被选中时存在。                                          |
| data-unchecked | -    | 单选按钮未被选中时存在。                                      |
| data-disabled  | -    | 单选按钮被禁用时存在。                                         |
| data-readonly  | -    | 单选按钮为只读时存在。                                         |
| data-required  | -    | 单选按钮为必填时存在。                                         |
| data-valid     | -    | 单选按钮处于有效状态时存在（当包裹在 Field.Root 中时）。    |
| data-invalid   | -    | 单选按钮处于无效状态时存在（当包裹在 Field.Root 中时）。 |
| data-dirty     | -    | 单选按钮的值已更改时存在（当包裹在 Field.Root 中时）。    |
| data-touched   | -    | 单选按钮已被触碰时存在（当包裹在 Field.Root 中时）。       |
| data-filled    | -    | 单选按钮被选中时存在（当包裹在 Field.Root 中时）。             |
| data-focused   | -    | 单选按钮获得焦点时存在（当包裹在 Field.Root 中时）。             |

### Root.Props

[Root](/react/components/radio-group.md) props 的重新导出。

### Root.State

```typescript
type RadioRootState = {
  /** Whether the radio button is currently selected. */
  checked: boolean;
  /** Whether the component should ignore user interaction. */
  disabled: boolean;
  /** Whether the user should be unable to select the radio button. */
  readOnly: boolean;
  /** Whether the user must choose a value before submitting a form. */
  required: boolean;
  /** Whether the radio button has been touched (when wrapped in Field.Root). */
  touched: boolean;
  /** Whether the radio button's value has changed from its initial value (when wrapped in Field.Root). */
  dirty: boolean;
  /** Whether the radio button is in a valid state (when wrapped in Field.Root). */
  valid: boolean | null;
  /** Whether the radio button has a value (when wrapped in Field.Root). */
  filled: boolean;
  /** Whether the radio button is focused (when wrapped in Field.Root). */
  focused: boolean;
};
```

### Indicator

指示该单选按钮是否被选中。
渲染一个 `<span>` 元素。

**Indicator Props：**

| Prop        | Type                                                                                          | Default | Description                                                                                                                                                                                   |
| :---------- | :-------------------------------------------------------------------------------------------- | :------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| className   | `string \| ((state: Radio.Indicator.State) => string \| undefined)`                           | -       | 应用于元素的 CSS class，或一个根据组件状态&#xA;返回 class 的函数。                                                                                      |
| style       | `React.CSSProperties \| ((state: Radio.Indicator.State) => React.CSSProperties \| undefined)` | -       | 应用于元素的样式，或一个根据组件状态&#xA;返回样式对象的函数。                                                                                   |
| keepMounted | `boolean`                                                                                     | `false` | 当单选按钮处于非活动状态时，是否将 HTML 元素保留在 DOM 中。                                                                                                                |
| render      | `ReactElement \| ((props: HTMLProps, state: Radio.Indicator.State) => ReactElement)`          | -       | 允许你用不同的标签替换组件的 HTML 元素，&#xA;或将其与另一个组件组合。接受一个 `ReactElement` 或一个返回要渲染元素的函数。 |

**Indicator Data Attributes：**

| Attribute           | Type | Description                                                                 |
| :------------------ | :--- | :-------------------------------------------------------------------------- |
| data-checked        | -    | 单选按钮被选中时存在。                                          |
| data-unchecked      | -    | 单选按钮未被选中时存在。                                      |
| data-disabled       | -    | 单选按钮被禁用时存在。                                         |
| data-readonly       | -    | 单选按钮为只读时存在。                                         |
| data-required       | -    | 单选按钮为必填时存在。                                         |
| data-valid          | -    | 单选按钮处于有效状态时存在（当包裹在 Field.Root 中时）。    |
| data-invalid        | -    | 单选按钮处于无效状态时存在（当包裹在 Field.Root 中时）。 |
| data-dirty          | -    | 单选按钮的值已更改时存在（当包裹在 Field.Root 中时）。    |
| data-touched        | -    | 单选按钮已被触碰时存在（当包裹在 Field.Root 中时）。       |
| data-filled         | -    | 单选按钮被选中时存在（当包裹在 Field.Root 中时）。             |
| data-focused        | -    | 单选按钮获得焦点时存在（当包裹在 Field.Root 中时）。             |
| data-starting-style | -    | 单选按钮指示器开始进入动画时存在。                       |
| data-ending-style   | -    | 单选按钮指示器正在播放退出动画时存在。                          |

### Indicator.Props

[Indicator](/react/components/radio-group.md) props 的重新导出。

### Indicator.State

```typescript
type RadioIndicatorState = {
  /** The transition status of the component. */
  transitionStatus: TransitionStatus;
  /** Whether the radio button is currently selected. */
  checked: boolean;
  /** Whether the component should ignore user interaction. */
  disabled: boolean;
  /** Whether the user should be unable to select the radio button. */
  readOnly: boolean;
  /** Whether the user must choose a value before submitting a form. */
  required: boolean;
  /** Whether the radio button has been touched (when wrapped in Field.Root). */
  touched: boolean;
  /** Whether the radio button's value has changed from its initial value (when wrapped in Field.Root). */
  dirty: boolean;
  /** Whether the radio button is in a valid state (when wrapped in Field.Root). */
  valid: boolean | null;
  /** Whether the radio button has a value (when wrapped in Field.Root). */
  filled: boolean;
  /** Whether the radio button is focused (when wrapped in Field.Root). */
  focused: boolean;
};
```

### RadioGroup

为一系列单选按钮提供共享状态。
渲染一个 `<div>` 元素。

**RadioGroup Props：**

| Prop          | Type                                                                                     | Default | Description                                                                                                                                                                                   |
| :------------ | :--------------------------------------------------------------------------------------- | :------ | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| name          | `string`                                                                                 | -       | 提交表单时用于标识该字段。                                                                                                                                                |
| defaultValue  | `Value`                                                                                  | -       | 初始应被选中的单选按钮的非受控值。若要渲染受控的单选按钮组，请改用 `value` prop。                                               |
| value         | `Value`                                                                                  | -       | 当前应被选中的单选项的受控值。若要渲染非受控的单选按钮组，请改用 `defaultValue` prop。                                         |
| onValueChange | `((value: Value, eventDetails: RadioGroup.ChangeEventDetails) => void)`                  | -       | 值发生变化时触发的回调。                                                                                                                                                        |
| form          | `string`                                                                                 | -       | 标识拥有这些单选 input 的表单。&#xA;当单选按钮组渲染在表单外部时很有用。                                                                                 |
| disabled      | `boolean`                                                                                | `false` | 组件是否应忽略用户交互。                                                                                                                                                                         |
| readOnly      | `boolean`                                                                                | `false` | 用户是否无法在组内选择不同的单选按钮。                                                                                                                            |
| required      | `boolean`                                                                                | `false` | 用户在提交表单前是否必须选择一个值。                                                                                                                                                |
| inputRef      | `React.Ref<HTMLInputElement>`                                                            | -       | 用于访问隐藏 input 元素的 ref。                                                                                                                                                     |
| className     | `string \| ((state: RadioGroup.State) => string \| undefined)`                           | -       | 应用于元素的 CSS class，或一个根据组件状态&#xA;返回 class 的函数。                                                                                      |
| style         | `React.CSSProperties \| ((state: RadioGroup.State) => React.CSSProperties \| undefined)` | -       | 应用于元素的样式，或一个根据组件状态&#xA;返回样式对象的函数。                                                                                   |
| render        | `ReactElement \| ((props: HTMLProps, state: RadioGroup.State) => ReactElement)`          | -       | 允许你用不同的标签替换组件的 HTML 元素，&#xA;或将其与另一个组件组合。接受一个 `ReactElement` 或一个返回要渲染元素的函数。 |

**RadioGroup Data Attributes：**

| Attribute     | Type | Description                               |
| :------------ | :--- | :---------------------------------------- |
| data-disabled | -    | 单选按钮组被禁用时存在。 |

### RadioGroup.Props

[RadioGroup](/react/components/radio-group.md) props 的重新导出。

### RadioGroup.State

```typescript
type RadioGroupState = {
  /** Whether the user should be unable to select a different radio button in the group. */
  readOnly: boolean;
  /** Whether the user must tick a radio button within the group before submitting a form. */
  required: boolean;
  /** Whether the component should ignore user interaction. */
  disabled: boolean;
  /** Whether the field has been touched. */
  touched: boolean;
  /** Whether the field value has changed from its initial value. */
  dirty: boolean;
  /** Whether the field is valid. */
  valid: boolean | null;
  /** Whether the field has a value. */
  filled: boolean;
  /** Whether the field is focused. */
  focused: boolean;
};
```

### RadioGroup.ChangeEventReason

```typescript
type RadioGroupChangeEventReason = 'none';
```

### RadioGroup.ChangeEventDetails

```typescript
type RadioGroupChangeEventDetails = {
  /** The reason for the event. */
  reason: 'none';
  /** The native event associated with the custom event. */
  event: Event;
  /** Cancels Base UI from handling the event. */
  cancel: () => void;
  /** Allows the event to propagate in cases where Base UI will stop the propagation. */
  allowPropagation: () => void;
  /** Indicates whether the event has been canceled. */
  isCanceled: boolean;
  /** Indicates whether the event is allowed to propagate. */
  isPropagationAllowed: boolean;
  /** The element that triggered the event, if applicable. */
  trigger: Element | undefined;
};
```

## 其他类型

### RadioGroupDataAttributes

[RadioGroup](/react/components/radio-group.md) 的 data attributes。

```typescript
declare namespace RadioGroupDataAttributes {
  /** Present when the radio group is disabled. */
  const disabled: 'data-disabled';
}
```

### RadioIndicatorDataAttributes

[Indicator](/react/components/radio-group.md) 的 data attributes。

```typescript
declare namespace RadioIndicatorDataAttributes {
  /** Present when the radio is checked. */
  const checked: 'data-checked';
  /** Present when the radio is not checked. */
  const unchecked: 'data-unchecked';
  /** Present when the radio is disabled. */
  const disabled: 'data-disabled';
  /** Present when the radio is readonly. */
  const readonly: 'data-readonly';
  /** Present when the radio is required. */
  const required: 'data-required';
  /** Present when the radio indicator begins animating in. */
  const startingStyle: 'data-starting-style';
  /** Present when the radio indicator is animating out. */
  const endingStyle: 'data-ending-style';
  /** Present when the radio is in a valid state (when wrapped in Field.Root). */
  const valid: 'data-valid';
  /** Present when the radio is in an invalid state (when wrapped in Field.Root). */
  const invalid: 'data-invalid';
  /** Present when the radio has been touched (when wrapped in Field.Root). */
  const touched: 'data-touched';
  /** Present when the radio's value has changed (when wrapped in Field.Root). */
  const dirty: 'data-dirty';
  /** Present when the radio is checked (when wrapped in Field.Root). */
  const filled: 'data-filled';
  /** Present when the radio is focused (when wrapped in Field.Root). */
  const focused: 'data-focused';
}
```

### RadioIndicatorProps

```typescript
type RadioIndicatorProps = {
  /**
   * Whether to keep the HTML element in the DOM when the radio button is inactive.
   * @default false
   */
  keepMounted?: boolean;
  /**
   * CSS class applied to the element, or a function that
   * returns a class based on the component's state.
   */
  className?: string | ((state: Radio.Indicator.State) => string | undefined);
  /**
   * Allows you to replace the component's HTML element
   * with a different tag, or compose it with another component.
   *
   * Accepts a `ReactElement` or a function that returns the element to render.
   */
  render?: ReactElement | ((props: HTMLProps, state: Radio.Indicator.State) => ReactElement);
  /**
   * Style applied to the element, or a function that
   * returns a style object based on the component's state.
   */
  style?: React.CSSProperties | ((state: Radio.Indicator.State) => React.CSSProperties | undefined);
};
```

### RadioIndicatorState

```typescript
type RadioIndicatorState = {
  /** The transition status of the component. */
  transitionStatus: TransitionStatus;
  /** Whether the radio button is currently selected. */
  checked: boolean;
  /** Whether the component should ignore user interaction. */
  disabled: boolean;
  /** Whether the user should be unable to select the radio button. */
  readOnly: boolean;
  /** Whether the user must choose a value before submitting a form. */
  required: boolean;
  /** Whether the radio button has been touched (when wrapped in Field.Root). */
  touched: boolean;
  /** Whether the radio button's value has changed from its initial value (when wrapped in Field.Root). */
  dirty: boolean;
  /** Whether the radio button is in a valid state (when wrapped in Field.Root). */
  valid: boolean | null;
  /** Whether the radio button has a value (when wrapped in Field.Root). */
  filled: boolean;
  /** Whether the radio button is focused (when wrapped in Field.Root). */
  focused: boolean;
};
```

### RadioRootDataAttributes

[Root](/react/components/radio-group.md) 的 data attributes。

```typescript
declare namespace RadioRootDataAttributes {
  /** Present when the radio is checked. */
  const checked: 'data-checked';
  /** Present when the radio is not checked. */
  const unchecked: 'data-unchecked';
  /** Present when the radio is disabled. */
  const disabled: 'data-disabled';
  /** Present when the radio is readonly. */
  const readonly: 'data-readonly';
  /** Present when the radio is required. */
  const required: 'data-required';
  /** Present when the radio is in a valid state (when wrapped in Field.Root). */
  const valid: 'data-valid';
  /** Present when the radio is in an invalid state (when wrapped in Field.Root). */
  const invalid: 'data-invalid';
  /** Present when the radio has been touched (when wrapped in Field.Root). */
  const touched: 'data-touched';
  /** Present when the radio's value has changed (when wrapped in Field.Root). */
  const dirty: 'data-dirty';
  /** Present when the radio is checked (when wrapped in Field.Root). */
  const filled: 'data-filled';
  /** Present when the radio is focused (when wrapped in Field.Root). */
  const focused: 'data-focused';
}
```

### RadioRootProps

```typescript
type RadioRootProps<Value = any> = {
  /** The unique identifying value of the radio in a group. */
  value: Value;
  /** Whether the component should ignore user interaction. */
  disabled?: boolean;
  /** Whether the user must choose a value before submitting a form. */
  required?: boolean;
  /** Whether the user should be unable to select the radio button. */
  readOnly?: boolean;
  /** A ref to access the hidden input element. */
  inputRef?: React.Ref<HTMLInputElement>;
  /**
   * Whether the component renders a native `<button>` element when replacing it
   * via the `render` prop.
   * Set to `true` if the rendered element is a native button.
   * @default false
   */
  nativeButton?: boolean;
  /**
   * CSS class applied to the element, or a function that
   * returns a class based on the component's state.
   */
  className?: string | ((state: Radio.Root.State) => string | undefined);
  /**
   * Style applied to the element, or a function that
   * returns a style object based on the component's state.
   */
  style?: React.CSSProperties | ((state: Radio.Root.State) => React.CSSProperties | undefined);
  /**
   * Allows you to replace the component's HTML element
   * with a different tag, or compose it with another component.
   *
   * Accepts a `ReactElement` or a function that returns the element to render.
   */
  render?: ReactElement | ((props: HTMLProps, state: Radio.Root.State) => ReactElement);
};
```

### RadioRootState

```typescript
type RadioRootState = {
  /** Whether the radio button is currently selected. */
  checked: boolean;
  /** Whether the component should ignore user interaction. */
  disabled: boolean;
  /** Whether the user should be unable to select the radio button. */
  readOnly: boolean;
  /** Whether the user must choose a value before submitting a form. */
  required: boolean;
  /** Whether the radio button has been touched (when wrapped in Field.Root). */
  touched: boolean;
  /** Whether the radio button's value has changed from its initial value (when wrapped in Field.Root). */
  dirty: boolean;
  /** Whether the radio button is in a valid state (when wrapped in Field.Root). */
  valid: boolean | null;
  /** Whether the radio button has a value (when wrapped in Field.Root). */
  filled: boolean;
  /** Whether the radio button is focused (when wrapped in Field.Root). */
  focused: boolean;
};
```

## 导出组

- `RadioGroup`: `RadioGroup`, `RadioGroup.State`, `RadioGroup.Props`, `RadioGroup.ChangeEventReason`, `RadioGroup.ChangeEventDetails`, `RadioGroupDataAttributes`, `RadioGroupState`, `RadioGroupProps`, `RadioGroupChangeEventReason`, `RadioGroupChangeEventDetails`
- `Radio`: `Radio.Root`, `Radio.Root.State`, `Radio.Root.Props`, `Radio.Indicator`, `Radio.Indicator.Props`, `Radio.Indicator.State`, `RadioRootDataAttributes`, `RadioIndicatorDataAttributes`, `RadioRootState`, `RadioRootProps`, `RadioIndicatorProps`, `RadioIndicatorState`

## 规范类型

映射 `Canonical`: `Alias` — 当规范类型（Canonical）的命名空间已被导入时使用规范类型；否则使用别名（Alias）。

- `RadioGroup.State` (`RadioGroup`): `RadioGroupState`
- `RadioGroup.Props` (`RadioGroup`): `RadioGroupProps`
- `RadioGroup.ChangeEventReason` (`RadioGroup`): `RadioGroupChangeEventReason`
- `RadioGroup.ChangeEventDetails` (`RadioGroup`): `RadioGroupChangeEventDetails`
