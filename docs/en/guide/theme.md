# Theme System

## Overview

Antdv Next Admin provides a flexible theming system using CSS variables and a Pinia Store for dynamic theme switching, supporting multiple color presets and light/dark modes.

## Use current preferences as project defaults

1. Choose the primary color, sidebar, layout and animation in Preferences. The current global light or dark mode setting is included.
2. Click **Copy settings**. In `src/settings.ts` replace the object assigned to `defaultPreferences` with the copied JSON. Keep the `AppPreferences` type and the separate `appDefaultSettings` object for component defaults.
3. Check the initial appearance in a fresh browser profile. Saved local preferences take priority. Existing users can select **Reset Settings** and confirm to apply the project defaults.

The export contains only these nine fields. A custom color takes precedence over the preset. Clear `customPrimaryColor` to use the preset.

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

## Theme Modes

Three theme modes are supported:

| Mode | Description |
| --- | --- |
| `light` | Light mode |
| `dark` | Dark mode (uses Ant Design `darkAlgorithm`) |
| `system` | Follows system preference |

### Switching Theme Mode

```typescript
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

themeStore.setTheme('dark')   // Switch to dark
themeStore.setTheme('light')  // Switch to light
themeStore.setTheme('system')   // Follow system
```

## Primary Colors

6 built-in preset colors:

| Color | Value | Note |
| --- | --- | --- |
| Blue | `#1890ff` | Default |
| Green | `#52c41a` | — |
| Purple | `#722ed1` | — |
| Red | `#f5222d` | — |
| Orange | `#fa8c16` | — |
| Cyan | `#13c2c2` | — |

### Setting Primary Color

```typescript
import { useSettingsStore } from '@/stores/settings'

const settings = useSettingsStore()
settings.setPrimaryColor('purple')
settings.setCustomPrimaryColor('#0f766e')
```

## CSS Variables

Use the color tokens from `src/assets/styles/variables.css` in component styles. `useThemeStore` toggles `.dark` on the root element. `useSettingsStore` switches presets via `data-primary-color` or generates a palette from a custom color.

```css
.my-component {
  background-color: var(--color-bg-container);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
}
```

## Sidebar Theme

The default `sidebarTheme: 'light'` uses `--color-bg-container` and `--color-text-primary`. Both colors follow global light and dark mode. Choose `dark` for a navy gradient and light text in either mode.

## Customization

To add a preset, update `PrimaryColor` in `src/types/layout.ts`, `PRIMARY_COLOR_HEX_MAP` in `src/stores/settings.ts`, the palette in `src/assets/styles/variables.css` and the preset label and translations in Preferences.
