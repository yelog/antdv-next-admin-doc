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
| `viewKey` | `'users' \| 'operationLogs'` | — | このページのマイビューと列設定を有効にする |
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

## 1 行あたりの検索項目数

`search.columnsPerRow` は、検索領域の 1 行に表示する項目数を制御します。固定値またはレスポンシブなブレークポイント設定を指定できます。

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

既定値は `appDefaultSettings.proTable.search.columnsPerRow` から取得され、個別の ProTable 設定が優先されます。固定値を指定しても狭い画面では 1 列に戻ります。`collapsedRows` は現在のブレークポイントの列数を使用して表示項目数を計算します。

`/examples/pro-table-advanced` では 2、3、4、5 列を動的に切り替えられます。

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

## マイビューと検索条件の共有

ユーザー管理ページで `view-key="users"` を指定し、`request` と `toolbar` を設定します。`submitOnly: true` を指定すると、ページ移動や再読み込みでは送信済みの条件を使います。ビューの保存とリンクのコピーには、最後に成功した検索の条件を使います。

```vue
<ProTable
  view-key="users"
  :columns="columns"
  :request="fetchTableData"
  :toolbar="{ title: $t('user.title') }"
  :search="{ formItems: searchFormItems, submitOnly: true }"
/>
```

| `viewKey` | ページ | 保存・共有できる検索条件 |
| --- | --- | --- |
| `users` | `/organization/user` | `status` は `active` または `inactive` |
| `operationLogs` | `/system/log` の操作ログ | `LOG_FILTER_VALUES` で定義した `module`、`action`、`status` の値と、有効な `date`（`YYYY-MM-DD`） |

- **保存と再表示**。検索後に「ビュー」を開き、名前を入力して保存します。一覧から選ぶか、`Ctrl+K` で名前を検索すると、1 ページ目から再検索します。当日のログを検索した場合は「開くたびに当日の日付で検索する」を選択できます。
- **端末内の設定**。列の順序、表示・非表示、固定位置、幅、行番号、表示密度は、サイトの `localStorage` にアカウント、ページ、バージョン別に自動保存されます。名前付きビューには保存時のレイアウトと許可された検索条件が含まれます。「初期設定に戻す」で検索条件とレイアウトをリセットしてもビューは残ります。不要なビューは個別に削除できます。
- **共有範囲**。`?view=...` は現在のブラウザーとアカウントで保存したビューを開きます。「検索条件のリンクをコピー」では、`/system/log?status=fail&date=2026-01-01` のように上表の条件だけを共有します。リンクは日付を固定し、ビュー ID、名前、レイアウト、ページ情報を除外します。ユーザー名とメールアドレスの検索条件は保存・共有されないため、再度開くと結果が増える場合があります。

新しいページでは、`src/utils/tableViews.ts` の `TABLE_VIEW_PATHS` に固有のキーとパスを登録し、`shareableFilters` で許可する項目と値を明示します。先に権限に応じて列を定義すると、レイアウトの復元時に利用できない列は除外されます。グローバル検索にはアクセス可能なページのビューだけが表示されます。リンクを受け取った人にもページの閲覧権限が必要です。データへのアクセス権限は API 側でも検証してください。

## Events

| Event | Params | Description |
| --- | --- | --- |
| `refresh` | — | Triggered when refresh button is clicked |
| `form-submit` | `{ values, record, isEdit }` | Triggered when built-in form is submitted |

## Slots

| Slot | Description |
| --- | --- |
| `toolbar-actions` | ツールバー右側の操作領域。`fillSearchFields`、最後に成功した検索の `params`、結果の総数 `total`、読み込み状態 `loading` を受け取ります。最初の検索が成功するまで `params` は `undefined` です |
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
