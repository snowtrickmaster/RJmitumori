# 見積書作成アプリ（出演料・株式会社アールジュー版）

出演料の見積書（名前・役柄・単価・合計のシンプルな形式）をブラウザ上で作成し、
PDFとしてダウンロードできるWebアプリです。

## 使い方

1. `index.html` をブラウザで開く（またはGitHub Pagesで公開）
2. 左パネルから宛先・案件名・明細行（名前・役柄・単価）を入力
3. 右側のプレビューでリアルタイム確認
4. 「PDFをダウンロード」ボタンでA4サイズのPDFを保存

## GitHub Pages で公開する方法

1. このリポジトリをGitHubにプッシュ
2. リポジトリの `Settings` → `Pages`
3. Branch を `main`、フォルダを `/ (root)` に設定して `Save`
4. `https://<ユーザー名>.github.io/<リポジトリ名>/` で公開される

※ ファイル更新後にブラウザで変化がない場合は、キャッシュが残っていることが
多いです。ハード再読み込み（Win: Ctrl+Shift+R / Mac: Cmd+Shift+R）を試してください。

## ファイル構成

```
├── index.html   # メインHTML
├── style.css    # スタイル
├── app.js       # ロジック
└── README.md
```

## 使用ライブラリ（CDN）

- [html2canvas](https://html2canvas.hertzen.com/)
- [jsPDF](https://github.com/parallax/jsPDF)
