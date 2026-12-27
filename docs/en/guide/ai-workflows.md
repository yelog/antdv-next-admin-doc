# Build pages with an AI agent

[Starter and Full](./getting-started#npm-create) projects created with `create-antdv-next-admin@0.2.0` or later support `--openapi`. The same workflow works in the original checkout. Minimal omits the generator. Choosing `--no-skills` skips the Skill files but keeps the CLI.

## Ask for a preview

Try this prompt with your coding assistant. Supply only sanitized local OpenAPI 3 JSON files. Previews, configuration and mocks may contain sample values.

> Read `.agents/skills/antdv-next-admin/SKILL.md`. Use the project generator to preview a read-only `order` page for GET `/orders` in `src/views/examples/generator/orders-openapi.json`. List the proposed files, primary key, filters, skipped fields and required permissions. Leave the working tree unchanged.

```bash
npm run generate:page -- --openapi src/views/examples/generator/orders-openapi.json --path /orders --name order --dry-run
```

Preview is the default. Confirm that `id` is stable and unique, `page/size` starts at page 1, `status` reaches the API and the total comes from `data.total`. To choose another key, use `--key fieldName`. The list comes from `data.records`, with read-only nested fields such as `customer.name`. Direct OpenAPI generation always produces a read-only page, even for APIs that also support writes.

## Review and create files

If the mapping is correct, replace `--dry-run` with `--write` in the preview command. To edit fields, permissions or translations first, choose the configuration workflow below instead. Use one approach per page.

```bash
npm run --silent generate:page -- --openapi src/views/examples/generator/orders-openapi.json --path /orders --name order --print-config
```

Save the JSON output to a new `order.json`, review the mapping, then run the commands below. Choose only one of `--print-config`, `--dry-run` and `--write` per command.

```bash
npm run generate:page -- order.json --dry-run
npm run generate:page -- order.json --write
npm run test:unit:run -- tests/unit/order-generated.spec.ts
npm run type-check
npm run lint
```

This creates the page, route and translation module, API client and test, plus two mock files in projects that include mocks. If a file already exists, review the differences and edit the existing source directly. Restart the dev server, then open `/system/order` with `system.order.view`. With the bundled mocks, filtering by `paid` should return only `SO-101`.

## Follow up with the agent

> The order request returns HTTP 200 but the table is empty. Run `npm run doctor`, then compare the sanitized response with `loadRows` in `src/api/order.ts`. Check the business code, `data.records`, `data.total` and `system.order.view`. Identify the first mismatch and preserve the permission checks.

- **Existing pages** — Ask the agent to edit search fields in place, preserve `search.formItems` order and check query parameters.
- **Complex forms** — Provide the department and member endpoints and validation rules. Clear invalid member selections when switching departments. Test rapid changes, prefilled values and retries after a failed save.
- **Troubleshooting** — Ask the agent to distinguish missing permissions, invalid mappings and a valid empty list. Request results of checks it actually ran. Generated tests mock the request layer. For `--no-mock` projects, also [verify the real backend](./backend-adapter).

[Agent guide](https://github.com/yelog/antdv-next-admin/blob/main/docs/ai-workflows.md) · [Generator guide](https://github.com/yelog/antdv-next-admin/blob/main/docs/page-generator.md) · [Testing](./testing)
