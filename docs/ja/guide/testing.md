# テスト

## 業務プロジェクトの確認

依存関係をインストールした後、元のリポジトリまたは独立した Starter・Full プロジェクトで実行します。Minimal では最後の 3 つのコマンドを使えます。

```bash
npm run test:unit:run
npm run type-check
npm run lint
npm run build
```

Vitest は Node.js 上で `tests/unit/**/*.spec.ts` を実行します。注文ページを生成した後は、`npm run test:unit:run -- tests/unit/order-generated.spec.ts` でページングと検索条件を個別に検証できます。生成されたテストではリクエスト層をモックするため、[実 API の応答と権限](./backend-adapter)も確認してください。

## 元のリポジトリでの回帰テスト

```bash
npm run test:build
npx playwright install --only-shell chromium
npm run test:e2e
```

- `test:build` は Node.js で初期化ツール、ページ生成、Starter、本番用ログイン画面のビルドを検証します。初期化ツールだけを確認する場合は `npm run test:create` を使います。
- 初回は Playwright 用の Chromium をインストールします。独立プロジェクトにはリポジトリの Playwright テストは含まれません。
- `playwright.config.ts` は厳密なモックを有効にして静的デモをビルドし、`http://127.0.0.1:4177` でプレビューを起動します。ポートを空けておいてください。Playwright の既定の並列数で、ログイン後の遷移、権限、ダッシュボード、テーブル操作を確認します。

## 失敗時の調査

ログイン後の遷移だけを再検証する場合は、次のコマンドを使います。

```bash
npm run test:e2e -- tests/e2e/login-redirect.spec.ts
```

失敗したテストの `trace.zip` を `node_modules/.cache/antdv-e2e-results/` で探し、`npx playwright show-trace <パス>` で開くと、リクエスト、画面、アサーションを確認できます。共有前に機密情報が含まれていないか確認してください。

CI の [Build ワークフロー](https://github.com/yelog/antdv-next-admin/blob/main/.github/workflows/build.yml) は Node.js 22 と pnpm 10 を使用します。
