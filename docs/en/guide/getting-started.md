# Quick Start

Use Node.js 22.18+ or a newer LTS release and npm. You only need Git to clone the source repository.

## Start a business application {#npm-create}

Run this command in the parent directory for your new project. npm runs the standalone `create-antdv-next-admin` tool without cloning the repository. If your registry does not yet have the package, [create the project from source](#from-source).

Starting with `create-antdv-next-admin@0.2.0`, Starter and Full include backend adapters, `doctor` and the OpenAPI CLI. The command below pins this version. You can also run `npm create antdv-next-admin` to choose a template interactively.

```bash
npm create antdv-next-admin@0.2.0
```

Choose a directory, template and features when prompted. The defaults create a `starter` project in `./my-admin`. The target directory must be new or empty.

Alternatively, specify the directory and template in one command. Put the tool options after `--`. This example enables language switching with `--i18n`.

```bash
npm create antdv-next-admin@latest my-admin -- --template starter --i18n
```

After either command, install the dependencies in the new project and start the development server.

```bash
cd my-admin
npm ci
npm run dev
```

Replace `my-admin` with your chosen directory name. Open [http://localhost:3000](http://localhost:3000) when the server starts.

Development mocks and the static demo provide two accounts. Use `admin` / `123456` to try all features and `user` / `123456` to see a regular user's workspace.

## Templates and options

| Template | Included |
| --- | --- |
| `minimal` | Vue, Vue Router, antdv-next and a basic layout without authentication or a generator |
| `starter` (default) | Sign-in, permission checks, Pro components, system and organization management, a development-only generator, local mocks and an AI Skill. The default UI is Chinese |
| `full` | All examples, four languages, charts and editors. Keep mocks to use `npm run build:demo` |

Starter accepts `--i18n` (four languages), `--charts` (ECharts workspace) and `--editors` (TipTap, Milkdown and CodeMirror). Full requires all three for its examples. Both support `--no-mock` to connect to your backend and `--no-skills` to omit the agent guides.

```bash
npm create antdv-next-admin@latest ops -- --template starter --i18n --charts --no-mock
npm create antdv-next-admin@latest -- --help
```

## Create from source {#from-source}

To use local changes or unreleased templates, clone the repository with Git. You can skip installing dependencies in the checkout. Run `npm run create` for interactive setup or use these commands to create a Starter project next to the repository.

```bash
git clone https://github.com/yelog/antdv-next-admin.git
cd antdv-next-admin
npm run create -- ../my-admin --template starter --i18n
cd ../my-admin
npm ci
npm run dev
```

## Four modes in the source repository

To run the source repository itself, first run `npm ci` in the repository root.

| Mode | Commands | Data and output |
| --- | --- | --- |
| Development `.env.development` | `npm run dev` | All examples, served with Vite mock APIs by default |
| Starter `.env.starter` | `npm run dev:starter`, `npm run build:starter` | Development mocks locally, real APIs in builds. Defaults to same-origin `/api` and outputs `dist-starter/` |
| Full production `.env.production` | `npm run build` | Real APIs. Replace the sample `VITE_API_BASE_URL` before deployment. Outputs `dist/` |
| Static demo `.env.demo` | `npm run build:demo` | In-browser mocks. Outputs `dist/` |

## Connect a backend through the development proxy

Use `.env.development.local` for standalone Starter, Full and the original `npm run dev` command. Use `.env.starter.local` for `npm run dev:starter` in the original checkout. Set your backend address and restart the dev server.

```dotenv
VITE_USE_MOCK=false
VITE_DEMO_MODE=false
VITE_API_BASE_URL=/api
DEV_API_PROXY_TARGET=http://127.0.0.1:8080
```

Vite forwards `/api/users` to `http://127.0.0.1:8080/api/users`. The proxy preserves `/api`, so the target should contain only the scheme, host and port. The sign-in page should no longer show demo accounts. Keep secrets out of `VITE_` variables because they can reach the client.

## Build and preview

In a new project, run `npm run type-check`, `npm run build` and `npm run preview`. The output directory is `dist/`. In the original checkout, `npm run build:starter` and `npm run preview:starter` use `dist-starter/`. The full app and static demo share `dist/`.

Static previews run without the development proxy or dev mock server. When deploying Starter, route `/api` to the backend and use `index.html` as the fallback for frontend routes.

## Generate a page from a sample response

Run `npm run dev` in the repository or a standalone Starter project. Sign in and open `/examples/generator`. Standalone Starter exposes this page only during development. The repository’s `dev:starter` mode hides it. Use sanitized data because the download and any generated mocks include the selected sample values.

1. Choose **Try orders OpenAPI** to load `orders-openapi.json`. Inspect `records` and `total` under `data` for `/orders`. Switch to `/returns` and click **Detect fields** to see `rows` and `total` at the root. You can also paste a paginated response or an OpenAPI 3 document with a JSON example or simple schema for a GET 200 response.
2. Check the stable top-level key, page numbering, query parameters, filtered total and translations. Review nullable and optional fields, dates, amounts and images. You can set enums and dictionaries. Nested fields such as `customer.name` are read-only. Arrays are skipped by default. You can opt to display their lengths. Uncheck a field name to remove its sample values from the download.
3. Each new detection starts in read-only mode. Confirm POST, PUT, DELETE and their permissions before selecting editable top-level fields. Select `/orders` again, detect fields and save the configuration as `orders.json` in the project root.

```bash
npm run generate:page -- orders.json
npm run generate:page -- orders.json --write
```

The first command previews the files. The second creates a page, a route and translation module, an API client and a test. Existing files are preserved. With mocks enabled, restart the dev server to load the two additional mock files. Projects created with `--no-mock` generate only the first four files and require a backend. [Generation and testing guide](https://github.com/yelog/antdv-next-admin/blob/main/docs/page-generator.md)

## Preview an order page from OpenAPI

Run these commands at the root of the original repository or your new Starter or Full project. No sign-in is required. Upgrading the initializer leaves existing projects unchanged. If a project lacks `doctor` or `--openapi`, use the downloaded configuration described above.

```bash
npm run doctor
npm run generate:page -- --openapi src/views/examples/generator/orders-openapi.json --path /orders --name order --dry-run
```

[Check backend settings with doctor](./backend-adapter), then [review mappings, permissions and files with an AI agent](./ai-workflows). The preview leaves the project unchanged.

## Next Steps

- Read [Project Structure](/en/guide/project-structure) to understand code organization
- Learn about the [Routing System](/en/guide/routing) to see how pages are organized
- Check the [Permission System](/en/guide/permission) for access control
- Use [Pro Components](/en/components/pro-table) to quickly build business pages
