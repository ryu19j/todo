# TODO App

シンプルでモダンなWebベースのTODOアプリケーションです。

## 特徴

- シンプルで直感的なUI
- モダンなデザイン（グラデーション背景、アニメーション付き）
- レスポンシブデザイン（モバイル対応）
- LocalStorageによるデータ永続化
- XSS対策済み

## 機能

- TODOの追加
- TODOの削除
- 完了/未完了の切り替え
- 残りタスク数の表示
- ページリロード後もデータを保持

## 使い方

1. `index.html`をブラウザで開く
2. テキストフィールドに新しいタスクを入力
3. 「追加」ボタンをクリック、またはEnterキーを押す
4. チェックボックスをクリックして完了/未完了を切り替え
5. 「削除」ボタンでタスクを削除

## ファイル構成

```
todo/
├── index.html    # メインHTMLファイル
├── style.css     # スタイルシート
├── script.js     # JavaScriptロジック
└── README.md     # このファイル
```

## 技術スタック

- HTML5
- CSS3（Flexbox、アニメーション、グラデーション）
- Vanilla JavaScript（ES6+）
- LocalStorage API

## ブラウザ対応

モダンブラウザすべてに対応：
- Chrome
- Firefox
- Safari
- Edge

## ライセンス

MIT
