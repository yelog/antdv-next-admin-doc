# Quick Start

Use Node.js 22.13+ or a newer LTS release, Git and npm. Vite 8 builds the app. CI uses pnpm 10. The commands below use npm.

## Start a business application

```bash
git clone https://github.com/yelog/antdv-next-admin.git
cd antdv-next-admin
npm ci
npm run dev:starter
```

Open [http://localhost:3000](http://localhost:3000). Starter includes sign-in, the workspace, organization and system management, and your own modules. It excludes Examples and About. Run `npm run dev` to explore the full example set.

Development mocks and the static demo provide two accounts. Use `admin` / `123456` to try all features and `user` / `123456` to see a regular user's workspace.

## Four modes

| Mode | Commands | Data and output |
| --- | --- | --- |
| Development `.env.development` | `npm run dev` | All examples, served with Vite mock APIs by default |
| Starter `.env.starter` | `npm run dev:starter`, `npm run build:starter` | Development mocks locally, real APIs in builds. Defaults to same-origin `/api` and outputs `dist-starter/` |
| Full production `.env.production` | `npm run build` | Real APIs. Replace the sample `VITE_API_BASE_URL` before deployment. Outputs `dist/` |
| Static demo `.env.demo` | `npm run build:demo` | In-browser mocks. Outputs `dist/` |

## Connect a backend through the development proxy

Create `.env.starter.local` at the project root. Use `.env.development.local` for the full development app. Set the target to your backend and restart the dev server.

```dotenv
VITE_USE_MOCK=false
VITE_DEMO_MODE=false
VITE_API_BASE_URL=/api
DEV_API_PROXY_TARGET=http://127.0.0.1:8080
```

Vite forwards `/api/users` to `http://127.0.0.1:8080/api/users`. The proxy preserves `/api`, so the target should contain only the scheme, host and port. The sign-in page should no longer show demo accounts. Keep secrets out of `VITE_` variables because they can reach the client.

## Build and preview

Run `npm run type-check` to check types. For Starter, run `npm run build:starter` and then `npm run preview:starter`. The full build and the static demo both use `npm run preview` and write to `dist/`. Check which build ran last.

Static previews run without the development proxy or dev mock server. When deploying Starter, route `/api` to the backend and use `index.html` as the fallback for frontend routes.

## Generate a page from a sample response

Run `npm run dev` and open `/examples/generator` in the full version. Paste a sanitized paginated response or OpenAPI 3 JSON. Review the key, translations, pagination, filters and permissions. Newly parsed samples are read-only until you confirm the write endpoints. Download the contract to the project root.

```bash
npm run generate:page -- asset-alias.json
```

Preview first, then append `--write` to create files. Existing files are preserved. The generated page works in Starter. Use synthetic data because the rows become mock fixtures. [Generation and testing guide](https://github.com/yelog/antdv-next-admin/blob/main/docs/page-generator.md)

## Next Steps

- Read [Project Structure](/en/guide/project-structure) to understand code organization
- Learn about the [Routing System](/en/guide/routing) to see how pages are organized
- Check the [Permission System](/en/guide/permission) for access control
- Use [Pro Components](/en/components/pro-table) to quickly build business pages
