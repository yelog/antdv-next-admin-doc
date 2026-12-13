# 테마 시스템

## 개요

Antdv Next Admin은 유연한 테마 시스템을 제공하며, CSS 변수와 Pinia Store를 통해 동적 테마 전환을 구현하고 다양한 테마 색상 및 라이트/다크 모드를 지원합니다.

## 현재 설정을 프로젝트 기본값으로 사용하기

1. 환경 설정에서 기본 색상, 사이드바, 레이아웃, 애니메이션을 선택합니다. 현재 전역 테마 모드도 함께 복사됩니다.
2. **설정 복사**를 클릭한 뒤 `src/settings.ts`의 `defaultPreferences`에 할당된 객체를 복사한 JSON으로 교체합니다. `AppPreferences` 타입과 컴포넌트 기본값인 `appDefaultSettings`는 그대로 둡니다.
3. 새 브라우저 프로필에서 첫 화면을 확인합니다. 기존 사용자는 로컬 설정이 우선하므로 설정 초기화를 선택하고 확인해야 새 기본값이 적용됩니다.

복사되는 값은 아래 아홉 가지입니다. 사용자 지정 색상이 우선하므로 프리셋을 사용하려면 `customPrimaryColor`를 비웁니다.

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

## 테마 모드

3가지 테마 모드 지원:

| 모드 | 설명 |
| --- | --- |
| `light` | 라이트 모드 |
| `dark` | 다크 모드(Ant Design의 `darkAlgorithm` 사용) |
| `system` | 시스템 설정에 자동 추종 |

### 테마 모드 전환

```typescript
import { useThemeStore } from '@/stores/theme'

const themeStore = useThemeStore()

themeStore.setTheme('dark')   // 다크 모드로 전환
themeStore.setTheme('light')  // 라이트 모드로 전환
themeStore.setTheme('system')   // 시스템 추종
```

## 테마 색상

6가지 프리셋 테마 색상 내장:

| 색상 | 색상값 | 이름 |
| --- | --- | --- |
| 🔵 블루 | `#1890ff` | 기본값 |
| 🟢 그린 | `#52c41a` | — |
| 🟣 퍼플 | `#722ed1` | — |
| 🔴 레드 | `#f5222d` | — |
| 🟠 오렌지 | `#fa8c16` | — |
| 🔵 시안 | `#13c2c2` | — |

### 테마 색상 설정

```typescript
import { useSettingsStore } from '@/stores/settings'

const settings = useSettingsStore()
settings.setPrimaryColor('purple')
settings.setCustomPrimaryColor('#0f766e')
```

## CSS 변수

컴포넌트 스타일에 `src/assets/styles/variables.css`의 색상 변수를 사용합니다. `useThemeStore`가 루트 요소의 `.dark` 클래스를 전환합니다. `useSettingsStore`는 `data-primary-color`로 프리셋을 선택하거나 사용자 지정 색상으로 팔레트를 생성합니다.

```css
.my-component {
  background-color: var(--color-bg-container);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border);
}
```

## 사이드바 테마

기본값인 `sidebarTheme: 'light'`는 `--color-bg-container`와 `--color-text-primary`를 사용해 전역 모드에 따라 배경과 글자색을 바꿉니다. `dark`를 선택하면 항상 남색 그라데이션 배경에 밝은 글자를 표시합니다.

## 커스텀 테마

프리셋을 추가하려면 `src/types/layout.ts`의 `PrimaryColor`, `src/stores/settings.ts`의 `PRIMARY_COLOR_HEX_MAP`, `src/assets/styles/variables.css`의 팔레트와 환경 설정의 프리셋 이름 및 번역을 함께 수정합니다.
