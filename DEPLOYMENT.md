# デプロイメントガイド

このドキュメントでは、電卓アプリケーションを様々なプラットフォームにデプロイする方法を説明します。

## 事前準備

### 1. ビルドの確認

デプロイ前に、ローカルでビルドが正常に完了することを確認してください。

```bash
# 型チェック
npm run type-check

# 本番ビルド
npm run build:prod

# ビルドのプレビュー
npm run preview
```

### 2. 環境変数の設定（必要に応じて）

現在のアプリケーションは環境変数を使用していませんが、将来的にAPIキーなどを追加する場合は `.env` ファイルを作成してください。

```bash
# .env.production
VITE_API_URL=https://api.example.com
```

## デプロイ方法

### Netlify

#### 方法1: Netlify CLI

```bash
# Netlify CLIのインストール
npm install -g netlify-cli

# ログイン
netlify login

# デプロイ
netlify deploy --prod
```

#### 方法2: Git連携

1. GitHubにリポジトリをプッシュ
2. Netlifyダッシュボードで「New site from Git」を選択
3. リポジトリを選択
4. ビルド設定:
   - Build command: `npm run build`
   - Publish directory: `dist`
5. 「Deploy site」をクリック

#### netlify.toml の設定

プロジェクトルートに `netlify.toml` を作成:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Vercel

#### 方法1: Vercel CLI

```bash
# Vercel CLIのインストール
npm install -g vercel

# ログイン
vercel login

# デプロイ
vercel --prod
```

#### 方法2: Git連携

1. GitHubにリポジトリをプッシュ
2. Vercelダッシュボードで「New Project」を選択
3. リポジトリをインポート
4. フレームワークプリセット: Vite
5. 「Deploy」をクリック

#### vercel.json の設定

プロジェクトルートに `vercel.json` を作成:

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

### GitHub Pages

#### 方法1: GitHub Actions（推奨）

1. `.github/workflows/deploy.yml` を作成:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

2. リポジトリ設定で GitHub Pages を有効化
   - Settings > Pages
   - Source: Deploy from a branch
   - Branch: gh-pages

#### 方法2: 手動デプロイ

```bash
# gh-pages パッケージのインストール
npm install -D gh-pages

# package.json にスクリプトを追加
"scripts": {
  "deploy": "npm run build && gh-pages -d dist"
}

# デプロイ
npm run deploy
```

#### vite.config.ts の設定

GitHub Pagesの場合、base pathを設定する必要があります:

```typescript
export default defineConfig({
  base: '/repository-name/', // リポジトリ名に置き換え
  // ... 他の設定
})
```

### Firebase Hosting

```bash
# Firebase CLIのインストール
npm install -g firebase-tools

# ログイン
firebase login

# プロジェクトの初期化
firebase init hosting

# 設定:
# - Public directory: dist
# - Single-page app: Yes
# - GitHub Actions: No (または Yes)

# デプロイ
firebase deploy --only hosting
```

### AWS S3 + CloudFront

#### 1. S3バケットの作成

```bash
# AWS CLIを使用
aws s3 mb s3://your-bucket-name
aws s3 website s3://your-bucket-name --index-document index.html
```

#### 2. ビルドとアップロード

```bash
# ビルド
npm run build

# S3にアップロード
aws s3 sync dist/ s3://your-bucket-name --delete
```

#### 3. CloudFrontの設定

1. CloudFrontディストリビューションを作成
2. Origin: S3バケット
3. Default Root Object: index.html
4. Error Pages: 404 → /index.html (SPAのため)

### Docker

#### Dockerfile の作成

```dockerfile
# Build stage
FROM node:18-alpine as build

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

#### nginx.conf の作成

```nginx
server {
    listen 80;
    server_name localhost;
    root /usr/share/nginx/html;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # キャッシュ設定
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

#### ビルドと実行

```bash
# イメージのビルド
docker build -t calculator-app .

# コンテナの実行
docker run -p 8080:80 calculator-app
```

## パフォーマンス最適化

### 1. ビルドサイズの確認

```bash
npm run build
# dist ディレクトリのサイズを確認
```

### 2. Lighthouse スコアの確認

Chrome DevToolsでLighthouseを実行し、以下を確認:
- Performance
- Accessibility
- Best Practices
- SEO

### 3. CDNの活用

静的アセットをCDNから配信することで、読み込み速度を向上:
- Cloudflare
- AWS CloudFront
- Fastly

## セキュリティ

### 1. HTTPSの有効化

すべてのデプロイメントでHTTPSを有効にしてください。

### 2. セキュリティヘッダーの設定

```nginx
# nginx.conf に追加
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "no-referrer-when-downgrade" always;
add_header Content-Security-Policy "default-src 'self' 'unsafe-inline' 'unsafe-eval';" always;
```

## モニタリング

### 1. エラートラッキング

Sentryなどのエラートラッキングサービスの統合を検討:

```bash
npm install @sentry/react
```

### 2. アナリティクス

Google Analyticsなどのアナリティクスツールの統合:

```bash
npm install react-ga4
```

## トラブルシューティング

### ビルドエラー

```bash
# node_modules を削除して再インストール
rm -rf node_modules package-lock.json
npm install
```

### デプロイ後に404エラー

SPAの場合、すべてのルートを index.html にリダイレクトする必要があります。
各プラットフォームのリダイレクト設定を確認してください。

### LocalStorageが動作しない

- HTTPSを使用していることを確認
- ブラウザのプライベートモードでないことを確認
- サードパーティCookieの設定を確認

## チェックリスト

デプロイ前に以下を確認:

- [ ] 型チェックが通る (`npm run type-check`)
- [ ] ビルドが成功する (`npm run build`)
- [ ] ローカルでプレビューが動作する (`npm run preview`)
- [ ] すべての機能が正常に動作する
- [ ] レスポンシブデザインが正しく表示される
- [ ] アクセシビリティが確保されている
- [ ] エラーハンドリングが適切に動作する
- [ ] LocalStorageが正常に動作する
- [ ] HTTPSが有効になっている
- [ ] 適切なキャッシュ設定がされている

## サポート

問題が発生した場合は、以下を確認してください:

1. ブラウザのコンソールでエラーを確認
2. ネットワークタブでリクエストを確認
3. ビルドログを確認
4. デプロイプラットフォームのドキュメントを参照
