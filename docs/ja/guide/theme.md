# テーマシステム

## 概要

Antdv Next Admin は柔軟なテーマシステムを提供し、CSS変数と Pinia Store を通じて動的テーマ切り替えを実現し、複数のテーマカラーとライト/ダークモードをサポートしています。

## 現在の設定をプロジェクトの初期値にする

1. 設定パネルでテーマカラー、サイドバー、レイアウト、アニメーションを選びます。現在の全体テーマの設定も含まれます。
2. **設定をコピー** をクリックし、`src/settings.ts` の `defaultPreferences` に代入するオブジェクトをコピーした JSON に置き換えます。型 `AppPreferences` とコンポーネント用の `appDefaultSettings` はそのままにします。
3. 新しいブラウザプロファイルで初回表示を確認します。保存済みの設定が優先されるため、既存の環境では **設定をリセットする** を選んで確定します。

コピーされるのは以下の 9 項目です。カスタムカラーが優先されるため、プリセットを使う場合は `customPrimaryColor` を空にします。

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

## テーマモード

3つのテーマモードをサポート：

| モード | 説明 |
| --- | --- |
| `light` | ライトモード |
| `dark` | ダークモード（Ant Design の `darkAlgorithm` を使用） |
| `system` | システム設定に自動追従 |

### テーマモードの切り替え

```typescript
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

themeStore.setTheme('dark')   // ダークに切り替え
themeStore.setTheme('light')  // ライトに切り替え
themeStore.setTheme('system')   // システムに追従
```

## テーマカラー

6つのプリセットテーマカラーを内蔵：

| カラー | 色値 | 名称 |
| --- | --- | --- |
| 🔵 ブルー | `#1890ff` | デフォルト |
| 🟢 グリーン | `#52c41a` | — |
| 🟣 パープル | `#722ed1` | — |
| 🔴 レッド | `#f5222d` | — |
| 🟠 オレンジ | `#fa8c16` | — |
| 🔵 シアン | `#13c2c2` | — |

### テーマカラーの設定

```typescript
import { useSettingsStore } from '@/stores/settings'

const settings = useSettingsStore()
settings.setPrimaryColor('purple')
settings.setCustomPrimaryColor('#0f766e')
```

## CSS変数

コンポーネントでは `src/assets/styles/variables.css` の変数を使います。`useThemeStore` がルート要素の `.dark` を切り替え、`useSettingsStore` が `data-primary-color` でプリセットを選択するか、カスタムカラーから色階を生成します。

```css
.my-component {
  background-color: var(--color-bg-container);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
}
```

## サイドバーテーマ

既定の `sidebarTheme: 'light'` は `--color-bg-container` と `--color-text-primary` を使い、背景色と文字色が全体のライト・ダーク設定に追従します。`dark` では常に濃紺のグラデーションと明るい文字を使います。

## カスタムテーマ

プリセットを追加する場合は、`src/types/layout.ts` の `PrimaryColor`、`src/stores/settings.ts` の `PRIMARY_COLOR_HEX_MAP`、`src/assets/styles/variables.css` の色階、設定パネルのプリセット名と翻訳を更新します。
