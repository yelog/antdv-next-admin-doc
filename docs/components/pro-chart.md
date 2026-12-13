# ProChart 图表卡片

## 概述

`ProChart` 是基于 `vue-echarts` 的图表卡片组件，支持通过简单的 `type` + `data` 配置快速创建常见图表（柱状图、折线图、饼图、环形图、面积图、雷达图），并自动跟随主题切换暗色/亮色模式。

## 基本用法

```vue
<script setup lang="ts">
import ProChart from '@/components/Pro/ProChart/index.vue'

const barData = [
  { name: '1月', value: 340 },
  { name: '2月', value: 480 },
  { name: '3月', value: 440 },
  { name: '4月', value: 620 },
]
</script>

<template>
  <ProChart type="bar" title="月度销售" :data="barData" :height="300" />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `type` | `'line' \| 'bar' \| 'pie' \| 'donut' \| 'area' \| 'radar'` | — | 图表类型，必填 |
| `data` | `{ name: string, value: number, max?: number }[]` | — | 数据数组，必填 |
| `height` | `number \| string` | `300` | 图表区域高度 |
| `title` | `string` | — | 卡片标题 |
| `subTitle` | `string` | — | 副标题 |
| `loading` | `boolean` | `false` | 加载状态 |
| `option` | `Record<string, unknown>` | — | ECharts option 覆盖，用于高级自定义 |

## 数据格式

### 柱状图/折线图/面积图

```typescript
const data = [
  { name: '分类1', value: 100 },
  { name: '分类2', value: 200 },
]
```

### 饼图/环形图

```typescript
const data = [
  { name: '新增用户', value: 46 },
  { name: '回访用户', value: 34 },
  { name: '企业用户', value: 20 },
]
```

### 雷达图

```typescript
const data = [
  { name: '销售', value: 80, max: 100 },
  { name: '管理', value: 60, max: 100 },
  { name: '技术', value: 90, max: 100 },
]
```

## 图表点击事件

在模板中使用 `@item-click` 监听图表元素点击。组件透传 ECharts 的 `ECElementEvent`。单系列柱状图可以用 `dataIndex` 找到对应的业务日期，再跳转到操作日志。这里给坐标轴显示短日期，传给日志页完整的 `YYYY-MM-DD`。

```vue
<script setup lang="ts">
import type { ECElementEvent } from 'echarts/core'
import { useRouter } from 'vue-router'
import ProChart from '@/components/Pro/ProChart/index.vue'
import { usePermission } from '@/composables/usePermission'

const router = useRouter()
const { can } = usePermission()
const days = [
  { date: '2026-05-01', value: 12 },
  { date: '2026-05-02', value: 18 },
]
const data = days.map(({ date, value }) => ({ name: date.slice(5), value }))

function openDay({ componentType, dataIndex }: ECElementEvent): void {
  const day = days[dataIndex]
  if (componentType !== 'series' || !day || !can('system.log.view')) return
  void router.push({ path: '/system/log', query: { date: day.date } })
}
</script>

<template>
  <ProChart type="bar" :data="data" @item-click="openDay" />
</template>
```

工作台会检查 `system.log.view`，同时提供可用键盘选择的日期链接。这样即使某天的柱高为零，也可以打开当天的日志。

## Slots

| 插槽名 | 说明 |
| --- | --- |
| `extra` | 标题栏右侧的额外内容 |

## 主题同步

ProChart 自动监听 `themeStore.isDark`，在暗色/亮色模式间切换时自动更新 ECharts 主题。

## 高级自定义

通过 `option` prop 可以覆盖自动生成的 ECharts 配置：

```vue
<ProChart
  type="bar"
  :data="data"
  :option="{
    series: [{ itemStyle: { borderRadius: [4, 4, 0, 0] } }]
  }"
/>
```
