# 接入真实后端

在 `create-antdv-next-admin@0.2.0` 或更高版本[创建的 Starter、Full](./getting-started#npm-create) 和原仓库中，使用后端适配器和 `doctor` 检查真实接口。Minimal 不含鉴权模块。

## 1. 选择接口格式

对照脱敏的登录响应、当前用户和用户列表，选择 `VITE_BACKEND_ADAPTER`。

| 适配器 | 何时使用 |
| --- | --- |
| `default` | 成功码为 `200`，令牌在 `data.token`，角色与权限是带 `code` 的对象数组。用户分页使用 `current/pageSize` 和 `list/total`。 |
| `custom` | 成功码为 `0`，消息字段为 `msg`，令牌在 `data.accessToken`，角色与权限是字符串数组。用户分页使用 `page/size` 和 `records/total`。 |
| `continew` | 通过同源网关接入 ContiNew Admin v4.2.0。先检查[网关要求](#continew)。 |

在 `src/adapters/custom.ts` 修改 `response`、`auth`、`pagination`、`users` 和 `dict`。用 `auth.mapUser` 分别转换角色和权限。仅将后端明确授予的用户查看权限映射为 `system.user.view`，不要给缺失的权限补通配符。生成页通过共享请求层处理业务成功码，分页键与筛选参数按各自的生成配置读取。

此配置只定义登录、当前用户、字典和用户分页的适配方式。接入用户编辑、角色分配或其他管理页面前，请逐项核对真实的写入路径、字段和权限。

## 2. 配置开发代理

以 `custom` 为例，独立项目和原仓库的 `npm run dev` 使用 `.env.development.local`。原仓库的 `npm run dev:starter` 使用 `.env.starter.local`。修改后重启开发服务。

```dotenv
VITE_USE_MOCK=false
VITE_DEMO_MODE=false
VITE_API_BASE_URL=/api
DEV_API_PROXY_TARGET=http://127.0.0.1:8080
VITE_BACKEND_ADAPTER=custom
```

代理保留 `/api`，目标地址只写协议、主机和端口。开发 Mock 和静态 Demo 使用默认适配器。`VITE_` 变量会进入浏览器，请勿填写密钥。

登录缓存按 Mock 开关、适配器名称和 API 基地址区分。旧版缓存没有这些标记，升级后需要重新登录。只切换开发代理目标时，请先退出旧账号。

## 3. 先离线检查，再连接服务

```bash
npm run doctor
npm run doctor -- --sample docs/examples/custom-responses.json
```

第一条检查当前配置。第二条用所选适配器验证内置的 `custom` 脱敏样例。自己的 JSON 文件可包含 `login`、`user`、`dict`、`users` 中的一项或多项。每项都是含业务码的完整响应体。请使用虚构的非空令牌和测试数据。

在原仓库用 `npm run doctor -- --mode starter` 检查 Starter 模式，用 `npm run doctor -- --mode production` 检查生产配置。开发代理不会随构建产物发布，生产环境需配置网关。

离线样本检查使用配置的适配器，即使应用仍在使用 Mock。只有关闭 Mock 后才能执行在线检查。

```bash
npm run doctor -- --probe
```

`--probe` 直接向配置的 API 或代理目标发起匿名 GET，请求当前用户接口。它不经过 Vite，也不提交登录信息。返回 401 或 403 说明服务可达，仍需在浏览器登录验证。若收到 HTML，请检查接口前缀和网关回退规则。

## 4. 验收真实账号

1. 退出当前账号，直接打开 `/organization/user`。使用有 `system.user.view` 的测试账号登录，确认回到用户列表。
2. 在网络面板核对当前用户、字典、分页参数和筛选后的总数。检查翻页、无结果、清空筛选和刷新。
3. 只读账号应看不到写入入口。服务端仍需独立授权。接下来可[用 AI 生成订单页](./ai-workflows)，按实际接口复核权限。

## ContiNew v4.2.0 示例 {#continew}

将 `VITE_BACKEND_ADAPTER` 改为 `continew`，保留同源 `/api`。按[网关对接说明](https://github.com/yelog/antdv-next-admin/blob/main/docs/continew.md)处理验证码、密码加密、租户和 Cookie 刷新。适配示例提供只读用户列表。可用以下命令预览公告列表，核对 `system.notice.view` 的授权映射后再写入。

网关与验证码交互需自行提供。内置只读映射为 `system:user:list` → `system.user.view` 和 `system:notice:list` → `system.notice.view`。切换适配器后可先离线验证 ContiNew 样本。

```bash
npm run doctor -- --sample docs/examples/continew-check.json
npm run generate:page -- --openapi docs/examples/continew-notices.json --path /system/notice --name notice --dry-run
```

[接入指南源码](https://github.com/yelog/antdv-next-admin/blob/main/docs/integration.md) · [测试与排查](./testing)
