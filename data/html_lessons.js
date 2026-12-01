window.LESSONS_DATA = window.LESSONS_DATA || {};
window.LESSONS_DATA.html = [
    {
        "id":  1,
        "category":  "初級",
        "title":  "記事ヘッダーと公開日時",
        "explanation":  "\u003cheader\u003e 内に見出し \u003ch1\u003e、概要の \u003cp\u003e、公開日を表す \u003ctime datetime=...\u003e を組み合わせて記事の導入部を作ります。",
        "syntax":  "\u003cheader\u003e\u003ch1\u003eタイトル\u003c/h1\u003e\u003cp\u003e概要\u003c/p\u003e\u003ctime datetime=\"2025-04-01\"\u003e2025年4月1日\u003c/time\u003e\u003c/header\u003e",
        "tip":  "time要素のdatetime属性には機械が読めるISO形式（YYYY-MM-DD）を指定します。",
        "mission":  "header内にh1、p、time（datetime属性付き）を記述してください。",
        "html":  "",
        "init":  "\u003cheader\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/header\u003e",
        "goal":  "\u003cheader\u003e\n  \u003ch1\u003eHTML入門\u003c/h1\u003e\n  \u003cp\u003eWebの基本を学びます。\u003c/p\u003e\n  \u003ctime datetime=\"2025-04-01\"\u003e2025年4月1日\u003c/time\u003e\n\u003c/header\u003e",
        "tags":  [
                     "header",
                     "h1",
                     "p",
                     "time",
                     "datetime"
                 ]
    },
    {
        "id":  2,
        "category":  "初級",
        "title":  "記事本文と強調表現",
        "explanation":  "\u003carticle\u003e 内に \u003ch2\u003e 見出しと \u003cp\u003e を置き、文中で重要な語句を \u003cstrong\u003e、強調したい語句を \u003cem\u003e で囲みます。",
        "syntax":  "\u003carticle\u003e\u003ch2\u003e見出し\u003c/h2\u003e\u003cp\u003eこれは\u003cstrong\u003e重要\u003c/strong\u003eで\u003cem\u003e強調\u003c/em\u003eしたい文です。\u003c/p\u003e\u003c/article\u003e",
        "tip":  "strongは重要性、emはアクセント・強調を表し、単なる太字・斜体目的では使いません。",
        "mission":  "article内にh2とpを配置し、pの中でstrongとemを使ってください。",
        "html":  "",
        "init":  "\u003carticle\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/article\u003e",
        "goal":  "\u003carticle\u003e\n  \u003ch2\u003e学習のコツ\u003c/h2\u003e\n  \u003cp\u003e毎日\u003cstrong\u003e継続\u003c/strong\u003eすることが\u003cem\u003e最も\u003c/em\u003e大切です。\u003c/p\u003e\n\u003c/article\u003e",
        "tags":  [
                     "article",
                     "h2",
                     "p",
                     "strong",
                     "em"
                 ]
    },
    {
        "id":  3,
        "category":  "初級",
        "title":  "引用ブロックと出典",
        "explanation":  "長い引用には \u003cblockquote\u003e を使い、中に \u003cp\u003e で引用文を、\u003cfooter\u003e と \u003ccite\u003e で出典を示します。",
        "syntax":  "\u003cblockquote\u003e\u003cp\u003e引用文\u003c/p\u003e\u003cfooter\u003e— \u003ccite\u003e著者名\u003c/cite\u003e\u003c/footer\u003e\u003c/blockquote\u003e",
        "tip":  "cite要素は作品名や著者・出典のタイトルを表すために使用します。",
        "mission":  "blockquoteの中にpとfooter、さらにfooter内にciteを記述してください。",
        "html":  "",
        "init":  "\u003cblockquote\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/blockquote\u003e",
        "goal":  "\u003cblockquote\u003e\n  \u003cp\u003eシンプルさは究極の洗練である。\u003c/p\u003e\n  \u003cfooter\u003e— \u003ccite\u003eレオナルド・ダ・ヴィンチ\u003c/cite\u003e\u003c/footer\u003e\n\u003c/blockquote\u003e",
        "tags":  [
                     "blockquote",
                     "p",
                     "footer",
                     "cite"
                 ]
    },
    {
        "id":  4,
        "category":  "初級",
        "title":  "セクション区切りと注釈",
        "explanation":  "\u003csection\u003e 内に \u003ch2\u003e と \u003cp\u003e を置き、話題の転換に \u003chr\u003e を挟んで、最後に \u003csmall\u003e で著作権や注釈を記述します。",
        "syntax":  "\u003csection\u003e\u003ch2\u003e見出し\u003c/h2\u003e\u003cp\u003e本文\u003c/p\u003e\u003chr\u003e\u003csmall\u003e注釈\u003c/small\u003e\u003c/section\u003e",
        "tip":  "hrはテーマの区切りを表し、smallは免責事項や著作権表示などの細目を表します。",
        "mission":  "section内にh2、p、hr、smallを順番に記述してください。",
        "html":  "",
        "init":  "\u003csection\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/section\u003e",
        "goal":  "\u003csection\u003e\n  \u003ch2\u003e利用規約\u003c/h2\u003e\n  \u003cp\u003e本サービスは無料で利用できます。\u003c/p\u003e\n  \u003chr\u003e\n  \u003csmall\u003e© 2025 Web Learning\u003c/small\u003e\n\u003c/section\u003e",
        "tags":  [
                     "section",
                     "h2",
                     "p",
                     "hr",
                     "small"
                 ]
    },
    {
        "id":  5,
        "category":  "初級",
        "title":  "連絡先情報と改行",
        "explanation":  "\u003caddress\u003e 要素内に \u003cstrong\u003e で組織名を示し、\u003cbr\u003e で改行して \u003ca href=\"mailto:...\"\u003e でメールリンクを配置します。",
        "syntax":  "\u003caddress\u003e\u003cstrong\u003e会社名\u003c/strong\u003e\u003cbr\u003e\u003ca href=\"mailto:info@example.com\"\u003einfo@example.com\u003c/a\u003e\u003c/address\u003e",
        "tip":  "address要素は記事やページの著者・所有者の連絡先情報専用です。",
        "mission":  "address内にstrong、br、a（mailtoリンク）を記述してください。",
        "html":  "",
        "init":  "\u003caddress\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/address\u003e",
        "goal":  "\u003caddress\u003e\n  \u003cstrong\u003eサポート窓口\u003c/strong\u003e\u003cbr\u003e\n  \u003ca href=\"mailto:support@example.com\"\u003esupport@example.com\u003c/a\u003e\n\u003c/address\u003e",
        "tags":  [
                     "address",
                     "strong",
                     "br",
                     "a",
                     "href"
                 ]
    },
    {
        "id":  6,
        "category":  "初級",
        "title":  "ソースコードの表示",
        "explanation":  "整形済みテキストを表す \u003cpre\u003e の中に \u003ccode\u003e を入れ、インデントや改行をそのまま表示するコードブロックを作ります。",
        "syntax":  "\u003cpre\u003e\u003ccode\u003econst x = 10;\u003c/code\u003e\u003c/pre\u003e",
        "tip":  "preは空白や改行を保持し、codeはコンピュータコードであることを意味づけます。",
        "mission":  "section内にh3とpre、その中にcodeを記述してください。",
        "html":  "",
        "init":  "\u003csection\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/section\u003e",
        "goal":  "\u003csection\u003e\n  \u003ch3\u003eサンプルコード\u003c/h3\u003e\n  \u003cpre\u003e\u003ccode\u003econsole.log(\"Hello\");\u003c/code\u003e\u003c/pre\u003e\n\u003c/section\u003e",
        "tags":  [
                     "section",
                     "h3",
                     "pre",
                     "code"
                 ]
    },
    {
        "id":  7,
        "category":  "初級",
        "title":  "定義リストの作成",
        "explanation":  "用語と説明のペアを表す \u003cdl\u003e の中に、用語の \u003cdt\u003e と説明の \u003cdd\u003e を組み合わせて用語集を作ります。",
        "syntax":  "\u003cdl\u003e\u003cdt\u003eHTML\u003c/dt\u003e\u003cdd\u003eWebページの構造を定義する言語\u003c/dd\u003e\u003c/dl\u003e",
        "tip":  "1つのdtに対して複数のddを続けることも可能です。",
        "mission":  "dl内にdtとddを2組作成してください。",
        "html":  "",
        "init":  "\u003cdl\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/dl\u003e",
        "goal":  "\u003cdl\u003e\n  \u003cdt\u003eHTML\u003c/dt\u003e\n  \u003cdd\u003e文書構造を定義する言語\u003c/dd\u003e\n  \u003cdt\u003eCSS\u003c/dt\u003e\n  \u003cdd\u003e見た目を整える言語\u003c/dd\u003e\n\u003c/dl\u003e",
        "tags":  [
                     "dl",
                     "dt",
                     "dd"
                 ]
    },
    {
        "id":  8,
        "category":  "初級",
        "title":  "順序付き手順リスト",
        "explanation":  "手順やランキングなど順序に意味があるリストには \u003col\u003e と \u003cli\u003e を使い、見出し \u003ch2\u003e と組み合わせます。",
        "syntax":  "\u003csection\u003e\u003ch2\u003e手順\u003c/h2\u003e\u003col\u003e\u003cli\u003e準備\u003c/li\u003e\u003cli\u003e実行\u003c/li\u003e\u003c/ol\u003e\u003c/section\u003e",
        "tip":  "olはOrdered Listの略で、自動的に番号が振られます。",
        "mission":  "section内にh2とolを置き、liを3つ記述してください。",
        "html":  "",
        "init":  "\u003csection\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/section\u003e",
        "goal":  "\u003csection\u003e\n  \u003ch2\u003e登録手順\u003c/h2\u003e\n  \u003col\u003e\n    \u003cli\u003eメール入力\u003c/li\u003e\n    \u003cli\u003e認証確認\u003c/li\u003e\n    \u003cli\u003e完了\u003c/li\u003e\n  \u003c/ol\u003e\n\u003c/section\u003e",
        "tags":  [
                     "section",
                     "h2",
                     "ol",
                     "li"
                 ]
    },
    {
        "id":  9,
        "category":  "初級",
        "title":  "ナビゲーションメニュー",
        "explanation":  "\u003cnav\u003e の中に \u003cul\u003e と \u003cli\u003e を配置し、各項目を \u003ca href=\"...\"\u003e でリンクにしてグローバルメニューを作ります。",
        "syntax":  "\u003cnav\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"/\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e",
        "tip":  "ナビゲーションリンクの集まりはnav \u003e ul \u003e li \u003e aの構造にするのが標準的です。",
        "mission":  "nav内にulを置き、liとaを使って3つのリンクを作成してください。",
        "html":  "",
        "init":  "\u003cnav\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/nav\u003e",
        "goal":  "\u003cnav\u003e\n  \u003cul\u003e\n    \u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\n    \u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\n    \u003cli\u003e\u003ca href=\"#contact\"\u003eお問い合わせ\u003c/a\u003e\u003c/li\u003e\n  \u003c/ul\u003e\n\u003c/nav\u003e",
        "tags":  [
                     "nav",
                     "ul",
                     "li",
                     "a",
                     "href"
                 ]
    },
    {
        "id":  10,
        "category":  "初級",
        "title":  "画像とキャプション",
        "explanation":  "\u003cfigure\u003e の中に \u003cimg src=\"...\" alt=\"...\"\u003e と説明文の \u003cfigcaption\u003e をセットで配置します。",
        "syntax":  "\u003cfigure\u003e\u003cimg src=\"photo.jpg\" alt=\"風景\"\u003e\u003cfigcaption\u003e山の景色\u003c/figcaption\u003e\u003c/figure\u003e",
        "tip":  "figureは図表や写真など本文から独立して参照できるコンテンツをまとめます。",
        "mission":  "figure内にimg（srcとalt付き）とfigcaptionを記述してください。",
        "html":  "",
        "init":  "\u003cfigure\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/figure\u003e",
        "goal":  "\u003cfigure\u003e\n  \u003cimg src=\"cat.jpg\" alt=\"昼寝する猫\"\u003e\n  \u003cfigcaption\u003e図1: 昼寝する猫\u003c/figcaption\u003e\n\u003c/figure\u003e",
        "tags":  [
                     "figure",
                     "img",
                     "src",
                     "alt",
                     "figcaption"
                 ]
    },
    {
        "id":  11,
        "category":  "初級",
        "title":  "外部リンクの安全な開き方",
        "explanation":  "外部サイトを新しいタブで開くリンクでは、target=\"_blank\" とセキュリティ対策の rel=\"noopener noreferrer\" を指定します。",
        "syntax":  "\u003cp\u003e\u003ca href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\"\u003e公式サイト\u003c/a\u003e\u003c/p\u003e",
        "tip":  "rel=\"noopener\"を付けることで、開いた先のページから元のページを操作されるリスクを防げます。",
        "mission":  "p内にa要素を置き、href、target=\"_blank\"、rel=\"noopener noreferrer\"を指定してください。",
        "html":  "",
        "init":  "\u003cp\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/p\u003e",
        "goal":  "\u003cp\u003e\n  \u003ca href=\"https://example.com\" target=\"_blank\" rel=\"noopener noreferrer\"\u003e公式サイトを見る\u003c/a\u003e\n\u003c/p\u003e",
        "tags":  [
                     "p",
                     "a",
                     "href",
                     "target",
                     "rel"
                 ]
    },
    {
        "id":  12,
        "category":  "初級",
        "title":  "サイズ指定付き画像",
        "explanation":  "\u003cimg\u003e に src と alt に加えて width と height を指定し、読み込み時のレイアウトずれ（CLS）を防ぎます。",
        "syntax":  "\u003cimg src=\"logo.png\" alt=\"ロゴ\" width=\"200\" height=\"50\"\u003e",
        "tip":  "widthとheightは単位なしのピクセル値で記述します。",
        "mission":  "div内にimgを配置し、src、alt、width、heightをすべて指定してください。",
        "html":  "",
        "init":  "\u003cdiv\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/div\u003e",
        "goal":  "\u003cdiv\u003e\n  \u003cimg src=\"banner.png\" alt=\"バナー画像\" width=\"600\" height=\"200\"\u003e\n\u003c/div\u003e",
        "tags":  [
                     "div",
                     "img",
                     "src",
                     "alt",
                     "width",
                     "height"
                 ]
    },
    {
        "id":  13,
        "category":  "初級",
        "title":  "レスポンシブ画像 (picture)",
        "explanation":  "\u003cpicture\u003e 内に \u003csource srcset=\"...\" media=\"...\"\u003e とフォールバック用の \u003cimg\u003e を配置し、画面幅に応じた画像を出し分けます。",
        "syntax":  "\u003cpicture\u003e\u003csource srcset=\"wide.jpg\" media=\"(min-width: 800px)\"\u003e\u003cimg src=\"small.jpg\" alt=\"画像\"\u003e\u003c/picture\u003e",
        "tip":  "picture内の最後の要素には必ず通常のimg要素を置く必要があります。",
        "mission":  "picture内にsource（srcset, media）とimg（src, alt）を記述してください。",
        "html":  "",
        "init":  "\u003cpicture\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/picture\u003e",
        "goal":  "\u003cpicture\u003e\n  \u003csource srcset=\"large.jpg\" media=\"(min-width: 768px)\"\u003e\n  \u003cimg src=\"small.jpg\" alt=\"商品写真\"\u003e\n\u003c/picture\u003e",
        "tags":  [
                     "picture",
                     "source",
                     "srcset",
                     "media",
                     "img"
                 ]
    },
    {
        "id":  14,
        "category":  "初級",
        "title":  "音声プレーヤーの埋め込み",
        "explanation":  "\u003caudio controls\u003e の中に \u003csource src=\"...\" type=\"...\"\u003e と非対応ブラウザ向けの代替テキストを記述します。",
        "syntax":  "\u003caudio controls\u003e\u003csource src=\"sound.mp3\" type=\"audio/mpeg\"\u003e非対応です。\u003c/audio\u003e",
        "tip":  "controls属性を付けると再生・停止ボタンなどの標準UIが表示されます。",
        "mission":  "audio（controls付き）内にsource（src, type）と代替のp要素を記述してください。",
        "html":  "",
        "init":  "\u003caudio controls\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/audio\u003e",
        "goal":  "\u003caudio controls\u003e\n  \u003csource src=\"bgm.mp3\" type=\"audio/mpeg\"\u003e\n  \u003cp\u003eお使いのブラウザは音声再生に対応していません。\u003c/p\u003e\n\u003c/audio\u003e",
        "tags":  [
                     "audio",
                     "controls",
                     "source",
                     "src",
                     "type"
                 ]
    },
    {
        "id":  15,
        "category":  "初級",
        "title":  "動画プレーヤーとポスター画像",
        "explanation":  "\u003cvideo controls poster=\"...\"\u003e の中に \u003csource src=\"...\" type=\"...\"\u003e を入れ、再生前のサムネイル画像も設定します。",
        "syntax":  "\u003cvideo controls poster=\"thumb.jpg\" width=\"400\"\u003e\u003csource src=\"movie.mp4\" type=\"video/mp4\"\u003e\u003c/video\u003e",
        "tip":  "poster属性を指定すると、動画の読み込み完了前や再生前に指定画像が表示されます。",
        "mission":  "video（controls, poster付き）内にsource（src, type）を記述してください。",
        "html":  "",
        "init":  "\u003cvideo controls poster=\"cover.jpg\"\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/video\u003e",
        "goal":  "\u003cvideo controls poster=\"cover.jpg\"\u003e\n  \u003csource src=\"intro.mp4\" type=\"video/mp4\"\u003e\n\u003c/video\u003e",
        "tags":  [
                     "video",
                     "controls",
                     "poster",
                     "source",
                     "type"
                 ]
    },
    {
        "id":  16,
        "category":  "初級",
        "title":  "外部ページの埋め込み (iframe)",
        "explanation":  "\u003ciframe\u003e に src、アクセシビリティ用の title、遅延読み込みの loading=\"lazy\" を指定して安全に埋め込みます。",
        "syntax":  "\u003ciframe src=\"https://example.com\" title=\"地図\" loading=\"lazy\"\u003e\u003c/iframe\u003e",
        "tip":  "スクリーンリーダーのためにiframeには必ずtitle属性を付けましょう。",
        "mission":  "div内にiframeを配置し、src、title、loading=\"lazy\"を指定してください。",
        "html":  "",
        "init":  "\u003cdiv\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/div\u003e",
        "goal":  "\u003cdiv\u003e\n  \u003ciframe src=\"https://example.com/map\" title=\"アクセスマップ\" loading=\"lazy\"\u003e\u003c/iframe\u003e\n\u003c/div\u003e",
        "tags":  [
                     "div",
                     "iframe",
                     "src",
                     "title",
                     "loading"
                 ]
    },
    {
        "id":  17,
        "category":  "初級",
        "title":  "折りたたみコンテンツ (details)",
        "explanation":  "\u003cdetails\u003e の中に見出しとなる \u003csummary\u003e と、開いたときに表示される \u003cp\u003e を配置してアコーディオンを作ります。",
        "syntax":  "\u003cdetails\u003e\u003csummary\u003e質問\u003c/summary\u003e\u003cp\u003e回答です。\u003c/p\u003e\u003c/details\u003e",
        "tip":  "JavaScriptを使わずにHTMLだけで開閉可能なUIを実装できます。",
        "mission":  "details内にsummaryとpを記述してください。",
        "html":  "",
        "init":  "\u003cdetails\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/details\u003e",
        "goal":  "\u003cdetails\u003e\n  \u003csummary\u003eよくある質問\u003c/summary\u003e\n  \u003cp\u003e送料は全国一律500円です。\u003c/p\u003e\n\u003c/details\u003e",
        "tags":  [
                     "details",
                     "summary",
                     "p"
                 ]
    },
    {
        "id":  18,
        "category":  "初級",
        "title":  "インラインSVGの基本図形",
        "explanation":  "\u003csvg width=\"...\" height=\"...\"\u003e の中に \u003ccircle\u003e と \u003ctext\u003e を配置して簡単なアイコンを作成します。",
        "syntax":  "\u003csvg width=\"100\" height=\"100\"\u003e\u003ccircle cx=\"50\" cy=\"50\" r=\"40\" fill=\"blue\"\u003e\u003c/circle\u003e\u003ctext x=\"50\" y=\"55\" text-anchor=\"middle\" fill=\"white\"\u003eOK\u003c/text\u003e\u003c/svg\u003e",
        "tip":  "SVGは拡大しても画質が劣化しないベクター画像です。",
        "mission":  "svg内にcircleとtextを記述してください。",
        "html":  "",
        "init":  "\u003csvg width=\"100\" height=\"100\"\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/svg\u003e",
        "goal":  "\u003csvg width=\"100\" height=\"100\"\u003e\n  \u003ccircle cx=\"50\" cy=\"50\" r=\"40\" fill=\"#3b82f6\" /\u003e\n  \u003ctext x=\"50\" y=\"55\" text-anchor=\"middle\" fill=\"white\"\u003eOK\u003c/text\u003e\n\u003c/svg\u003e",
        "tags":  [
                     "svg",
                     "circle",
                     "text",
                     "width",
                     "height"
                 ]
    },
    {
        "id":  19,
        "category":  "初級",
        "title":  "略語とツールチップ",
        "explanation":  "\u003cp\u003e 内で略語を \u003cabbr title=\"...\"\u003e で囲み、正式名称をツールチップとして提供します。",
        "syntax":  "\u003cp\u003e\u003cabbr title=\"HyperText Markup Language\"\u003eHTML\u003c/abbr\u003eを学びます。\u003c/p\u003e",
        "tip":  "title属性に正式名称を書くことで、マウスホバー時や支援技術に意味が伝わります。",
        "mission":  "p内にabbr（title属性付き）とstrongを組み合わせて記述してください。",
        "html":  "",
        "init":  "\u003cp\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/p\u003e",
        "goal":  "\u003cp\u003e\n  \u003cstrong\u003eWeb標準\u003c/strong\u003eの\u003cabbr title=\"HyperText Markup Language\"\u003eHTML\u003c/abbr\u003eを学びます。\n\u003c/p\u003e",
        "tags":  [
                     "p",
                     "abbr",
                     "title",
                     "strong"
                 ]
    },
    {
        "id":  20,
        "category":  "初級",
        "title":  "ハイライトと修正履歴",
        "explanation":  "文中の注目箇所を \u003cmark\u003e、削除された箇所を \u003cdel\u003e、追加された箇所を \u003cins\u003e で表現します。",
        "syntax":  "\u003cp\u003e価格は\u003cdel\u003e1000円\u003c/del\u003e\u003cins\u003e800円\u003c/ins\u003eで、\u003cmark\u003e期間限定\u003c/mark\u003eです。\u003c/p\u003e",
        "tip":  "delとinsは文書の編集履歴をセマンティックに示す際に使います。",
        "mission":  "p内にdel、ins、markをすべて使って文を作成してください。",
        "html":  "",
        "init":  "\u003cp\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/p\u003e",
        "goal":  "\u003cp\u003e\n  参加費は\u003cdel\u003e2000円\u003c/del\u003e\u003cins\u003e1500円\u003c/ins\u003eで、\u003cmark\u003e早期割引\u003c/mark\u003e適用中です。\n\u003c/p\u003e",
        "tags":  [
                     "p",
                     "del",
                     "ins",
                     "mark"
                 ]
    },
    {
        "id":  21,
        "category":  "初級",
        "title":  "上付き文字と下付き文字",
        "explanation":  "化学式の添字には \u003csub\u003e、べき乗や注釈番号には \u003csup\u003e を使って数式や化学式を表します。",
        "syntax":  "\u003cp\u003e水はH\u003csub\u003e2\u003c/sub\u003eO、面積はm\u003csup\u003e2\u003c/sup\u003eです。\u003c/p\u003e",
        "tip":  "subはSubscript（下付き）、supはSuperscript（上付き）の略です。",
        "mission":  "p内にsubとsupの両方を含めて記述してください。",
        "html":  "",
        "init":  "\u003cp\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/p\u003e",
        "goal":  "\u003cp\u003e\n  二酸化炭素はCO\u003csub\u003e2\u003c/sub\u003e、2の3乗は2\u003csup\u003e3\u003c/sup\u003eです。\n\u003c/p\u003e",
        "tags":  [
                     "p",
                     "sub",
                     "sup"
                 ]
    },
    {
        "id":  22,
        "category":  "初級",
        "title":  "キーボード入力と出力例",
        "explanation":  "キーボードのキー入力を \u003ckbd\u003e、プログラムの出力結果を \u003csamp\u003e で囲んで操作手順を分かりやすく示します。",
        "syntax":  "\u003cp\u003e\u003ckbd\u003eCtrl\u003c/kbd\u003e+\u003ckbd\u003eC\u003c/kbd\u003eを押すと\u003csamp\u003eCopied!\u003c/samp\u003eと表示されます。\u003c/p\u003e",
        "tip":  "技術ドキュメントではkbdとsampを使い分けることで可読性が上がります。",
        "mission":  "p内にkbd（2つ）とsampを記述してください。",
        "html":  "",
        "init":  "\u003cp\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/p\u003e",
        "goal":  "\u003cp\u003e\n  \u003ckbd\u003eEnter\u003c/kbd\u003eと\u003ckbd\u003eSpace\u003c/kbd\u003eを押すと\u003csamp\u003e完了\u003c/samp\u003eと出ます。\n\u003c/p\u003e",
        "tags":  [
                     "p",
                     "kbd",
                     "samp"
                 ]
    },
    {
        "id":  23,
        "category":  "初級",
        "title":  "短いインライン引用",
        "explanation":  "段落内の短い引用には \u003cq cite=\"...\"\u003e を使い、引用符をブラウザに自動付与させます。",
        "syntax":  "\u003cp\u003e彼は\u003cq cite=\"https://example.com\"\u003e継続は力なり\u003c/q\u003eと言った。\u003c/p\u003e",
        "tip":  "q要素を使うと、言語に応じた引用符が自動的に前後に挿入されます。",
        "mission":  "p内にq（cite属性付き）とcite要素を記述してください。",
        "html":  "",
        "init":  "\u003cp\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/p\u003e",
        "goal":  "\u003cp\u003e\n  \u003ccite\u003e論語\u003c/cite\u003eに\u003cq cite=\"https://example.com\"\u003e学びて時に之を習ふ\u003c/q\u003eとある。\n\u003c/p\u003e",
        "tags":  [
                     "p",
                     "q",
                     "cite"
                 ]
    },
    {
        "id":  24,
        "category":  "初級",
        "title":  "ルビ（ふりがな）の指定",
        "explanation":  "\u003cruby\u003e 内に漢字を置き、\u003crt\u003e でふりがなを、\u003crp\u003e で非対応ブラウザ用の括弧を指定します。",
        "syntax":  "\u003cruby\u003e漢字\u003crp\u003e(\u003c/rp\u003e\u003crt\u003eかんじ\u003c/rt\u003e\u003crp\u003e)\u003c/rp\u003e\u003c/ruby\u003e",
        "tip":  "rp要素はruby非対応環境でのみ括弧を表示するためのフォールバックです。",
        "mission":  "p内にruby、rt、rpを組み合わせてふりがなを付けてください。",
        "html":  "",
        "init":  "\u003cp\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/p\u003e",
        "goal":  "\u003cp\u003e\n  \u003cruby\u003e東京\u003crp\u003e(\u003c/rp\u003e\u003crt\u003eとうきょう\u003c/rt\u003e\u003crp\u003e)\u003c/rp\u003e\u003c/ruby\u003eへ行く。\n\u003c/p\u003e",
        "tags":  [
                     "p",
                     "ruby",
                     "rt",
                     "rp"
                 ]
    },
    {
        "id":  25,
        "category":  "初級",
        "title":  "機械可読データ (data)",
        "explanation":  "人間向けの表示テキストと機械向けの値を分けるため、\u003cdata value=\"...\"\u003e と \u003ctime datetime=\"...\"\u003e を組み合わせます。",
        "syntax":  "\u003cp\u003e\u003cdata value=\"1000\"\u003e千円\u003c/data\u003e（\u003ctime datetime=\"2025-05-01\"\u003e5月1日\u003c/time\u003e現在）\u003c/p\u003e",
        "tip":  "data要素は価格や商品IDなど、数値やコードをvalue属性に保持できます。",
        "mission":  "p内にdata（value属性付き）とtime（datetime属性付き）を記述してください。",
        "html":  "",
        "init":  "\u003cp\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/p\u003e",
        "goal":  "\u003cp\u003e\n  価格: \u003cdata value=\"1980\"\u003e1,980円\u003c/data\u003e（\u003ctime datetime=\"2025-05-01\"\u003e5月1日\u003c/time\u003e発売）\n\u003c/p\u003e",
        "tags":  [
                     "p",
                     "data",
                     "value",
                     "time",
                     "datetime"
                 ]
    },
    {
        "id":  26,
        "category":  "初級",
        "title":  "基本フォームとラベル紐付け",
        "explanation":  "\u003cform\u003e 内に \u003clabel for=\"...\"\u003e と \u003cinput id=\"...\"\u003e を対応付け、送信用の \u003cbutton type=\"submit\"\u003e を配置します。",
        "syntax":  "\u003cform\u003e\u003clabel for=\"name\"\u003e名前\u003c/label\u003e\u003cinput id=\"name\" type=\"text\"\u003e\u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\u003c/form\u003e",
        "tip":  "labelのfor属性とinputのid属性を一致させると、ラベルクリックで入力欄にフォーカスが移ります。",
        "mission":  "form内にlabel、input（id付き）、buttonを記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel for=\"username\"\u003eユーザー名\u003c/label\u003e\n  \u003cinput id=\"username\" type=\"text\"\u003e\n  \u003cbutton type=\"submit\"\u003e登録\u003c/button\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "for",
                     "input",
                     "button"
                 ]
    },
    {
        "id":  27,
        "category":  "初級",
        "title":  "フィールドセットとグループ化",
        "explanation":  "フォームの関連項目を \u003cfieldset\u003e で囲み、\u003clegend\u003e でグループの見出しを付けて入力欄を整理します。",
        "syntax":  "\u003cform\u003e\u003cfieldset\u003e\u003clegend\u003e連絡先\u003c/legend\u003e\u003clabel for=\"mail\"\u003eメール\u003c/label\u003e\u003cinput id=\"mail\" type=\"email\"\u003e\u003c/fieldset\u003e\u003c/form\u003e",
        "tip":  "fieldsetとlegendを使うと、スクリーンリーダーが入力欄のグループ名を案内してくれます。",
        "mission":  "form内にfieldset、legend、label、inputを記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003cfieldset\u003e\n    \u003clegend\u003eお客様情報\u003c/legend\u003e\n    \u003clabel for=\"email\"\u003eメール\u003c/label\u003e\n    \u003cinput id=\"email\" type=\"email\"\u003e\n  \u003c/fieldset\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "fieldset",
                     "legend",
                     "label",
                     "input"
                 ]
    },
    {
        "id":  28,
        "category":  "初級",
        "title":  "必須メール入力とプレースホルダー",
        "explanation":  "メールアドレス入力欄に type=\"email\"、必須の required、入力例の placeholder を組み合わせて設定します。",
        "syntax":  "\u003cform\u003e\u003clabel for=\"e\"\u003eEmail\u003c/label\u003e\u003cinput id=\"e\" type=\"email\" required placeholder=\"user@example.com\"\u003e\u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\u003c/form\u003e",
        "tip":  "requiredを付けると、未入力のまま送信しようとした際にブラウザが警告を出します。",
        "mission":  "form内にlabel、input（type=email, required, placeholder）、buttonを記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel for=\"user-email\"\u003eメールアドレス\u003c/label\u003e\n  \u003cinput id=\"user-email\" type=\"email\" required placeholder=\"taro@example.com\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "input",
                     "required",
                     "placeholder"
                 ]
    },
    {
        "id":  29,
        "category":  "初級",
        "title":  "パスワード入力と最小文字数",
        "explanation":  "パスワード欄に type=\"password\" と最小文字数制限の minlength=\"8\"、必須の required を設定します。",
        "syntax":  "\u003cform\u003e\u003clabel for=\"pw\"\u003eパスワード\u003c/label\u003e\u003cinput id=\"pw\" type=\"password\" minlength=\"8\" required\u003e\u003cbutton type=\"submit\"\u003eログイン\u003c/button\u003e\u003c/form\u003e",
        "tip":  "type=\"password\"にすると入力文字が伏せ字（●など）になります。",
        "mission":  "form内にlabel、input（type=password, minlength, required）、buttonを記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel for=\"pw\"\u003eパスワード\u003c/label\u003e\n  \u003cinput id=\"pw\" type=\"password\" minlength=\"8\" required\u003e\n  \u003cbutton type=\"submit\"\u003eログイン\u003c/button\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "input",
                     "minlength",
                     "required"
                 ]
    },
    {
        "id":  30,
        "category":  "初級",
        "title":  "数値入力の範囲指定",
        "explanation":  "数量などを入力する type=\"number\" に最小値 min、最大値 max、刻み幅 step を設定します。",
        "syntax":  "\u003cform\u003e\u003clabel for=\"qty\"\u003e数量\u003c/label\u003e\u003cinput id=\"qty\" type=\"number\" min=\"1\" max=\"10\" step=\"1\"\u003e\u003c/form\u003e",
        "tip":  "minとmaxを指定することで、範囲外の数値入力を制限できます。",
        "mission":  "form内にlabelとinput（type=number, min, max, step）を記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel for=\"qty\"\u003e数量\u003c/label\u003e\n  \u003cinput id=\"qty\" type=\"number\" min=\"1\" max=\"10\" step=\"1\"\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "input",
                     "min",
                     "max"
                 ]
    },
    {
        "id":  31,
        "category":  "初級",
        "title":  "日付入力フィールド",
        "explanation":  "カレンダーから日付を選べる type=\"date\" の入力欄を label と button と組み合わせて作成します。",
        "syntax":  "\u003cform\u003e\u003clabel for=\"d\"\u003e予約日\u003c/label\u003e\u003cinput id=\"d\" type=\"date\" required\u003e\u003cbutton type=\"submit\"\u003e予約\u003c/button\u003e\u003c/form\u003e",
        "tip":  "type=\"date\"を使うとOSやブラウザ標準のデートピッカーが利用できます。",
        "mission":  "form内にlabel、input（type=date, required）、buttonを記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel for=\"reserve-date\"\u003e予約日\u003c/label\u003e\n  \u003cinput id=\"reserve-date\" type=\"date\" required\u003e\n  \u003cbutton type=\"submit\"\u003e確定\u003c/button\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "input",
                     "required",
                     "button"
                 ]
    },
    {
        "id":  32,
        "category":  "初級",
        "title":  "チェックボックスと初期選択",
        "explanation":  "利用規約への同意などに使う type=\"checkbox\" に checked 属性を付け、label と組み合わせて配置します。",
        "syntax":  "\u003cform\u003e\u003clabel\u003e\u003cinput type=\"checkbox\" name=\"agree\" checked\u003e 同意する\u003c/label\u003e\u003cbutton type=\"submit\"\u003e次へ\u003c/button\u003e\u003c/form\u003e",
        "tip":  "labelでinputを囲む書き方でも、テキストクリックでチェックを切り替えられます。",
        "mission":  "form内にlabel、input（type=checkbox, checked）、buttonを記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel\u003e\u003cinput type=\"checkbox\" name=\"news\" checked\u003e メルマガを受け取る\u003c/label\u003e\n  \u003cbutton type=\"submit\"\u003e保存\u003c/button\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "input",
                     "checked",
                     "button"
                 ]
    },
    {
        "id":  33,
        "category":  "初級",
        "title":  "ラジオボタンの排他選択",
        "explanation":  "複数の選択肢から1つだけ選ぶ type=\"radio\" では、同じ name 属性を指定してグループ化します。",
        "syntax":  "\u003cfieldset\u003e\u003clegend\u003e性別\u003c/legend\u003e\u003clabel\u003e\u003cinput type=\"radio\" name=\"plan\" value=\"free\"\u003e 無料\u003c/label\u003e\u003clabel\u003e\u003cinput type=\"radio\" name=\"plan\" value=\"pro\"\u003e 有料\u003c/label\u003e\u003c/fieldset\u003e",
        "tip":  "name属性が同じラジオボタン同士は、1つを選ぶと他が自動的に解除されます。",
        "mission":  "fieldset内にlegend、label、2つのinput（type=radio, 同じname）を記述してください。",
        "html":  "",
        "init":  "\u003cfieldset\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/fieldset\u003e",
        "goal":  "\u003cfieldset\u003e\n  \u003clegend\u003eプラン選択\u003c/legend\u003e\n  \u003clabel\u003e\u003cinput type=\"radio\" name=\"plan\" value=\"free\"\u003e 無料\u003c/label\u003e\n  \u003clabel\u003e\u003cinput type=\"radio\" name=\"plan\" value=\"pro\"\u003e 有料\u003c/label\u003e\n\u003c/fieldset\u003e",
        "tags":  [
                     "fieldset",
                     "legend",
                     "label",
                     "input",
                     "name"
                 ]
    },
    {
        "id":  34,
        "category":  "初級",
        "title":  "ドロップダウンとグループ化",
        "explanation":  "\u003cselect\u003e の中に \u003coptgroup label=\"...\"\u003e を置き、さらに \u003coption value=\"...\"\u003e を入れて選択肢を分類します。",
        "syntax":  "\u003clabel for=\"city\"\u003e都市\u003c/label\u003e\u003cselect id=\"city\"\u003e\u003coptgroup label=\"関東\"\u003e\u003coption value=\"tokyo\"\u003e東京\u003c/option\u003e\u003c/optgroup\u003e\u003c/select\u003e",
        "tip":  "選択肢が多い場合はoptgroupで分類するとユーザーが探しやすくなります。",
        "mission":  "labelとselectを配置し、select内にoptgroupと2つのoptionを記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel for=\"city\"\u003e都市\u003c/label\u003e\n  \u003cselect id=\"city\"\u003e\n    \u003coptgroup label=\"関東\"\u003e\n      \u003coption value=\"tokyo\"\u003e東京\u003c/option\u003e\n      \u003coption value=\"yokohama\"\u003e横浜\u003c/option\u003e\n    \u003c/optgroup\u003e\n  \u003c/select\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "select",
                     "optgroup",
                     "option"
                 ]
    },
    {
        "id":  35,
        "category":  "初級",
        "title":  "複数行テキストエリア",
        "explanation":  "長文入力用の \u003ctextarea\u003e に rows、cols、maxlength を指定し、label と送信ボタンと組み合わせます。",
        "syntax":  "\u003cform\u003e\u003clabel for=\"msg\"\u003e本文\u003c/label\u003e\u003ctextarea id=\"msg\" rows=\"4\" cols=\"40\" maxlength=\"200\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\u003c/form\u003e",
        "tip":  "textareaは空要素ではないため、必ず終了タグ \u003c/textarea\u003e が必要です。",
        "mission":  "form内にlabel、textarea（rows, cols, maxlength）、buttonを記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel for=\"comment\"\u003eコメント\u003c/label\u003e\n  \u003ctextarea id=\"comment\" rows=\"4\" cols=\"30\" maxlength=\"140\"\u003e\u003c/textarea\u003e\n  \u003cbutton type=\"submit\"\u003e投稿\u003c/button\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "textarea",
                     "maxlength",
                     "button"
                 ]
    },
    {
        "id":  36,
        "category":  "初級",
        "title":  "テーブルの基本構造",
        "explanation":  "\u003ctable\u003e の中にタイトルを表す \u003ccaption\u003e、ヘッダー行の \u003cthead\u003e、データ行の \u003ctbody\u003e を配置します。",
        "syntax":  "\u003ctable\u003e\u003ccaption\u003e売上\u003c/caption\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e月\u003c/th\u003e\u003cth\u003e金額\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003e4月\u003c/td\u003e\u003ctd\u003e100円\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e",
        "tip":  "captionはtableの最初の子要素として記述するのがルールです。",
        "mission":  "table内にcaption、thead、tbodyを記述してください。",
        "html":  "",
        "init":  "\u003ctable\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/table\u003e",
        "goal":  "\u003ctable\u003e\n  \u003ccaption\u003e月別売上\u003c/caption\u003e\n  \u003cthead\u003e\n    \u003ctr\u003e\u003cth\u003e月\u003c/th\u003e\u003cth\u003e金額\u003c/th\u003e\u003c/tr\u003e\n  \u003c/thead\u003e\n  \u003ctbody\u003e\n    \u003ctr\u003e\u003ctd\u003e4月\u003c/td\u003e\u003ctd\u003e10万円\u003c/td\u003e\u003c/tr\u003e\n  \u003c/tbody\u003e\n\u003c/table\u003e",
        "tags":  [
                     "table",
                     "caption",
                     "thead",
                     "tbody",
                     "tr"
                 ]
    },
    {
        "id":  37,
        "category":  "初級",
        "title":  "見出しセルのscope属性",
        "explanation":  "\u003cth\u003e に scope=\"col\"（列見出し）や scope=\"row\"（行見出し）を指定し、表の構造を明確にします。",
        "syntax":  "\u003ctable\u003e\u003cthead\u003e\u003ctr\u003e\u003cth scope=\"col\"\u003e品名\u003c/th\u003e\u003cth scope=\"col\"\u003e価格\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003cth scope=\"row\"\u003eりんご\u003c/th\u003e\u003ctd\u003e100円\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e",
        "tip":  "scope属性を付けると、スクリーンリーダーがどのセルの見出しかを正確に読み上げます。",
        "mission":  "table内のtheadにscope=\"col\"のthを2つ、tbodyにscope=\"row\"のthとtdを記述してください。",
        "html":  "",
        "init":  "\u003ctable\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/table\u003e",
        "goal":  "\u003ctable\u003e\n  \u003cthead\u003e\n    \u003ctr\u003e\u003cth scope=\"col\"\u003e商品\u003c/th\u003e\u003cth scope=\"col\"\u003e価格\u003c/th\u003e\u003c/tr\u003e\n  \u003c/thead\u003e\n  \u003ctbody\u003e\n    \u003ctr\u003e\u003cth scope=\"row\"\u003eみかん\u003c/th\u003e\u003ctd\u003e200円\u003c/td\u003e\u003c/tr\u003e\n  \u003c/tbody\u003e\n\u003c/table\u003e",
        "tags":  [
                     "table",
                     "thead",
                     "tbody",
                     "th",
                     "scope"
                 ]
    },
    {
        "id":  38,
        "category":  "初級",
        "title":  "セルの横方向結合 (colspan)",
        "explanation":  "\u003ctd\u003e や \u003cth\u003e に colspan=\"2\" を指定して、複数の列をまたぐセルを作成します。",
        "syntax":  "\u003ctable\u003e\u003cthead\u003e\u003ctr\u003e\u003cth colspan=\"2\"\u003eスケジュール\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003e午前\u003c/td\u003e\u003ctd\u003e午後\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e",
        "tip":  "colspanで結合した分、同じ行内のセル数は減らす必要があります。",
        "mission":  "table内にcolspan=\"2\"を使ったthと、2つのtdを持つ行を記述してください。",
        "html":  "",
        "init":  "\u003ctable\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/table\u003e",
        "goal":  "\u003ctable\u003e\n  \u003cthead\u003e\n    \u003ctr\u003e\u003cth colspan=\"2\"\u003e予定表\u003c/th\u003e\u003c/tr\u003e\n  \u003c/thead\u003e\n  \u003ctbody\u003e\n    \u003ctr\u003e\u003ctd\u003e会議\u003c/td\u003e\u003ctd\u003e開発\u003c/td\u003e\u003c/tr\u003e\n  \u003c/tbody\u003e\n\u003c/table\u003e",
        "tags":  [
                     "table",
                     "thead",
                     "tbody",
                     "th",
                     "colspan"
                 ]
    },
    {
        "id":  39,
        "category":  "初級",
        "title":  "セルの縦方向結合 (rowspan)",
        "explanation":  "\u003ctd\u003e に rowspan=\"2\" を指定して、複数の行を縦にまたぐセルを作成します。",
        "syntax":  "\u003ctable\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd rowspan=\"2\"\u003eA組\u003c/td\u003e\u003ctd\u003e田中\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e佐藤\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e",
        "tip":  "rowspanを使うと、次の行では結合された分のセルを省略します。",
        "mission":  "table内のtbodyにrowspan=\"2\"を使ったtdを含む2行を記述してください。",
        "html":  "",
        "init":  "\u003ctable\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/table\u003e",
        "goal":  "\u003ctable\u003e\n  \u003ctbody\u003e\n    \u003ctr\u003e\u003ctd rowspan=\"2\"\u003e1班\u003c/td\u003e\u003ctd\u003e鈴木\u003c/td\u003e\u003c/tr\u003e\n    \u003ctr\u003e\u003ctd\u003e高橋\u003c/td\u003e\u003c/tr\u003e\n  \u003c/tbody\u003e\n\u003c/table\u003e",
        "tags":  [
                     "table",
                     "tbody",
                     "tr",
                     "td",
                     "rowspan"
                 ]
    },
    {
        "id":  40,
        "category":  "初級",
        "title":  "テーブルのフッター (tfoot)",
        "explanation":  "合計行などを表す \u003ctfoot\u003e を \u003ctable\u003e 内に配置し、thead・tbody・tfoot の3部構成を作ります。",
        "syntax":  "\u003ctable\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e品目\u003c/th\u003e\u003cth\u003e金額\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003e本\u003c/td\u003e\u003ctd\u003e1000\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003ctfoot\u003e\u003ctr\u003e\u003ctd\u003e合計\u003c/td\u003e\u003ctd\u003e1000\u003c/td\u003e\u003c/tr\u003e\u003c/tfoot\u003e\u003c/table\u003e",
        "tip":  "tfootを使うことで、表の集計行であることを構造的に示せます。",
        "mission":  "table内にthead、tbody、tfootをすべて記述してください。",
        "html":  "",
        "init":  "\u003ctable\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/table\u003e",
        "goal":  "\u003ctable\u003e\n  \u003cthead\u003e\u003ctr\u003e\u003cth\u003e品目\u003c/th\u003e\u003cth\u003e価格\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n  \u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eペン\u003c/td\u003e\u003ctd\u003e100\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\n  \u003ctfoot\u003e\u003ctr\u003e\u003ctd\u003e合計\u003c/td\u003e\u003ctd\u003e100\u003c/td\u003e\u003c/tr\u003e\u003c/tfoot\u003e\n\u003c/table\u003e",
        "tags":  [
                     "table",
                     "thead",
                     "tbody",
                     "tfoot",
                     "tr"
                 ]
    },
    {
        "id":  41,
        "category":  "初級",
        "title":  "進捗バーの表示 (progress)",
        "explanation":  "タスクの進行状況を表す \u003cprogress value=\"...\" max=\"...\"\u003e を \u003clabel\u003e と組み合わせて表示します。",
        "syntax":  "\u003clabel for=\"p\"\u003e進捗:\u003c/label\u003e\u003cprogress id=\"p\" value=\"70\" max=\"100\"\u003e70%\u003c/progress\u003e",
        "tip":  "開始タグと終了タグの間にフォールバックテキストを書いておくと親切です。",
        "mission":  "div内にlabelとprogress（value, max付き）を記述してください。",
        "html":  "",
        "init":  "\u003cdiv\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/div\u003e",
        "goal":  "\u003cdiv\u003e\n  \u003clabel for=\"upload\"\u003eアップロード:\u003c/label\u003e\n  \u003cprogress id=\"upload\" value=\"60\" max=\"100\"\u003e60%\u003c/progress\u003e\n\u003c/div\u003e",
        "tags":  [
                     "div",
                     "label",
                     "progress",
                     "value",
                     "max"
                 ]
    },
    {
        "id":  42,
        "category":  "初級",
        "title":  "ゲージ表示 (meter)",
        "explanation":  "ディスク使用量やスコアなど、一定範囲内の割合を表す \u003cmeter value=\"...\" min=\"...\" max=\"...\"\u003e を作成します。",
        "syntax":  "\u003clabel for=\"m\"\u003e容量:\u003c/label\u003e\u003cmeter id=\"m\" value=\"0.8\" min=\"0\" max=\"1\"\u003e80%\u003c/meter\u003e",
        "tip":  "progressは作業の進捗、meterは現在の測定値・割合を表すという違いがあります。",
        "mission":  "div内にlabelとmeter（value, min, max付き）を記述してください。",
        "html":  "",
        "init":  "\u003cdiv\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/div\u003e",
        "goal":  "\u003cdiv\u003e\n  \u003clabel for=\"disk\"\u003e使用率:\u003c/label\u003e\n  \u003cmeter id=\"disk\" value=\"75\" min=\"0\" max=\"100\"\u003e75%\u003c/meter\u003e\n\u003c/div\u003e",
        "tags":  [
                     "div",
                     "label",
                     "meter",
                     "value",
                     "max"
                 ]
    },
    {
        "id":  43,
        "category":  "初級",
        "title":  "計算結果の出力 (output)",
        "explanation":  "フォームの計算結果を表す \u003coutput for=\"...\"\u003e を input や label と組み合わせて配置します。",
        "syntax":  "\u003cform\u003e\u003cinput id=\"a\" type=\"number\" value=\"5\"\u003e + \u003cinput id=\"b\" type=\"number\" value=\"3\"\u003e = \u003coutput for=\"a b\"\u003e8\u003c/output\u003e\u003c/form\u003e",
        "tip":  "for属性に計算元のinputのidをスペース区切りで指定できます。",
        "mission":  "form内に2つのinputと、for属性付きのoutputを記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003cinput id=\"x\" type=\"number\" value=\"10\"\u003e\n  \u003cinput id=\"y\" type=\"number\" value=\"20\"\u003e\n  \u003coutput for=\"x y\"\u003e30\u003c/output\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "input",
                     "output",
                     "for"
                 ]
    },
    {
        "id":  44,
        "category":  "初級",
        "title":  "ページ全体のランドマーク構造",
        "explanation":  "ページの骨組みとして \u003cheader\u003e、\u003cmain\u003e、\u003cfooter\u003e を配置し、それぞれの役割を明確にします。",
        "syntax":  "\u003cheader\u003e\u003ch1\u003eサイト名\u003c/h1\u003e\u003c/header\u003e\u003cmain\u003e\u003cp\u003eメインコンテンツ\u003c/p\u003e\u003c/main\u003e\u003cfooter\u003e\u003csmall\u003e© 2025\u003c/small\u003e\u003c/footer\u003e",
        "tip":  "main要素はページ内に1つだけ配置し、主要なコンテンツを囲みます。",
        "mission":  "header（h1）、main（p）、footer（small）を順番に記述してください。",
        "html":  "",
        "init":  "\u003c!-- ここに記述 --\u003e",
        "goal":  "\u003cheader\u003e\u003ch1\u003eMy Site\u003c/h1\u003e\u003c/header\u003e\n\u003cmain\u003e\u003cp\u003eようこそ。\u003c/p\u003e\u003c/main\u003e\n\u003cfooter\u003e\u003csmall\u003e© 2025 My Site\u003c/small\u003e\u003c/footer\u003e",
        "tags":  [
                     "header",
                     "main",
                     "footer",
                     "h1",
                     "small"
                 ]
    },
    {
        "id":  45,
        "category":  "初級",
        "title":  "メインとサイドバーの構成",
        "explanation":  "\u003cmain\u003e の中に主記事の \u003carticle\u003e と補足情報の \u003caside\u003e を並べて2カラム向けの構造を作ります。",
        "syntax":  "\u003cmain\u003e\u003carticle\u003e\u003ch2\u003e記事\u003c/h2\u003e\u003cp\u003e本文\u003c/p\u003e\u003c/article\u003e\u003caside\u003e\u003ch3\u003e関連\u003c/h3\u003e\u003c/aside\u003e\u003c/main\u003e",
        "tip":  "asideはメインコンテンツと間接的に関連する補足情報（サイドバーなど）に使います。",
        "mission":  "main内にarticle（h2, p）とaside（h3, ul）を記述してください。",
        "html":  "",
        "init":  "\u003cmain\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/main\u003e",
        "goal":  "\u003cmain\u003e\n  \u003carticle\u003e\u003ch2\u003e最新ニュース\u003c/h2\u003e\u003cp\u003e新機能を公開しました。\u003c/p\u003e\u003c/article\u003e\n  \u003caside\u003e\u003ch3\u003e人気記事\u003c/h3\u003e\u003cul\u003e\u003cli\u003e入門ガイド\u003c/li\u003e\u003c/ul\u003e\u003c/aside\u003e\n\u003c/main\u003e",
        "tags":  [
                     "main",
                     "article",
                     "aside",
                     "h2",
                     "h3"
                 ]
    },
    {
        "id":  46,
        "category":  "初級",
        "title":  "パンくずリストのマークアップ",
        "explanation":  "\u003cnav aria-label=\"パンくずリスト\"\u003e の中に \u003col\u003e と \u003cli\u003e と \u003ca\u003e を使って現在位置を示す階層ナビを作ります。",
        "syntax":  "\u003cnav aria-label=\"パンくずリスト\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"/\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e詳細\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e",
        "tip":  "階層構造には順序があるためulではなくolを使用します。",
        "mission":  "nav（aria-label付き）内にol、li、aを使ってパンくずリストを作成してください。",
        "html":  "",
        "init":  "\u003cnav aria-label=\"パンくずリスト\"\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/nav\u003e",
        "goal":  "\u003cnav aria-label=\"パンくずリスト\"\u003e\n  \u003col\u003e\n    \u003cli\u003e\u003ca href=\"/\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\n    \u003cli\u003e\u003ca href=\"/docs\"\u003eドキュメント\u003c/a\u003e\u003c/li\u003e\n    \u003cli\u003eHTML\u003c/li\u003e\n  \u003c/ol\u003e\n\u003c/nav\u003e",
        "tags":  [
                     "nav",
                     "aria-label",
                     "ol",
                     "li",
                     "a"
                 ]
    },
    {
        "id":  47,
        "category":  "初級",
        "title":  "記事内のヘッダーとフッター",
        "explanation":  "\u003carticle\u003e の中にも専用の \u003cheader\u003e と \u003cfooter\u003e を配置でき、記事単位のタイトルや著者情報をまとめられます。",
        "syntax":  "\u003carticle\u003e\u003cheader\u003e\u003ch2\u003eタイトル\u003c/h2\u003e\u003c/header\u003e\u003cp\u003e本文\u003c/p\u003e\u003cfooter\u003e\u003cp\u003e著者: 田中\u003c/p\u003e\u003c/footer\u003e\u003c/article\u003e",
        "tip":  "headerやfooterはページ全体だけでなく、articleやsection内でも使えます。",
        "mission":  "article内にheader（h2）、p、footer（p）を記述してください。",
        "html":  "",
        "init":  "\u003carticle\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/article\u003e",
        "goal":  "\u003carticle\u003e\n  \u003cheader\u003e\u003ch2\u003eHTMLの基礎\u003c/h2\u003e\u003c/header\u003e\n  \u003cp\u003eタグの意味を正しく理解しましょう。\u003c/p\u003e\n  \u003cfooter\u003e\u003cp\u003e著者: 山田\u003c/p\u003e\u003c/footer\u003e\n\u003c/article\u003e",
        "tags":  [
                     "article",
                     "header",
                     "h2",
                     "p",
                     "footer"
                 ]
    },
    {
        "id":  48,
        "category":  "初級",
        "title":  "カード型UIコンポーネント",
        "explanation":  "\u003carticle\u003e を使って、画像 \u003cimg\u003e、見出し \u003ch3\u003e、説明 \u003cp\u003e、詳細リンク \u003ca\u003e をまとめたカード構造を作ります。",
        "syntax":  "\u003carticle\u003e\u003cimg src=\"item.jpg\" alt=\"商品\"\u003e\u003ch3\u003e商品名\u003c/h3\u003e\u003cp\u003e説明文\u003c/p\u003e\u003ca href=\"#\"\u003e詳細\u003c/a\u003e\u003c/article\u003e",
        "tip":  "独立して再利用可能なカードにはdivよりもarticleが適しています。",
        "mission":  "article内にimg、h3、p、aを記述してください。",
        "html":  "",
        "init":  "\u003carticle\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/article\u003e",
        "goal":  "\u003carticle\u003e\n  \u003cimg src=\"course.jpg\" alt=\"HTML講座\"\u003e\n  \u003ch3\u003eHTML実践講座\u003c/h3\u003e\n  \u003cp\u003e基礎から応用まで学べます。\u003c/p\u003e\n  \u003ca href=\"/course\"\u003e詳細を見る\u003c/a\u003e\n\u003c/article\u003e",
        "tags":  [
                     "article",
                     "img",
                     "h3",
                     "p",
                     "a"
                 ]
    },
    {
        "id":  49,
        "category":  "初級",
        "title":  "モーダルダイアログ (dialog)",
        "explanation":  "ネイティブのダイアログ要素 \u003cdialog open\u003e の中に見出し \u003ch2\u003e、メッセージ \u003cp\u003e、閉じる \u003cbutton\u003e を配置します。",
        "syntax":  "\u003cdialog open\u003e\u003ch2\u003e確認\u003c/h2\u003e\u003cp\u003e保存しました。\u003c/p\u003e\u003cbutton type=\"button\"\u003e閉じる\u003c/button\u003e\u003c/dialog\u003e",
        "tip":  "open属性を付けると初期状態で表示されます。",
        "mission":  "dialog（open属性付き）内にh2、p、buttonを記述してください。",
        "html":  "",
        "init":  "\u003cdialog open\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/dialog\u003e",
        "goal":  "\u003cdialog open\u003e\n  \u003ch2\u003eお知らせ\u003c/h2\u003e\n  \u003cp\u003e設定を更新しました。\u003c/p\u003e\n  \u003cbutton type=\"button\"\u003e閉じる\u003c/button\u003e\n\u003c/dialog\u003e",
        "tags":  [
                     "dialog",
                     "open",
                     "h2",
                     "p",
                     "button"
                 ]
    },
    {
        "id":  50,
        "category":  "初級",
        "title":  "テンプレート要素 (template)",
        "explanation":  "JavaScriptから複製して使うHTMLの雛形を \u003ctemplate\u003e の中に定義します。",
        "syntax":  "\u003ctemplate id=\"row-tpl\"\u003e\u003cdiv\u003e\u003ch3\u003e見出し\u003c/h3\u003e\u003cp\u003e内容\u003c/p\u003e\u003c/div\u003e\u003c/template\u003e",
        "tip":  "template内の要素はページ読み込み時には描画されず、非表示の雛形として保持されます。",
        "mission":  "template内にdiv、h3、pを記述してください。",
        "html":  "",
        "init":  "\u003ctemplate id=\"card-tpl\"\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/template\u003e",
        "goal":  "\u003ctemplate id=\"card-tpl\"\u003e\n  \u003cdiv\u003e\n    \u003ch3\u003eタイトル\u003c/h3\u003e\n    \u003cp\u003e本文テキスト\u003c/p\u003e\n  \u003c/div\u003e\n\u003c/template\u003e",
        "tags":  [
                     "template",
                     "div",
                     "h3",
                     "p"
                 ]
    },
    {
        "id":  51,
        "category":  "初級",
        "title":  "フッター内のサイトマップ",
        "explanation":  "\u003cfooter\u003e の中に \u003cnav\u003e を置き、複数のリンクと著作権表記 \u003csmall\u003e をまとめたフッターを作ります。",
        "syntax":  "\u003cfooter\u003e\u003cnav\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"/terms\"\u003e規約\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cp\u003e\u003csmall\u003e© 2025\u003c/small\u003e\u003c/p\u003e\u003c/footer\u003e",
        "tip":  "フッター内の主要なリンク群にもnav要素を使うことができます。",
        "mission":  "footer内にnav（ul \u003e li \u003e a）とp（small）を記述してください。",
        "html":  "",
        "init":  "\u003cfooter\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/footer\u003e",
        "goal":  "\u003cfooter\u003e\n  \u003cnav\u003e\n    \u003cul\u003e\n      \u003cli\u003e\u003ca href=\"/privacy\"\u003eプライバシーポリシー\u003c/a\u003e\u003c/li\u003e\n      \u003cli\u003e\u003ca href=\"/terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\n    \u003c/ul\u003e\n  \u003c/nav\u003e\n  \u003cp\u003e\u003csmall\u003e© 2025 Example Inc.\u003c/small\u003e\u003c/p\u003e\n\u003c/footer\u003e",
        "tags":  [
                     "footer",
                     "nav",
                     "ul",
                     "li",
                     "small"
                 ]
    },
    {
        "id":  52,
        "category":  "初級",
        "title":  "検索フォームの基本構造",
        "explanation":  "\u003cform role=\"search\"\u003e の中に \u003clabel\u003e、\u003cinput type=\"search\"\u003e、送信 \u003cbutton\u003e を組み合わせて検索バーを作ります。",
        "syntax":  "\u003cform role=\"search\"\u003e\u003clabel for=\"q\"\u003e検索\u003c/label\u003e\u003cinput id=\"q\" type=\"search\" placeholder=\"キーワード\"\u003e\u003cbutton type=\"submit\"\u003e検索\u003c/button\u003e\u003c/form\u003e",
        "tip":  "role=\"search\"を付けると支援技術に検索フォームであることが伝わります。",
        "mission":  "form（role=search）内にlabel、input（type=search）、buttonを記述してください。",
        "html":  "",
        "init":  "\u003cform role=\"search\"\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform role=\"search\"\u003e\n  \u003clabel for=\"q\"\u003eサイト内検索\u003c/label\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードを入力\"\u003e\n  \u003cbutton type=\"submit\"\u003e検索\u003c/button\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "role",
                     "label",
                     "input",
                     "button"
                 ]
    },
    {
        "id":  53,
        "category":  "初級",
        "title":  "電話番号リンクと案内文",
        "explanation":  "\u003cp\u003e 内で案内文を書き、\u003ca href=\"tel:...\"\u003e で電話発信リンク、\u003cspan\u003e で受付時間を補足します。",
        "syntax":  "\u003cp\u003eお電話: \u003ca href=\"tel:03-1234-5678\"\u003e03-1234-5678\u003c/a\u003e \u003cspan\u003e(平日9時〜18時)\u003c/span\u003e\u003c/p\u003e",
        "tip":  "tel:スキームを使うとスマートフォンでタップ時に発信画面が開きます。",
        "mission":  "p内にa（href=\"tel:...\"）とspanを記述してください。",
        "html":  "",
        "init":  "\u003cp\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/p\u003e",
        "goal":  "\u003cp\u003e\n  お問い合わせ: \u003ca href=\"tel:03-0000-0000\"\u003e03-0000-0000\u003c/a\u003e \u003cspan\u003e(年中無休)\u003c/span\u003e\n\u003c/p\u003e",
        "tags":  [
                     "p",
                     "a",
                     "href",
                     "span"
                 ]
    },
    {
        "id":  54,
        "category":  "初級",
        "title":  "ダウンロードリンクの作成",
        "explanation":  "\u003ca\u003e タグに href と download 属性を指定し、リンク先をページ遷移ではなくファイル保存として動作させます。",
        "syntax":  "\u003cp\u003e\u003ca href=\"guide.pdf\" download=\"manual.pdf\"\u003eマニュアルをダウンロード\u003c/a\u003e\u003c/p\u003e",
        "tip":  "download属性にファイル名を指定すると、その名前で保存されます。",
        "mission":  "p内にa（hrefとdownload属性付き）とsmall要素でファイルサイズを記述してください。",
        "html":  "",
        "init":  "\u003cp\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/p\u003e",
        "goal":  "\u003cp\u003e\n  \u003ca href=\"spec.pdf\" download=\"spec.pdf\"\u003e仕様書をダウンロード\u003c/a\u003e \u003csmall\u003e(PDF 2MB)\u003c/small\u003e\n\u003c/p\u003e",
        "tags":  [
                     "p",
                     "a",
                     "href",
                     "download",
                     "small"
                 ]
    },
    {
        "id":  55,
        "category":  "初級",
        "title":  "非活性ボタンと補足説明",
        "explanation":  "\u003cbutton type=\"button\" disabled\u003e で押せない状態のボタンを作り、理由を \u003cp\u003e で補足します。",
        "syntax":  "\u003cdiv\u003e\u003cbutton type=\"button\" disabled\u003e送信する\u003c/button\u003e\u003cp\u003e必須項目を入力してください。\u003c/p\u003e\u003c/div\u003e",
        "tip":  "disabled属性が付いたボタンはクリックやフォーカスができなくなります。",
        "mission":  "div内にbutton（disabled属性付き）とpを記述してください。",
        "html":  "",
        "init":  "\u003cdiv\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/div\u003e",
        "goal":  "\u003cdiv\u003e\n  \u003cbutton type=\"button\" disabled\u003e購入する\u003c/button\u003e\n  \u003cp\u003e在庫切れのため購入できません。\u003c/p\u003e\n\u003c/div\u003e",
        "tags":  [
                     "div",
                     "button",
                     "disabled",
                     "p"
                 ]
    },
    {
        "id":  56,
        "category":  "初級",
        "title":  "読み取り専用入力欄",
        "explanation":  "\u003cinput type=\"text\" value=\"...\" readonly\u003e を使い、編集不可だがフォーム送信はされる入力欄を作ります。",
        "syntax":  "\u003cform\u003e\u003clabel for=\"code\"\u003e紹介コード\u003c/label\u003e\u003cinput id=\"code\" type=\"text\" value=\"ABC123\" readonly\u003e\u003c/form\u003e",
        "tip":  "disabledと異なり、readonlyは値がサーバーに送信され、テキストのコピーも可能です。",
        "mission":  "form内にlabelとinput（value, readonly付き）を記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel for=\"ref\"\u003e紹介コード\u003c/label\u003e\n  \u003cinput id=\"ref\" type=\"text\" value=\"WELCOME2025\" readonly\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "input",
                     "value",
                     "readonly"
                 ]
    },
    {
        "id":  57,
        "category":  "初級",
        "title":  "隠しフィールドの送信",
        "explanation":  "ユーザーには見えないデータを送信するため、\u003cinput type=\"hidden\" name=\"...\" value=\"...\"\u003e をフォームに組み込みます。",
        "syntax":  "\u003cform\u003e\u003cinput type=\"hidden\" name=\"token\" value=\"xyz\"\u003e\u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\u003c/form\u003e",
        "tip":  "CSRFトークンやレコードIDなどを画面に表示せず送信する際によく使われます。",
        "mission":  "form内にinput（type=hidden, name, value）とbuttonを記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003cinput type=\"hidden\" name=\"user_id\" value=\"42\"\u003e\n  \u003cbutton type=\"submit\"\u003e更新\u003c/button\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "input",
                     "name",
                     "value",
                     "button"
                 ]
    },
    {
        "id":  58,
        "category":  "初級",
        "title":  "双方向テキストの制御 (bdo)",
        "explanation":  "アラビア語やヘブライ語など右から左へ書く言語や文字列の向きを \u003cbdo dir=\"rtl\"\u003e で明示的に制御します。",
        "syntax":  "\u003cp\u003e逆順表示: \u003cbdo dir=\"rtl\"\u003eHTML\u003c/bdo\u003e\u003c/p\u003e",
        "tip":  "dir=\"rtl\"はRight-To-Left（右から左）を意味します。",
        "mission":  "p内にstrongとbdo（dir=\"rtl\"）を組み合わせて記述してください。",
        "html":  "",
        "init":  "\u003cp\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/p\u003e",
        "goal":  "\u003cp\u003e\n  \u003cstrong\u003eテスト:\u003c/strong\u003e \u003cbdo dir=\"rtl\"\u003eABC\u003c/bdo\u003e\n\u003c/p\u003e",
        "tags":  [
                     "p",
                     "strong",
                     "bdo",
                     "dir"
                 ]
    },
    {
        "id":  59,
        "category":  "初級",
        "title":  "改行可能位置の指定 (wbr)",
        "explanation":  "長いURLや英単語の途中で折り返してよい位置を \u003cwbr\u003e で指定し、レイアウト崩れを防ぎます。",
        "syntax":  "\u003cp\u003ehttps://example.com/\u003cwbr\u003every-long-path/\u003cwbr\u003eindex.html\u003c/p\u003e",
        "tip":  "wbrは画面幅が足りないときだけ改行され、十分な幅があれば何も表示されません。",
        "mission":  "p内にcodeとwbrを組み合わせて長いURLを記述してください。",
        "html":  "",
        "init":  "\u003cp\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/p\u003e",
        "goal":  "\u003cp\u003e\n  \u003ccode\u003ehttps://example.com/\u003cwbr\u003edocs/\u003cwbr\u003ereference.html\u003c/code\u003e\n\u003c/p\u003e",
        "tags":  [
                     "p",
                     "code",
                     "wbr"
                 ]
    },
    {
        "id":  60,
        "category":  "初級",
        "title":  "用語の初出定義 (dfn)",
        "explanation":  "文書内で初めて用語を定義する箇所に \u003cdfn\u003e を使い、\u003cp\u003e 内でその意味を説明します。",
        "syntax":  "\u003cp\u003e\u003cdfn\u003eDOM\u003c/dfn\u003eとは、HTMLをプログラムから操作するための仕組みです。\u003c/p\u003e",
        "tip":  "dfnはDefinitionの略で、その段落内で定義されている用語であることを示します。",
        "mission":  "p内にdfnとstrongを組み合わせて用語を定義してください。",
        "html":  "",
        "init":  "\u003cp\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/p\u003e",
        "goal":  "\u003cp\u003e\n  \u003cdfn\u003eAPI\u003c/dfn\u003eとは、\u003cstrong\u003eソフトウェア同士\u003c/strong\u003eをつなぐ窓口のことです。\n\u003c/p\u003e",
        "tags":  [
                     "p",
                     "dfn",
                     "strong"
                 ]
    },
    {
        "id":  61,
        "category":  "中級",
        "title":  "正規表現による入力検証",
        "explanation":  "\u003cform action=\"...\" method=\"post\"\u003e 内に \u003cinput pattern=\"...\" title=\"...\"\u003e を配置し、郵便番号などの形式を検証します。",
        "syntax":  "\u003cform action=\"/send\" method=\"post\"\u003e\u003clabel for=\"zip\"\u003e郵便番号\u003c/label\u003e\u003cinput id=\"zip\" type=\"text\" pattern=\"\\d{3}-\\d{4}\" title=\"123-4567の形式\" required\u003e\u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\u003c/form\u003e",
        "tip":  "pattern属性で正規表現を指定すると、送信時に自動でフォーマットチェックが行われます。",
        "mission":  "form（action, method）内にlabel、input（pattern, title, required）、buttonを記述してください。",
        "html":  "",
        "init":  "\u003cform action=\"/submit\" method=\"post\"\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform action=\"/submit\" method=\"post\"\u003e\n  \u003clabel for=\"zip\"\u003e郵便番号\u003c/label\u003e\n  \u003cinput id=\"zip\" type=\"text\" pattern=\"\\d{3}-\\d{4}\" title=\"例: 100-0001\" required\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "action",
                     "method",
                     "input",
                     "pattern"
                 ]
    },
    {
        "id":  62,
        "category":  "中級",
        "title":  "入力候補リスト (datalist)",
        "explanation":  "\u003cinput list=\"...\"\u003e と \u003cdatalist id=\"...\"\u003e を紐付け、自由入力と候補選択の両方ができる入力欄を作ります。",
        "syntax":  "\u003clabel for=\"lang\"\u003e言語\u003c/label\u003e\u003cinput id=\"lang\" list=\"langs\"\u003e\u003cdatalist id=\"langs\"\u003e\u003coption value=\"HTML\"\u003e\u003coption value=\"CSS\"\u003e\u003c/datalist\u003e",
        "tip":  "selectと異なり、datalistはリストにない値も自由に入力できます。",
        "mission":  "label、input（list属性）、datalist（id属性）、2つのoptionを記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel for=\"browser\"\u003eブラウザ\u003c/label\u003e\n  \u003cinput id=\"browser\" list=\"browsers\"\u003e\n  \u003cdatalist id=\"browsers\"\u003e\n    \u003coption value=\"Chrome\"\u003e\n    \u003coption value=\"Firefox\"\u003e\n  \u003c/datalist\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "input",
                     "datalist",
                     "option"
                 ]
    },
    {
        "id":  63,
        "category":  "中級",
        "title":  "複数ファイルアップロード",
        "explanation":  "\u003cinput type=\"file\" accept=\"...\" multiple\u003e を使い、画像ファイルのみを複数選択できるフォームを作成します。",
        "syntax":  "\u003cform enctype=\"multipart/form-data\"\u003e\u003clabel for=\"imgs\"\u003e画像\u003c/label\u003e\u003cinput id=\"imgs\" type=\"file\" accept=\"image/*\" multiple\u003e\u003cbutton type=\"submit\"\u003eアップロード\u003c/button\u003e\u003c/form\u003e",
        "tip":  "ファイルを送信するformにはenctype=\"multipart/form-data\"の指定が必要です。",
        "mission":  "form（enctype付き）内にlabel、input（type=file, accept, multiple）、buttonを記述してください。",
        "html":  "",
        "init":  "\u003cform enctype=\"multipart/form-data\"\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform enctype=\"multipart/form-data\"\u003e\n  \u003clabel for=\"photos\"\u003e写真を選択\u003c/label\u003e\n  \u003cinput id=\"photos\" type=\"file\" accept=\"image/*\" multiple\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "enctype",
                     "input",
                     "accept",
                     "multiple"
                 ]
    },
    {
        "id":  64,
        "category":  "中級",
        "title":  "レンジスライダーと出力連動",
        "explanation":  "\u003cinput type=\"range\" min=\"...\" max=\"...\"\u003e と \u003coutput\u003e を組み合わせて音量や明るさの調整UIを作ります。",
        "syntax":  "\u003cform\u003e\u003clabel for=\"vol\"\u003e音量\u003c/label\u003e\u003cinput id=\"vol\" type=\"range\" min=\"0\" max=\"100\" value=\"50\"\u003e\u003coutput for=\"vol\"\u003e50\u003c/output\u003e\u003c/form\u003e",
        "tip":  "rangeは正確な数値よりも直感的な割合の調整に向いています。",
        "mission":  "form内にlabel、input（type=range, min, max, value）、output（for付き）を記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel for=\"vol\"\u003e音量\u003c/label\u003e\n  \u003cinput id=\"vol\" type=\"range\" min=\"0\" max=\"100\" value=\"50\"\u003e\n  \u003coutput for=\"vol\"\u003e50\u003c/output\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "input",
                     "output",
                     "for"
                 ]
    },
    {
        "id":  65,
        "category":  "中級",
        "title":  "自動補完 (autocomplete)",
        "explanation":  "\u003cinput\u003e に autocomplete=\"email\" などを指定し、ブラウザの保存情報からスムーズに入力できるようにします。",
        "syntax":  "\u003cform\u003e\u003clabel for=\"mail\"\u003eメール\u003c/label\u003e\u003cinput id=\"mail\" type=\"email\" autocomplete=\"email\" required\u003e\u003cbutton type=\"submit\"\u003e次へ\u003c/button\u003e\u003c/form\u003e",
        "tip":  "適切なautocomplete値を設定すると、ユーザーの入力の手間を大幅に減らせます。",
        "mission":  "form内にlabel、input（type=email, autocomplete, required）、buttonを記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel for=\"mail\"\u003eメールアドレス\u003c/label\u003e\n  \u003cinput id=\"mail\" type=\"email\" autocomplete=\"email\" required\u003e\n  \u003cbutton type=\"submit\"\u003e次へ\u003c/button\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "input",
                     "autocomplete",
                     "required"
                 ]
    },
    {
        "id":  66,
        "category":  "中級",
        "title":  "送信ボタンとリセットボタン",
        "explanation":  "フォーム内に type=\"submit\" と type=\"reset\" の2つの \u003cbutton\u003e を配置し、入力内容の送信と初期化を可能にします。",
        "syntax":  "\u003cform\u003e\u003clabel for=\"n\"\u003e名前\u003c/label\u003e\u003cinput id=\"n\" type=\"text\"\u003e\u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\u003cbutton type=\"reset\"\u003eクリア\u003c/button\u003e\u003c/form\u003e",
        "tip":  "type属性を省略したbuttonはデフォルトでsubmitとして動作するため、明示的に書くのが安全です。",
        "mission":  "form内にlabel、input、submitボタン、resetボタンを記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel for=\"name\"\u003eお名前\u003c/label\u003e\n  \u003cinput id=\"name\" type=\"text\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cbutton type=\"reset\"\u003eリセット\u003c/button\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "input",
                     "button",
                     "type"
                 ]
    },
    {
        "id":  67,
        "category":  "中級",
        "title":  "電話番号入力とパターン",
        "explanation":  "type=\"tel\" と pattern=\"[0-9]{2,4}-[0-9]{2,4}-[0-9]{4}\" を組み合わせた電話番号入力欄を作成します。",
        "syntax":  "\u003cform\u003e\u003clabel for=\"tel\"\u003e電話番号\u003c/label\u003e\u003cinput id=\"tel\" type=\"tel\" pattern=\"[0-9]{2,4}-[0-9]{2,4}-[0-9]{4}\" placeholder=\"03-1234-5678\"\u003e\u003c/form\u003e",
        "tip":  "type=\"tel\"を指定すると、スマートフォンで数字キーパッドが表示されます。",
        "mission":  "form内にlabel、input（type=tel, pattern, placeholder）を記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel for=\"tel\"\u003e電話番号\u003c/label\u003e\n  \u003cinput id=\"tel\" type=\"tel\" pattern=\"[0-9]{2,4}-[0-9]{2,4}-[0-9]{4}\" placeholder=\"03-1234-5678\"\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "input",
                     "pattern",
                     "placeholder"
                 ]
    },
    {
        "id":  68,
        "category":  "中級",
        "title":  "複数選択可能なセレクトボックス",
        "explanation":  "\u003cselect multiple\u003e を使い、複数の \u003coption\u003e を同時に選択できるリストボックスを作成します。",
        "syntax":  "\u003cform\u003e\u003clabel for=\"skills\"\u003eスキル\u003c/label\u003e\u003cselect id=\"skills\" multiple\u003e\u003coption value=\"html\"\u003eHTML\u003c/option\u003e\u003coption value=\"css\"\u003eCSS\u003c/option\u003e\u003c/select\u003e\u003c/form\u003e",
        "tip":  "CtrlキーやShiftキーを押しながらクリックすることで複数選択が可能になります。",
        "mission":  "form内にlabel、select（multiple付き）、3つのoptionを記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel for=\"skills\"\u003e得意分野\u003c/label\u003e\n  \u003cselect id=\"skills\" multiple\u003e\n    \u003coption value=\"html\"\u003eHTML\u003c/option\u003e\n    \u003coption value=\"css\"\u003eCSS\u003c/option\u003e\n    \u003coption value=\"js\"\u003eJavaScript\u003c/option\u003e\n  \u003c/select\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "select",
                     "multiple",
                     "option"
                 ]
    },
    {
        "id":  69,
        "category":  "中級",
        "title":  "グループ単位の無効化 (fieldset disabled)",
        "explanation":  "\u003cfieldset disabled\u003e を使い、配下のすべての入力欄とボタンをまとめて無効化します。",
        "syntax":  "\u003cform\u003e\u003cfieldset disabled\u003e\u003clegend\u003e管理者設定\u003c/legend\u003e\u003clabel for=\"k\"\u003eキー\u003c/label\u003e\u003cinput id=\"k\" type=\"text\"\u003e\u003c/fieldset\u003e\u003c/form\u003e",
        "tip":  "fieldsetにdisabledを付けると、個々のinputにdisabledを書く手間を省けます。",
        "mission":  "form内にfieldset（disabled付き）、legend、label、inputを記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003cfieldset disabled\u003e\n    \u003clegend\u003eロック中\u003c/legend\u003e\n    \u003clabel for=\"key\"\u003eAPIキー\u003c/label\u003e\n    \u003cinput id=\"key\" type=\"text\" value=\"secret\"\u003e\n  \u003c/fieldset\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "fieldset",
                     "disabled",
                     "legend",
                     "input"
                 ]
    },
    {
        "id":  70,
        "category":  "中級",
        "title":  "列グループのスタイル用構造 (colgroup)",
        "explanation":  "\u003ctable\u003e 内に \u003ccolgroup\u003e と \u003ccol\u003e を配置し、列単位で幅やクラスを指定できる構造を作ります。",
        "syntax":  "\u003ctable\u003e\u003ccolgroup\u003e\u003ccol class=\"name\"\u003e\u003ccol class=\"price\"\u003e\u003c/colgroup\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e品名\u003c/th\u003e\u003cth\u003e価格\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003e本\u003c/td\u003e\u003ctd\u003e500\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e",
        "tip":  "colgroupはcaptionの直後、theadの前に配置します。",
        "mission":  "table内にcolgroup（2つのcol）、thead、tbodyを記述してください。",
        "html":  "",
        "init":  "\u003ctable\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/table\u003e",
        "goal":  "\u003ctable\u003e\n  \u003ccolgroup\u003e\n    \u003ccol class=\"col-name\"\u003e\n    \u003ccol class=\"col-price\"\u003e\n  \u003c/colgroup\u003e\n  \u003cthead\u003e\u003ctr\u003e\u003cth\u003e品名\u003c/th\u003e\u003cth\u003e価格\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n  \u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eノート\u003c/td\u003e\u003ctd\u003e200\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\n\u003c/table\u003e",
        "tags":  [
                     "table",
                     "colgroup",
                     "col",
                     "thead",
                     "tbody"
                 ]
    },
    {
        "id":  71,
        "category":  "中級",
        "title":  "開始番号と逆順リスト",
        "explanation":  "\u003col start=\"10\" reversed\u003e を使い、10からカウントダウンする逆順の番号付きリストを作成します。",
        "syntax":  "\u003col start=\"3\" reversed\u003e\u003cli\u003e3位\u003c/li\u003e\u003cli\u003e2位\u003c/li\u003e\u003cli\u003e1位\u003c/li\u003e\u003c/ol\u003e",
        "tip":  "reversed属性を付けると番号が降順に振られます。",
        "mission":  "section内にh2とol（start=\"3\", reversed付き）、3つのliを記述してください。",
        "html":  "",
        "init":  "\u003csection\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/section\u003e",
        "goal":  "\u003csection\u003e\n  \u003ch2\u003eトップ3\u003c/h2\u003e\n  \u003col start=\"3\" reversed\u003e\n    \u003cli\u003e第3位\u003c/li\u003e\n    \u003cli\u003e第2位\u003c/li\u003e\n    \u003cli\u003e第1位\u003c/li\u003e\n  \u003c/ol\u003e\n\u003c/section\u003e",
        "tags":  [
                     "section",
                     "h2",
                     "ol",
                     "start",
                     "reversed"
                 ]
    },
    {
        "id":  72,
        "category":  "中級",
        "title":  "定義リストのdivグループ化",
        "explanation":  "\u003cdl\u003e 内で \u003cdt\u003e と \u003cdd\u003e の各ペアを \u003cdiv\u003e で囲み、CSSでのレイアウトや装飾をしやすい構造にします。",
        "syntax":  "\u003cdl\u003e\u003cdiv\u003e\u003cdt\u003e名前\u003c/dt\u003e\u003cdd\u003e太郎\u003c/dd\u003e\u003c/div\u003e\u003cdiv\u003e\u003cdt\u003e年齢\u003c/dt\u003e\u003cdd\u003e20歳\u003c/dd\u003e\u003c/div\u003e\u003c/dl\u003e",
        "tip":  "HTML5の仕様上、dlの直下にdivを置くことは正式に許可されています。",
        "mission":  "dl内に2つのdivを置き、それぞれにdtとddを記述してください。",
        "html":  "",
        "init":  "\u003cdl\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/dl\u003e",
        "goal":  "\u003cdl\u003e\n  \u003cdiv\u003e\n    \u003cdt\u003e名称\u003c/dt\u003e\n    \u003cdd\u003eWeb講座\u003c/dd\u003e\n  \u003c/div\u003e\n  \u003cdiv\u003e\n    \u003cdt\u003e期間\u003c/dt\u003e\n    \u003cdd\u003e3ヶ月\u003c/dd\u003e\n  \u003c/div\u003e\n\u003c/dl\u003e",
        "tags":  [
                     "dl",
                     "div",
                     "dt",
                     "dd"
                 ]
    },
    {
        "id":  73,
        "category":  "中級",
        "title":  "字幕付き動画プレーヤー",
        "explanation":  "\u003cvideo controls\u003e 内に \u003csource\u003e と字幕用の \u003ctrack kind=\"subtitles\" src=\"...\" srclang=\"ja\"\u003e を配置します。",
        "syntax":  "\u003cvideo controls\u003e\u003csource src=\"v.mp4\" type=\"video/mp4\"\u003e\u003ctrack kind=\"subtitles\" src=\"ja.vtt\" srclang=\"ja\" label=\"日本語\"\u003e\u003c/video\u003e",
        "tip":  "track要素でWebVTT形式の字幕ファイルを指定すると、プレイヤーに字幕切替ボタンが表示されます。",
        "mission":  "video（controls付き）内にsourceとtrack（kind, src, srclang, label）を記述してください。",
        "html":  "",
        "init":  "\u003cvideo controls\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/video\u003e",
        "goal":  "\u003cvideo controls\u003e\n  \u003csource src=\"lesson.mp4\" type=\"video/mp4\"\u003e\n  \u003ctrack kind=\"subtitles\" src=\"sub_ja.vtt\" srclang=\"ja\" label=\"日本語\"\u003e\n\u003c/video\u003e",
        "tags":  [
                     "video",
                     "controls",
                     "source",
                     "track",
                     "srclang"
                 ]
    },
    {
        "id":  74,
        "category":  "中級",
        "title":  "初期展開状態のアコーディオン",
        "explanation":  "\u003cdetails open\u003e を使い、最初から開いた状態の折りたたみセクションを作成し、中にリストを配置します。",
        "syntax":  "\u003cdetails open\u003e\u003csummary\u003e目次\u003c/summary\u003e\u003cul\u003e\u003cli\u003e第1章\u003c/li\u003e\u003cli\u003e第2章\u003c/li\u003e\u003c/ul\u003e\u003c/details\u003e",
        "tip":  "open属性を付けると、ページ読み込み時から中身が表示された状態になります。",
        "mission":  "details（open付き）内にsummaryとul（liを2つ）を記述してください。",
        "html":  "",
        "init":  "\u003cdetails open\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/details\u003e",
        "goal":  "\u003cdetails open\u003e\n  \u003csummary\u003e詳細メニュー\u003c/summary\u003e\n  \u003cul\u003e\n    \u003cli\u003e概要\u003c/li\u003e\n    \u003cli\u003e料金\u003c/li\u003e\n  \u003c/ul\u003e\n\u003c/details\u003e",
        "tags":  [
                     "details",
                     "open",
                     "summary",
                     "ul",
                     "li"
                 ]
    },
    {
        "id":  75,
        "category":  "中級",
        "title":  "サンドボックス化されたiframe",
        "explanation":  "外部コンテンツを安全に埋め込むため、\u003ciframe\u003e に sandbox 属性と loading=\"lazy\" を設定します。",
        "syntax":  "\u003ciframe src=\"https://example.com\" title=\"ウィジェット\" sandbox=\"allow-scripts\" loading=\"lazy\"\u003e\u003c/iframe\u003e",
        "tip":  "sandbox属性を付けると、スクリプト実行やフォーム送信などの危険な動作を制限できます。",
        "mission":  "div内にiframeを配置し、src、title、sandbox、loading=\"lazy\"を指定してください。",
        "html":  "",
        "init":  "\u003cdiv\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/div\u003e",
        "goal":  "\u003cdiv\u003e\n  \u003ciframe src=\"https://example.com/widget\" title=\"外部ウィジェット\" sandbox=\"allow-scripts\" loading=\"lazy\"\u003e\u003c/iframe\u003e\n\u003c/div\u003e",
        "tags":  [
                     "div",
                     "iframe",
                     "title",
                     "sandbox",
                     "loading"
                 ]
    },
    {
        "id":  76,
        "category":  "中級",
        "title":  "開閉ボタンとARIA属性",
        "explanation":  "メニューやアコーディオンの開閉ボタンに aria-expanded=\"false\" と aria-controls=\"...\" を設定します。",
        "syntax":  "\u003cbutton type=\"button\" aria-expanded=\"false\" aria-controls=\"menu\"\u003eメニュー\u003c/button\u003e\u003cul id=\"menu\" hidden\u003e\u003cli\u003e項目\u003c/li\u003e\u003c/ul\u003e",
        "tip":  "aria-expandedは現在の開閉状態を支援技術に伝える重要な属性です。",
        "mission":  "button（aria-expanded, aria-controls）と、対応するidとhiddenを持つulを記述してください。",
        "html":  "",
        "init":  "\u003cdiv\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/div\u003e",
        "goal":  "\u003cdiv\u003e\n  \u003cbutton type=\"button\" aria-expanded=\"false\" aria-controls=\"nav-menu\"\u003eメニュー\u003c/button\u003e\n  \u003cul id=\"nav-menu\" hidden\u003e\n    \u003cli\u003eホーム\u003c/li\u003e\n  \u003c/ul\u003e\n\u003c/div\u003e",
        "tags":  [
                     "div",
                     "button",
                     "aria-expanded",
                     "aria-controls",
                     "ul"
                 ]
    },
    {
        "id":  77,
        "category":  "中級",
        "title":  "現在ページを示すナビゲーション",
        "explanation":  "ナビゲーション内の現在のページを表すリンクに aria-current=\"page\" を指定します。",
        "syntax":  "\u003cnav\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"/\" aria-current=\"page\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"/about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e",
        "tip":  "見た目だけでなくaria-current=\"page\"を付けることで、支援技術にも現在地が伝わります。",
        "mission":  "nav内にul、li、aを配置し、最初のaにaria-current=\"page\"を指定してください。",
        "html":  "",
        "init":  "\u003cnav\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/nav\u003e",
        "goal":  "\u003cnav\u003e\n  \u003cul\u003e\n    \u003cli\u003e\u003ca href=\"/\" aria-current=\"page\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\n    \u003cli\u003e\u003ca href=\"/about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\n  \u003c/ul\u003e\n\u003c/nav\u003e",
        "tags":  [
                     "nav",
                     "ul",
                     "li",
                     "a",
                     "aria-current"
                 ]
    },
    {
        "id":  78,
        "category":  "中級",
        "title":  "入力欄と補足説明の紐付け",
        "explanation":  "\u003cinput\u003e に aria-describedby=\"...\" を指定し、パスワード条件などの補足テキスト \u003cp id=\"...\"\u003e と紐付けます。",
        "syntax":  "\u003clabel for=\"pw\"\u003eパスワード\u003c/label\u003e\u003cinput id=\"pw\" type=\"password\" aria-describedby=\"pw-hint\"\u003e\u003cp id=\"pw-hint\"\u003e8文字以上で入力してください。\u003c/p\u003e",
        "tip":  "aria-describedbyを使うと、入力欄にフォーカスした際に補足説明も読み上げられます。",
        "mission":  "label、input（aria-describedby付き）、対応するidを持つpを記述してください。",
        "html":  "",
        "init":  "\u003cdiv\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/div\u003e",
        "goal":  "\u003cdiv\u003e\n  \u003clabel for=\"pw\"\u003eパスワード\u003c/label\u003e\n  \u003cinput id=\"pw\" type=\"password\" aria-describedby=\"pw-hint\"\u003e\n  \u003cp id=\"pw-hint\"\u003e半角英数8文字以上\u003c/p\u003e\n\u003c/div\u003e",
        "tags":  [
                     "div",
                     "label",
                     "input",
                     "aria-describedby",
                     "p"
                 ]
    },
    {
        "id":  79,
        "category":  "中級",
        "title":  "ライブリージョンによる通知",
        "explanation":  "動的に更新される通知メッセージを支援技術に知らせるため、role=\"alert\" と aria-live=\"polite\" を設定します。",
        "syntax":  "\u003cdiv role=\"alert\" aria-live=\"polite\"\u003e\u003cp\u003e保存が完了しました。\u003c/p\u003e\u003c/div\u003e",
        "tip":  "aria-live=\"polite\"は、現在の読み上げが終わったタイミングで通知を読み上げます。",
        "mission":  "div（role=\"alert\", aria-live=\"polite\"）内にpを記述してください。",
        "html":  "",
        "init":  "\u003c!-- ここに記述 --\u003e",
        "goal":  "\u003cdiv role=\"alert\" aria-live=\"polite\"\u003e\n  \u003cp\u003e変更が保存されました。\u003c/p\u003e\n\u003c/div\u003e",
        "tags":  [
                     "div",
                     "role",
                     "aria-live",
                     "p"
                 ]
    },
    {
        "id":  80,
        "category":  "中級",
        "title":  "アイコンリンクのアクセシビリティ",
        "explanation":  "テキストのないアイコンだけのリンクでは、\u003ca\u003e に aria-label を付け、中の \u003csvg\u003e には aria-hidden=\"true\" を指定します。",
        "syntax":  "\u003ca href=\"/search\" aria-label=\"検索\"\u003e\u003csvg aria-hidden=\"true\" width=\"24\" height=\"24\"\u003e\u003ccircle cx=\"12\" cy=\"12\" r=\"10\" /\u003e\u003c/svg\u003e\u003c/a\u003e",
        "tip":  "装飾用のSVGにaria-hidden=\"true\"を付けることで、不要な読み上げを防げます。",
        "mission":  "a（href, aria-label）内にsvg（aria-hidden=\"true\"）とcircleを記述してください。",
        "html":  "",
        "init":  "\u003c!-- ここに記述 --\u003e",
        "goal":  "\u003ca href=\"/home\" aria-label=\"ホームへ戻る\"\u003e\n  \u003csvg aria-hidden=\"true\" width=\"24\" height=\"24\"\u003e\n    \u003ccircle cx=\"12\" cy=\"12\" r=\"10\" /\u003e\n  \u003c/svg\u003e\n\u003c/a\u003e",
        "tags":  [
                     "a",
                     "aria-label",
                     "svg",
                     "aria-hidden",
                     "circle"
                 ]
    },
    {
        "id":  81,
        "category":  "中級",
        "title":  "装飾画像のalt=\" \"指定",
        "explanation":  "意味を持たない装飾用の画像には alt=\"\"（空文字）を指定し、スクリーンリーダーに無視させます。",
        "syntax":  "\u003cdiv\u003e\u003cimg src=\"deco.png\" alt=\"\"\u003e\u003cspan\u003e重要なお知らせ\u003c/span\u003e\u003c/div\u003e",
        "tip":  "alt属性自体を省略するとファイル名が読み上げられてしまうため、必ずalt=\"\"を書きます。",
        "mission":  "div内にimg（alt=\"\"）とspanを記述してください。",
        "html":  "",
        "init":  "\u003cdiv\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/div\u003e",
        "goal":  "\u003cdiv\u003e\n  \u003cimg src=\"divider.png\" alt=\"\"\u003e\n  \u003cspan\u003e新着情報\u003c/span\u003e\n\u003c/div\u003e",
        "tags":  [
                     "div",
                     "img",
                     "alt",
                     "span"
                 ]
    },
    {
        "id":  82,
        "category":  "中級",
        "title":  "テーブルと説明文の紐付け",
        "explanation":  "\u003ctable\u003e に aria-describedby=\"...\" を指定し、表の詳しい解説を書いた \u003cp id=\"...\"\u003e と関連付けます。",
        "syntax":  "\u003cp id=\"tbl-desc\"\u003e2025年度の四半期ごとの売上推移です。\u003c/p\u003e\u003ctable aria-describedby=\"tbl-desc\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e期\u003c/th\u003e\u003cth\u003e売上\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003c/table\u003e",
        "tip":  "captionは簡潔なタイトル、aria-describedbyは補足説明という使い分けができます。",
        "mission":  "p（id付き）とtable（aria-describedby付き）を記述してください。",
        "html":  "",
        "init":  "\u003cdiv\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/div\u003e",
        "goal":  "\u003cdiv\u003e\n  \u003cp id=\"sales-desc\"\u003e単位は万円です。\u003c/p\u003e\n  \u003ctable aria-describedby=\"sales-desc\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003e月\u003c/th\u003e\u003cth\u003e売上\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003ctr\u003e\u003ctd\u003e4月\u003c/td\u003e\u003ctd\u003e500\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
        "tags":  [
                     "div",
                     "p",
                     "table",
                     "aria-describedby",
                     "thead"
                 ]
    },
    {
        "id":  83,
        "category":  "中級",
        "title":  "グループ見出しの紐付け (aria-labelledby)",
        "explanation":  "\u003csection\u003e に aria-labelledby=\"...\" を指定し、中の見出し \u003ch2 id=\"...\"\u003e をセクションのラベルとして紐付けます。",
        "syntax":  "\u003csection aria-labelledby=\"sec-title\"\u003e\u003ch2 id=\"sec-title\"\u003eサービス紹介\u003c/h2\u003e\u003cp\u003e概要\u003c/p\u003e\u003c/section\u003e",
        "tip":  "aria-labelledbyを使うと、既存のHTML要素のテキストをそのままラベルとして参照できます。",
        "mission":  "section（aria-labelledby付き）内にh2（id付き）とpを記述してください。",
        "html":  "",
        "init":  "\u003c!-- ここに記述 --\u003e",
        "goal":  "\u003csection aria-labelledby=\"feat-heading\"\u003e\n  \u003ch2 id=\"feat-heading\"\u003e主な機能\u003c/h2\u003e\n  \u003cp\u003e高速で安全な処理を実現します。\u003c/p\u003e\n\u003c/section\u003e",
        "tags":  [
                     "section",
                     "aria-labelledby",
                     "h2",
                     "id",
                     "p"
                 ]
    },
    {
        "id":  84,
        "category":  "中級",
        "title":  "ノーバリデーション送信 (novalidate)",
        "explanation":  "独自のJavaScriptで検証を行うため、\u003cform novalidate\u003e を指定してブラウザ標準の検証UIを無効化します。",
        "syntax":  "\u003cform novalidate\u003e\u003clabel for=\"e\"\u003eメール\u003c/label\u003e\u003cinput id=\"e\" type=\"email\" required\u003e\u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\u003c/form\u003e",
        "tip":  "novalidateを付けても、HTML上のrequiredやtype=\"email\"の意味自体は維持されます。",
        "mission":  "form（novalidate付き）内にlabel、input（type=email, required）、buttonを記述してください。",
        "html":  "",
        "init":  "\u003cform novalidate\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform novalidate\u003e\n  \u003clabel for=\"email\"\u003eメール\u003c/label\u003e\n  \u003cinput id=\"email\" type=\"email\" required\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "novalidate",
                     "label",
                     "input",
                     "button"
                 ]
    },
    {
        "id":  85,
        "category":  "中級",
        "title":  "画像遅延読み込みと非同期デコード",
        "explanation":  "\u003cimg\u003e に loading=\"lazy\" と decoding=\"async\" を指定し、ページの初期表示速度を最適化します。",
        "syntax":  "\u003cfigure\u003e\u003cimg src=\"photo.jpg\" alt=\"風景\" loading=\"lazy\" decoding=\"async\"\u003e\u003cfigcaption\u003e景色\u003c/figcaption\u003e\u003c/figure\u003e",
        "tip":  "loading=\"lazy\"は画面外にある画像の読み込みをスクロール時まで遅らせます。",
        "mission":  "figure内にimg（loading=\"lazy\", decoding=\"async\"付き）とfigcaptionを記述してください。",
        "html":  "",
        "init":  "\u003cfigure\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/figure\u003e",
        "goal":  "\u003cfigure\u003e\n  \u003cimg src=\"gallery.jpg\" alt=\"展示写真\" loading=\"lazy\" decoding=\"async\"\u003e\n  \u003cfigcaption\u003eギャラリー写真\u003c/figcaption\u003e\n\u003c/figure\u003e",
        "tags":  [
                     "figure",
                     "img",
                     "loading",
                     "decoding",
                     "figcaption"
                 ]
    },
    {
        "id":  86,
        "category":  "中級",
        "title":  "自動再生動画の必須属性",
        "explanation":  "背景動画などで自動再生させる \u003cvideo\u003e には、autoplay、muted、loop、playsinline を組み合わせて指定します。",
        "syntax":  "\u003cvideo autoplay muted loop playsinline\u003e\u003csource src=\"bg.mp4\" type=\"video/mp4\"\u003e\u003c/video\u003e",
        "tip":  "現在のブラウザではmuted（消音）がないとautoplayがブロックされます。",
        "mission":  "video（autoplay, muted, loop, playsinline付き）内にsourceを記述してください。",
        "html":  "",
        "init":  "\u003cdiv\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/div\u003e",
        "goal":  "\u003cdiv\u003e\n  \u003cvideo autoplay muted loop playsinline\u003e\n    \u003csource src=\"hero.mp4\" type=\"video/mp4\"\u003e\n  \u003c/video\u003e\n\u003c/div\u003e",
        "tags":  [
                     "div",
                     "video",
                     "autoplay",
                     "muted",
                     "playsinline"
                 ]
    },
    {
        "id":  87,
        "category":  "中級",
        "title":  "単一値のみの選択 (select disabled option)",
        "explanation":  "\u003cselect\u003e の先頭に disabled selected な \u003coption\u003e を置き、未選択時のプレースホルダーとして機能させます。",
        "syntax":  "\u003clabel for=\"c\"\u003e国\u003c/label\u003e\u003cselect id=\"c\" required\u003e\u003coption value=\"\" disabled selected\u003e選択してください\u003c/option\u003e\u003coption value=\"jp\"\u003e日本\u003c/option\u003e\u003c/select\u003e",
        "tip":  "先頭optionのvalueを空にすることで、required属性による未選択チェックが有効になります。",
        "mission":  "labelとselect（required付き）を配置し、disabled selectedのoptionと通常のoptionを記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel for=\"country\"\u003e国\u003c/label\u003e\n  \u003cselect id=\"country\" required\u003e\n    \u003coption value=\"\" disabled selected\u003e選択してください\u003c/option\u003e\n    \u003coption value=\"jp\"\u003e日本\u003c/option\u003e\n  \u003c/select\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "select",
                     "option",
                     "disabled"
                 ]
    },
    {
        "id":  88,
        "category":  "中級",
        "title":  "入力モードの最適化 (inputmode)",
        "explanation":  "数値キーボードを出したいがスピンボタンは不要な場合、type=\"text\" に inputmode=\"numeric\" を指定します。",
        "syntax":  "\u003clabel for=\"pin\"\u003e暗証番号\u003c/label\u003e\u003cinput id=\"pin\" type=\"text\" inputmode=\"numeric\" pattern=\"[0-9]{4}\"\u003e",
        "tip":  "クレジットカード番号や郵便番号など、数値計算しない数字列に最適です。",
        "mission":  "labelとinput（type=text, inputmode=\"numeric\", pattern）を記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel for=\"pin\"\u003e暗証番号\u003c/label\u003e\n  \u003cinput id=\"pin\" type=\"text\" inputmode=\"numeric\" pattern=\"[0-9]{4}\"\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "input",
                     "inputmode",
                     "pattern"
                 ]
    },
    {
        "id":  89,
        "category":  "中級",
        "title":  "Enterキーラベルのカスタマイズ",
        "explanation":  "モバイル端末の仮想キーボードの決定キー表示を enterkeyhint=\"search\" でカスタマイズします。",
        "syntax":  "\u003cform\u003e\u003clabel for=\"s\"\u003e検索\u003c/label\u003e\u003cinput id=\"s\" type=\"search\" enterkeyhint=\"search\"\u003e\u003c/form\u003e",
        "tip":  "enterkeyhintにはsearch、send、next、doneなどを指定できます。",
        "mission":  "form内にlabelとinput（type=search, enterkeyhint=\"search\"）を記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel for=\"q\"\u003e商品検索\u003c/label\u003e\n  \u003cinput id=\"q\" type=\"search\" enterkeyhint=\"search\"\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "input",
                     "enterkeyhint"
                 ]
    },
    {
        "id":  90,
        "category":  "中級",
        "title":  "フォーム外の送信ボタン (form属性)",
        "explanation":  "\u003cform id=\"...\"\u003e の外にある \u003cbutton form=\"...\"\u003e から、指定したフォームを送信できるように紐付けます。",
        "syntax":  "\u003cform id=\"my-form\"\u003e\u003cinput type=\"text\" name=\"title\"\u003e\u003c/form\u003e\u003cbutton type=\"submit\" form=\"my-form\"\u003e保存\u003c/button\u003e",
        "tip":  "モーダルのフッターにボタンを置きたい場合などに便利です。",
        "mission":  "form（id付き）とinput、そしてformの外にbutton（form属性付き）を記述してください。",
        "html":  "",
        "init":  "\u003cdiv\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/div\u003e",
        "goal":  "\u003cdiv\u003e\n  \u003cform id=\"edit-form\"\u003e\u003cinput type=\"text\" name=\"title\"\u003e\u003c/form\u003e\n  \u003cbutton type=\"submit\" form=\"edit-form\"\u003e保存\u003c/button\u003e\n\u003c/div\u003e",
        "tags":  [
                     "div",
                     "form",
                     "input",
                     "button"
                 ]
    },
    {
        "id":  91,
        "category":  "上級",
        "title":  "アクセシブルなタブUI構造",
        "explanation":  "role=\"tablist\" 内に role=\"tab\" の \u003cbutton\u003e（aria-selected, aria-controls）と、対応する role=\"tabpanel\" の \u003cdiv\u003e を構築します。",
        "syntax":  "\u003cdiv role=\"tablist\"\u003e\u003cbutton role=\"tab\" aria-selected=\"true\" aria-controls=\"panel1\" id=\"tab1\"\u003eタブ1\u003c/button\u003e\u003c/div\u003e\u003cdiv role=\"tabpanel\" id=\"panel1\" aria-labelledby=\"tab1\"\u003e\u003cp\u003e内容1\u003c/p\u003e\u003c/div\u003e",
        "tip":  "タブUIはWAI-ARIAの代表的なパターンで、aria-selectedで選択状態を示します。",
        "mission":  "role=\"tablist\"のdiv内にrole=\"tab\"のbutton、その下にrole=\"tabpanel\"のdivを記述してください。",
        "html":  "",
        "init":  "\u003cdiv\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/div\u003e",
        "goal":  "\u003cdiv\u003e\n  \u003cdiv role=\"tablist\"\u003e\n    \u003cbutton type=\"button\" role=\"tab\" aria-selected=\"true\" aria-controls=\"p1\" id=\"t1\"\u003e概要\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv role=\"tabpanel\" id=\"p1\" aria-labelledby=\"t1\"\u003e\n    \u003cp\u003e詳細情報です。\u003c/p\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
        "tags":  [
                     "div",
                     "role",
                     "button",
                     "aria-selected",
                     "aria-controls"
                 ]
    },
    {
        "id":  92,
        "category":  "上級",
        "title":  "モーダルダイアログとARIA",
        "explanation":  "\u003cdialog aria-labelledby=\"...\" aria-modal=\"true\"\u003e 内に見出し \u003ch2\u003e と \u003cform method=\"dialog\"\u003e を配置し、送信で閉じられる構造にします。",
        "syntax":  "\u003cdialog open aria-labelledby=\"dlg-title\" aria-modal=\"true\"\u003e\u003ch2 id=\"dlg-title\"\u003e確認\u003c/h2\u003e\u003cform method=\"dialog\"\u003e\u003cbutton value=\"ok\"\u003eOK\u003c/button\u003e\u003c/form\u003e\u003c/dialog\u003e",
        "tip":  "formのmethod=\"dialog\"を使うと、ボタン送信時にページ遷移せずdialogが閉じます。",
        "mission":  "dialog（open, aria-labelledby, aria-modal）内にh2とform（method=\"dialog\"）とbuttonを記述してください。",
        "html":  "",
        "init":  "\u003c!-- ここに記述 --\u003e",
        "goal":  "\u003cdialog open aria-labelledby=\"dlg-title\" aria-modal=\"true\"\u003e\n  \u003ch2 id=\"dlg-title\"\u003e削除の確認\u003c/h2\u003e\n  \u003cform method=\"dialog\"\u003e\n    \u003cbutton value=\"cancel\"\u003eキャンセル\u003c/button\u003e\n    \u003cbutton value=\"confirm\"\u003e削除\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/dialog\u003e",
        "tags":  [
                     "dialog",
                     "aria-labelledby",
                     "aria-modal",
                     "form",
                     "button"
                 ]
    },
    {
        "id":  93,
        "category":  "上級",
        "title":  "エラー状態のフォームとARIA",
        "explanation":  "入力エラー時に \u003cinput aria-invalid=\"true\" aria-describedby=\"...\"\u003e とエラーメッセージ \u003cspan id=\"...\" role=\"alert\"\u003e を連動させます。",
        "syntax":  "\u003cform\u003e\u003clabel for=\"mail\"\u003eメール\u003c/label\u003e\u003cinput id=\"mail\" type=\"email\" aria-invalid=\"true\" aria-describedby=\"err\"\u003e\u003cspan id=\"err\" role=\"alert\"\u003e形式が不正です\u003c/span\u003e\u003c/form\u003e",
        "tip":  "aria-invalid=\"true\"により、支援技術がエラー状態であることを即座に伝えます。",
        "mission":  "form内にlabel、input（aria-invalid=\"true\", aria-describedby）、span（id, role=\"alert\"）を記述してください。",
        "html":  "",
        "init":  "\u003cform\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/form\u003e",
        "goal":  "\u003cform\u003e\n  \u003clabel for=\"email\"\u003eメールアドレス\u003c/label\u003e\n  \u003cinput id=\"email\" type=\"email\" aria-invalid=\"true\" aria-describedby=\"email-err\"\u003e\n  \u003cspan id=\"email-err\" role=\"alert\"\u003e正しい形式で入力してください\u003c/span\u003e\n\u003c/form\u003e",
        "tags":  [
                     "form",
                     "label",
                     "input",
                     "aria-invalid",
                     "role"
                 ]
    },
    {
        "id":  94,
        "category":  "上級",
        "title":  "マイクロデータによる商品情報",
        "explanation":  "Schema.orgの語彙を使い、itemscope、itemtype、itemprop を組み合わせて検索エンジンに商品情報を構造化データとして伝えます。",
        "syntax":  "\u003carticle itemscope itemtype=\"https://schema.org/Product\"\u003e\u003ch2 itemprop=\"name\"\u003e本\u003c/h2\u003e\u003cspan itemprop=\"price\"\u003e1500\u003c/span\u003e\u003c/article\u003e",
        "tip":  "itemscopeは構造化データの範囲を定義し、itempropで各プロパティを指定します。",
        "mission":  "article（itemscope, itemtype）内にh2（itemprop=\"name\"）とspan（itemprop=\"price\"）を記述してください。",
        "html":  "",
        "init":  "\u003c!-- ここに記述 --\u003e",
        "goal":  "\u003carticle itemscope itemtype=\"https://schema.org/Product\"\u003e\n  \u003ch2 itemprop=\"name\"\u003eHTML完全ガイド\u003c/h2\u003e\n  \u003cspan itemprop=\"price\"\u003e2400\u003c/span\u003e\n\u003c/article\u003e",
        "tags":  [
                     "article",
                     "itemscope",
                     "itemtype",
                     "h2",
                     "itemprop"
                 ]
    },
    {
        "id":  95,
        "category":  "上級",
        "title":  "マイクロデータによる記事情報",
        "explanation":  "Articleスキーマを用いて、\u003carticle itemscope itemtype=\"...\"\u003e 内に見出し itemprop=\"headline\" と公開日 \u003ctime itemprop=\"datePublished\"\u003e を配置します。",
        "syntax":  "\u003carticle itemscope itemtype=\"https://schema.org/Article\"\u003e\u003ch1 itemprop=\"headline\"\u003e最新技術\u003c/h1\u003e\u003ctime itemprop=\"datePublished\" datetime=\"2025-05-01\"\u003e2025年5月1日\u003c/time\u003e\u003c/article\u003e",
        "tip":  "記事の構造化データは検索結果のリッチリザルト表示に役立ちます。",
        "mission":  "article（itemscope, itemtype）内にh1（itemprop=\"headline\"）とtime（itemprop=\"datePublished\", datetime）を記述してください。",
        "html":  "",
        "init":  "\u003c!-- ここに記述 --\u003e",
        "goal":  "\u003carticle itemscope itemtype=\"https://schema.org/Article\"\u003e\n  \u003ch1 itemprop=\"headline\"\u003eWeb標準の未来\u003c/h1\u003e\n  \u003ctime itemprop=\"datePublished\" datetime=\"2025-05-01\"\u003e2025年5月1日\u003c/time\u003e\n\u003c/article\u003e",
        "tags":  [
                     "article",
                     "itemscope",
                     "itemtype",
                     "h1",
                     "time"
                 ]
    },
    {
        "id":  96,
        "category":  "上級",
        "title":  "Web Components用スロット構造",
        "explanation":  "Shadow DOMで利用する \u003ctemplate\u003e 内に、\u003cslot name=\"title\"\u003e と \u003cslot name=\"body\"\u003e を配置して差し込み口を定義します。",
        "syntax":  "\u003ctemplate id=\"card\"\u003e\u003carticle\u003e\u003cslot name=\"title\"\u003e無題\u003c/slot\u003e\u003cslot name=\"body\"\u003e\u003c/slot\u003e\u003c/article\u003e\u003c/template\u003e",
        "tip":  "slot要素の中に書いた内容は、外部から値が渡されない場合のデフォルト表示になります。",
        "mission":  "template内にarticleを置き、2つの名前付きslot（title, body）を記述してください。",
        "html":  "",
        "init":  "\u003ctemplate id=\"my-card\"\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/template\u003e",
        "goal":  "\u003ctemplate id=\"my-card\"\u003e\n  \u003carticle\u003e\n    \u003cslot name=\"title\"\u003eデフォルトタイトル\u003c/slot\u003e\n    \u003cslot name=\"body\"\u003e\u003c/slot\u003e\n  \u003c/article\u003e\n\u003c/template\u003e",
        "tags":  [
                     "template",
                     "article",
                     "slot",
                     "name"
                 ]
    },
    {
        "id":  97,
        "category":  "上級",
        "title":  "次世代画像フォーマットの出し分け",
        "explanation":  "\u003cpicture\u003e 内に AVIF形式と WebP形式の \u003csource type=\"...\" srcset=\"...\"\u003e を並べ、最後に最適化された \u003cimg\u003e を配置します。",
        "syntax":  "\u003cpicture\u003e\u003csource type=\"image/avif\" srcset=\"img.avif\"\u003e\u003csource type=\"image/webp\" srcset=\"img.webp\"\u003e\u003cimg src=\"img.jpg\" alt=\"写真\" loading=\"lazy\" decoding=\"async\"\u003e\u003c/picture\u003e",
        "tip":  "ブラウザは上から順にサポートしている画像形式を1つだけ選択して読み込みます。",
        "mission":  "picture内に2つのsource（type, srcset）とimg（loading, decoding）を記述してください。",
        "html":  "",
        "init":  "\u003cpicture\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/picture\u003e",
        "goal":  "\u003cpicture\u003e\n  \u003csource type=\"image/avif\" srcset=\"photo.avif\"\u003e\n  \u003csource type=\"image/webp\" srcset=\"photo.webp\"\u003e\n  \u003cimg src=\"photo.jpg\" alt=\"風景写真\" loading=\"lazy\" decoding=\"async\"\u003e\n\u003c/picture\u003e",
        "tags":  [
                     "picture",
                     "source",
                     "type",
                     "srcset",
                     "img"
                 ]
    },
    {
        "id":  98,
        "category":  "上級",
        "title":  "ソート可能なテーブルヘッダー",
        "explanation":  "並び替え可能な表の見出しセルに \u003cth scope=\"col\" aria-sort=\"ascending\"\u003e と操作用の \u003cbutton type=\"button\"\u003e を配置します。",
        "syntax":  "\u003ctable\u003e\u003cthead\u003e\u003ctr\u003e\u003cth scope=\"col\" aria-sort=\"ascending\"\u003e\u003cbutton type=\"button\"\u003e価格\u003c/button\u003e\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003c/table\u003e",
        "tip":  "aria-sort属性はascending（昇順）、descending（降順）、noneなどを指定します。",
        "mission":  "table内のthead \u003e tr \u003e th（scope, aria-sort）の中にbuttonを記述してください。",
        "html":  "",
        "init":  "\u003ctable\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/table\u003e",
        "goal":  "\u003ctable\u003e\n  \u003cthead\u003e\n    \u003ctr\u003e\n      \u003cth scope=\"col\" aria-sort=\"ascending\"\u003e\u003cbutton type=\"button\"\u003e価格\u003c/button\u003e\u003c/th\u003e\n    \u003c/tr\u003e\n  \u003c/thead\u003e\n\u003c/table\u003e",
        "tags":  [
                     "table",
                     "thead",
                     "th",
                     "aria-sort",
                     "button"
                 ]
    },
    {
        "id":  99,
        "category":  "上級",
        "title":  "メニューバーのARIA構造",
        "explanation":  "\u003cnav\u003e 内に role=\"menubar\" の \u003cul\u003e、role=\"none\" の \u003cli\u003e、role=\"menuitem\" の \u003ca\u003e を組み合わせてデスクトップ風メニューを作ります。",
        "syntax":  "\u003cnav aria-label=\"メイン\"\u003e\u003cul role=\"menubar\"\u003e\u003cli role=\"none\"\u003e\u003ca role=\"menuitem\" href=\"/\"\u003eファイル\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e",
        "tip":  "liにrole=\"none\"を付けることで、支援技術がulとaのmenuitem関係を直接認識できるようになります。",
        "mission":  "nav内にul（role=menubar）、li（role=none）、a（role=menuitem）を記述してください。",
        "html":  "",
        "init":  "\u003cnav aria-label=\"メインメニュー\"\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/nav\u003e",
        "goal":  "\u003cnav aria-label=\"メインメニュー\"\u003e\n  \u003cul role=\"menubar\"\u003e\n    \u003cli role=\"none\"\u003e\u003ca role=\"menuitem\" href=\"#file\"\u003eファイル\u003c/a\u003e\u003c/li\u003e\n    \u003cli role=\"none\"\u003e\u003ca role=\"menuitem\" href=\"#edit\"\u003e編集\u003c/a\u003e\u003c/li\u003e\n  \u003c/ul\u003e\n\u003c/nav\u003e",
        "tags":  [
                     "nav",
                     "ul",
                     "li",
                     "a",
                     "role"
                 ]
    },
    {
        "id":  100,
        "category":  "上級",
        "title":  "総合実践：アクセシブルな登録フォーム",
        "explanation":  "\u003cmain\u003e 内の \u003csection aria-labelledby=\"...\"\u003e に見出し \u003ch2\u003e と \u003cform\u003e を置き、fieldset・legend・label・input・button を統合した実践フォームを構築します。",
        "syntax":  "\u003cmain\u003e\u003csection aria-labelledby=\"reg\"\u003e\u003ch2 id=\"reg\"\u003e登録\u003c/h2\u003e\u003cform\u003e\u003cfieldset\u003e\u003clegend\u003eアカウント\u003c/legend\u003e\u003clabel for=\"e\"\u003eメール\u003c/label\u003e\u003cinput id=\"e\" type=\"email\" required\u003e\u003c/fieldset\u003e\u003cbutton type=\"submit\"\u003e登録\u003c/button\u003e\u003c/form\u003e\u003c/section\u003e\u003c/main\u003e",
        "tip":  "これまで学んだセマンティックHTMLとARIA、フォーム検証の知識をすべて組み合わせた集大成です。",
        "mission":  "main \u003e section（aria-labelledby）内にh2、form、fieldset、legend、label、input（required）、buttonを記述してください。",
        "html":  "",
        "init":  "\u003cmain\u003e\n  \u003c!-- ここに記述 --\u003e\n\u003c/main\u003e",
        "goal":  "\u003cmain\u003e\n  \u003csection aria-labelledby=\"reg-title\"\u003e\n    \u003ch2 id=\"reg-title\"\u003e新規登録\u003c/h2\u003e\n    \u003cform\u003e\n      \u003cfieldset\u003e\n        \u003clegend\u003e基本情報\u003c/legend\u003e\n        \u003clabel for=\"reg-email\"\u003eメールアドレス\u003c/label\u003e\n        \u003cinput id=\"reg-email\" type=\"email\" required placeholder=\"user@example.com\"\u003e\n      \u003c/fieldset\u003e\n      \u003cbutton type=\"submit\"\u003e登録する\u003c/button\u003e\n    \u003c/form\u003e\n  \u003c/section\u003e\n\u003c/main\u003e",
        "tags":  [
                     "main",
                     "section",
                     "form",
                     "fieldset",
                     "input"
                 ]
    }
];