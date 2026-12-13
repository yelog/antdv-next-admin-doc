# 主题系统

## 概述

Antdv Next Admin 提供了灵活的主题系统，通过 CSS 变量和 Pinia Store 实现动态主题切换，支持多种主题色和明暗模式。

## 把当前偏好设为项目默认值

1. 在偏好设置中选好主题色、侧边栏、布局与动画。全局明暗模式使用当前选择。
2. 点击**复制配置**，打开 `src/settings.ts`，用剪贴板中的 JSON 替换 `defaultPreferences` 等号右侧的对象。保留 `AppPreferences` 类型和下方组件的 `appDefaultSettings`。
3. 保存后，在新浏览器环境验证首次加载效果。已有用户的本地偏好优先，可点**重置设置**并确认，应用项目默认值。

导出内容只包括下方九项。自定义颜色优先于预设色，改用预设色时请清空 `customPrimaryColor`。

```ts
export const defaultPreferences: AppPreferences = {
  themeMode: 'system',
  primaryColor: 'blue',
  customPrimaryColor: '',
  sidebarTheme: 'light',
  layoutMode: 'vertical',
  pageAnimation: 'fade',
  grayMode: false,
  rememberTabState: true,
  showLanguageSwitch: true,
}
```

## 主题模式

支持三种主题模式：

| 模式 | 说明 |
| --- | --- |
| `light` | 亮色模式 |
| `dark` | 暗色模式（通过 `.dark` 类 + CSS 变量实现） |
| `system` | 跟随系统设置自动切换 |

### 切换主题模式

```typescript
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

themeStore.setTheme('dark')   // 切换到暗色
themeStore.setTheme('light')  // 切换到亮色
themeStore.setTheme('system')   // 跟随系统
```

## 主题色

内置 6 种预设主题色：

| 颜色 | 色值 | 名称 |
| --- | --- | --- |
| 🔵 蓝色 | `#1890ff` | 拂晓蓝（默认） |
| 🟢 绿色 | `#52c41a` | 极光绿 |
| 🟣 紫色 | `#722ed1` | 酱紫 |
| 🔴 红色 | `#f5222d` | 薄暮红 |
| 🟠 橙色 | `#fa8c16` | 日暮橙 |
| 🔵 青色 | `#13c2c2` | 明青 |

### 设置主题色

```typescript
import { useSettingsStore } from '@/stores/settings'

const settings = useSettingsStore()
settings.setPrimaryColor('purple')
settings.setCustomPrimaryColor('#0f766e')
```

## CSS 变量

在组件样式中使用 `src/assets/styles/variables.css` 里的颜色变量。`useThemeStore` 切换根元素上的 `.dark` 类，`useSettingsStore` 通过 `data-primary-color` 切换预设色，或为自定义颜色生成色阶。

```css
.my-component {
  background-color: var(--color-bg-container);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
}
```

## 侧边栏主题

默认的 `sidebarTheme: 'light'` 使用 `--color-bg-container` 和 `--color-text-primary`，跟随全局明暗模式调整背景和文字。选择 `dark` 时，侧边栏始终使用深蓝渐变背景和浅色文字。

## 自定义主题

若要添加新的预设颜色，请同步更新 `src/types/layout.ts` 的 `PrimaryColor`、`src/stores/settings.ts` 的 `PRIMARY_COLOR_HEX_MAP`、`src/assets/styles/variables.css` 的色阶，以及设置面板的预设名称和翻译。

### 灰色模式

项目还支持灰色模式，通过在 `<html>` 元素添加 `.gray-mode` 类实现：

```css
html.gray-mode {
  filter: grayscale(100%);
}
```
