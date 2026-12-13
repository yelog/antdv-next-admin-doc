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

## 차트 클릭 이벤트

템플릿에 `@item-click`을 지정하면 ECharts의 `ECElementEvent`를 그대로 받습니다. 단일 계열 막대 차트에서는 `dataIndex`로 해당 날짜를 찾을 수 있습니다. 축에는 짧은 날짜를 표시하고 작업 로그 페이지에는 `YYYY-MM-DD` 형식으로 전달합니다.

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

작업 공간은 `system.log.view` 권한을 확인하고 키보드로 선택할 수 있는 날짜 링크도 제공합니다. 막대 높이가 0인 날도 링크로 열 수 있습니다.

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
