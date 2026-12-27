# クイックスタート

Node.js 22.18 以上の LTS 版と npm を用意します。Git はリポジトリをクローンする場合にのみ必要です。

## 業務アプリを起動する {#npm-create}

プロジェクトを置く親ディレクトリで以下のコマンドを実行します。npm が単体のツール `create-antdv-next-admin` を呼び出すため、リポジトリのクローンは不要です。利用中のレジストリにパッケージがまだない場合は、[ソースから作成](#from-source)してください。

`create-antdv-next-admin@0.2.0` 以降、Starter・Full でバックエンド用アダプター、`doctor`、OpenAPI CLI を利用できます。以下のコマンドはこのバージョンを指定します。`npm create antdv-next-admin` でも対話形式でテンプレートを選べます。

```bash
npm create antdv-next-admin@0.2.0
```

画面の案内に従ってディレクトリ、テンプレート、機能を選びます。既定では現在のディレクトリに `my-admin` を作り、`starter` を使用します。新規または空のディレクトリを指定してください。

ディレクトリとテンプレートを直接指定する場合は、`--` の後にツールのオプションを渡します。以下の例では `--i18n` で言語の切り替えを有効にしています。

```bash
npm create antdv-next-admin@latest my-admin -- --template starter --i18n
```

どちらかの方法で作成したら、プロジェクトに移動して依存関係をインストールし、開発サーバーを起動します。

```bash
cd my-admin
npm ci
npm run dev
```

別の名前を指定した場合は `my-admin` をその名前に置き換えてください。起動後に [http://localhost:3000](http://localhost:3000) を開きます。

開発用モックと静的デモでは、`admin` / `123456` で全機能を、`user` / `123456` で一般ユーザーのワークスペースを確認できます。

## テンプレートとオプション

| テンプレート | 内容 |
| --- | --- |
| `minimal` | Vue、Vue Router、antdv-next と最小限のレイアウト。認証と生成機能は含みません |
| `starter`（既定） | ログイン、権限、Pro コンポーネント、組織・システム管理、開発時のみの生成画面、モック、AI Skill。既定の表示は中国語です |
| `full` | 全サンプル、4 言語、グラフ、エディター。モックを残すと `npm run build:demo` も利用できます |

Starter では `--i18n`（4 言語）、`--charts`（ECharts のダッシュボード）、`--editors`（TipTap、Milkdown、CodeMirror）を追加できます。Full のサンプルにはこの 3 つが必要です。両テンプレートで `--no-mock` を付けると実 API を使用し、`--no-skills` でエージェント用ガイドを省けます。

```bash
npm create antdv-next-admin@latest ops -- --template starter --i18n --charts --no-mock
npm create antdv-next-admin@latest -- --help
```

## ソースから作成 {#from-source}

ローカルの変更や未公開のテンプレートを使う場合は、Git でリポジトリをクローンします。元のリポジトリに依存関係をインストールする必要はありません。`npm run create` で対話形式の設定を開始できます。以下の例ではリポジトリと同じ階層に Starter を作成します。

```bash
git clone https://github.com/yelog/antdv-next-admin.git
cd antdv-next-admin
npm run create -- ../my-admin --template starter --i18n
cd ../my-admin
npm ci
npm run dev
```

## 元のリポジトリの 4 つのモード

元のリポジトリを直接実行する場合は、最初にリポジトリ直下で `npm ci` を実行します。

| モード | コマンド | データと出力先 |
| --- | --- | --- |
| 開発版 `.env.development` | `npm run dev` | 全サンプルを含み、既定で Vite の開発用モックを使用 |
| Starter `.env.starter` | `npm run dev:starter`、`npm run build:starter` | 開発時は既定でモックを使用。ビルド後は実 API に接続。既定は同一オリジンの `/api`、出力先は `dist-starter/` |
| 製品版 `.env.production` | `npm run build` | 実 API に接続。公開前に `VITE_API_BASE_URL` のサンプル値を変更。出力先は `dist/` |
| 静的デモ `.env.demo` | `npm run build:demo` | ブラウザ内のモックを使用。出力先は `dist/` |

## 開発用プロキシでバックエンドに接続する

独立した Starter、Full、および元のリポジトリの `npm run dev` では `.env.development.local` を使用します。元の `npm run dev:starter` では `.env.starter.local` に設定し、開発サーバーを再起動します。

```dotenv
VITE_USE_MOCK=false
VITE_DEMO_MODE=false
VITE_API_BASE_URL=/api
DEV_API_PROXY_TARGET=http://127.0.0.1:8080
```

`/api/users` は `http://127.0.0.1:8080/api/users` に転送されます。プロキシは `/api` を保持するため、転送先にはスキーム、ホスト、ポートだけを指定します。ログイン画面からデモアカウントが消えたことを確認してください。`VITE_` 変数はクライアントに公開されるため、秘密情報を入れないでください。

## ビルドとプレビュー

独立したプロジェクトでは `npm run type-check`、`npm run build`、`npm run preview` を実行します。出力先は `dist/` です。元のリポジトリでは `npm run build:starter` と `npm run preview:starter` が `dist-starter/` を使用します。完全版と静的デモは `dist/` を共有します。

静的プレビューでは開発用プロキシと開発用モックは動作しません。Starter の公開時にはゲートウェイで `/api` をバックエンドに転送し、フロントエンドのルートには `index.html` を返します。

## API サンプルからページを生成

リポジトリまたは単独の Starter プロジェクトで `npm run dev` を実行し、ログイン後に `/examples/generator` を開きます。単独の Starter では開発時のみ利用できます。リポジトリの `dev:starter` モードでは表示されません。選択した値は設定ファイルと生成するモックに含まれるため、匿名化したデータを使ってください。

1. 「注文の OpenAPI を試す」で `orders-openapi.json` を読み込みます。`/orders` では `data` 内に `records` と `total` があります。`/returns` に切り替えて「項目を検出」を押すと、ルート直下の `rows` と `total` を確認できます。ページ分割された応答や、GET の 200 応答に JSON の例または単純なスキーマを含む OpenAPI 3 文書も貼り付けられます。
2. 変更されない最上位の主キー、開始ページ、検索・ページングのパラメーター、絞り込み後の総件数、4 言語の表示名を確認します。省略可能な項目、`null` を許す項目、日付、金額、画像を識別し、列挙値や辞書も指定できます。`customer.name` などの入れ子の項目は読み取り専用で、配列は既定で除外されますが、件数だけ表示することもできます。項目名のチェックを外すと設定からサンプル値も削除されます。
3. 検出のたびに読み取り専用に戻ります。POST、PUT、DELETE と権限を確認してから、編集する最上位の項目を選びます。`/orders` に戻って再検出し、設定をプロジェクト直下に `orders.json` として保存します。

```bash
npm run generate:page -- orders.json
npm run generate:page -- orders.json --write
```

最初のコマンドで内容を確認し、次のコマンドでページ、ルートと翻訳のモジュール、API、テストを作成します。既存ファイルは上書きしません。モックを有効にした場合は、追加の 2 ファイルを読み込むため開発サーバーを再起動します。`--no-mock` で作成したプロジェクトでは 4 ファイルだけを生成し、実際のバックエンドに接続します。[ページ生成と検証](https://github.com/yelog/antdv-next-admin/blob/main/docs/page-generator.md)

## OpenAPI から注文ページをプレビュー

元のリポジトリ、または新規 Starter・Full プロジェクトのルートで実行します。ログインは不要です。初期化ツールを更新しても既存プロジェクトは変わりません。`doctor` や `--openapi` がない場合は、上記の手順でダウンロードした設定を使用できます。

```bash
npm run doctor
npm run generate:page -- --openapi src/views/examples/generator/orders-openapi.json --path /orders --name order --dry-run
```

[doctor で接続設定を確認](./backend-adapter)し、[AI を使う開発手順](./ai-workflows)に沿って API、権限、作成するファイルを確認します。プレビューでファイルは変更されません。

## 次のステップ

- [プロジェクト構造](/guide/project-structure) を理解してコード構成に慣れる
- [ルーティングシステム](/guide/routing) を読んでページがどのように構成されているかを理解する
- [権限システム](/guide/permission) を確認して権限制御方法を習得する
- [Pro コンポーネント](/components/pro-table) を使用してビジネスページを迅速に開発する
