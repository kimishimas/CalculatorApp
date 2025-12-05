# デプロイガイド

このアプリケーションをデプロイする方法を説明します。

## 推奨環境

### 1. Netlify（最もおすすめ）

#### 方法A: ドラッグ&ドロップデプロイ（最速）

1. **ビルドを実行**
   ```bash
   npm run build
   ```

2. **Netlifyにアクセス**
   - https://app.netlify.com/ にアクセス
   - アカウントを作成（GitHubアカウントでログイン可能）

3. **デプロイ**
   - 「Sites」ページで「Add new site」→「Deploy manually」を選択
   - `dist` フォルダをドラッグ&ドロップ
   - 数秒でデプロイ完了！

4. **URL取得**
   - `https://random-name-123456.netlify.app` のようなURLが発行されます
   - カスタムドメインも設定可能

#### 方法B: GitHubと連携（自動デプロイ）

1. **GitHubにプッシュ**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Netlifyで連携**
   - https://app.netlify.com/ にアクセス
   - 「Add new site」→「Import an existing project」
   - GitHubを選択してリポジトリを選択
   - ビルド設定は自動検出されます（`netlify.toml`を使用）
   - 「Deploy site」をクリック

3. **自動デプロイ**
   - 以降、`main`ブランチにプッシュすると自動的にデプロイされます
   - PRごとにプレビュー環境も作成されます

### 2. Vercel

1. **Vercelにアクセス**
   - https://vercel.com/ にアクセス
   - GitHubアカウントでログイン

2. **プロジェクトをインポート**
   - 「Add New」→「Project」
   - GitHubリポジトリを選択
   - フレームワークは自動検出（Vite）
   - 「Deploy」をクリック

3. **完了**
   - 数分でデプロイ完了
   - `https://your-project.vercel.app` のようなURLが発行されます

### 3. GitHub Pages

1. **package.jsonに設定を追加**
   ```json
   {
     "homepage": "https://your-username.github.io/your-repo-name"
   }
   ```

2. **vite.config.tsを更新**
   ```typescript
   export default defineConfig({
     base: '/your-repo-name/',
     // ... 他の設定
   })
   ```

3. **デプロイスクリプトを追加**
   ```bash
   npm install --save-dev gh-pages
   ```
   
   package.jsonに追加：
   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

4. **デプロイ実行**
   ```bash
   npm run deploy
   ```

### 4. Cloudflare Pages

1. **Cloudflare Pagesにアクセス**
   - https://pages.cloudflare.com/ にアクセス
   - アカウントを作成

2. **プロジェクトを作成**
   - 「Create a project」
   - GitHubリポジトリを選択
   - ビルド設定：
     - Build command: `npm run build`
     - Build output directory: `dist`

3. **デプロイ**
   - 「Save and Deploy」をクリック
   - 自動デプロイが開始されます

## ビルド設定

すべての環境で以下の設定を使用します：

- **Build command**: `npm run build`
- **Output directory**: `dist`
- **Node version**: 20.x

## 環境変数

このアプリケーションは環境変数を使用していないため、追加の設定は不要です。

## カスタムドメイン

### Netlify
1. サイト設定 → Domain management
2. 「Add custom domain」をクリック
3. ドメインを入力して指示に従う

### Vercel
1. プロジェクト設定 → Domains
2. ドメインを追加して指示に従う

## トラブルシューティング

### ビルドエラー
```bash
# 依存関係を再インストール
rm -rf node_modules package-lock.json
npm install

# ビルドを再実行
npm run build
```

### ルーティングエラー（404）
- SPAの場合、すべてのルートを`index.html`にリダイレクトする必要があります
- `netlify.toml`に設定済み
- Vercelは自動的に処理します

### LocalStorageが動作しない
- HTTPSで配信されていることを確認
- ブラウザのプライベートモードでは動作しない場合があります

## パフォーマンス最適化

デプロイ後、以下を確認してください：

1. **Lighthouse スコア**
   - Chrome DevTools → Lighthouse
   - パフォーマンス、アクセシビリティ、ベストプラクティスをチェック

2. **CDN配信**
   - Netlify/Vercelは自動的にCDN配信
   - 世界中で高速アクセス可能

3. **キャッシュ設定**
   - `netlify.toml`でキャッシュ設定済み
   - 静的アセットは1年間キャッシュ

## セキュリティ

- HTTPSは自動的に有効化されます
- セキュリティヘッダーは`netlify.toml`で設定済み
- XSS、クリックジャッキング対策済み

## 推奨フロー

1. **開発**: ローカルで開発（`npm run dev`）
2. **テスト**: ビルドして動作確認（`npm run build` → `npm run preview`）
3. **デプロイ**: Netlifyにプッシュまたはドラッグ&ドロップ
4. **確認**: デプロイされたURLで動作確認
5. **カスタムドメイン**: 必要に応じて設定

## サポート

問題が発生した場合：
- Netlify: https://docs.netlify.com/
- Vercel: https://vercel.com/docs
- GitHub Pages: https://docs.github.com/pages
