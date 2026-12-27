# 测试体系

## 验证业务项目

原仓库和独立 Starter、Full 项目都可在安装依赖后运行以下检查。Minimal 只提供类型检查、Lint 和构建。

```bash
npm run test:unit:run
npm run type-check
npm run lint
npm run build
```

Vitest 在 Node 环境下执行 `tests/unit/**/*.spec.ts`。生成订单页后，运行 `npm run test:unit:run -- tests/unit/order-generated.spec.ts` 单独验证分页和筛选参数。生成的测试会模拟请求层，接入真实 API 时还需[核对响应和权限](./backend-adapter)。

## 在原仓库运行完整回归

```bash
npm run test:build
npx playwright install --only-shell chromium
npm run test:e2e
```

- `test:build` 用 Node.js 测试初始化工具、页面生成、Starter 和生产登录入口。单独验证初始化工具可运行 `npm run test:create`。
- 首次运行 Playwright 需要安装 Chromium。独立项目不包含原仓库的 Playwright 套件。
- `playwright.config.ts` 自动构建启用严格 Mock 的静态 Demo，在 `http://127.0.0.1:4177` 启动预览，按 Playwright 默认并发执行。请留出这个端口。浏览器测试覆盖登录回跳、权限、工作台和表格操作。

## 排查失败

只重跑登录回跳测试可用以下命令。

```bash
npm run test:e2e -- tests/e2e/login-redirect.spec.ts
```

失败时在 `node_modules/.cache/antdv-e2e-results/` 查找对应的 `trace.zip`，运行 `npx playwright show-trace <文件路径>` 查看请求、页面和断言。检查跟踪记录是否含有敏感数据后再分享。

[Build 工作流](https://github.com/yelog/antdv-next-admin/blob/main/.github/workflows/build.yml) 在 CI 上使用 Node.js 22 和 pnpm 10 运行检查。
