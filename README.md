# yu-lab.fukui-fukui.com

YU の仕事と、AI で作ったものを紹介するサイト（GitHub Pages）。

- `index.html` トップ／`about.html` 私のできること／`services.html` サービス紹介／`demos.html` デモ一覧／`demo.html?id=…` 各デモの紹介
- 設計：`docs/site-plan.md`　引き継ぎ：`HANDOFF.md`

## デモを足す
`demos.json` に1件書き足すと、一覧にカードが1枚、紹介ページ（`demo.html?id=…`）が1つ増えます。

| 項目 | 内容 |
|---|---|
| id | 英数字の名前（紹介ページのアドレスになる） |
| name | デモの名前 |
| summary | 何ができるか1〜2行 |
| industries | 向いている業種（配列） |
| image | 画面の画像のパス（空なら仮の表示） |
| url | デモのアドレス |
| status | `open`（公開中）／`soon`（準備中。ボタンは押せない） |
| note | note の記事の URL（あればカードと紹介ページにリンクが出る） |
| features / howto | 紹介ページの「できること」「使い方」（配列） |

## 決まり
- どのデモも架空のデータ。お客さまの本物のデータ・本番の URL は載せない。
- ゲームは `games/<名前>/index.html` に置く（games/coffee/、games/fukui/）。
