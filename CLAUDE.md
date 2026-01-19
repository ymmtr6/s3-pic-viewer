# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

S3 Bucket Image Viewerは、AWS S3バケットに保存されている画像をグリッド表示し、モーダルで拡大表示できるNext.js製のWebアプリケーションです。

## Development Commands

```bash
# 開発サーバーを起動 (http://localhost:3000)
npm run dev

# プロダクションビルド
npm run build

# プロダクションサーバーを起動
npm start

# Lintチェック
npm run lint
```

## Architecture

### Technology Stack

- **Framework**: Next.js 15 (Pages Router)
- **UI Library**: Chakra UI v3
- **Language**: TypeScript
- **Cloud Storage**: AWS S3 (aws-sdk v2)
- **Styling**: Emotion (Chakra UIに統合)

### Directory Structure

```
src/
├── pages/
│   ├── index.tsx              # メインページ: 画像グリッド表示とページネーション
│   ├── _app.tsx               # Chakra UIプロバイダーの設定
│   ├── _document.tsx          # HTMLドキュメント構造
│   └── api/
│       ├── listFiles.ts       # S3バケット内の全オブジェクトをリスト
│       └── p/[key].ts         # 画像ファイルのプロキシエンドポイント
```

### Key Components & Data Flow

#### 1. 画像リスト取得 (`/api/listFiles`)
- S3の`listObjectsV2`を使用してバケット内の全オブジェクトを取得
- `IsTruncated`がtrueの場合、`ContinuationToken`を使って全オブジェクトを取得
- クライアント側で`LastModified`順にソート (新しいものが先頭)

#### 2. 画像プロキシ (`/api/p/[key]`)
- S3から画像をストリーミングで取得してクライアントに返す
- `Content-Type: image/jpeg`で配信
- Next.jsの`Image`コンポーネント経由で最適化された画像を表示

#### 3. フロントエンド (pages/index.tsx)
- **グリッド表示**: `SimpleGrid`で2〜4カラムのレスポンシブグリッド
- **ページネーション**: クライアント側で配列をスライス、ページ番号はURLクエリパラメータで管理
- **モーダル表示**: `react-modal`を使用、クリック位置(左/右)で前後の画像に移動
- **Twitter/X連携**: 画像キーが`user/id/filename`形式の場合、Xの投稿へのリンクを表示

### Environment Variables

以下の環境変数が`.env`ファイルで設定されている必要があります:

```
AWS_ACCESS_KEY_ID=<your-access-key>
AWS_SECRET_ACCESS_KEY=<your-secret-key>
AWS_REGION=<aws-region>
AWS_BUCKET_NAME=<bucket-name>
AWS_ENDPOINT=<s3-endpoint-url>
```

### Docker Deployment

Dockerfileが用意されており、以下でコンテナ化可能:

```bash
docker build -t s3-pic-viewer .
docker run -p 3000:3000 --env-file .env s3-pic-viewer
```

## Important Notes

- **大量のオブジェクト対策**: `listFiles`エンドポイントは`IsTruncated`がtrueの間、全オブジェクトを取得し続けます(1000件以上のバケットにも対応)
- **画像キーの命名規則**: `user/id/filename`形式の画像キーは、Twitter/Xの投稿へのリンク機能が自動的に有効になります
- **TypeScriptパスエイリアス**: `@/*`が`./src/*`にマッピングされています
