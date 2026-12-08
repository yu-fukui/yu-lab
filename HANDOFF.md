# 引き継ぎ：YU Lab デモ一覧（yu-lab.fukui-fukui.com）

2026-12-08 時点。前の担当セッション（session_01Hb8LpEi9w8p6GWwcp8JaY3）は「信頼された端末からだけ使える」状態になり、ほかのセッションからのメッセージを受け取れなくなったため、この続きは新しいセッションで行う。

## いまの状態
- 公開中：https://yu-lab.fukui-fukui.com/ （GitHub Pages・main の / から。HTTPS 可）
- リポジトリ：yu-fukui/yu-lab（fukui-fukui ではない）
- DNS：さくらインターネット（ns1/ns2.dns.ne.jp）。`yu-lab` CNAME → `yu-fukui.github.io.`（代表が設定済み）
- 仮公開のため `<meta name="robots" content="noindex">` を入れている。正式公開の OK が出たら外す。
- 作業は main に直接（代表の指示「仮公開中なので、問題なければそのまま反映してよい」）。

## つくり
- `index.html`：一覧（業種で絞り込み）。`demos.json` を読んでカードを出す。
- `demo.html?id=…`：各デモの紹介ページ（できること・使い方・注意書き）。
- `demos.json`：デモの一覧。1件足すとカードと紹介ページが増える。項目は README.md。
  - `status`：`open`（ボタンが押せる）／`soon`（「準備中」で押せない）
  - `cta`：ボタンの文字（例「note で入手する」）。なければ「デモを開く」
  - `note`：note 記事の URL。あればカードと紹介ページに「note の記事を読む」
- `images/<id>.webp`：カードの画像（640×400）。公開 URL のあるものは画面を撮影、ほかは仮の絵柄（準備中の帯つき）。読み込めないときは名前を表示
- `kind`：`サービス紹介` を入れるとカードに印が付き、紹介ページの「デモです」の注意書きが消える

## 載せているもの（20件。12/8 にドライブの「yu-lab_デモURL一覧.md」と照らして10件追加）
| id | 名前 | 状態 | メモ |
|---|---|---|---|
| pdf | PDFツール | open（note で入手・500円） | note 記事あり |
| mask-tracker | Mask Tracker for Premiere | open（note で入手・980円） | note 記事あり |
| vote | 写真・動画 投票アプリ「みんなで投票」 | open | https://photo-vote-one.vercel.app 。本番と同じ環境で、だれでも回を作れる点は代表に確認中 |
| chatbot | 事務局チャットボット | soon | 架空の制度で作成中 |
| sales | 売上管理 | soon | note 記事あり。ログインが要るので公開デモの URL なし |
| mitekara | ミテカラ｜オンライン会社説明会 | open（サービス紹介） | LP https://yu-fukui.github.io/mitekara-lp/ |
| mitekara-training | ミテカラ 社内研修 | open（サービス紹介） | LP https://yu-fukui.github.io/mitekara-training-lp/ |
| linebot | LINEボット | soon | 見せ方（会話の例を見せる形）を確認中 |
| game-fukui | 福井、一位へ。 | soon | Muse のレビュー待ち |
| game-coffee | わたしのコーヒーの木 | soon | 公開可。サイト内 games/coffee/ に置く予定（ファイルはメインが受け渡し） |
| machiyori | 小売店発注管理 | open | https://machiyori.pages.dev 。代表がデモ用に変更済み。ログイン画面から始まり、デモ用 ID の出し方は代表に確認中 |
| mitekara-web | ミテカラ｜ホームページ制作 | open（サービス紹介） | https://mitekara-lp.vercel.app 。curl では 403（Vercel の確認画面）、ブラウザでは開けた |
| odekake | ふくいおでかけ | soon | 運用中のサイト。載せてよいか確認中 |
| auto-setsumeikai | オンライン自動会社説明会 | soon | Artifact。公開してよいか確認中 |
| threads-kit | Threads 自動投稿キット | soon | Artifact。同上 |
| koenavi | コエナビ | soon | Artifact。同上 |
| ekimae | エキマエ 店ページ×Google | soon | Artifact。同上 |
| mirai-seiki | ミライ精機 RECRUIT 2027 | soon | Artifact。同上 |
| hikari-to-kami | 工房 ひかりと紙 | soon | Artifact。同上 |
| vtuber | VTuber アバター | soon | 別セッションで作成。同上 |

- 準備中のカードには URL を入れない（Artifact は代表しか開けないため。ゲーム2件の Artifact URL も外した）。
- 「うらら向けチャットボット」はお客さま向けの可能性があるため、カードを置かずに代表に確認中。
- 事務局チャットボットの見本 URL（fukui-saigai-shien）は載せない。架空データ版ができたら差し替える。

## 頼んでいること
- note制作部（📖【note制作部】Mac）に、記事のない7件の記事作成を依頼済み。公開されたら `demos.json` の `note` に URL を入れる。

## 代表に確認中のこと
- お問い合わせの連絡先（いまは「確認中」と表示）
- 投票アプリをこのまま公開してよいか
- machiyori のデモ用ログイン（ID をサイトに書いてよいか）
- Artifact 7件・VTuber を公開してよいか、どう置くか（共有を広げる／ファイルを yu-lab に置く）
- ふくいおでかけを載せるか
- うらら向けチャットボットを載せるか
- 正式公開（noindex を外す）の時期

## 決まり（代表の好み）
- 書くのは事実だけ。実績・数字・導入事例を作らない。
- 「提案」という漢字は使わない。AIっぽい言い回しを避ける。
- お客さまの本物のデータ・本番の URL は載せない。お客さま専用のシステムは代表の OK なしに載せない。
- 鍵・パスワードは書かない。
