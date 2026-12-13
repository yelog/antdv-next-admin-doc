# ProTable

## Overview

`ProTable` is a configuration-driven advanced table component built on top of Ant Design Vue Table, with built-in search form, toolbar, pagination, and value type rendering — significantly reducing boilerplate code.

## Basic Usage

```vue
<script setup lang="ts">
import ProTable from '@/components/Pro/ProTable/index.vue'
import type { ProTableColumn, ProTableRequest } from '@/types/pro'

const columns: ProTableColumn[] = [
  {
    title: 'Name',
    dataIndex: 'name',
    search: true,
  },
  {
    title: 'Status',
    dataIndex: 'status',
    valueType: 'tag',
    search: true,
    options: [
      { label: 'Active', value: 'active', color: 'green' },
      { label: 'Inactive', value: 'inactive', color: 'red' },
    ],
  },
  {
    title: 'Created At',
    dataIndex: 'createdAt',
    valueType: 'dateTime',
  },
  {
    title: 'Actions',
    dataIndex: 'actions',
    actions: [
      { label: 'Edit', onClick: (record) => handleEdit(record) },
      { label: 'Delete', danger: true, confirm: 'Are you sure?', onClick: (record) => handleDelete(record) },
    ],
  },
]

const request: ProTableRequest = async (params) => {
  const res = await fetchUsers(params)
  return { data: res.list, total: res.total, success: true }
}
</script>

<template>
  <ProTable :columns="columns" :request="request" />
</template>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `ProTableColumn[]` | Required | Column definitions |
| `request` | `ProTableRequest` | Required | Data fetching function |
| `toolbar` | `ProTableToolbar` | — | Toolbar configuration |
| `viewKey` | `'users' \| 'operationLogs'` | — | 현재 페이지의 내 보기 및 열 설정 활성화 |
| `search` | `ProTableSearch \| false` | — | Search form config, `false` to hide |
| `headerFilter` | `ProTableHeaderFilterConfig` | — | Header filter global config |
| `pagination` | `ProTablePagination \| false` | Default pagination | Pagination config, `false` to hide |
| `rowKey` | `string \| ((record) => string)` | `'id'` | Row unique key |
| `size` | `'large' \| 'middle' \| 'small'` | `'small'` | Table density |
| `height` | `number \| string \| 'auto'` | `'auto'` | Table height |
| `resizable` | `boolean` | `true` | Row resizable |
| `columnResizable` | `boolean` | `true` | Column width drag-resizable |
| `ellipsis` | `boolean` | `true` | Text overflow ellipsis |
| `bordered` | `boolean` | `true` | Show border |
| `fixedHeader` | `boolean` | `true` | Fixed header on scroll |
| `formItems` | `ProFormItem[]` | — | Form config for built-in CRUD modal |
| `formLayout` | `ProFormLayout` | — | CRUD modal form layout |
| `formGrid` | `ProFormGrid` | — | CRUD modal form grid |
| `formModalWidth` | `number \| string` | `640` | CRUD modal width |
| `formCreateTitle` | `string` | `'Add'` | Create modal title |
| `formEditTitle` | `string` | `'Edit'` | Edit modal title |

## ProTableColumn

Column configuration interface defining rendering, search, and interaction behavior:

| Property | Type | Description |
| --- | --- | --- |
| `title` | `string` | Column header text |
| `dataIndex` | `string` | Data field key |
| `key` | `string` | Optional unique key |
| `width` | `number \| string` | Column width |
| `minWidth` | `number \| string` | Minimum column width |
| `fixed` | `'left' \| 'right'` | Fixed column position |
| `align` | `'left' \| 'center' \| 'right'` | Text alignment |
| `ellipsis` | `boolean` | Text overflow ellipsis |
| `resizable` | `boolean` | Column drag-resizable |
| `hideInTable` | `boolean` | Hide column in table |
| `valueType` | `ValueType` | Render type |
| `valueEnum` | `Record<string, { text, status?, color? }>` | Enum mapping |
| `copyable` | `boolean` | Enable copy on click |
| `search` | `boolean` | Generate search field |
| `searchType` | `SearchType` | Search field type (auto-inferred from valueType if omitted) |
| `searchOptions` | `Array<{ label, value }>` | Search select options |
| `options` | `Array<{ label, value, color?, status?, disabled? }>` | Unified options — auto-derives `searchOptions` and `valueEnum` |
| `searchProps` | `Record<string, any>` | Extra search field props |
| `headerFilter` | `ProTableHeaderFilter` | Header filter config |
| `sorter` | `boolean \| ((a, b) => number)` | Enable sorting |
| `defaultSortOrder` | `'ascend' \| 'descend'` | Default sort direction |
| `actions` | `ProTableAction[]` | Action column buttons |
| `render` | `(text, record, index) => any` | Custom render function |
| `valueTypeProps` | `Record<string, any>` | Custom rendering params for ValueType (e.g. date format, currency symbol) |

## ValueType

| Type | Description | Example |
| --- | --- | --- |
| `text` | Plain text (default) | `Hello` |
| `date` | Date — customizable via valueTypeProps.format | `2024-01-15` |
| `dateTime` | Date and time — customizable via valueTypeProps.format | `2024-01-15 14:30:00` |
| `dateRange` | Date range | — |
| `time` | Time | `14:30:00` |
| `tag` | Tag (use with `valueEnum`) | — |
| `badge` | Badge (use with `valueEnum`) | — |
| `money` | Currency (with symbol and formatting) — customizable via valueTypeProps.symbol and precision | `¥12,345.00` |
| `percent` | Percentage — customizable via valueTypeProps.precision | `85.50%` |
| `avatar` | Avatar (32px circle) — customizable via valueTypeProps.size | — |
| `image` | Image (80px width) — customizable via valueTypeProps.width | — |
| `link` | Hyperlink | — |
| `progress` | Progress bar | — |

## SearchType

| Type | Description |
| --- | --- |
| `input` | Text input |
| `select` | Select dropdown (requires `searchOptions` or `valueEnum`) |
| `dateRange` | Date range picker |
| `datePicker` | Date picker |
| `number` | Number input |
| `checkbox` | Checkbox |
| `radio` | Radio |

## 행당 검색 필드 수

`search.columnsPerRow`는 검색 영역의 한 행에 표시할 필드 수를 제어합니다. 고정 숫자 또는 반응형 중단점 객체를 사용할 수 있습니다.

```ts
const search = {
  columnsPerRow: {
    xs: 1,
    sm: 2,
    md: 2,
    lg: 3,
    xl: 4,
  },
  collapsedRows: 1,
  formItems: searchFormItems,
}
```

기본값은 `appDefaultSettings.proTable.search.columnsPerRow`에서 가져오며 개별 ProTable 설정이 우선합니다. 고정 숫자를 사용해도 좁은 화면에서는 1열로 돌아갑니다. `collapsedRows`는 현재 중단점의 실제 열 수를 사용해 표시 필드 수를 계산합니다.

`/examples/pro-table-advanced`에서 2, 3, 4, 5열을 동적으로 전환할 수 있습니다.

## Unified Options

Use the `options` property to define column options once, automatically deriving both `valueEnum` (for rendering) and `searchOptions` (for search dropdowns):

```typescript
{
  title: 'Status',
  dataIndex: 'status',
  valueType: 'tag',
  search: true,
  options: [
    { label: 'Active', value: 'active', color: 'green' },
    { label: 'Inactive', value: 'inactive', color: 'red' },
  ],
}
```

This is equivalent to setting `valueEnum` + `searchOptions` separately, reducing configuration duplication. If both `options` and `valueEnum`/`searchOptions` are set, the latter takes precedence.

## valueTypeProps

Customize ValueType rendering with `valueTypeProps`:

```typescript
const columns: ProTableColumn[] = [
  {
    title: 'Created At',
    dataIndex: 'createdAt',
    valueType: 'date',
    valueTypeProps: { format: 'YYYY/MM/DD' },
  },
  {
    title: 'Amount',
    dataIndex: 'amount',
    valueType: 'money',
    valueTypeProps: { symbol: '$', precision: 0 },
  },
  {
    title: 'Progress',
    dataIndex: 'progress',
    valueType: 'progress',
    valueTypeProps: { strokeColor: '#52c41a', showInfo: true },
  },
]
```

| ValueType | Available Props | Description |
| --- | --- | --- |
| `date` | `format` | Date format, default `'YYYY-MM-DD'` |
| `dateTime` | `format` | DateTime format, default `'YYYY-MM-DD HH:mm:ss'` |
| `money` | `symbol`, `precision` | Currency symbol (default `¥`) and decimal places (default `2`) |
| `percent` | `precision` | Decimal places (default `2`) |
| `avatar` | `size` | Avatar size (default `32`) |
| `image` | `width` | Image width (default `80`) |
| `progress` | All `a-progress` props | Passed through to progress component |

## ProTableAction

Define row-level action buttons:

| Property | Type | Description |
| --- | --- | --- |
| `label` | `string` | Button text |
| `type` | `'link' \| 'button' \| 'dropdown'` | Button type |
| `icon` | `any` | Button icon |
| `permission` | `string` | Required permission code |
| `danger` | `boolean` | Mark as dangerous action |
| `disabled` | `(record) => boolean` | Disable condition |
| `hidden` | `(record) => boolean` | Hide condition |
| `confirm` | `string` | Confirmation prompt (shows confirm dialog) |
| `onClick` | `(record) => void \| Promise<void>` | Click handler |
| `items` | `ProTableAction[]` | Dropdown items (when type is dropdown) |

```typescript
actions: [
  {
    label: 'Edit',
    permission: 'user.edit',
    onClick: (record) => openEditModal(record),
  },
  {
    label: 'More',
    type: 'dropdown',
    items: [
      { label: 'Reset Password', onClick: (record) => resetPassword(record) },
      { label: 'Delete', danger: true, confirm: 'Are you sure?', onClick: (record) => deleteUser(record) },
    ],
  },
]
```

## ProTableHeaderFilter

Column-level header filtering with keyword search and select types:

| Property | Type | Description |
| --- | --- | --- |
| `type` | `'keyword' \| 'select'` | Filter type |
| `mode` | `'client' \| 'server' \| 'hybrid'` | Filter mode |
| `icon` | `'search' \| 'filter'` | Icon type |
| `paramKey` | `string` | Server-side parameter name |
| `placeholder` | `string` | Placeholder text |
| `multiple` | `boolean` | Multi-select (for select type) |
| `options` | `Array<{ label, value }>` | Select options |

Filter modes:
- **client** — Client-side filtering, no request sent
- **server** — Server-side filtering, filter params included in request
- **hybrid** — Fetches data via request, then filters client-side

## Toolbar

```typescript
const toolbar: ProTableToolbar = {
  title: 'User List',
  subTitle: 'Manage system users',
  // Prefix with ! to hide default tools
  actions: ['!density'],  // Hide density switcher
}
```

Built-in tools:
- **Refresh** — Reload data
- **Density** — Toggle table density (large/middle/small)
- **Column Settings** — Column visibility, ordering, and pinning

## 내 보기와 필터 링크

사용자 관리 페이지에서 `view-key="users"`를 지정하고 `request`와 `toolbar`를 설정합니다. `submitOnly: true`를 사용하면 페이지를 이동하거나 새로 고칠 때 제출한 필터를 그대로 사용합니다. 보기를 저장하거나 링크를 복사할 때는 마지막으로 성공한 조회 조건을 사용합니다.

```vue
<ProTable
  view-key="users"
  :columns="columns"
  :request="fetchTableData"
  :toolbar="{ title: $t('user.title') }"
  :search="{ formItems: searchFormItems, submitOnly: true }"
/>
```

| `viewKey` | 페이지 | 저장 및 공유할 수 있는 필터 |
| --- | --- | --- |
| `users` | `/organization/user` | `status` 값은 `active` 또는 `inactive` |
| `operationLogs` | `/system/log`의 작업 로그 | `LOG_FILTER_VALUES`에 정의된 `module`, `action`, `status` 값과 유효한 `date`(`YYYY-MM-DD`) |

- **저장 및 다시 열기**. 조회한 뒤 ‘보기’를 열고 이름을 입력해 저장합니다. 목록에서 선택하거나 `Ctrl+K`로 이름을 검색하면 첫 페이지부터 다시 조회합니다. 오늘 로그를 조회했다면 ‘열 때마다 오늘 날짜로 검색’을 선택할 수 있습니다.
- **기기별 설정**. 열 순서, 표시 여부, 고정 위치, 너비, 행 번호와 밀도는 사이트의 `localStorage`에 계정, 페이지, 버전별로 자동 저장됩니다. 이름을 지정한 보기에는 저장 시점의 레이아웃과 허용된 필터가 포함됩니다. ‘기본 보기 복원’은 필터와 레이아웃을 초기화하며 저장한 보기는 유지합니다. 각 보기는 개별적으로 삭제할 수 있습니다.
- **공유 범위**. `?view=...`는 현재 브라우저와 계정에 저장된 보기를 엽니다. ‘필터 링크 복사’로 공유하는 링크에는 `/system/log?status=fail&date=2026-01-01`처럼 위 표의 필터만 포함됩니다. 날짜는 고정되며 보기 ID, 이름, 레이아웃과 페이지 정보는 제외됩니다. 사용자 이름과 이메일 필터는 저장하거나 공유하지 않으므로 다시 열면 결과가 늘어날 수 있습니다.

새 페이지를 추가하려면 `src/utils/tableViews.ts`의 `TABLE_VIEW_PATHS`에 고유 키와 경로를 등록하고 `shareableFilters`에서 허용할 필드와 값을 명시합니다. 먼저 권한에 따라 열을 구성하면 레이아웃 복원 시 사용할 수 없는 열은 제외됩니다. 전체 검색에는 접근 가능한 페이지의 보기만 표시됩니다. 링크를 받은 사람도 페이지 접근 권한이 있어야 하며, API에서 데이터 접근 권한을 별도로 확인해야 합니다.

## Events

| Event | Params | Description |
| --- | --- | --- |
| `refresh` | — | Triggered when refresh button is clicked |
| `form-submit` | `{ values, record, isEdit }` | Triggered when built-in form is submitted |

## Slots

| Slot | Description |
| --- | --- |
| `toolbar-actions` | 도구 모음 오른쪽 작업 영역. `fillSearchFields`, 마지막으로 성공한 조회의 `params`, 전체 결과 수 `total`, 로딩 상태 `loading`을 받습니다. 첫 조회가 성공할 때까지 `params`는 `undefined`입니다 |
| `bodyCell` | Custom cell rendering |

## Built-in CRUD Modal

By configuring `formItems`, ProTable can embed a CRUD modal without manually managing ProModal + ProForm:

```vue
<script setup lang="ts">
import ProTable from '@/components/Pro/ProTable/index.vue'
import type { ProTableColumn, ProFormItem } from '@/types/pro'

const tableRef = ref()

const columns: ProTableColumn[] = [
  { title: 'Name', dataIndex: 'name', search: true },
  { title: 'Email', dataIndex: 'email' },
  {
    title: 'Actions',
    dataIndex: 'action',
    actions: [
      { label: 'Edit', onClick: (record) => tableRef.value?.openEditModal(record) },
    ],
  },
]

const formItems: ProFormItem[] = [
  { name: 'name', label: 'Name', type: 'input', required: true },
  { name: 'email', label: 'Email', type: 'input' },
]

const handleFormSubmit = async ({ values, record, isEdit }) => {
  if (isEdit) {
    await updateUser(record.id, values)
  } else {
    await createUser(values)
  }
  tableRef.value?.refresh()
}
</script>

<template>
  <ProTable
    ref="tableRef"
    :columns="columns"
    :request="request"
    :form-items="formItems"
    :form-grid="{ cols: 2 }"
    @form-submit="handleFormSubmit"
  >
    <template #toolbar-actions>
      <a-button type="primary" @click="tableRef?.openCreateModal()">Add</a-button>
    </template>
  </ProTable>
</template>
```

## Exposed Methods

| Method | Description |
| --- | --- |
| `refresh()` | Reload data with current params |
| `reload()` | Reset pagination and reload |
| `openCreateModal(initialValues?)` | Open the create modal |
| `openEditModal(record)` | Open the edit modal (auto-fills data) |

```vue
<script setup lang="ts">
const tableRef = ref()

// Refresh data
tableRef.value?.refresh()

// Reset and refresh
tableRef.value?.reload()
</script>

<template>
  <ProTable ref="tableRef" :columns="columns" :request="request" />
</template>
```

## ProTableRequest

Type definition for the data fetching function:

```typescript
interface ProTableRequest {
  (params: Record<string, any>): Promise<{
    data: any[]      // Data list
    total?: number   // Total count (for pagination)
    success: boolean // Whether the request succeeded
  }>
}
```

The `params` object includes pagination info and search form values:

```typescript
{
  current: 1,       // Current page
  pageSize: 10,     // Items per page
  name: 'John',     // Search field value
  status: 'active', // Search field value
}
```
