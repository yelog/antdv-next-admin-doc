# ProTable 高级表格

## 概述

`ProTable` 是一个配置化驱动的高级表格组件，在 Ant Design Vue Table 基础上封装了搜索表单、工具栏、分页、列类型渲染等功能，大幅减少样板代码。

## 基本用法

```vue
<script setup lang="ts">
import ProTable from '@/components/Pro/ProTable/index.vue'
import type { ProTableColumn, ProFormItem, ProTableRequest } from '@/types/pro'

// 搜索表单配置（推荐使用 ProFormItem）
const searchFormItems: ProFormItem[] = [
  { name: 'name', label: '姓名', type: 'input' },
  {
    name: 'status',
    label: '状态',
    type: 'select',
    options: [
      { label: '启用', value: 'active' },
      { label: '禁用', value: 'inactive' },
    ],
  },
]

// 表格列配置
const columns: ProTableColumn[] = [
  { title: '姓名', dataIndex: 'name' },
  {
    title: '状态',
    dataIndex: 'status',
    valueType: 'tag',
    options: [
      { label: '启用', value: 'active', color: 'green' },
      { label: '禁用', value: 'inactive', color: 'red' },
    ],
  },
  { title: '创建时间', dataIndex: 'createdAt', valueType: 'dateTime' },
  {
    title: '操作',
    dataIndex: 'actions',
    actions: [
      { label: '编辑', onClick: (record) => handleEdit(record) },
      { label: '删除', danger: true, confirm: '确认删除？', onClick: (record) => handleDelete(record) },
    ],
  },
]

const request: ProTableRequest = async (params) => {
  const res = await fetchUsers(params)
  return { data: res.list, total: res.total, success: true }
}
</script>

<template>
  <ProTable :columns="columns" :request="request" :search="{ formItems: searchFormItems }" />
</template>
```

## Props

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `columns` | `ProTableColumn[]` | 必填 | 列配置 |
| `request` | `ProTableRequest` | 必填 | 数据请求函数 |
| `toolbar` | `ProTableToolbar` | — | 工具栏配置 |
| `viewKey` | `'users' \| 'operationLogs'` | — | 启用当前页面的个人视图和列偏好 |
| `search` | `ProTableSearch \| false` | — | 搜索表单配置，`false` 隐藏 |
| `headerFilter` | `ProTableHeaderFilterConfig` | — | 表头筛选全局配置 |
| `pagination` | `ProTablePagination \| false` | 默认分页 | 分页配置，`false` 隐藏 |
| `rowKey` | `string \| ((record) => string)` | `'id'` | 行唯一标识 |
| `size` | `'large' \| 'middle' \| 'small'` | `'small'` | 表格密度 |
| `height` | `number \| string \| 'auto'` | `'auto'` | 表格高度 |
| `resizable` | `boolean` | `true` | 行是否可调整 |
| `columnResizable` | `boolean` | `true` | 列宽是否可拖拽调整 |
| `ellipsis` | `boolean` | `true` | 文本溢出省略 |
| `bordered` | `boolean` | `true` | 是否显示边框 |
| `fixedHeader` | `boolean` | `true` | 是否固定表头 |
| `showIndexColumn` | `boolean` | `true` | 是否显示行号列 |
| `layout` | `'page' \| 'content'` | `'page'` | 布局模式 |
| `formItems` | `ProFormItem[]` | — | 内置 CRUD 弹窗的表单配置 |
| `formLayout` | `ProFormLayout` | — | 弹窗表单布局 |
| `formGrid` | `ProFormGrid` | — | 弹窗表单网格 |
| `formModalWidth` | `number \| string` | `640` | 弹窗宽度 |
| `formCreateTitle` | `string` | `'新增'` | 新建弹窗标题 |
| `formEditTitle` | `string` | `'编辑'` | 编辑弹窗标题 |

## ProTableColumn

列配置接口，定义每一列的渲染、搜索和交互行为：

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `title` | `string` | 列标题 |
| `dataIndex` | `string` | 数据字段名 |
| `key` | `string` | 可选唯一标识 |
| `width` | `number \| string` | 列宽 |
| `minWidth` | `number \| string` | 最小列宽 |
| `fixed` | `'left' \| 'right'` | 固定列位置 |
| `align` | `'left' \| 'center' \| 'right'` | 文本对齐 |
| `ellipsis` | `boolean` | 文本溢出省略 |
| `resizable` | `boolean` | 该列是否可拖拽调整宽度 |
| `hideInTable` | `boolean` | 是否在表格中隐藏 |
| `valueType` | `ValueType` | 渲染类型 |
| `valueEnum` | `Record<string, { text, status?, color? }>` | 枚举映射 |
| `valueTypeProps` | `Record<string, any>` | ValueType 渲染参数（如日期格式、货币符号等） |
| `copyable` | `boolean` | 是否可复制 |
| `search` | `boolean` | 是否生成搜索字段 |
| `searchType` | `SearchType` | 搜索字段类型（可选，自动从 `valueType` 推断：tag/badge→select，date/dateTime/time→datePicker，dateRange→dateRange，money/percent/progress→number，其他→input） |
| `searchOptions` | `Array<{ label, value }>` | 搜索下拉选项 |
| `searchProps` | `Record<string, any>` | 搜索字段额外属性 |
| `options` | `Array<{ label, value, color?, status?, disabled? }>` | 统一选项配置，自动派生 `searchOptions` 和 `valueEnum` |
| `headerFilter` | `ProTableHeaderFilter` | 表头筛选配置 |
| `sorter` | `boolean \| ((a, b) => number)` | 排序 |
| `defaultSortOrder` | `'ascend' \| 'descend'` | 默认排序方向 |
| `actions` | `ProTableAction[]` | 操作列按钮 |
| `render` | `(text, record, index) => any` | 自定义渲染函数 |

## ValueType 渲染类型

| 类型 | 说明 | 示例 |
| --- | --- | --- |
| `text` | 纯文本（默认） | `Hello` |
| `date` | 日期 | `2024-01-15`，可通过 `valueTypeProps.format` 自定义 |
| `dateTime` | 日期时间 | `2024-01-15 14:30:00`，可通过 `valueTypeProps.format` 自定义 |
| `dateRange` | 日期范围 | — |
| `time` | 时间 | `14:30:00` |
| `tag` | 标签（配合 `valueEnum` 使用） | <span style="color: green">启用</span> |
| `badge` | 徽章（配合 `valueEnum` 使用） | — |
| `money` | 金额（带 ¥ 和千分位） | `¥12,345.00`，可通过 `valueTypeProps.symbol` 和 `valueTypeProps.precision` 自定义 |
| `percent` | 百分比 | `85.50%`，可通过 `valueTypeProps.precision` 自定义精度 |
| `avatar` | 头像（32px 圆形） | 可通过 `valueTypeProps.size` 自定义大小 |
| `image` | 图片（80px 宽） | 可通过 `valueTypeProps.width` 自定义宽度 |
| `link` | 链接 | — |
| `progress` | 进度条 | — |

## SearchType 搜索类型

| 类型 | 说明 |
| --- | --- |
| `input` | 文本输入框 |
| `select` | 下拉选择（需配合 `searchOptions` 或 `valueEnum`） |
| `dateRange` | 日期范围选择器 |
| `datePicker` | 日期选择器 |
| `number` | 数字输入框 |
| `checkbox` | 复选框 |
| `radio` | 单选框 |

## 搜索表单配置

> **推荐**：使用 `search.formItems` 配置搜索表单，使用 `ProFormItem` 类型定义搜索字段。这是**推荐的首选方式**，支持 21 种字段类型、条件联动、异步选项、自定义渲染等完整功能。`columns` 中的 `search: true` 为旧方式，功能有限，仅在简单场景下使用。

```vue
<script setup lang="ts">
import type { ProFormItem } from '@/types/pro'

const searchFormItems: ProFormItem[] = [
  { name: 'keyword', label: '关键词', type: 'input' },
  { name: 'status', label: '状态', type: 'select', options: statusOptions },
  { name: 'dateRange', label: '创建时间', type: 'dateRange' },
]
</script>

<template>
  <ProTable
    :search="{
      formItems: searchFormItems,
      collapsedRows: 1,
      columnsPerRow: 4,
    }"
  />
</template>
```

`ProFormItem` 支持 21 种字段类型（input、select、datePicker、cascader、treeSelect 等）、条件联动、异步选项、自定义渲染等完整功能。

> **注意**：`columns` 中的 `search: true` 配置仍可使用，但功能有限——仅支持 `input`、`select`、`datePicker`、`dateRange`、`number`、`checkbox`、`radio` 7 种类型，不支持条件联动和自定义渲染。推荐使用 `search.formItems` 以获得更完整的功能支持。

### 每行搜索项数量

`search.columnsPerRow` 控制搜索区每行显示的字段数量，支持固定数字和响应式断点对象：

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

默认值来自 `appDefaultSettings.proTable.search.columnsPerRow`，单个 ProTable 的配置优先级更高。传入固定数字时，窄屏仍自动回落为一列。`collapsedRows` 会按当前断点的真实列数计算收起状态下的可见字段。

可在 `/examples/pro-table-advanced` 中动态切换 2、3、4、5 列并查看实际效果。

## 统一选项 (Unified Options)

通过 `options` 属性可以一次性定义列的选项数据，自动派生 `valueEnum`（用于渲染）和 `searchOptions`（用于搜索筛选）：

```typescript
{
  title: '状态',
  dataIndex: 'status',
  valueType: 'tag',
  options: [
    { label: '启用', value: 'active', color: 'green' },
    { label: '禁用', value: 'inactive', color: 'red' },
  ],
}
```

设置 `options` 后：
- `valueEnum` 自动派生（用于表格列的 tag/badge 渲染）
- `searchOptions` 自动派生（用于搜索表单的下拉选择）
- 无需分别设置 `valueEnum` 和 `searchOptions`

如果同时设置了 `options` 和 `valueEnum`，后者优先。

## valueTypeProps 格式化参数

通过 `valueTypeProps` 自定义 ValueType 的渲染参数：

```typescript
const columns: ProTableColumn[] = [
  {
    title: '创建时间',
    dataIndex: 'createdAt',
    valueType: 'date',
    valueTypeProps: { format: 'YYYY/MM/DD' },
  },
  {
    title: '金额',
    dataIndex: 'amount',
    valueType: 'money',
    valueTypeProps: { symbol: '$', precision: 0 },
  },
  {
    title: '完成度',
    dataIndex: 'progress',
    valueType: 'progress',
    valueTypeProps: { strokeColor: '#52c41a', showInfo: true },
  },
]
```

| ValueType | 可用参数 | 说明 |
| --- | --- | --- |
| `date` | `format` | 日期格式，默认 `'YYYY-MM-DD'` |
| `dateTime` | `format` | 日期时间格式，默认 `'YYYY-MM-DD HH:mm:ss'` |
| `money` | `symbol`, `precision` | 货币符号（默认 `¥`）和小数位数（默认 `2`） |
| `percent` | `precision` | 小数位数（默认 `2`） |
| `avatar` | `size` | 头像大小（默认 `32`） |
| `image` | `width` | 图片宽度（默认 `80`） |
| `progress` | 所有 `a-progress` 属性 | 直接透传给进度条组件 |

## ProTableAction 操作列

操作列用于定义行级操作按钮：

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `label` | `string` | 按钮文本 |
| `type` | `'link' \| 'button' \| 'dropdown'` | 按钮类型 |
| `icon` | `any` | 按钮图标 |
| `permission` | `string` | 所需权限码 |
| `danger` | `boolean` | 是否为危险操作 |
| `disabled` | `(record) => boolean` | 是否禁用 |
| `hidden` | `(record) => boolean` | 是否隐藏 |
| `confirm` | `string` | 确认提示文本（显示确认弹窗） |
| `onClick` | `(record) => void \| Promise<void>` | 点击回调 |
| `items` | `ProTableAction[]` | 下拉菜单子项（type 为 dropdown 时） |

```typescript
actions: [
  {
    label: '编辑',
    permission: 'user.edit',
    onClick: (record) => openEditModal(record),
  },
  {
    label: '更多',
    type: 'dropdown',
    items: [
      { label: '重置密码', onClick: (record) => resetPassword(record) },
      { label: '删除', danger: true, confirm: '确认删除？', onClick: (record) => deleteUser(record) },
    ],
  },
]
```

## ProTableHeaderFilter 表头筛选

支持列级表头筛选，提供关键字搜索和下拉选择两种类型：

| 属性 | 类型 | 说明 |
| --- | --- | --- |
| `type` | `'keyword' \| 'select'` | 筛选类型 |
| `mode` | `'client' \| 'server' \| 'hybrid'` | 筛选模式 |
| `icon` | `'search' \| 'filter'` | 图标类型 |
| `paramKey` | `string` | 服务端参数名 |
| `placeholder` | `string` | 占位文本 |
| `multiple` | `boolean` | 是否多选（select 类型） |
| `options` | `Array<{ label, value }>` | 下拉选项（select 类型） |

筛选模式说明：
- **client** — 前端过滤，不发请求
- **server** — 服务端过滤，筛选参数随请求发送
- **hybrid** — 先发请求获取数据，再进行前端过滤

## Toolbar 工具栏

```typescript
const toolbar: ProTableToolbar = {
  title: '用户列表',
  subTitle: '管理系统用户',
  // 隐藏默认工具按钮前加 !
  actions: ['!density'],  // 隐藏密度切换
}
```

内置工具：
- **刷新** — 重新加载数据
- **密度** — 切换表格密度（large/middle/small）
- **列设置** — 列显示/隐藏、排序、固定

## 个人视图与筛选链接

在用户管理页配置 `view-key="users"`，同时提供 `request` 和 `toolbar`。设置 `submitOnly: true` 后，翻页和刷新会沿用已提交的条件。保存视图和复制链接使用最近一次成功查询的参数。

```vue
<ProTable
  view-key="users"
  :columns="columns"
  :request="fetchTableData"
  :toolbar="{ title: $t('user.title') }"
  :search="{ formItems: searchFormItems, submitOnly: true }"
/>
```

| `viewKey` | 页面 | 允许保存和分享的筛选条件 |
| --- | --- | --- |
| `users` | `/organization/user` | `status` 取 `active` 或 `inactive` |
| `operationLogs` | `/system/log` 的操作日志 | `LOG_FILTER_VALUES` 中的 `module`、`action`、`status` 枚举值和有效的 `date`（`YYYY-MM-DD`） |

- **保存和重开**。查询后打开「视图」，输入名称并保存。可从列表或 `Ctrl+K` 按名称打开，重新查询第一页。选择当天的日志时，还可勾选「每次打开时查询当天」。
- **本机偏好**。列顺序、显隐、固定位置、列宽、序号列和密度自动保存到当前站点的 `localStorage`，按账号、页面和版本隔离。命名视图保存当时的布局和允许的筛选条件。「恢复默认视图」重置筛选和布局，保留命名视图。可单独删除任一视图。
- **分享范围**。`?view=...` 只用于打开本机当前账号的视图。「复制筛选链接」只带上表中的条件，例如 `/system/log?status=fail&date=2026-01-01`。链接使用具体日期，省略视图 ID、名称、布局和分页。用户名、邮箱均不会作为筛选值保存或分享，因此重开时结果可能更多。

接入新页面时，在 `src/utils/tableViews.ts` 的 `TABLE_VIEW_PATHS` 注册唯一键和路径，并为 `shareableFilters` 显式配置可用字段和值。页面应先根据权限生成列，恢复布局时会忽略已移除的列。全局搜索只展示当前账号可访问的页面，接收链接的人仍需拥有页面权限，接口应独立校验数据访问权限。

## Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `refresh` | — | 刷新按钮点击时触发 |
| `form-submit` | `{ values, record, isEdit }` | 内置表单提交时触发 |

## Slots

| 插槽名 | 说明 |
| --- | --- |
| `toolbar-actions` | 工具栏右侧操作区。提供 `fillSearchFields`、最近成功查询的 `params`、结果总数 `total` 和加载状态 `loading`。首次加载成功前 `params` 为 `undefined` |
| `bodyCell` | 自定义单元格渲染 |

## 内置 CRUD 弹窗

通过 `formItems` 配置，ProTable 可内置 CRUD 弹窗，无需手动管理 ProModal + ProForm：

```vue
<script setup lang="ts">
import ProTable from '@/components/Pro/ProTable/index.vue'
import type { ProTableColumn, ProFormItem } from '@/types/pro'

const tableRef = ref()

const columns: ProTableColumn[] = [
  { title: '姓名', dataIndex: 'name', search: true },
  { title: '邮箱', dataIndex: 'email' },
  {
    title: '操作',
    dataIndex: 'action',
    actions: [
      { label: '编辑', onClick: (record) => tableRef.value?.openEditModal(record) },
    ],
  },
]

const formItems: ProFormItem[] = [
  { name: 'name', label: '姓名', type: 'input', required: true },
  { name: 'email', label: '邮箱', type: 'input' },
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
      <a-button type="primary" @click="tableRef?.openCreateModal()">新增</a-button>
    </template>
  </ProTable>
</template>
```

## 暴露方法

| 方法 | 说明 |
| --- | --- |
| `refresh()` | 使用当前参数重新加载数据 |
| `reload()` | 重置分页到第一页并重新加载 |
| `openCreateModal(initialValues?)` | 打开新建弹窗 |
| `openEditModal(record)` | 打开编辑弹窗（自动填充数据） |

```vue
<script setup lang="ts">
const tableRef = ref()

// 刷新数据
tableRef.value?.refresh()

// 重置并刷新
tableRef.value?.reload()
</script>

<template>
  <ProTable ref="tableRef" :columns="columns" :request="request" />
</template>
```

## ProTableRequest

数据请求函数的类型定义：

```typescript
interface ProTableRequest {
  (params: Record<string, any>): Promise<{
    data: any[]      // 数据列表
    total?: number   // 总条数（用于分页）
    success: boolean // 请求是否成功
  }>
}
```

`params` 参数包含分页信息和搜索表单的值：

```typescript
{
  current: 1,       // 当前页码
  pageSize: 10,     // 每页条数
  name: '张三',     // 搜索字段值
  status: 'active', // 搜索字段值
}
```
