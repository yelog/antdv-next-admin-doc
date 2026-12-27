# 用 AI 开发业务页

从 `create-antdv-next-admin@0.2.0` 起，[Starter 和 Full](./getting-started#npm-create) 支持用 `--openapi` 生成页面。原仓库也支持这一流程。Minimal 不含生成器。选择 `--no-skills` 会省略 Skill 文件，仍可手动执行 CLI。

## 让 Agent 先预览

将下面的任务交给编程助手。只使用脱敏的本地 OpenAPI 3 JSON，预览、配置和 Mock 都可能包含样例值。

> 请读取 `.agents/skills/antdv-next-admin/SKILL.md`，用项目的生成器从 `src/views/examples/generator/orders-openapi.json` 的 GET `/orders` 预览只读订单页 `order`。列出待创建文件、主键、筛选参数、跳过的字段及所需权限。先不要写入文件。

```bash
npm run generate:page -- --openapi src/views/examples/generator/orders-openapi.json --path /orders --name order --dry-run
```

省略 `--dry-run` 也只预览。检查 `id` 是否稳定唯一、`page/size` 是否从第 1 页开始、`status` 是否传给接口、总数是否来自 `data.total`。如需调整主键，加 `--key 字段名`。列表来自 `data.records`，嵌套的 `customer.name` 只读。即使文件里有写接口，直接从 OpenAPI 生成的页面仍只读。

## 校对并创建

如果映射正确，将预览命令中的 `--dry-run` 换成 `--write` 即可。需要调整字段、权限或四语名称时，改走配置文件流程。两种方式只选一种。

```bash
npm run --silent generate:page -- --openapi src/views/examples/generator/orders-openapi.json --path /orders --name order --print-config
```

将输出的 JSON 保存为新的 `order.json`，核对并修改后执行以下命令。`--print-config`、`--dry-run` 与 `--write` 互斥。

```bash
npm run generate:page -- order.json --dry-run
npm run generate:page -- order.json --write
npm run test:unit:run -- tests/unit/order-generated.spec.ts
npm run type-check
npm run lint
```

写入会创建页面、路由与翻译模块、API 和测试。保留 Mock 的项目还会创建两个 Mock 文件。遇到已有文件时，检查差异，直接修改原有源码。重启开发服务，用具备 `system.order.view` 的账号打开 `/system/order`。使用内置 Mock 时，筛选 `paid` 后应只出现 `SO-101`。

## 继续修改和验收

> 订单列表返回 HTTP 200 却没有数据。先运行 `npm run doctor`，对照脱敏响应和 `src/api/order.ts` 的 `loadRows`，检查业务成功码、`data.records`、`data.total` 和 `system.order.view`。说明第一个不匹配的环节，保持原有权限检查。

- **已有页面**　让 Agent 在原表单中调整搜索项，沿用 `search.formItems` 顺序并核对请求参数，保留手写逻辑。
- **复杂表单**　给出部门和成员的接口及校验规则。切换部门后清空不再适用的成员，验收快速切换、回填和保存失败后重试。
- **定位问题**　要求 Agent 区分权限不足、接口映射错误和正常的空列表，提供实际运行过的测试结果。生成的单测模拟请求层，使用 `--no-mock` 时请另做[真实后端验收](./backend-adapter)。

[Agent 指南](https://github.com/yelog/antdv-next-admin/blob/main/docs/ai-workflows.md) · [生成器用法](https://github.com/yelog/antdv-next-admin/blob/main/docs/page-generator.md) · [测试体系](./testing)
