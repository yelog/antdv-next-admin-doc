# Introduction

## What is Antdv Next Admin

**Antdv Next Admin** is an admin scaffold built with Vue 3, TypeScript and antdv-next. Starter includes sign-in, the workspace, organization and system management. The full app also includes Examples and About.

Use Node.js 22.18+ or a newer LTS release. Run `npm create antdv-next-admin@latest` to choose Minimal, Starter or Full. In the new project, run `npm ci` and `npm run dev`. The `npm run dev:starter` command is specific to the source repository. See [Quick Start](./getting-started) for setup from source, builds and the development proxy.

## Core Features

### Modern Tech Stack

- **Vue 3.5** — Composition API with `<script setup>` syntax
- **TypeScript 6** — Strict type checking with complete type definitions
- **Vite 8** — Ultra-fast dev server and build tool
- **Pinia 4** — Next-gen state management (Setup Store syntax)
- **Vue Router 5** — Dynamic routing with permission filtering

### Permission System

A complete RBAC (Role-Based Access Control) permission system:

- **Route-level** — Dynamically generated routes based on user roles
- **Button-level** — Control visibility via `v-permission` directive
- **Programmatic** — Check permissions in logic with `usePermission()` composable
- **Component-based** — Wrap elements with `<PermissionButton>` component

### Pro Components

Efficient configuration-driven components:

| Component | Description |
| --- | --- |
| **ProTable** | Advanced table with search form, toolbar, pagination, value types, column filtering, and resizing |
| **ProForm** | Advanced form with 20+ field types, grid layout, validation, and dynamic options |
| **ProModal** | Advanced modal with drag, edge resizing, and fullscreen toggle |

### Theme System

- 6 preset theme colors: Blue (default), Green, Purple, Red, Orange, Cyan
- Light / Dark / Auto modes
- Independent sidebar theming
- [Copy preferences](./theme) to set the project theme and layout defaults
- 100+ CSS design tokens

### Internationalization

- Switch between Simplified Chinese, English, Japanese and Korean at runtime
- Based on vue-i18n, easily extensible

### More Features

- Multi-tab system (KeepAlive caching, context menu, pinned tabs)
- Vertical / Horizontal layout modes
- Mobile responsive design
- Mock data system (powered by faker.js)
- Global keyboard search (`Ctrl+K`)
- Rich text editor (TipTap)
- ECharts integration

## Tech Stack

| Technology | Version | Description |
| --- | --- | --- |
| Vue | 3.5 | Progressive JavaScript framework |
| TypeScript | 6 | Typed JavaScript superset |
| Vite | 8 | Next-gen build tool |
| Pinia | 4 | Vue state management |
| Vue Router | 5 | Official Vue router |
| vue-i18n | 11 | Internationalization plugin |
| antdv-next | 1.8 | Ant Design Vue component library |
| Axios | 1.22 | HTTP client |
| ECharts | 6 | Data visualization |
| TipTap | 3 | Rich text editor |

## Browser Compatibility

Supports all modern browsers. IE is not supported.

| Browser | Version |
| --- | --- |
| Chrome | >= 87 |
| Firefox | >= 78 |
| Safari | >= 14 |
| Edge | >= 88 |

## Demo Accounts

Available only with development mocks and the static demo.

| Username | Password | Description |
| --- | --- | --- |
| `admin` | `123456` | Administrator with full permissions |
| `user` | `123456` | Regular user with limited permissions |
