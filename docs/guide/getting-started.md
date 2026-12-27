# 快速上手

建议使用 Node.js 22.18+ 或更新的 LTS 版本和 npm。只有从源码创建时才需要 Git。

## 启动一个业务项目 {#npm-create}

在准备存放项目的目录下运行以下命令。npm 会调用独立工具 `create-antdv-next-admin`，无需克隆仓库。如果当前 npm 源还没有这个包，请[从源码创建](#from-source)。

从 `create-antdv-next-admin@0.2.0` 起，Starter 和 Full 提供后端适配器、`doctor` 和 OpenAPI 命令行生成。下面的命令使用这个版本，直接运行 `npm create antdv-next-admin` 也可交互选择模板。

```bash
npm create antdv-next-admin@0.2.0
```

按提示选择目录、模板和功能。默认在当前目录下创建 `my-admin`，模板为 `starter`。目标必须是新目录或空目录。

也可以直接指定目录和模板。将工具选项放在 `--` 后面。

```bash
npm create antdv-next-admin@latest my-admin -- --template starter
```

以上两种方式任选其一。创建后进入项目目录，安装依赖并启动开发服务。

```bash
cd my-admin
npm ci
npm run dev
```

若选择了其他目录，将 `my-admin` 换成实际目录名。启动后打开 [http://localhost:3000](http://localhost:3000)。

开发 Mock 和静态 Demo 都提供演示账号。使用 `admin` / `123456` 检查全部功能，切换到 `user` / `123456` 查看普通用户的工作台。

## 模板与选项

| 模板 | 包含内容 |
| --- | --- |
| `minimal` | Vue、Vue Router、antdv-next 和极简布局，不含鉴权与生成器 |
| `starter`（默认） | 登录、权限、Pro 组件、组织与系统管理、开发用生成器、Mock 和 AI Skill，默认中文 |
| `full` | 完整示例、四语、图表和编辑器。保留 Mock 时可用 `npm run build:demo` |

Starter 可选 `--i18n`（四语）、`--charts`（ECharts 工作台）、`--editors`（TipTap、Milkdown、CodeMirror）。Full 的示例依赖这三项。Starter 和 Full 可加 `--no-mock` 直接接入真实后端，或 `--no-skills` 移除 Agent 入口。

```bash
npm create antdv-next-admin@latest ops -- --template starter --i18n --charts --no-mock
npm create antdv-next-admin@latest -- --help
```

## 从源码创建 {#from-source}

如需使用本地修改或尚未发布的模板，可以用 Git 克隆仓库。原仓库无需安装依赖。运行 `npm run create` 可交互选择，下面的命令会在仓库旁边直接创建 Starter。

```bash
git clone https://github.com/yelog/antdv-next-admin.git
cd antdv-next-admin
npm run create -- ../my-admin --template starter
cd ../my-admin
npm ci
npm run dev
```

## 原仓库的四种运行模式

如需直接运行原仓库，请先在仓库根目录执行 `npm ci`。

| 模式 | 命令 | 数据来源和输出 |
| --- | --- | --- |
| 开发版 `.env.development` | `npm run dev` | 完整示例，默认使用 Vite 开发 Mock |
| Starter `.env.starter` | `npm run dev:starter`、`npm run build:starter` | 本地默认使用开发 Mock，构建使用真实 API，默认同源 `/api`，输出 `dist-starter/` |
| 完整生产版 `.env.production` | `npm run build` | 真实 API，发布前替换 `VITE_API_BASE_URL` 示例地址，输出 `dist/` |
| 静态演示 `.env.demo` | `npm run build:demo` | 浏览器内 Mock，输出 `dist/` |

## 用开发代理连接后端

独立 Starter、Full 和原仓库的 `npm run dev` 使用 `.env.development.local`，原仓库的 `npm run dev:starter` 使用 `.env.starter.local`。填入后端地址并重启。

```dotenv
VITE_USE_MOCK=false
VITE_DEMO_MODE=false
VITE_API_BASE_URL=/api
DEV_API_PROXY_TARGET=http://127.0.0.1:8080
```

请求 `/api/users` 会转发到 `http://127.0.0.1:8080/api/users`。代理保留 `/api` 前缀，所以目标地址只写协议、主机和端口。登录页应不再显示演示账号。所有 `VITE_` 变量都可能进入客户端代码，请勿填写密钥。

## 构建与预览

独立项目运行 `npm run type-check`、`npm run build` 和 `npm run preview`，产物在 `dist/`。在原仓库中，`npm run build:starter` 与 `npm run preview:starter` 对应 `dist-starter/`。原仓库完整版和静态演示共用 `dist/`。

静态预览不启动开发代理或开发 Mock。发布 Starter 时，需要让网关把 `/api` 转发给后端，并将前端路由回退到 `index.html`。

## 用接口样例生成页面

在原仓库或独立 Starter 运行 `npm run dev`，登录后打开 `/examples/generator`。独立 Starter 仅在开发时展示生成器，原仓库的 `dev:starter` 会隐藏此入口。请使用脱敏数据，选中的样例值会写入下载配置和启用的 Mock。

1. 点击「试用订单 OpenAPI」加载 `orders-openapi.json`。选择 `/orders` 查看 `data.records/total`，再切换到 `/returns` 并点「识别字段」，对比根对象的 `rows/total`。也可以粘贴分页响应，或带 GET 200 JSON 示例或简单 schema 的 OpenAPI 3 文档。
2. 确认稳定的顶层主键、起始页、分页参数、筛选后的总数、搜索条件和四语名称。生成器可识别可空或缺失的字段、日期、金额和图片，支持枚举和字典。`customer.name` 等嵌套字段只读，数组默认跳过，也可选择只显示数量。取消字段名前的勾选才能从配置中移除其样例值。
3. 每次识别后默认只读。核对 POST、PUT、DELETE 接口和权限后再选可编辑的顶层字段。回到 `/orders` 重新识别，把配置下载为项目根目录的 `orders.json`。

```bash
npm run generate:page -- orders.json
npm run generate:page -- orders.json --write
```

第一条只预览，第二条创建页面、路由与翻译模块、API 和测试，已有文件不会被覆盖。启用 Mock 时还会创建两个 Mock 文件，重启开发服务即可加载。以 `--no-mock` 初始化的项目只生成前四个文件，需连接真实后端。[页面生成与验收](https://github.com/yelog/antdv-next-admin/blob/main/docs/page-generator.md)

## 直接从 OpenAPI 试生成订单页

在原仓库或新建的 Starter、Full 项目根目录中执行以下命令，无需登录。旧项目不会随初始化工具升级而更新。若缺少 `doctor` 或 `--openapi`，可按上面的步骤用下载的配置生成页面。

```bash
npm run doctor
npm run generate:page -- --openapi src/views/examples/generator/orders-openapi.json --path /orders --name order --dry-run
```

先用 [doctor 检查后端配置](./backend-adapter)，再按 [AI 业务开发流程](./ai-workflows) 核对接口、权限和待写文件。预览不会修改项目。

## 下一步

- 了解 [项目结构](/guide/project-structure) 熟悉代码组织
- 阅读 [路由系统](/guide/routing) 了解页面是如何组织的
- 查看 [权限系统](/guide/permission) 掌握权限控制方案
- 使用 [Pro 组件](/components/pro-table) 快速开发业务页面
