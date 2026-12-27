# AI で業務画面を開発

`create-antdv-next-admin@0.2.0` 以降で[作成した Starter・Full](./getting-started#npm-create) と元のリポジトリでは、`--openapi` でページを生成できます。Minimal はジェネレーターを含みません。`--no-skills` で Skill を省いても CLI は使用できます。

## プレビューを依頼する

コーディング支援ツールへの依頼例です。プレビュー、設定、モックにはサンプル値が含まれる場合があります。機密情報を除いたローカルの OpenAPI 3 JSON を用意してください。

> `.agents/skills/antdv-next-admin/SKILL.md` を読み、プロジェクトのジェネレーターで `src/views/examples/generator/orders-openapi.json` の GET `/orders` から、閲覧専用の注文ページ `order` をプレビューしてください。作成予定のファイル、主キー、検索条件、除外したフィールド、必要な権限を一覧にしてください。ファイルはまだ変更しないでください。

```bash
npm run generate:page -- --openapi src/views/examples/generator/orders-openapi.json --path /orders --name order --dry-run
```

既定の動作はプレビューです。`id` が一意で変化しないこと、`page/size` が 1 ページ目から始まること、絞り込みに `status` を使い、総数を `data.total` から取得することを確認します。主キーは `--key フィールド名` で指定できます。一覧は `data.records` 内にあり、`customer.name` などのネストした項目は読み取り専用です。更新用 API が定義されていても、OpenAPI から直接生成したページは閲覧専用です。

## 確認して作成する

そのまま作成する場合は、上の `--dry-run` を `--write` に変更します。フィールド、権限、多言語の表示名を調整する場合は、代わりに以下の設定ファイルを使います。どちらか一方を選んでください。

```bash
npm run --silent generate:page -- --openapi src/views/examples/generator/orders-openapi.json --path /orders --name order --print-config
```

出力された JSON を新規ファイル `order.json` に保存し、内容を確認して編集後、以下を実行します。`--print-config`、`--dry-run`、`--write` は同時に指定できません。

```bash
npm run generate:page -- order.json --dry-run
npm run generate:page -- order.json --write
npm run test:unit:run -- tests/unit/order-generated.spec.ts
npm run type-check
npm run lint
```

画面、ルートと翻訳のモジュール、API、テストを作成します。モックを含むプロジェクトでは 2 つのモックファイルも作成します。既存ファイルがあれば差分を確認し、元のコードを直接編集してください。開発サーバーを再起動し、`system.order.view` 権限で `/system/order` を開きます。付属のモックでは `paid` で絞り込むと `SO-101` だけが表示されます。

## 追加の依頼と検証

> 注文一覧で HTTP 200 が返ってもデータが表示されません。`npm run doctor` を実行し、匿名化した応答と `src/api/order.ts` の `loadRows` を照合してください。成功コード、`data.records`、`data.total`、`system.order.view` のどこで最初に食い違うかを報告し、既存の権限確認は維持してください。

- **既存画面**　検索項目を直接編集し、`search.formItems` の順序を維持してリクエストのパラメーターを確認するよう依頼します。
- **複雑なフォーム**　部署・メンバーの API と入力規則を提示します。部署変更時に無効な選択を解除し、素早い切り替え、初期値、保存失敗後の再試行を確認します。
- **問題の調査**　権限不足、マッピングの誤り、正常な 0 件を区別し、実際に行ったテストの結果を求めます。生成テストはリクエスト層をモックします。`--no-mock` では[実 API での検証](./backend-adapter)も行ってください。

[エージェントの手順](https://github.com/yelog/antdv-next-admin/blob/main/docs/ai-workflows.md) · [ジェネレーターの使い方](https://github.com/yelog/antdv-next-admin/blob/main/docs/page-generator.md) · [テスト](./testing)
