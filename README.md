# NQA Random Tweeter

NQA2 (Nagaya Quiz Arena 2) で誰かがslash（早押し）したときに、ランダムなメッセージを自動送信するChrome拡張機能です。

## Features

- slashを検知して自動でチャットメッセージを送信
- 送信するメッセージは複数登録可能（ランダムで選択）
- クールダウン機能（連続検知を防止、デフォルト5秒）
- 有効/無効の切り替え

## Installation

1. このリポジトリをクローンまたはダウンロード

2. Chromeで `chrome://extensions/` を開く

3. 右上の「デベロッパーモード」をオンにする

4. 「パッケージ化されていない拡張機能を読み込む」をクリック

5. `extension` フォルダを選択

## Usage

1. NQA2のページ（`penpenpng.com/nqa2/*`）を開く

2. ブラウザ右上の拡張機能アイコンをクリックして設定画面を開く

3. 送信したいメッセージを追加
   - テキストボックスにメッセージを入力
   - 「+」ボタンをクリック（またはEnterキー）

4. 必要に応じてクールダウン時間を調整（ミリ秒単位）

5. 「Save」ボタンで保存

6. 誰かがslashすると、登録したメッセージからランダムに1つ選んで自動送信されます

## Settings

| 項目 | 説明 | デフォルト |
|------|------|-----------|
| Enable | 機能の有効/無効 | ON |
| Cooldown | slashを検知してから次の検知を無視する時間（ミリ秒） | 5000 |
| Messages | 送信するメッセージの候補リスト | Nice slash!, Good timing! |

## Files

```
extension/
├── manifest.json   # 拡張機能の設定
├── content.js      # slashed検知とメッセージ送信
├── popup.html      # 設定画面
├── popup.css       # 設定画面のスタイル
├── popup.js        # 設定画面のロジック
└── README.md       # このファイル
```

## Notes

- この拡張機能は `penpenpng.com/nqa2/*` のURLでのみ動作します
- 設定はChromeの同期ストレージに保存されるため、同じGoogleアカウントでログインしている他のデバイスでも設定が共有されます

## License

MIT

