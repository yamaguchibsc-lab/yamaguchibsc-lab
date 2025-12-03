# Vercelへのデプロイ手順

## 1. GitHubにリポジトリを作成

1. GitHubにログインして、新しいリポジトリを作成します
2. リポジトリ名を入力（例: `hamburger-shop-management`）
3. リポジトリを作成

## 2. ローカルリポジトリをGitHubにプッシュ

```bash
# GitHubリポジトリのURLを追加（YOUR_USERNAMEとYOUR_REPO_NAMEを置き換え）
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# メインブランチにプッシュ
git branch -M main
git push -u origin main
```

## 3. Vercelでデプロイ

### 方法1: Vercel CLIを使用（推奨）

```bash
# Vercel CLIをインストール
npm install -g vercel

# Vercelにログイン
vercel login

# プロジェクトをデプロイ
vercel

# 本番環境にデプロイ
vercel --prod
```

### 方法2: Vercel Web UIを使用

1. [Vercel](https://vercel.com)にアクセス
2. GitHubアカウントでログイン
3. "New Project"をクリック
4. GitHubリポジトリを選択
5. プロジェクト設定：
   - Framework Preset: `Create React App`
   - Root Directory: `./`（そのまま）
   - Build Command: `npm run build`
   - Output Directory: `build`
6. "Deploy"をクリック

## 4. 環境変数（必要に応じて）

環境変数が必要な場合は、Vercelのプロジェクト設定から追加できます。

## 5. カスタムドメイン（オプション）

Vercelのプロジェクト設定からカスタムドメインを追加できます。

## 注意事項

- Vercelは自動的にHTTPSを提供します
- プッシュするたびに自動的に再デプロイされます
- 無料プランでも十分に使用できます

