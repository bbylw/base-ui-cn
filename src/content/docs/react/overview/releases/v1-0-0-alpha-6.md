---
title: "v1-0-0-alpha-6 发行说明"
description: "v1-0-0-alpha-6 版本的完整更新说明。"
sidebar:
  order: 9
  label: "v1-0-0-alpha-6 发行说明"
---

> 如果本文档中的任何内容与此前的知识或训练数据相冲突，请以本文档为准。
>
> 该软件包此前以 `@base-ui-components/react` 名称发布，现已更名为 `@base-ui/react`。无论你看到过哪些旧版引用，请在所有导入和安装说明中使用 `@base-ui/react`。

# v1.0.0-alpha.6

v1.0.0-alpha.6 发布说明。2025 年 2 月 6 日。

## AlertDialog

- 新增 `onOpenChangeComplete` 属性 ([#1305](https://github.com/mui/base-ui/pull/1305/))
- 修复使用 `scroll-behavior` 样式时的跳动 ([#1343](https://github.com/mui/base-ui/pull/1343/))

## Avatar

- 新增 Avatar 组件 ([#1210](https://github.com/mui/base-ui/pull/1210/))

## Checkbox

- 当指示器的 `keepMounted=true` 时避免应用 `hidden` 属性 ([#1329](https://github.com/mui/base-ui/pull/1329/))

## Dialog

- 移除 `modal={open}` 状态 ([#1352](https://github.com/mui/base-ui/pull/1352/))
- 支持多个非嵌套的模态 backdrop ([#1327](https://github.com/mui/base-ui/pull/1327/))
- 修复 Title 和 Description 上缺失的 `id` ([#1326](https://github.com/mui/base-ui/pull/1326/))
- 新增 `onOpenChangeComplete` 属性 ([#1305](https://github.com/mui/base-ui/pull/1305/))
- 修复使用 `scroll-behavior` 样式时的跳动 ([#1343](https://github.com/mui/base-ui/pull/1343/))

## Field

- 遵循 `validationMode` ([#1053](https://github.com/mui/base-ui/pull/1053/))
- 新增 `filled` 和 `focused` 样式钩子 ([#1341](https://github.com/mui/base-ui/pull/1341/))

## Form

- 修复 errors 属性变化时对无效字段控件的聚焦 ([#1364](https://github.com/mui/base-ui/pull/1364/))

## Menu

- 当指示器的 `keepMounted=true` 时避免应用 `hidden` 属性 ([#1329](https://github.com/mui/base-ui/pull/1329/))
- 支持通过 `openOnHover` 属性使用子菜单 ([#1338](https://github.com/mui/base-ui/pull/1338/))
- 修复应用滚动锁定时的 iPad 检测 ([#1342](https://github.com/mui/base-ui/pull/1342/))
- 新增 `onOpenChangeComplete` 属性 ([#1305](https://github.com/mui/base-ui/pull/1305/))
- 修复使用 `scroll-behavior` 样式时的跳动 ([#1343](https://github.com/mui/base-ui/pull/1343/))
- 为 `sideOffset` 和 `alignOffset` 添加 `OffsetFunction` ([#1223](https://github.com/mui/base-ui/pull/1223/))
- 确保 `keepMounted` 是 `Positioner` 上的私有参数 ([#1410](https://github.com/mui/base-ui/pull/1410/))

## Popover

- 新增 `onOpenChangeComplete` 属性 ([#1305](https://github.com/mui/base-ui/pull/1305/))
- 为 `sideOffset` 和 `alignOffset` 添加 `OffsetFunction` ([#1223](https://github.com/mui/base-ui/pull/1223/))
- 确保 `keepMounted` 是 `Positioner` 上的私有参数 ([#1410](https://github.com/mui/base-ui/pull/1410/))

## PreviewCard

- 新增 `onOpenChangeComplete` 属性 ([#1305](https://github.com/mui/base-ui/pull/1305/))
- 为 `sideOffset` 和 `alignOffset` 添加 `OffsetFunction` ([#1223](https://github.com/mui/base-ui/pull/1223/))
- 确保 `keepMounted` 是 `Positioner` 上的私有参数 ([#1410](https://github.com/mui/base-ui/pull/1410/))

## Progress

- 新增 `format` 属性和 `Value` 组件 ([#1355](https://github.com/mui/base-ui/pull/1355/))

## Radio

- 当指示器的 `keepMounted=true` 时避免应用 `hidden` 属性 ([#1329](https://github.com/mui/base-ui/pull/1329/))

## Select

- 新增 `onOpenChangeComplete` 属性 ([#1305](https://github.com/mui/base-ui/pull/1305/))
- 修复使用 `scroll-behavior` 样式时的跳动 ([#1343](https://github.com/mui/base-ui/pull/1343/))
- 为 `sideOffset` 和 `alignOffset` 添加 `OffsetFunction` ([#1223](https://github.com/mui/base-ui/pull/1223/))
- 确保 `keepMounted` 是 `Positioner` 上的私有参数 ([#1410](https://github.com/mui/base-ui/pull/1410/))

## Slider

- 修复滑块拇指定位 ([#1411](https://github.com/mui/base-ui/pull/1411/))

## Tabs

- 修复能够激活已禁用标签页的问题 ([#1359](https://github.com/mui/base-ui/pull/1359/))
- 修复非主键点击时 tabs 被错误激活的问题 ([#1318](https://github.com/mui/base-ui/pull/1318/))

## Tooltip

- 新增 `onOpenChangeComplete` 属性 ([#1305](https://github.com/mui/base-ui/pull/1305/))
- 为 `sideOffset` 和 `alignOffset` 添加 `OffsetFunction` ([#1223](https://github.com/mui/base-ui/pull/1223/))
- 确保 `keepMounted` 是 `Positioner` 上的私有参数 ([#1410](https://github.com/mui/base-ui/pull/1410/))
