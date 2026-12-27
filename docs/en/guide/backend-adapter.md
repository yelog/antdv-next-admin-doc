# Connect a backend

Use backend adapters and `doctor` in the original repository or in a [Starter or Full project](./getting-started#npm-create) created with `create-antdv-next-admin@0.2.0` or later. Minimal omits authentication.

## 1. Match your API

Compare sanitized login, current-user and user-list responses before choosing `VITE_BACKEND_ADAPTER`.

| Adapter | Expected API |
| --- | --- |
| `default` | Success code `200`, token in `data.token`, roles and permissions as arrays of objects with a `code`. User pagination uses `current/pageSize` and `list/total`. |
| `custom` | Success code `0`, message in `msg`, token in `data.accessToken`, roles and permissions as string arrays. User pagination uses `page/size` and `records/total`. |
| `continew` | ContiNew Admin v4.2.0 through a same-origin gateway. Check the [gateway requirements](#continew) first. |

Adjust `response`, `auth`, `pagination`, `users` and `dict` in `src/adapters/custom.ts`. Map roles and permissions separately in `auth.mapUser`. Grant `system.user.view` only for an explicit upstream permission. Never substitute wildcard access for missing permissions. Generated pages share the response handler for business codes and use the pagination and filter keys in their own generation settings.

This example covers authentication, current-user data, dictionaries and the user list. Before enabling edits, role assignment or other management pages, check the actual endpoints, payloads and permissions.

## 2. Configure the development proxy

Set these values in `.env.development.local` for standalone projects and for `npm run dev` in the original repository. Use `.env.starter.local` for the repository’s `npm run dev:starter`. Restart the server after editing.

```dotenv
VITE_USE_MOCK=false
VITE_DEMO_MODE=false
VITE_API_BASE_URL=/api
DEV_API_PROXY_TARGET=http://127.0.0.1:8080
VITE_BACKEND_ADAPTER=custom
```

The proxy preserves `/api`. Specify just the scheme, host and port in the proxy target. Development mocks and the static demo use the default adapter. Keep secrets out of `VITE_` variables because the browser receives them.

Saved sessions are scoped to the mock setting, adapter name and API base URL. Sign in again after upgrading from a version without these markers. Sign out before changing only the development proxy target.

## 3. Check settings before contacting the service

```bash
npm run doctor
npm run doctor -- --sample docs/examples/custom-responses.json
```

The first command checks local settings. The second reads the bundled sanitized sample for `custom` using the selected adapter. Your JSON file can contain any combination of `login`, `user`, `dict` and `users` at the top level. Each entry holds the entire response body, including the business code. Use synthetic data and fictitious, nonempty tokens.

Run `npm run doctor -- --mode starter` for the repository’s Starter mode or `npm run doctor -- --mode production` for production settings. Configure a production gateway since the development proxy only runs locally.

Offline samples use the configured adapter even while the app uses mocks. Disable mocks before probing the service.

```bash
npm run doctor -- --probe
```

`--probe` sends an anonymous GET to the current-user endpoint at the configured API or upstream proxy target. It bypasses Vite and sends no login data. A 401 or 403 confirms reachability. Sign in through the browser to verify access. If the endpoint returns HTML, check the API prefix and gateway fallback.

## 4. Test with a real account

1. Sign out and open `/organization/user` directly. Sign in with a test account granted `system.user.view`. Confirm you return to the user list.
2. Inspect current-user data, dictionaries, page parameters and filtered totals in the network panel. Try pagination, an empty result, resetting filters and reloading.
3. Read-only accounts should see no write actions. Enforce access on the server as well. Next, [generate an order page with an AI agent](./ai-workflows) and review the API permissions.

## ContiNew v4.2.0 example {#continew}

Switch `VITE_BACKEND_ADAPTER` to `continew` and keep `/api` on the same origin. Follow the [gateway guide](https://github.com/yelog/antdv-next-admin/blob/main/docs/continew.md) for captchas, password encryption, tenant handling and cookie-based refresh. The example exposes a read-only user list. Preview a notice page below and check the mapping for `system.notice.view` before writing files.

Provide your own gateway and any required captcha UI. Read-only mappings include `system:user:list` → `system.user.view` and `system:notice:list` → `system.notice.view`. After switching adapters, check the ContiNew sample offline.

```bash
npm run doctor -- --sample docs/examples/continew-check.json
npm run generate:page -- --openapi docs/examples/continew-notices.json --path /system/notice --name notice --dry-run
```

[Integration source guide](https://github.com/yelog/antdv-next-admin/blob/main/docs/integration.md) · [Testing](./testing)
