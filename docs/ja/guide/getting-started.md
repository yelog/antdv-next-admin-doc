# クイックスタート

Node.js 22.13 以上の LTS 版、Git、npm を用意します。ビルドには Vite 8、CI には pnpm 10 を使用します。以下は npm の例です。

## 業務アプリを起動する

```bash
git clone https://github.com/yelog/antdv-next-admin.git
cd antdv-next-admin
npm ci
npm run dev:starter
```

[http://localhost:3000](http://localhost:3000) を開きます。Starter にはログイン、ワークスペース、組織と権限の管理、システム管理、追加した業務モジュールが含まれます。サンプル集と概要ページも見る場合は `npm run dev` で起動してください。

開発用モックと静的デモでは、`admin` / `123456` で全機能を、`user` / `123456` で一般ユーザーのワークスペースを確認できます。

## 4 つのモード

| モード | コマンド | データと出力先 |
| --- | --- | --- |
| 開発版 `.env.development` | `npm run dev` | 全サンプルを含み、既定で Vite の開発用モックを使用 |
| Starter `.env.starter` | `npm run dev:starter`、`npm run build:starter` | 開発時は既定でモックを使用。ビルド後は実 API に接続。既定は同一オリジンの `/api`、出力先は `dist-starter/` |
| 製品版 `.env.production` | `npm run build` | 実 API に接続。公開前に `VITE_API_BASE_URL` のサンプル値を変更。出力先は `dist/` |
| 静的デモ `.env.demo` | `npm run build:demo` | ブラウザ内のモックを使用。出力先は `dist/` |

## 開発用プロキシでバックエンドに接続する

プロジェクト直下に `.env.starter.local` を作成します。全サンプルを含む開発版では `.env.development.local` を使います。転送先をバックエンドのアドレスに合わせて、開発サーバーを再起動します。

```dotenv
VITE_USE_MOCK=false
VITE_DEMO_MODE=false
VITE_API_BASE_URL=/api
DEV_API_PROXY_TARGET=http://127.0.0.1:8080
```

`/api/users` は `http://127.0.0.1:8080/api/users` に転送されます。プロキシは `/api` を保持するため、転送先にはスキーム、ホスト、ポートだけを指定します。ログイン画面からデモアカウントが消えたことを確認してください。`VITE_` 変数はクライアントに公開されるため、秘密情報を入れないでください。

## ビルドとプレビュー

`npm run type-check` で型を検査します。Starter は `npm run build:starter` でビルドし、`npm run preview:starter` で確認します。製品版と静的デモはどちらも `dist/` を使用し、`npm run preview` で最後にビルドした内容を確認できます。

静的プレビューでは開発用プロキシと開発用モックは動作しません。Starter の公開時にはゲートウェイで `/api` をバックエンドに転送し、フロントエンドのルートには `index.html` を返します。

## API サンプルからページを生成

完全版を `npm run dev` で起動し、`/examples/generator` で匿名化したページング応答または OpenAPI 3 JSON を貼り付けます。主キー、4 言語の表示名、ページング、検索項目、権限を確認します。新規解析時は読み取り専用です。書き込み API を確認してから編集を有効にし、設定をプロジェクト直下に保存します。

```bash
npm run generate:page -- asset-alias.json
```

まずプレビューし、`--write` を追加してファイルを作成します。既存ファイルは保持されます。生成したページは Starter でも動作します。入力データがモックに含まれるため、架空のデータを使ってください。 [ページ生成と検証](https://github.com/yelog/antdv-next-admin/blob/main/docs/page-generator.md)

## 次のステップ

- [プロジェクト構造](/guide/project-structure) を理解してコード構成に慣れる
- [ルーティングシステム](/guide/routing) を読んでページがどのように構成されているかを理解する
- [権限システム](/guide/permission) を確認して権限制御方法を習得する
- [Pro コンポーネント](/components/pro-table) を使用してビジネスページを迅速に開発する
