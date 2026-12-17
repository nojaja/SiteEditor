# GitHub Pages 自動デプロイガイド

このプロジェクトでは、従来の `docs/` ディレクトリをリポジトリに含めて GitHub Pages で公開する方式を廃止し、GitHub Actions による自動ビルド・デプロイ方式を採用しています。

## ワークフローの概要

[build-and-deploy.yml](.github/workflows/build-and-deploy.yml) で `build` ジョブと `deploy` ジョブを分離して実行します。

### `build` ジョブ
1. **リポジトリのチェックアウト**: `actions/checkout@v5` でソースコードを取得します。
2. **Node.js セットアップ**: `actions/setup-node@v5` で Node.js 22（`package.json` の `engines.node`: `>=22.15.0` に準拠）をセットアップし、`npm` キャッシュを有効化します。
3. **依存パッケージのインストール**: `npm ci` で再現可能な環境を構築します。
4. **テストの実行**: `npm test`（`cross-env NODE_ENV=test webpack && jest`）を実行し、ビルドと単体テストを検証します。
5. **フロントエンド資産のビルド**: `npm run build`（`cross-env NODE_ENV=production webpack`）を実行し、`dist/` ディレクトリへ成果物を出力します。
6. **Pages アーティファクトのアップロード**: `actions/upload-pages-artifact@v5` で `./dist` を GitHub Pages 用のアーティファクトとしてアップロードします。

### `deploy` ジョブ
- `master` ブランチへの `push` 時のみ実行されます（`if: github.ref == 'refs/heads/master' && github.event_name == 'push'`）。
- `concurrency`（グループ: `pages`）により同時デプロイを防ぎます。
- `actions/deploy-pages@v5` を使用して `github-pages` 環境へデプロイします。

## トリガーイベント

| イベント | 対象ブランチ | 実行内容 |
| --- | --- | --- |
| `push` | `master` | テスト → ビルド → GitHub Pages へデプロイ |
| `pull_request` | `master` | テスト → ビルドのみ実行（デプロイなし） |
| `workflow_dispatch` | 任意（手動実行） | テスト → ビルド（`master` 以外はデプロイなし） |

## GitHub リポジトリの設定手順（Settings → Pages）

`docs/` 公開方式からの移行に伴い、GitHub リポジトリ側でデプロイソースの切り替えが必要です。

1. GitHub リポジトリの **Settings** → **Pages** を開きます。
2. **Build and deployment** の **Source** を `Deploy from a branch`（`master` / `/docs`）から **`GitHub Actions`** に変更します。
3. （必要な場合）**Settings** → **Environments** の `github-pages` 環境でデプロイ対象ブランチの制限（`master` のみ許可など）を確認します。

## ビルド成果物の構成

`npm run build` を実行すると、`dist/` ディレクトリに以下のファイルが出力されます（`.gitignore` により Git 管理対象外です）。

- **HTML**: `index.html`（ダッシュボード）、`editor.html`（エディタ）、`blank.html`
- **JavaScript バンドル**: `dashboard.bundle.js`、`editor.bundle.js`、`serviceWorker.bundle.js`
- **Monaco Editor Worker**: `editor.worker.js`、`json.worker.js`、`css.worker.js`、`html.worker.js`、`ts.worker.js` および各 `*.worker.bundle.js`
- **チャンク・ソースマップ**: `chunk/`、`map/`
- **静的アセット**: `css/`、`ws.js`、`sample/`、フォントファイル（`[contenthash][ext]`）

## デプロイ URL の形式

GitHub Pages の公開 URL は以下の形式になります（`package.json` の `homepage` と一致）。

- `https://<GitHubユーザー名または組織名>.github.io/<リポジトリ名>/`
- 本リポジトリの場合: `https://nojaja.github.io/SiteEditor/`

## 手動ビルド・ローカル検証の方法

ローカル環境でビルドやテストを確認する場合は、以下のコマンドを使用します（Node.js 22.15.0 以上）。

```bash
# 依存パッケージのインストール
npm ci

# テストの実行（Webpack ビルド + Jest 単体テスト）
npm test

# プロダクションビルド（dist/ に出力）
npm run build

# 開発サーバーの起動（dist/ に書き出しつつ配信）
npm start

# ファイル監視付きの継続ビルド
npm run dev
```

## トラブルシューティング

- **デプロイが失敗する（権限エラー・環境エラー）**
  - リポジトリの **Settings** → **Pages** で **Source** が `GitHub Actions` に設定されているか確認してください。
  - **Settings** → **Actions** → **General** で、ワークフローに読み書き権限や `github-pages` 環境へのデプロイが許可されているか確認してください。
- **PR のチェックは通ったがデプロイされない**
  - 仕様通り、PR イベントではビルドとテストのみを実行します。`master` ブランチへのマージ（`push`）後に自動デプロイされます。
- **ローカルの `dist/` に古いファイルが残る**
  - `webpack.config.js` で `output.clean: true` を設定しているため、ビルド時に自動でクリーンアップされます。手動で消したい場合は `dist/` ディレクトリを削除してから `npm run build` を実行してください。
