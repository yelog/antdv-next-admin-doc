# ProChart

## Overview

`ProChart` is a chart card component based on `vue-echarts`. It supports quickly creating common charts (bar, line, pie, donut, area, radar) via simple `type` + `data` configuration, and automatically syncs with the theme store for dark/light mode switching.

## Basic Usage

```vue
<script setup lang="ts">
import ProChart from '@/components/Pro/ProChart/index.vue'

const barData = [
  { name: 'Jan', value: 340 },
  { name: 'Feb', value: 480 },
  { name: 'Mar', value: 440 },
  { name: 'Apr', value: 620 },
]
</script>

<template>
  <ProChart type="bar" title="Monthly Sales" :data="barData" :height="300" />
</template>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `type` | `'line' \| 'bar' \| 'pie' \| 'donut' \| 'area' \| 'radar'` | — | Chart type, required |
| `data` | `{ name: string, value: number, max?: number }[]` | — | Data array, required |
| `height` | `number \| string` | `300` | Chart area height |
| `title` | `string` | — | Card title |
| `subTitle` | `string` | — | Subtitle |
| `loading` | `boolean` | `false` | Loading state |
| `option` | `Record<string, unknown>` | — | ECharts option override for advanced customization |

## Data Formats

### Bar / Line / Area

```typescript
const data = [
  { name: 'Category 1', value: 100 },
  { name: 'Category 2', value: 200 },
]
```

### Pie / Donut

```typescript
const data = [
  { name: 'New Users', value: 46 },
  { name: 'Returning Users', value: 34 },
  { name: 'Enterprise Users', value: 20 },
]
```

### Radar

```typescript
const data = [
  { name: 'Sales', value: 80, max: 100 },
  { name: 'Management', value: 60, max: 100 },
  { name: 'Technology', value: 90, max: 100 },
]
```

## Chart click event

Listen for `@item-click` to receive the original ECharts `ECElementEvent`. For a single bar series, `dataIndex` identifies the day to open in the operation log. The axis shows a short date while the log page receives `YYYY-MM-DD`.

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

The workspace checks `system.log.view` and provides keyboard-accessible links for each day. A link still works when a bar has zero height.

## Slots

| Slot | Description |
| --- | --- |
| `extra` | Extra content on the right side of the title bar |

## Theme Sync

ProChart automatically watches `themeStore.isDark` and updates the ECharts theme when switching between dark and light modes.

## Advanced Customization

Use the `option` prop to override the auto-generated ECharts configuration:

```vue
<ProChart
  type="bar"
  :data="data"
  :option="{
    series: [{ itemStyle: { borderRadius: [4, 4, 0, 0] } }]
  }"
/>
```
