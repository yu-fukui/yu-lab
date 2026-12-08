# 引き継ぎ：YU Lab デモ一覧（yu-lab.fukui-fukui.com）

2026-12-08 時点（担当：session_01Hb8LpEZcELzCceGtPZM4FQ）。

## いまの状態
- 公開中：https://yu-lab.fukui-fukui.com/ （GitHub Pages・main の / から）。リポジトリ：yu-fukui/yu-lab
- DNS：さくらインターネット。`yu-lab` CNAME → `yu-fukui.github.io.`
- mitekara-web のサムネは数字の帯を外した画像（数字の裏付けをメインが代表に確認中）。
- 仮公開のため `noindex`。正式公開の OK が出たら外す。
- 作業は main に直接（代表の指示）。
- 代表の指示（12/8）：「準備中やサムネ無しがなくなるまで進めて」「各セクションごとに codex のレビューを入れてブラッシュアップ」。
  Codex の指摘はメイン（session_01Hb8LpDntf4VqBNknP6qNn1）経由で届く。直したら、取り入れた／取り入れなかった（理由）をメインに返す。
- このセッションからメインへの send_message は「信頼された端末」が要るため届かない。返事は代表への報告に書く。

## つくり
- 12/8 夜：デモ一覧だけのサイトから、YU の仕事を紹介するサイトに広げた（代表の指示）。設計は `docs/site-plan.md`。【代表に確認】10項目もそこにある。
- `index.html`：トップ。`about.html`：私のできること。`services.html`：サービス紹介（4つ）。共通の見た目は `assets/site.css`。
- `demos.html`：デモ一覧（前の index.html）。
- 一覧は `demos.json` を読んでカードを出す。画像が読めないときは名前を表示。
- `demo.html?id=…`：紹介ページ。
- `demos.json` の項目：id, name, summary, industries, image, url, status(open/soon), cta, note, kind, features, howto
  - `kind`：`操作デモ`／`ゲーム`／`ダウンロード`／`会話例`／`運用中のサイト`／`サービス紹介`／`サイトの見本`／`作り方の記事`。カードに印が付く。
  - `categories`：絞り込み用（業務ツール／動画・制作／イベント・投票／店舗・集客／採用・研修／地域・観光／ゲーム）。`industries` は対象者タグとしてカードに出す。
  - 準備中の表示はボタン1か所だけ（画像・バッジには出さない）。
  - `notice`：紹介ページの注意（種類ごとに出し分け）。`highlight`：できること・使い方がないときの「見どころ」。`shotAlt`：画像の説明。
- `images/<id>.webp`：カードの画像（640×400）。公開中は実際の画面を撮影。
- `games/coffee/`：わたしのコーヒーの木（Artifact から）。
- `samples/`：Artifact から置いた見本（hikari-to-kami, mirai-seiki, koenavi, threads-kit）と LINE ボットの紹介（linebot）。
  各ページの上に「YU Lab のデモ：架空の…」の帯と、一覧へ戻るリンク。
- デモのファイルは `demos/<名前>/`（sales, pdf-tool, vtuber, chatbot）にプルリクエストで届く予定。

## 載せているもの（17件）
| id | 名前 | 状態 | URL |
|---|---|---|---|
| pdf | PDFツール | open | https://note.com/yuchannel/n/n78929c9a5b83 |
| mask-tracker | Mask Tracker for Premiere | open | https://note.com/yuchannel/n/na7d1f83e1b02 |
| vote | 写真・動画 投票アプリ「みんなで投票」 | open | https://photo-vote-one.vercel.app |
| machiyori | 小売店発注管理 | open | https://machiyori.pages.dev |
| game-coffee | わたしのコーヒーの木 | open | games/coffee/ |
| mitekara | ミテカラ｜オンライン会社説明会 | open（サービス紹介） | https://yu-fukui.github.io/mitekara-lp/ |
| mitekara-training | ミテカラ 社内研修 | open（サービス紹介） | https://yu-fukui.github.io/mitekara-training-lp/ |
| mitekara-web | ミテカラ｜ホームページ制作 | open（サービス紹介） | https://mitekara-lp.vercel.app |
| linebot | LINEボット（案件チャットのタスク記録） | open（画面の紹介） | samples/linebot/ |
| odekake | ふくいおでかけ | open（運用中のサイト） | https://odekake.fukui-fukui.com |
| threads-kit | Threads 自動投稿キット | open（作り方の記事） | samples/threads-kit/ |
| koenavi | コエナビ | open（サービス紹介） | samples/koenavi/ |
| mirai-seiki | ミライ精機 RECRUIT 2027 | open（サイトの見本） | samples/mirai-seiki/ |
| hikari-to-kami | 工房 ひかりと紙 | open（サイトの見本） | samples/hikari-to-kami/ |
| chatbot | 事務局チャットボット | soon |  |
| sales | 売上管理 | soon |  |
| vtuber | VTuber アバター | soon |  |

## ゲーム
- 福井、一位へ。：Codex レビュー済みの版で公開（PR #1）。Muse の指摘は届いたら反映。

## 外したもの（理由）
- エキマエ 店ページ×Google（Artifact）：実在の5店のデータを使っているため。代わりに運用中の「ふくいエキマエ」を載せた（代表 12/8）。
- オンライン自動会社説明会：ミテカラ｜オンライン会社説明会の前の版で、内容が重なるため。
- うらら向けチャットボット：お客さま向けの可能性があり未掲載。

## 待っていること
- プルリクエスト：売上管理・VTuber（代表がそれぞれのセッションに直接頼む）、PDF ツール・事務局チャットボット（架空データ版）（メインが依頼済み）。
  届いたら点検（外部送信・鍵・実在データ・デモの注意・スマホ）→取り込み→カードを公開中にして画面を撮る。
- PDF ツールのカード画像は仮（画面の画像がまだない）。

## 代表の判断（2026-12-08 夜、チャット側で反映）
- 代表「小売店のデモはログイン無しで見れるように」→ yu-fukui/machiyori に、見本のスタッフアカウント「demo」で自動ログインする仕組みを入れた（送信・ドライブ保存はしない）。「demo」アカウントを代表が作るまでは、これまでどおりログイン画面
- 代表「駅前は既存サイト」→ ふくいエキマエ（https://ekimae.fukui-fukui.com/）を「運用中のサイト」として追加。画像はリポジトリの docs と店データから撮影
- 代表「投票サイトはユーザー画面だけ見れるように」→ デモ専用の回「【デモ】冬のベストショット大賞」（投票受付中・見本の作品6点）を作り、カードの URL を参加者画面（?c=…）にした。回を作る画面には案内しない

## 代表に確認中のこと
- 相談の窓口（メールかフォームか）、運営者として載せる名前、問い合わせの情報の扱い。決まるまで #contact は「制作記事」（note へのリンク）。決まったら Codex ④の2・3・5の形で窓口を開く。
- 正式公開の時期
- mitekara-lp.vercel.app は環境により Vercel の確認画面が出る可能性

## 決まり（代表の好み）
- 書くのは事実だけ。実績・数字・導入事例を作らない。「提案」という漢字は使わない。AIっぽい言い回しを避ける。
- お客さまの本物のデータ・本番の URL は載せない。鍵・パスワードは書かない。
- 「信頼された端末からだけ使える」確認の画面は出さない・頼まない。

## Codex レビューの状況（12/8）
- ①最初の画面 ②デモ一覧 ③紹介ページ ④お問い合わせ・フッター ⑤スマホ ⑥-1（linebot・threads-kit・koenavi）⑥-2（hikari-to-kami・mirai-seiki）は反映済み。
- ⑥-2 の vote、⑥-3 の machiyori・ミテカラ3件・odekake は、このリポジトリの外にあるサイト。指摘は代表への報告に書いた（担当のセッションで直す）。
- 代表の確認が要るもの：ミテカラ3件が受付中のサービスか見本か、mitekara-web の数字（72時間・30%OFF・14日・200社+、作例カードの数字）の裏付け、koenavi の運営者名と提供条件（今は「掲載の例」と表記し、運営者名は外した）。
- ⑥-4（game-coffee・game-fukui・pdf・mask-tracker）：サイト側で直すところはなし（ゲームの注意とボタンは③で反映済み）。pdf・mask-tracker の指摘は note の記事側（代表かメインの担当）。Codex レビューは一巡。直したセクションの見直しと、デモを足したときの分は同じやり方で頼む。

## サイト全体（12/8 夜〜）
- トップ・できること・サービス紹介の初版を公開（Codex のレビュー待ち）。書いた事実の出どころは note のプロフィール・記事5本・demos.json・代表の指示だけ。料金・実績・会社名・経歴の細部は載せていない。
- online-briefing.vercel.app（ミテカラ本体）は「株式会社LRパートナーズ（デモ）」と出るため、代表の OK までカードにつながない。

## 運営の名前の決まり（代表 12/8）
- ふくふく系＝今のまま／ミテカラのオンライン会社説明会＝ウララのまま／それ以外＝YU Lab。
- 決まっていないことは `docs/pending.md` に記録し、安全な側の仮の形で公開する。サイトの表に作業中の印は出さない。

## 準備中をなくした（12/8 夜）
- 売上管理：Artifact「広告書類デモ」を demos/sales/ に置いた。事務局チャットボット：yu-fukui.github.io/chatbot-demo/ につないだ。VTuber：ファイルを取り出せず一覧から外した。
- 他のセッションの成果物は、公開リポジトリ（list_repos）と Artifact の一覧から探せる。

## Codex レビュー：サイト全体（1）設計とページの食い違い（12/8 夜・反映済み）
- 取り入れた：1 売上管理の CSV の記載（highlight・pending 14b・できることに CSV を追加）／2 窓口は「準備中」と書く（services の冒頭と、トップ・できること・サービスの下の欄）／3 「編集だけでも受けています」を外し、具体例は「たとえば」に。pending 3 に追記／4 設計の運営の表記を決まりに合わせ、services の会社説明会のリンクに運営を明記／5 設計を今の状態（18件・すべて公開中）に／6 トップの主ボタンを「頼めることを見る」に／7 見出しを「進め方の例」に、SNS は整理の一文だけ。pending 4 に追記／8 作例の並び（AI＝売上管理、SNS＝Threads の記事、Web＝採用サイトの見本を先頭、Mask Tracker に「編集用の道具」）／9 /#list は demos.html#list へ移す。/#contact は「窓口は準備中」の欄に着地。
- 見送り：指定の3件はそのまま。トップのチャットボットは残した（pending 14c で確認中）。

## Codex レビュー：サイト全体（2）トップ・できること・サービス（12/8 夜・反映済み）
- 取り入れた：1〜16 すべて。1 小売店発注管理は「紹介」にして外のボタンを外した（url を空に、元は extUrl）／2 ミテカラ｜ホームページ制作も同じ。ミテカラ3件の印は「関係するサービスの紹介」／3 投票とチャットボットのカードに注意（demos.json の caution。トップと一覧の両方に出る）、投票のボタンは「参加者の画面を開く」／4 トップの見出しと本文／5 PICK の並び／6 ナビの「制作記事」は記事の一覧（#articles）へ、フッターに note へのリンク／7 スマホの余白／8〜11 できること／12〜16 サービス紹介。
- 6 の「重なった欄を消す」：その欄は（1）で「ご相談の窓口は準備中です」に変えてあり、/#contact の着地先なので残した。
- url が空で status が open のカードは、主ボタンが「紹介を見る」（紹介ページへ）になる。
