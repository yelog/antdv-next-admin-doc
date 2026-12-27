# Testing

## Check an application

After installing dependencies, run these checks in the repository or a standalone Starter or Full project. Minimal supports the last three commands.

```bash
npm run test:unit:run
npm run type-check
npm run lint
npm run build
```

Vitest runs `tests/unit/**/*.spec.ts` in Node.js. After generating the order page, run `npm run test:unit:run -- tests/unit/order-generated.spec.ts` to check pagination and filters. The generated test mocks the request layer. [Verify responses and permissions](./backend-adapter) separately against your backend.

## Run the full suite in the original repository

```bash
npm run test:build
npx playwright install --only-shell chromium
npm run test:e2e
```

- `test:build` uses the Node.js test runner to check project creation, page generation, Starter and the production sign-in entry. Run `npm run test:create` for project creation alone.
- Install Chromium before the first Playwright run. Standalone projects omit the repository’s Playwright suite.
- `playwright.config.ts` builds the static demo with strict mocks and starts its preview at `http://127.0.0.1:4177`. Keep this port free. Tests use Playwright’s default parallelism and cover post-login redirects, permissions, the dashboard and tables.

## Investigate a failure

To rerun only the login redirect tests, use the following command.

```bash
npm run test:e2e -- tests/e2e/login-redirect.spec.ts
```

Find the failing test’s `trace.zip` in `node_modules/.cache/antdv-e2e-results/` and open it with `npx playwright show-trace <path>` to inspect requests, page snapshots and assertions. Review traces for sensitive data before sharing.

The [Build workflow](https://github.com/yelog/antdv-next-admin/blob/main/.github/workflows/build.yml) uses Node.js 22 and pnpm 10 in CI.
