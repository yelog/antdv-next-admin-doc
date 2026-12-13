# 快速上手

建议使用 Node.js 22.13+ 或更新的 LTS 版本、Git 和 npm。项目用 Vite 8 构建，CI 使用 pnpm 10。下面以 npm 为例。

## 启动一个业务项目

```bash
git clone https://github.com/yelog/antdv-next-admin.git
cd antdv-next-admin
npm ci
npm run dev:starter
```

访问 [http://localhost:3000](http://localhost:3000)。Starter 保留登录、工作台、组织权限、系统管理和新增的业务模块，去掉示例中心与关于页。需要浏览全部示例时改用 `npm run dev`。

开发 Mock 和静态 Demo 都提供演示账号。使用 `admin` / `123456` 检查全部功能，切换到 `user` / `123456` 查看普通用户的工作台。

## 四种运行模式

| 模式 | 命令 | 数据来源和输出 |
| --- | --- | --- |
| 开发版 `.env.development` | `npm run dev` | 完整示例，默认使用 Vite 开发 Mock |
| Starter `.env.starter` | `npm run dev:starter`、`npm run build:starter` | 本地默认使用开发 Mock，构建使用真实 API，默认同源 `/api`，输出 `dist-starter/` |
| 完整生产版 `.env.production` | `npm run build` | 真实 API，发布前替换 `VITE_API_BASE_URL` 示例地址，输出 `dist/` |
| 静态演示 `.env.demo` | `npm run build:demo` | 浏览器内 Mock，输出 `dist/` |

## 用开发代理连接后端

在项目根目录新建 `.env.starter.local`。完整开发版使用 `.env.development.local`。将目标地址换成本地后端地址，然后重启开发服务。

```dotenv
VITE_USE_MOCK=false
VITE_DEMO_MODE=false
VITE_API_BASE_URL=/api
DEV_API_PROXY_TARGET=http://127.0.0.1:8080
```

请求 `/api/users` 会转发到 `http://127.0.0.1:8080/api/users`。代理保留 `/api` 前缀，所以目标地址只写协议、主机和端口。登录页应不再显示演示账号。所有 `VITE_` 变量都可能进入客户端代码，请勿填写密钥。

## 构建与预览

运行 `npm run type-check` 做类型检查。Starter 使用 `npm run build:starter` 构建，再用 `npm run preview:starter` 预览。完整版本和静态 Demo 使用 `npm run preview`，两者共用 `dist/`，请核对最后一次构建命令。

静态预览不启动开发代理或开发 Mock。发布 Starter 时，需要让网关把 `/api` 转发给后端，并将前端路由回退到 `index.html`。

## 用接口样例生成页面

用 `npm run dev` 启动完整版本，在 `/examples/generator` 粘贴脱敏分页响应或 OpenAPI 3 JSON。选择主键并核对四语标题、分页、筛选和权限。识别新样例时默认只读，确认写入接口后再启用增删改。下载配置，放在项目根目录。

```bash
npm run generate:page -- asset-alias.json
```

命令默认只预览。确认内容后追加 `--write` 创建源码，已有文件会保留。生成的页面可用于 Starter。输入数据会写入 Mock，请先脱敏。 [页面生成与验收](https://github.com/yelog/antdv-next-admin/blob/main/docs/page-generator.md)

## 下一步

- 了解 [项目结构](/guide/project-structure) 熟悉代码组织
- 阅读 [路由系统](/guide/routing) 了解页面是如何组织的
- 查看 [权限系统](/guide/permission) 掌握权限控制方案
- 使用 [Pro 组件](/components/pro-table) 快速开发业务页面
