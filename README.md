# zhangshifeng.dev

張 詩楓の個人ポートフォリオサイトです。

- サイト：https://zhangshifeng.dev

## 掲載内容

- **作品**：Passnote、地学シリアスゲーム（geo-q.jp）、AirAlarm、Cheese! OCR、FocusDensya、HTML Previewer などのプロダクト紹介
- **経歴・受賞**：研究、職務経歴、五橋インパクト Demo Day 2026 最優秀賞など
- **履歴書**：日本語・英語・中国語の PDF（`public/resume/`）

## 主な機能

- **3 言語対応**：日本語・英語・中国語を `next-intl` で切り替え（`/ja`、`/en`、`/zh`）
- **MDX で作品ページを管理**：`src/content/work/<言語>/` に MDX を追加するだけで作品ページが増える
- **OG 画像の自動生成**：ページごとの OG 画像を API Route で生成
- **RSS・サイトマップ**：RSS フィードと `sitemap.xml` を自動生成
- **履歴書の自動同期**：手元の履歴書 PDF を更新すると、サイトの `public/resume/` に自動で反映

## 技術スタック

| 分類 | 使用技術 |
|---|---|
| フレームワーク | Next.js（App Router）、React 19、TypeScript |
| UI | Once UI、Sass |
| 多言語 | next-intl |
| コンテンツ | MDX（next-mdx-remote） |
| ツール | Biome、lint-staged |
| デプロイ | Vercel |

## ローカルで動かす

```bash
npm install
npm run dev
```

http://localhost:3000 を開くと確認できます。

## ディレクトリ構成

```
src/app/              ページと API Route
src/content/work/     作品ページ（ja / en / zh の MDX）
src/i18n/             多言語設定と翻訳
src/resources/        サイト設定とコンテンツ
public/               画像・履歴書 PDF
```

## クレジット

[Once UI](https://once-ui.com) の [Magic Portfolio](https://github.com/once-ui-system/magic-portfolio) テンプレートをもとに作成しています。
