# 実 API との接続

`create-antdv-next-admin@0.2.0` 以降で[作成した Starter・Full](./getting-started#npm-create) と元のリポジトリでは、バックエンド用アダプターと `doctor` で接続を確認できます。Minimal に認証機能はありません。

## 1. API の形式を確認する

ログイン、現在のユーザー、ユーザー一覧の応答から個人情報を除き、`VITE_BACKEND_ADAPTER` の設定を選びます。

| アダプター | 想定する API |
| --- | --- |
| `default` | 成功コードは `200`、トークンは `data.token`、ロールと権限は `code` を持つオブジェクトの配列。ユーザー一覧には `current/pageSize` と `list/total` を使います。 |
| `custom` | 成功コードは `0`、メッセージは `msg`、トークンは `data.accessToken`、ロールと権限は文字列配列。ユーザー一覧には `page/size` と `records/total` を使います。 |
| `continew` | 同一オリジンのゲートウェイ経由で ContiNew Admin v4.2.0 に接続します。[ゲートウェイの要件](#continew)を先に確認してください。 |

`src/adapters/custom.ts` で `response`、`auth`、`pagination`、`users`、`dict` を調整します。`auth.mapUser` でロールと権限を個別に変換し、サーバーが明示的に付与したユーザー閲覧権限だけを `system.user.view` に対応させます。権限が欠けている場合はワイルドカードを補わないでください。生成した画面は共通のリクエスト層で成功コードを処理し、ページングと検索のキーには各画面の設定を使います。

この例の対象は認証、現在のユーザー、辞書、ユーザー一覧です。編集、ロール割り当て、その他の管理画面を有効にする前に、各 API のパス、送信内容、権限を確認してください。

## 2. 開発用プロキシを設定する

以下は `custom` の例です。独立プロジェクトと元のリポジトリの `npm run dev` では `.env.development.local`、元のリポジトリの `npm run dev:starter` では `.env.starter.local` を編集し、開発サーバーを再起動します。

```dotenv
VITE_USE_MOCK=false
VITE_DEMO_MODE=false
VITE_API_BASE_URL=/api
DEV_API_PROXY_TARGET=http://127.0.0.1:8080
VITE_BACKEND_ADAPTER=custom
```

プロキシは `/api` を保持するので、転送先にはプロトコル、ホスト、ポートだけを指定します。開発用モックと静的デモは既定のアダプターを使います。`VITE_` 変数はブラウザーに渡るので、秘密情報を書き込まないでください。

ログイン情報は Mock の有無、アダプター名、API のベース URL ごとに区別されます。旧版から更新した場合は再ログインしてください。開発プロキシの転送先だけを変更する場合は、先にログアウトしてください。

## 3. 接続前にローカルで検証する

```bash
npm run doctor
npm run doctor -- --sample docs/examples/custom-responses.json
```

最初のコマンドで設定を確認し、次のコマンドで選択したアダプターを使って付属の `custom` サンプルを検証します。独自の JSON ではルートに `login`、`user`、`dict`、`users` のいずれかを 1 つ以上含め、値には成功コードを含む応答全体を設定します。空でない架空のトークンとテストデータを使ってください。

元のリポジトリの Starter モードには `npm run doctor -- --mode starter`、本番設定には `npm run doctor -- --mode production` を使います。開発用プロキシはビルドに含まれないため、本番ではゲートウェイを設定してください。

オフライン検証ではモックの使用中でも指定したアダプターが使われます。接続確認の前にモックを無効にしてください。

```bash
npm run doctor -- --probe
```

`--probe` は Vite を経由せず、設定した API またはプロキシの転送先に匿名で GET リクエストを送り、現在のユーザーのエンドポイントを確認します。ログイン情報は送りません。401 または 403 はサーバーに到達できたことを示します。ブラウザーでログインして権限を検証してください。HTML が返る場合は API の接頭辞とゲートウェイのフォールバック設定を確認します。

## 4. テストアカウントで動作確認する

1. ログアウトして `/organization/user` を直接開きます。`system.user.view` を持つアカウントでログインし、ユーザー一覧に戻ることを確認します。
2. ネットワークパネルで現在のユーザー、辞書、ページングと絞り込み後の総数を確認します。ページ送り、検索結果 0 件、条件のリセット、再読み込みを試してください。
3. 閲覧専用アカウントには書き込み操作を表示せず、サーバーでも権限を確認します。次に [AI で注文ページを生成](./ai-workflows)し、API の権限を照合します。

## ContiNew v4.2.0 の例 {#continew}

`VITE_BACKEND_ADAPTER` を `continew` に切り替え、同一オリジンの `/api` を維持します。[ゲートウェイの手順](https://github.com/yelog/antdv-next-admin/blob/main/docs/continew.md)に従って、画像認証、パスワード暗号化、テナント、Cookie による更新を設定します。ユーザー一覧は閲覧専用です。お知らせ一覧をプレビューし、`system.notice.view` の対応を確認してからファイルを作成してください。

ゲートウェイと必要な画像認証画面は別途用意してください。閲覧権限は `system:user:list` → `system.user.view`、`system:notice:list` → `system.notice.view` に対応します。アダプターを切り替えた後で ContiNew のサンプルをオフライン検証できます。

```bash
npm run doctor -- --sample docs/examples/continew-check.json
npm run generate:page -- --openapi docs/examples/continew-notices.json --path /system/notice --name notice --dry-run
```

[接続ガイド](https://github.com/yelog/antdv-next-admin/blob/main/docs/integration.md) · [テスト](./testing)
