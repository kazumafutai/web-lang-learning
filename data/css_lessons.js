window.LESSONS_DATA = window.LESSONS_DATA || {};
window.LESSONS_DATA.css = [
    {
        "id":  1,
        "category":  "初級",
        "title":  "記事見出しとリード文の装飾",
        "explanation":  "見出しと本文のコントラスト・行間・文字サイズを整えることで、記事の可読性が大きく向上します。",
        "syntax":  ".article-title { font-size: 24px; color: #1e293b; margin-bottom: 8px; }\n.article-lead { font-size: 15px; line-height: 1.7; color: #475569; }",
        "tip":  "本文の line-height は 1.6〜1.8 程度にすると読みやすくなります。",
        "mission":  ".article-title に文字サイズ 24px・文字色 #1e293b・下余白 8px を設定し、.article-lead に文字サイズ 15px・行間 1.7・文字色 #475569 を設定しましょう。",
        "html":  "\u003carticle class=\"article\"\u003e\n  \u003ch1 class=\"article-title\"\u003eCSS設計の基本\u003c/h1\u003e\n  \u003cp class=\"article-lead\"\u003e保守性の高いスタイルを書くための基礎を学びます。\u003c/p\u003e\n\u003c/article\u003e",
        "init":  ".article-title {\n  \n}\n.article-lead {\n  \n}",
        "goal":  ".article-title {\n  font-size: 24px;\n  color: #1e293b;\n  margin-bottom: 8px;\n}\n.article-lead {\n  font-size: 15px;\n  line-height: 1.7;\n  color: #475569;\n}",
        "tags":  [
                     ".article-title",
                     ".article-lead",
                     "font-size",
                     "line-height",
                     "color"
                 ]
    },
    {
        "id":  2,
        "category":  "初級",
        "title":  "バッジ付きステータスラベル",
        "explanation":  "inline-block を使うと、テキストの周囲に余白や背景色・角丸を付けたコンパクトなバッジを作れます。",
        "syntax":  ".badge { display: inline-block; padding: 4px 10px; border-radius: 9999px; font-size: 12px; font-weight: bold; }",
        "tip":  "border-radius: 9999px を指定すると、高さに応じた完全なピル型（カプセル型）になります。",
        "mission":  ".badge に inline-block、上下4px/左右10pxの余白、背景色 #dbeafe、文字色 #1d4ed8、角丸 9999px、太字を設定しましょう。",
        "html":  "\u003cdiv class=\"status-row\"\u003e\n  \u003cspan class=\"badge\"\u003e公開中\u003c/span\u003e\n  \u003cspan class=\"label\"\u003e最終更新: 今日\u003c/span\u003e\n\u003c/div\u003e",
        "init":  ".badge {\n  \n}",
        "goal":  ".badge {\n  display: inline-block;\n  padding: 4px 10px;\n  background-color: #dbeafe;\n  color: #1d4ed8;\n  border-radius: 9999px;\n  font-weight: bold;\n}",
        "tags":  [
                     ".badge",
                     "display",
                     "padding",
                     "border-radius",
                     "background-color"
                 ]
    },
    {
        "id":  3,
        "category":  "初級",
        "title":  "引用ブロック（Blockquote）の装飾",
        "explanation":  "左側に太いボーダーを付け、背景色と斜体・内側余白を組み合わせると、記事内の引用が際立ちます。",
        "syntax":  ".quote { border-left: 4px solid #3b82f6; background-color: #f8fafc; padding: 12px 16px; color: #334155; }",
        "tip":  "border-left だけを指定することで、主張しすぎない洗練された引用デザインになります。",
        "mission":  ".quote に左ボーダー 4px solid #3b82f6、背景色 #f8fafc、余白 12px 16px、文字色 #334155 を設定し、中の cite 要素に文字サイズ 13px と上余白 6px を付けましょう。",
        "html":  "\u003cblockquote class=\"quote\"\u003e\n  \u003cp\u003eシンプルさは究極の洗練である。\u003c/p\u003e\n  \u003ccite\u003eレオナルド・ダ・ヴィンチ\u003c/cite\u003e\n\u003c/blockquote\u003e",
        "init":  ".quote {\n  \n}\n.quote cite {\n  display: block;\n}",
        "goal":  ".quote {\n  border-left: 4px solid #3b82f6;\n  background-color: #f8fafc;\n  padding: 12px 16px;\n  color: #334155;\n}\n.quote cite {\n  display: block;\n  font-size: 13px;\n  margin-top: 6px;\n}",
        "tags":  [
                     ".quote",
                     "border-left",
                     "background-color",
                     "padding",
                     ".quote cite"
                 ]
    },
    {
        "id":  4,
        "category":  "初級",
        "title":  "リンクテキストとホバー下線",
        "explanation":  "デフォルトの下線を消しつつ、ホバー時だけ下線や色変化を出すことでモダンなリンクになります。",
        "syntax":  ".nav-link { color: #2563eb; text-decoration: none; font-weight: 600; }\n.nav-link:hover { text-decoration: underline; color: #1d4ed8; }",
        "tip":  ":hover 疑似クラスを使うと、マウスカーソルが乗った瞬間だけのスタイルを定義できます。",
        "mission":  ".nav-link の下線を消し、文字色 #2563eb・太さ 600 にし、:hover 時に下線表示と文字色 #1d4ed8 への変化を設定しましょう。",
        "html":  "\u003cp class=\"info\"\u003e詳細は \u003ca href=\"#\" class=\"nav-link\"\u003eドキュメント\u003c/a\u003e をご確認ください。\u003c/p\u003e",
        "init":  ".nav-link {\n  \n}\n.nav-link:hover {\n  \n}",
        "goal":  ".nav-link {\n  color: #2563eb;\n  text-decoration: none;\n  font-weight: 600;\n}\n.nav-link:hover {\n  text-decoration: underline;\n  color: #1d4ed8;\n}",
        "tags":  [
                     ".nav-link",
                     "text-decoration",
                     "font-weight",
                     ":hover",
                     "color"
                 ]
    },
    {
        "id":  5,
        "category":  "初級",
        "title":  "情報アラートボックス",
        "explanation":  "背景色・枠線・角丸・余白を組み合わせて、ユーザーに注意やヒントを伝えるアラートを作ります。",
        "syntax":  ".alert { background-color: #fef3c7; border: 1px solid #f59e0b; border-radius: 8px; padding: 12px 16px; color: #92400e; }",
        "tip":  "背景色と同系色の濃い文字色・枠線を使うと統一感が出ます。",
        "mission":  ".alert に背景色 #fef3c7、枠線 1px solid #f59e0b、角丸 8px、余白 12px 16px を設定し、.alert-title に太字と下余白 4px を設定しましょう。",
        "html":  "\u003cdiv class=\"alert\"\u003e\n  \u003cdiv class=\"alert-title\"\u003eご注意ください\u003c/div\u003e\n  \u003cp class=\"alert-text\"\u003e保存されていない変更があります。\u003c/p\u003e\n\u003c/div\u003e",
        "init":  ".alert {\n  \n}\n.alert-title {\n  \n}",
        "goal":  ".alert {\n  background-color: #fef3c7;\n  border: 1px solid #f59e0b;\n  border-radius: 8px;\n  padding: 12px 16px;\n  color: #92400e;\n}\n.alert-title {\n  font-weight: bold;\n  margin-bottom: 4px;\n}",
        "tags":  [
                     ".alert",
                     "border",
                     "border-radius",
                     "padding",
                     ".alert-title"
                 ]
    },
    {
        "id":  6,
        "category":  "初級",
        "title":  "インラインコードとコードブロック",
        "explanation":  "等幅フォント（monospace）と背景色・角丸を使って、技術記事のコード表示を整えます。",
        "syntax":  ".code-inline { font-family: monospace; background-color: #f1f5f9; padding: 2px 6px; border-radius: 4px; color: #e11d48; }",
        "tip":  "等幅フォントを指定すると、コードの文字幅が揃い視認性が上がります。",
        "mission":  ".code-inline に等幅フォント、背景色 #f1f5f9、余白 2px 6px、角丸 4px、文字色 #e11d48 を設定しましょう。",
        "html":  "\u003cp\u003e変数の宣言には \u003ccode class=\"code-inline\"\u003econst\u003c/code\u003e を使用します。\u003c/p\u003e",
        "init":  ".code-inline {\n  \n}",
        "goal":  ".code-inline {\n  font-family: monospace;\n  background-color: #f1f5f9;\n  padding: 2px 6px;\n  border-radius: 4px;\n  color: #e11d48;\n}",
        "tags":  [
                     ".code-inline",
                     "font-family",
                     "background-color",
                     "padding",
                     "border-radius"
                 ]
    },
    {
        "id":  7,
        "category":  "初級",
        "title":  "大文字変換と字間調整のラベル",
        "explanation":  "text-transform と letter-spacing を組み合わせると、洗練されたセクション見出しが作れます。",
        "syntax":  ".section-label { text-transform: uppercase; letter-spacing: 0.1em; font-size: 12px; font-weight: 700; color: #64748b; }",
        "tip":  "大文字の英字は letter-spacing を少し広げると読みやすくなります。",
        "mission":  ".section-label に大文字変換（uppercase）、字間 0.1em、文字サイズ 12px、太さ 700、文字色 #64748b を設定しましょう。",
        "html":  "\u003cdiv class=\"header\"\u003e\n  \u003cspan class=\"section-label\"\u003egetting started\u003c/span\u003e\n  \u003ch2\u003eはじめに\u003c/h2\u003e\n\u003c/div\u003e",
        "init":  ".section-label {\n  \n}",
        "goal":  ".section-label {\n  text-transform: uppercase;\n  letter-spacing: 0.1em;\n  font-size: 12px;\n  font-weight: 700;\n  color: #64748b;\n}",
        "tags":  [
                     ".section-label",
                     "text-transform",
                     "letter-spacing",
                     "font-size",
                     "color"
                 ]
    },
    {
        "id":  8,
        "category":  "初級",
        "title":  "テキストの省略記号（三点リーダー）",
        "explanation":  "長いタイトルを1行に収めて末尾を「...」で省略するには、3つのプロパティをセットで使います。",
        "syntax":  ".truncate { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: 240px; }",
        "tip":  "width または max-width が指定されていないと省略が効かない点に注意しましょう。",
        "mission":  ".truncate に max-width: 240px、折り返し禁止（nowrap）、はみ出し非表示（hidden）、三点リーダー（ellipsis）を設定しましょう。",
        "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cp class=\"truncate\"\u003eとても長い記事のタイトルがここに入り、枠からはみ出す場合は省略されます。\u003c/p\u003e\n\u003c/div\u003e",
        "init":  ".truncate {\n  \n}",
        "goal":  ".truncate {\n  max-width: 240px;\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}",
        "tags":  [
                     ".truncate",
                     "white-space",
                     "overflow",
                     "text-overflow",
                     "max-width"
                 ]
    },
    {
        "id":  9,
        "category":  "初級",
        "title":  "価格表示の装飾（取り消し線と強調）",
        "explanation":  "セール価格と通常価格を並べて表示する際、取り消し線や文字サイズ・色の対比を活用します。",
        "syntax":  ".price-old { text-decoration: line-through; color: #94a3b8; font-size: 14px; }\n.price-new { color: #ef4444; font-size: 22px; font-weight: bold; }",
        "tip":  "視覚的な階層（サイズと色の差）を作ることで、お得な価格がひと目で伝わります。",
        "mission":  ".price-old に取り消し線・文字色 #94a3b8・サイズ 14px を、.price-new に文字色 #ef4444・サイズ 22px・太字・左余白 8px を設定しましょう。",
        "html":  "\u003cdiv class=\"price-box\"\u003e\n  \u003cspan class=\"price-old\"\u003e¥3,000\u003c/span\u003e\n  \u003cspan class=\"price-new\"\u003e¥1,980\u003c/span\u003e\n\u003c/div\u003e",
        "init":  ".price-old {\n  \n}\n.price-new {\n  \n}",
        "goal":  ".price-old {\n  text-decoration: line-through;\n  color: #94a3b8;\n  font-size: 14px;\n}\n.price-new {\n  color: #ef4444;\n  font-size: 22px;\n  font-weight: bold;\n  margin-left: 8px;\n}",
        "tags":  [
                     ".price-old",
                     ".price-new",
                     "text-decoration",
                     "font-size",
                     "color"
                 ]
    },
    {
        "id":  10,
        "category":  "初級",
        "title":  "中央揃えのヒーロー見出し",
        "explanation":  "ページ上部のヒーローエリアでは、テキストの中央揃えと適切な上下余白が重要です。",
        "syntax":  ".hero { text-align: center; padding: 40px 20px; background-color: #f1f5f9; }",
        "tip":  "text-align: center はブロック要素内のインライン要素（テキスト等）を中央に揃えます。",
        "mission":  ".hero に中央揃え、上下40px/左右20pxの余白、背景色 #f1f5f9 を設定し、.hero h1 にサイズ 28px と下余白 12px を設定しましょう。",
        "html":  "\u003csection class=\"hero\"\u003e\n  \u003ch1\u003eWebデザインを学ぼう\u003c/h1\u003e\n  \u003cp\u003e基礎から実践までステップバイステップで解説\u003c/p\u003e\n\u003c/section\u003e",
        "init":  ".hero {\n  \n}\n.hero h1 {\n  \n}",
        "goal":  ".hero {\n  text-align: center;\n  padding: 40px 20px;\n  background-color: #f1f5f9;\n}\n.hero h1 {\n  font-size: 28px;\n  margin-bottom: 12px;\n}",
        "tags":  [
                     ".hero",
                     "text-align",
                     "padding",
                     "background-color",
                     ".hero h1"
                 ]
    },
    {
        "id":  11,
        "category":  "初級",
        "title":  "基本のコンテンツカード",
        "explanation":  "余白・背景色・枠線・角丸・影を組み合わせたカードは、Web UIで最も頻繁に使われるパーツです。",
        "syntax":  ".card { background-color: #ffffff; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; box-shadow: 0 4px 6px rgba(0,0,0,0.05); }",
        "tip":  "box-shadow の透明度（rgba の最後の値）を 0.05〜0.1 にすると自然な影になります。",
        "mission":  ".card に白背景、枠線 1px solid #e2e8f0、角丸 12px、内側余白 20px、影 0 4px 6px rgba(0,0,0,0.05) を設定しましょう。",
        "html":  "\u003cdiv class=\"card\"\u003e\n  \u003ch3\u003eプラン概要\u003c/h3\u003e\n  \u003cp\u003eすべての基本機能をご利用いただけます。\u003c/p\u003e\n\u003c/div\u003e",
        "init":  ".card {\n  \n}",
        "goal":  ".card {\n  background-color: #ffffff;\n  border: 1px solid #e2e8f0;\n  border-radius: 12px;\n  padding: 20px;\n  box-shadow: 0 4px 6px rgba(0,0,0,0.05);\n}",
        "tags":  [
                     ".card",
                     "background-color",
                     "border",
                     "border-radius",
                     "box-shadow"
                 ]
    },
    {
        "id":  12,
        "category":  "初級",
        "title":  "box-sizing: border-box の適用",
        "explanation":  "box-sizing: border-box を指定すると、width に padding と border が含まれるようになりレイアウト計算が簡単になります。",
        "syntax":  ".box { box-sizing: border-box; width: 300px; padding: 20px; border: 2px solid #cbd5e1; }",
        "tip":  "現代のCSSリセットでは、すべての要素に box-sizing: border-box を指定するのが定番です。",
        "mission":  ".box に box-sizing: border-box、幅 300px、余白 20px、枠線 2px solid #cbd5e1、背景色 #f8fafc を設定しましょう。",
        "html":  "\u003cdiv class=\"box\"\u003e幅300pxぴったりに収まるボックス\u003c/div\u003e",
        "init":  ".box {\n  \n}",
        "goal":  ".box {\n  box-sizing: border-box;\n  width: 300px;\n  padding: 20px;\n  border: 2px solid #cbd5e1;\n  background-color: #f8fafc;\n}",
        "tags":  [
                     ".box",
                     "box-sizing",
                     "width",
                     "padding",
                     "border"
                 ]
    },
    {
        "id":  13,
        "category":  "初級",
        "title":  "ブロック要素の中央配置（margin: auto）",
        "explanation":  "幅を指定したブロック要素を水平方向の中央に配置するには、左右の margin に auto を指定します。",
        "syntax":  ".container { max-width: 600px; margin: 0 auto; padding: 16px; background-color: #ffffff; }",
        "tip":  "width ではなく max-width を使うと、画面が狭いときもはみ出さずに縮みます。",
        "mission":  ".container に最大幅 600px、上下余白 0・左右 auto、内側余白 16px、白背景を設定しましょう。",
        "html":  "\u003cdiv class=\"container\"\u003e\n  \u003ch2\u003e中央コンテナ\u003c/h2\u003e\n  \u003cp\u003e最大幅600pxで中央に配置されます。\u003c/p\u003e\n\u003c/div\u003e",
        "init":  ".container {\n  \n}",
        "goal":  ".container {\n  max-width: 600px;\n  margin: 0 auto;\n  padding: 16px;\n  background-color: #ffffff;\n}",
        "tags":  [
                     ".container",
                     "max-width",
                     "margin",
                     "padding",
                     "background-color"
                 ]
    },
    {
        "id":  14,
        "category":  "初級",
        "title":  "区切り線付きリストアイテム",
        "explanation":  "リストの各項目に下線と余白を付け、最後の項目だけ下線を消す（:last-child）パターンです。",
        "syntax":  ".item { padding: 12px 0; border-bottom: 1px solid #e2e8f0; }\n.item:last-child { border-bottom: none; }",
        "tip":  ":last-child を使うことで、余分な最後の区切り線をスマートに消せます。",
        "mission":  ".item に上下12px/左右0の余白と下線 1px solid #e2e8f0 を設定し、.item:last-child で下線を none にしましょう。",
        "html":  "\u003cul class=\"list\"\u003e\n  \u003cli class=\"item\"\u003e通知設定\u003c/li\u003e\n  \u003cli class=\"item\"\u003eアカウント情報\u003c/li\u003e\n  \u003cli class=\"item\"\u003eログアウト\u003c/li\u003e\n\u003c/ul\u003e",
        "init":  ".item {\n  \n}\n.item:last-child {\n  \n}",
        "goal":  ".item {\n  padding: 12px 0;\n  border-bottom: 1px solid #e2e8f0;\n}\n.item:last-child {\n  border-bottom: none;\n}",
        "tags":  [
                     ".item",
                     "padding",
                     "border-bottom",
                     ":last-child"
                 ]
    },
    {
        "id":  15,
        "category":  "初級",
        "title":  "ホバーで浮き上がるカード",
        "explanation":  "カードの :hover 時に影を強くし、上方向に少し移動させることでクリック可能な印象を与えます。",
        "syntax":  ".hover-card { padding: 16px; border-radius: 10px; background: #fff; box-shadow: 0 2px 4px rgba(0,0,0,0.06); transition: transform 0.2s, box-shadow 0.2s; }\n.hover-card:hover { transform: translateY(-4px); box-shadow: 0 10px 15px rgba(0,0,0,0.1); }",
        "tip":  "transition を指定しておくと、ホバー時の変化が滑らかになります。",
        "mission":  ".hover-card に余白 16px・角丸 10px・transition を設定し、:hover 時に上へ 4px 移動（translateY(-4px)）と濃い影を設定しましょう。",
        "html":  "\u003cdiv class=\"hover-card\"\u003e\n  \u003ch4\u003eインタラクティブカード\u003c/h4\u003e\n  \u003cp\u003eマウスを乗せると浮き上がります。\u003c/p\u003e\n\u003c/div\u003e",
        "init":  ".hover-card {\n  background: #fff;\n}\n.hover-card:hover {\n  \n}",
        "goal":  ".hover-card {\n  background: #fff;\n  padding: 16px;\n  border-radius: 10px;\n  box-shadow: 0 2px 4px rgba(0,0,0,0.06);\n  transition: transform 0.2s, box-shadow 0.2s;\n}\n.hover-card:hover {\n  transform: translateY(-4px);\n  box-shadow: 0 10px 15px rgba(0,0,0,0.1);\n}",
        "tags":  [
                     ".hover-card",
                     ":hover",
                     "transform",
                     "box-shadow",
                     "transition"
                 ]
    },
    {
        "id":  16,
        "category":  "初級",
        "title":  "円形アバター枠の装飾",
        "explanation":  "正方形の要素に border-radius: 50% と枠線・影を付けて、プロフィールアイコンを作ります。",
        "syntax":  ".avatar { width: 64px; height: 64px; border-radius: 50%; border: 3px solid #ffffff; box-shadow: 0 2px 8px rgba(0,0,0,0.15); }",
        "tip":  "border-radius: 50% は幅と高さが同じ正方形に対して使うと正円になります。",
        "mission":  ".avatar に幅 64px・高さ 64px・角丸 50%・白枠線 3px・影 0 2px 8px rgba(0,0,0,0.15)・背景色 #cbd5e1 を設定しましょう。",
        "html":  "\u003cdiv class=\"profile\"\u003e\n  \u003cdiv class=\"avatar\"\u003e\u003c/div\u003e\n  \u003cspan\u003eユーザー名\u003c/span\u003e\n\u003c/div\u003e",
        "init":  ".avatar {\n  \n}",
        "goal":  ".avatar {\n  width: 64px;\n  height: 64px;\n  border-radius: 50%;\n  border: 3px solid #ffffff;\n  box-shadow: 0 2px 8px rgba(0,0,0,0.15);\n  background-color: #cbd5e1;\n}",
        "tags":  [
                     ".avatar",
                     "width",
                     "height",
                     "border-radius",
                     "box-shadow"
                 ]
    },
    {
        "id":  17,
        "category":  "初級",
        "title":  "破線枠のドロップゾーン",
        "explanation":  "ファイルアップロード領域などでは、破線（dashed）のボーダーと薄い背景色がよく使われます。",
        "syntax":  ".dropzone { border: 2px dashed #94a3b8; border-radius: 12px; padding: 32px; text-align: center; background-color: #f8fafc; }",
        "tip":  "ホバー時に枠線の色を変えると、ドロップ可能であることがより伝わりやすくなります。",
        "mission":  ".dropzone に破線枠 2px dashed #94a3b8、角丸 12px、余白 32px、中央揃え、背景色 #f8fafc を設定しましょう。",
        "html":  "\u003cdiv class=\"dropzone\"\u003e\n  \u003cp\u003eここにファイルをドラッグ＆ドロップ\u003c/p\u003e\n\u003c/div\u003e",
        "init":  ".dropzone {\n  \n}",
        "goal":  ".dropzone {\n  border: 2px dashed #94a3b8;\n  border-radius: 12px;\n  padding: 32px;\n  text-align: center;\n  background-color: #f8fafc;\n}",
        "tags":  [
                     ".dropzone",
                     "border",
                     "border-radius",
                     "padding",
                     "text-align"
                 ]
    },
    {
        "id":  18,
        "category":  "初級",
        "title":  "上部アクセントボーダー付きカード",
        "explanation":  "border-top だけに濃い色を設定することで、ダッシュボードのKPIカードのようなデザインになります。",
        "syntax":  ".stat-card { border-top: 4px solid #10b981; background-color: #ffffff; padding: 16px; border-radius: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); }",
        "tip":  "4辺すべてを囲むのではなく、1辺だけにアクセントカラーを置くのも効果的です。",
        "mission":  ".stat-card に上ボーダー 4px solid #10b981、白背景、余白 16px、角丸 8px、影を設定し、.stat-value に文字サイズ 24px と太字を設定しましょう。",
        "html":  "\u003cdiv class=\"stat-card\"\u003e\n  \u003cdiv class=\"stat-label\"\u003e今月の売上\u003c/div\u003e\n  \u003cdiv class=\"stat-value\"\u003e¥450,000\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".stat-card {\n  \n}\n.stat-value {\n  \n}",
        "goal":  ".stat-card {\n  border-top: 4px solid #10b981;\n  background-color: #ffffff;\n  padding: 16px;\n  border-radius: 8px;\n  box-shadow: 0 1px 3px rgba(0,0,0,0.1);\n}\n.stat-value {\n  font-size: 24px;\n  font-weight: bold;\n}",
        "tags":  [
                     ".stat-card",
                     "border-top",
                     "padding",
                     "border-radius",
                     ".stat-value"
                 ]
    },
    {
        "id":  19,
        "category":  "初級",
        "title":  "タグクラウドの余白調整",
        "explanation":  "複数のタグを横並びに配置する際、inline-block と margin を使って適切な間隔を空けます。",
        "syntax":  ".tag { display: inline-block; padding: 4px 12px; margin: 4px; background-color: #e2e8f0; border-radius: 6px; font-size: 13px; }",
        "tip":  "上下左右に margin を少し入れておくと、画面幅が狭くて折り返したときも縦に重なりません。",
        "mission":  ".tag に inline-block、余白 4px 12px、外側余白 4px、背景色 #e2e8f0、角丸 6px、文字サイズ 13px を設定しましょう。",
        "html":  "\u003cdiv class=\"tags\"\u003e\n  \u003cspan class=\"tag\"\u003eHTML\u003c/span\u003e\n  \u003cspan class=\"tag\"\u003eCSS\u003c/span\u003e\n  \u003cspan class=\"tag\"\u003eJavaScript\u003c/span\u003e\n\u003c/div\u003e",
        "init":  ".tag {\n  \n}",
        "goal":  ".tag {\n  display: inline-block;\n  padding: 4px 12px;\n  margin: 4px;\n  background-color: #e2e8f0;\n  border-radius: 6px;\n  font-size: 13px;\n}",
        "tags":  [
                     ".tag",
                     "display",
                     "padding",
                     "margin",
                     "border-radius"
                 ]
    },
    {
        "id":  20,
        "category":  "初級",
        "title":  "スクロール可能な固定高さボックス",
        "explanation":  "高さ（height）を固定したボックスに overflow-y: auto を指定すると、中身が多いときだけ縦スクロールバーが出ます。",
        "syntax":  ".scroll-box { height: 150px; overflow-y: auto; border: 1px solid #cbd5e1; padding: 12px; border-radius: 6px; }",
        "tip":  "overflow: scroll だと中身が少なくてもスクロールバーが表示されるため、auto が推奨されます。",
        "mission":  ".scroll-box に高さ 150px、縦スクロール（overflow-y: auto）、枠線 1px solid #cbd5e1、余白 12px、角丸 6px を設定しましょう。",
        "html":  "\u003cdiv class=\"scroll-box\"\u003e\n  \u003cp\u003e利用規約の第1条...\u003c/p\u003e\n  \u003cp\u003e利用規約の第2条...\u003c/p\u003e\n  \u003cp\u003e利用規約の第3条...\u003c/p\u003e\n  \u003cp\u003e利用規約の第4条...\u003c/p\u003e\n  \u003cp\u003e利用規約の第5条...\u003c/p\u003e\n\u003c/div\u003e",
        "init":  ".scroll-box {\n  \n}",
        "goal":  ".scroll-box {\n  height: 150px;\n  overflow-y: auto;\n  border: 1px solid #cbd5e1;\n  padding: 12px;\n  border-radius: 6px;\n}",
        "tags":  [
                     ".scroll-box",
                     "height",
                     "overflow-y",
                     "border",
                     "padding"
                 ]
    },
    {
        "id":  21,
        "category":  "初級",
        "title":  "線形グラデーションのバナー",
        "explanation":  "background: linear-gradient(...) を使うと、画像を使わずに美しいグラデーション背景を作れます。",
        "syntax":  ".banner { background: linear-gradient(135deg, #3b82f6, #8b5cf6); color: #ffffff; padding: 24px; border-radius: 12px; }",
        "tip":  "135deg は左上から右下へ向かう斜めのグラデーション角度です。",
        "mission":  ".banner に 135deg の #3b82f6 から #8b5cf6 への線形グラデーション、白文字、余白 24px、角丸 12px を設定しましょう。",
        "html":  "\u003cdiv class=\"banner\"\u003e\n  \u003ch2\u003eプレミアムプラン\u003c/h2\u003e\n  \u003cp\u003eすべての機能が使い放題になります。\u003c/p\u003e\n\u003c/div\u003e",
        "init":  ".banner {\n  \n}",
        "goal":  ".banner {\n  background: linear-gradient(135deg, #3b82f6, #8b5cf6);\n  color: #ffffff;\n  padding: 24px;\n  border-radius: 12px;\n}",
        "tags":  [
                     ".banner",
                     "background",
                     "color",
                     "padding",
                     "border-radius"
                 ]
    },
    {
        "id":  22,
        "category":  "初級",
        "title":  "画像のトリミング（object-fit: cover）",
        "explanation":  "画像の縦横比を保ったまま指定サイズいっぱいに埋めるには object-fit: cover を使います。",
        "syntax":  ".thumb { width: 200px; height: 120px; object-fit: cover; border-radius: 8px; }",
        "tip":  "object-fit を指定しないと、画像が縦横に引き伸ばされて歪んでしまいます。",
        "mission":  ".thumb に幅 200px、高さ 120px、object-fit: cover、角丸 8px、display: block を設定しましょう。",
        "html":  "\u003cdiv class=\"gallery\"\u003e\n  \u003cimg src=\"https://via.placeholder.com/400x300\" alt=\"サンプル\" class=\"thumb\"\u003e\n\u003c/div\u003e",
        "init":  ".thumb {\n  \n}",
        "goal":  ".thumb {\n  width: 200px;\n  height: 120px;\n  object-fit: cover;\n  border-radius: 8px;\n  display: block;\n}",
        "tags":  [
                     ".thumb",
                     "width",
                     "height",
                     "object-fit",
                     "border-radius"
                 ]
    },
    {
        "id":  23,
        "category":  "初級",
        "title":  "半透明オーバーレイボックス",
        "explanation":  "rgba() を使って背景色に透明度を持たせることで、背後の要素がうっすら透ける表現ができます。",
        "syntax":  ".overlay-box { background-color: rgba(15, 23, 42, 0.75); color: #ffffff; padding: 16px 24px; border-radius: 8px; }",
        "tip":  "opacity プロパティを使うと中の文字まで半透明になってしまうため、背景だけ透けさせたいときは rgba() を使います。",
        "mission":  ".overlay-box に rgba(15, 23, 42, 0.75) の背景色、白文字、余白 16px 24px、角丸 8px を設定しましょう。",
        "html":  "\u003cdiv class=\"overlay-box\"\u003e\n  \u003ch3\u003eお知らせ\u003c/h3\u003e\n  \u003cp\u003eメンテナンスを実施します。\u003c/p\u003e\n\u003c/div\u003e",
        "init":  ".overlay-box {\n  \n}",
        "goal":  ".overlay-box {\n  background-color: rgba(15, 23, 42, 0.75);\n  color: #ffffff;\n  padding: 16px 24px;\n  border-radius: 8px;\n}",
        "tags":  [
                     ".overlay-box",
                     "background-color",
                     "color",
                     "padding",
                     "border-radius"
                 ]
    },
    {
        "id":  24,
        "category":  "初級",
        "title":  "円形グラデーションの背景",
        "explanation":  "radial-gradient を使うと、中心から外側に向かって広がる柔らかな光の表現ができます。",
        "syntax":  ".glow-card { background: radial-gradient(circle at top right, #e0f2fe, #ffffff); padding: 24px; border-radius: 12px; border: 1px solid #bae6fd; }",
        "tip":  "circle at top right のように位置を指定すると、特定の角から光が差すような演出ができます。",
        "mission":  ".glow-card に radial-gradient(circle at top right, #e0f2fe, #ffffff)、余白 24px、角丸 12px、枠線 1px solid #bae6fd を設定しましょう。",
        "html":  "\u003cdiv class=\"glow-card\"\u003e\n  \u003ch3\u003e新機能リリース\u003c/h3\u003e\n  \u003cp\u003eより高速に動作するようになりました。\u003c/p\u003e\n\u003c/div\u003e",
        "init":  ".glow-card {\n  \n}",
        "goal":  ".glow-card {\n  background: radial-gradient(circle at top right, #e0f2fe, #ffffff);\n  padding: 24px;\n  border-radius: 12px;\n  border: 1px solid #bae6fd;\n}",
        "tags":  [
                     ".glow-card",
                     "background",
                     "padding",
                     "border-radius",
                     "border"
                 ]
    },
    {
        "id":  25,
        "category":  "初級",
        "title":  "アイコン画像のサイズ固定と整列",
        "explanation":  "テキストの横に並べる小さなアイコンは、サイズを固定し vertical-align: middle で高さを揃えます。",
        "syntax":  ".icon { width: 20px; height: 20px; vertical-align: middle; margin-right: 6px; }",
        "tip":  "vertical-align: middle はインライン要素同士の縦位置を揃えるのに便利です。",
        "mission":  ".icon に幅 20px、高さ 20px、vertical-align: middle、右余白 6px、背景色 #3b82f6、角丸 4px を設定しましょう。",
        "html":  "\u003cdiv class=\"row\"\u003e\n  \u003cspan class=\"icon\" style=\"display:inline-block;\"\u003e\u003c/span\u003e\n  \u003cspan\u003e設定メニュー\u003c/span\u003e\n\u003c/div\u003e",
        "init":  ".icon {\n  \n}",
        "goal":  ".icon {\n  width: 20px;\n  height: 20px;\n  vertical-align: middle;\n  margin-right: 6px;\n  background-color: #3b82f6;\n  border-radius: 4px;\n}",
        "tags":  [
                     ".icon",
                     "width",
                     "height",
                     "vertical-align",
                     "margin-right"
                 ]
    },
    {
        "id":  26,
        "category":  "初級",
        "title":  "画像付き商品カードの枠組み",
        "explanation":  "カードの上部に画像を配置し、下部にテキスト余白を設けるには overflow: hidden と角丸を組み合わせます。",
        "syntax":  ".product-card { width: 240px; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden; background: #fff; }\n.product-body { padding: 14px; }",
        "tip":  "親要素に overflow: hidden を付けると、中の画像も親の角丸に沿って綺麗に切り抜かれます。",
        "mission":  ".product-card に幅 240px・枠線 1px solid #e2e8f0・角丸 10px・overflow: hidden を、.product-body に余白 14px を設定しましょう。",
        "html":  "\u003cdiv class=\"product-card\"\u003e\n  \u003cdiv style=\"height:120px;background:#cbd5e1;\"\u003e\u003c/div\u003e\n  \u003cdiv class=\"product-body\"\u003e商品名\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".product-card {\n  background: #fff;\n}\n.product-body {\n  \n}",
        "goal":  ".product-card {\n  background: #fff;\n  width: 240px;\n  border: 1px solid #e2e8f0;\n  border-radius: 10px;\n  overflow: hidden;\n}\n.product-body {\n  padding: 14px;\n}",
        "tags":  [
                     ".product-card",
                     "width",
                     "border-radius",
                     "overflow",
                     ".product-body"
                 ]
    },
    {
        "id":  27,
        "category":  "初級",
        "title":  "透明度を使った非活性要素",
        "explanation":  "opacity を下げて cursor: not-allowed を指定すると、現在操作できない状態であることを視覚的に伝えられます。",
        "syntax":  ".disabled-card { opacity: 0.5; cursor: not-allowed; background-color: #f1f5f9; padding: 16px; border-radius: 8px; }",
        "tip":  "opacity は 0（完全透明）から 1（完全不透明）の間で指定します。",
        "mission":  ".disabled-card に透明度 0.5、カーソル not-allowed、背景色 #f1f5f9、余白 16px、角丸 8px を設定しましょう。",
        "html":  "\u003cdiv class=\"disabled-card\"\u003eこのプランは現在選択できません\u003c/div\u003e",
        "init":  ".disabled-card {\n  \n}",
        "goal":  ".disabled-card {\n  opacity: 0.5;\n  cursor: not-allowed;\n  background-color: #f1f5f9;\n  padding: 16px;\n  border-radius: 8px;\n}",
        "tags":  [
                     ".disabled-card",
                     "opacity",
                     "cursor",
                     "background-color",
                     "padding"
                 ]
    },
    {
        "id":  28,
        "category":  "初級",
        "title":  "テキストシャドウによる視認性向上",
        "explanation":  "明るい画像やグラデーションの上に白文字を載せる際、わずかな text-shadow を付けると文字が読みやすくなります。",
        "syntax":  ".hero-text { color: #ffffff; text-shadow: 0 2px 4px rgba(0,0,0,0.4); font-size: 24px; font-weight: bold; }",
        "tip":  "影を濃くしすぎず、ぼかし半径（3番目の値）を 4px 程度にするのが自然です。",
        "mission":  ".hero-text に白文字、text-shadow: 0 2px 4px rgba(0,0,0,0.4)、文字サイズ 24px、太字を設定しましょう。",
        "html":  "\u003cdiv style=\"background:#64748b;padding:24px;\"\u003e\n  \u003cp class=\"hero-text\"\u003e美しい風景\u003c/p\u003e\n\u003c/div\u003e",
        "init":  ".hero-text {\n  \n}",
        "goal":  ".hero-text {\n  color: #ffffff;\n  text-shadow: 0 2px 4px rgba(0,0,0,0.4);\n  font-size: 24px;\n  font-weight: bold;\n}",
        "tags":  [
                     ".hero-text",
                     "color",
                     "text-shadow",
                     "font-size",
                     "font-weight"
                 ]
    },
    {
        "id":  29,
        "category":  "初級",
        "title":  "アスペクト比を固定したコンテナ",
        "explanation":  "aspect-ratio プロパティを使うと、幅に応じて高さを自動計算し、常に決まった比率（16:9など）を保てます。",
        "syntax":  ".video-box { width: 100%; max-width: 320px; aspect-ratio: 16 / 9; background-color: #0f172a; border-radius: 8px; }",
        "tip":  "動画プレイヤーやサムネイル枠のレイアウトガタつき（CLS）を防ぐのに非常に有効です。",
        "mission":  ".video-box に幅 100%、最大幅 320px、アスペクト比 16 / 9、背景色 #0f172a、角丸 8px を設定しましょう。",
        "html":  "\u003cdiv class=\"video-box\"\u003e\u003c/div\u003e",
        "init":  ".video-box {\n  \n}",
        "goal":  ".video-box {\n  width: 100%;\n  max-width: 320px;\n  aspect-ratio: 16 / 9;\n  background-color: #0f172a;\n  border-radius: 8px;\n}",
        "tags":  [
                     ".video-box",
                     "width",
                     "aspect-ratio",
                     "background-color",
                     "border-radius"
                 ]
    },
    {
        "id":  30,
        "category":  "初級",
        "title":  "モノクロからカラーへのホバー変化",
        "explanation":  "filter: grayscale(100%) と :hover 時の grayscale(0%) を組み合わせると、ロゴ一覧などでよく見られる演出ができます。",
        "syntax":  ".logo-item { filter: grayscale(100%); opacity: 0.6; transition: filter 0.3s, opacity 0.3s; }\n.logo-item:hover { filter: grayscale(0%); opacity: 1; }",
        "tip":  "filter プロパティは blur() や brightness() など他の画像効果も適用できます。",
        "mission":  ".logo-item に grayscale(100%)・opacity: 0.6・transition を設定し、:hover 時に grayscale(0%)・opacity: 1 に戻しましょう。",
        "html":  "\u003cdiv class=\"logo-item\" style=\"display:inline-block;padding:12px 20px;background:#3b82f6;color:#fff;border-radius:6px;\"\u003ePARTNER\u003c/div\u003e",
        "init":  ".logo-item {\n  \n}\n.logo-item:hover {\n  \n}",
        "goal":  ".logo-item {\n  filter: grayscale(100%);\n  opacity: 0.6;\n  transition: filter 0.3s, opacity 0.3s;\n}\n.logo-item:hover {\n  filter: grayscale(0%);\n  opacity: 1;\n}",
        "tags":  [
                     ".logo-item",
                     "filter",
                     "opacity",
                     "transition",
                     ":hover"
                 ]
    },
    {
        "id":  31,
        "category":  "初級",
        "title":  "プライマリボタンとホバー・押下状態",
        "explanation":  "ボタンには通常時・ホバー時（:hover）・クリック中（:active）の3つの状態を用意すると操作感が向上します。",
        "syntax":  ".btn-primary { background-color: #2563eb; color: #fff; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; }\n.btn-primary:hover { background-color: #1d4ed8; }\n.btn-primary:active { transform: scale(0.98); }",
        "tip":  "button 要素はデフォルトで枠線があるため border: none で消すのが一般的です。",
        "mission":  ".btn-primary に背景 #2563eb・白文字・枠線なし・余白 10px 20px・角丸 6px・cursor: pointer を設定し、:hover で #1d4ed8、:active で scale(0.98) を設定しましょう。",
        "html":  "\u003cbutton class=\"btn-primary\"\u003e保存する\u003c/button\u003e",
        "init":  ".btn-primary {\n  \n}\n.btn-primary:hover {\n  \n}\n.btn-primary:active {\n  \n}",
        "goal":  ".btn-primary {\n  background-color: #2563eb;\n  color: #fff;\n  border: none;\n  padding: 10px 20px;\n  border-radius: 6px;\n  cursor: pointer;\n}\n.btn-primary:hover {\n  background-color: #1d4ed8;\n}\n.btn-primary:active {\n  transform: scale(0.98);\n}",
        "tags":  [
                     ".btn-primary",
                     ":hover",
                     ":active",
                     "background-color",
                     "cursor"
                 ]
    },
    {
        "id":  32,
        "category":  "初級",
        "title":  "アウトラインボタンの反転ホバー",
        "explanation":  "透明な背景に枠線だけを付けたアウトラインボタンは、ホバー時に背景を塗りつぶすと美しい変化になります。",
        "syntax":  ".btn-outline { background: transparent; color: #2563eb; border: 2px solid #2563eb; padding: 8px 18px; border-radius: 6px; cursor: pointer; transition: 0.2s; }\n.btn-outline:hover { background: #2563eb; color: #ffffff; }",
        "tip":  "通常ボタンと高さを揃えるため、border の太さ分だけ padding を少し減らすのがコツです。",
        "mission":  ".btn-outline に透明背景・文字色 #2563eb・枠線 2px solid #2563eb・余白 8px 18px・角丸 6px を設定し、:hover で背景 #2563eb・白文字にしましょう。",
        "html":  "\u003cbutton class=\"btn-outline\"\u003eキャンセル\u003c/button\u003e",
        "init":  ".btn-outline {\n  cursor: pointer;\n  transition: 0.2s;\n}\n.btn-outline:hover {\n  \n}",
        "goal":  ".btn-outline {\n  cursor: pointer;\n  transition: 0.2s;\n  background: transparent;\n  color: #2563eb;\n  border: 2px solid #2563eb;\n  padding: 8px 18px;\n  border-radius: 6px;\n}\n.btn-outline:hover {\n  background: #2563eb;\n  color: #ffffff;\n}",
        "tags":  [
                     ".btn-outline",
                     "border",
                     "background",
                     ":hover",
                     "color"
                 ]
    },
    {
        "id":  33,
        "category":  "初級",
        "title":  "入力欄のフォーカス枠（:focus）",
        "explanation":  "input 要素にフォーカスが当たったときの標準アウトラインを消し、代わりにブランドカラーの枠線と影を付けます。",
        "syntax":  ".input { padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; outline: none; }\n.input:focus { border-color: #3b82f6; box-shadow: 0 0 0 3px rgba(59,130,246,0.2); }",
        "tip":  "outline: none を使う場合は、必ず :focus 時に別の視覚的フィードバックを用意しましょう。",
        "mission":  ".input に余白 8px 12px・枠線 1px solid #cbd5e1・角丸 6px・outline: none を設定し、:focus で枠線色 #3b82f6 と青いリング状の影を設定しましょう。",
        "html":  "\u003cinput type=\"text\" class=\"input\" placeholder=\"お名前を入力\"\u003e",
        "init":  ".input {\n  \n}\n.input:focus {\n  \n}",
        "goal":  ".input {\n  padding: 8px 12px;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  outline: none;\n}\n.input:focus {\n  border-color: #3b82f6;\n  box-shadow: 0 0 0 3px rgba(59,130,246,0.2);\n}",
        "tags":  [
                     ".input",
                     ":focus",
                     "outline",
                     "border-color",
                     "box-shadow"
                 ]
    },
    {
        "id":  34,
        "category":  "初級",
        "title":  "無効化ボタン（:disabled）のスタイル",
        "explanation":  "disabled 属性が付いたボタンに対して :disabled 疑似クラスで専用の見た目を定義します。",
        "syntax":  ".btn { background: #2563eb; color: #fff; padding: 10px 18px; border: none; border-radius: 6px; }\n.btn:disabled { background: #94a3b8; cursor: not-allowed; opacity: 0.7; }",
        "tip":  ":disabled を使うと、HTML側の属性を切り替えるだけで自動的に見た目が変わります。",
        "mission":  ".btn に背景 #2563eb・白文字・余白 10px 18px・角丸 6px を設定し、.btn:disabled に背景 #94a3b8・cursor: not-allowed・opacity: 0.7 を設定しましょう。",
        "html":  "\u003cbutton class=\"btn\" disabled\u003e送信中...\u003c/button\u003e",
        "init":  ".btn {\n  border: none;\n}\n.btn:disabled {\n  \n}",
        "goal":  ".btn {\n  border: none;\n  background: #2563eb;\n  color: #fff;\n  padding: 10px 18px;\n  border-radius: 6px;\n}\n.btn:disabled {\n  background: #94a3b8;\n  cursor: not-allowed;\n  opacity: 0.7;\n}",
        "tags":  [
                     ".btn",
                     ":disabled",
                     "background",
                     "cursor",
                     "opacity"
                 ]
    },
    {
        "id":  35,
        "category":  "初級",
        "title":  "チェックボックスとラベルの連動",
        "explanation":  "label に cursor: pointer を付け、:checked 状態の隣接する span の色や太さを変えることができます。",
        "syntax":  ".check-label { cursor: pointer; display: inline-flex; align-items: center; gap: 6px; }\n.check-input:checked + span { color: #2563eb; font-weight: bold; }",
        "tip":  "隣接兄弟セレクタ（+）を使うと、チェックボックスの直後にあるテキストを装飾できます。",
        "mission":  ".check-label に cursor: pointer と inline-flex・gap: 6px を設定し、.check-input:checked + span に文字色 #2563eb と太字を設定しましょう。",
        "html":  "\u003clabel class=\"check-label\"\u003e\n  \u003cinput type=\"checkbox\" class=\"check-input\" checked\u003e\n  \u003cspan\u003e利用規約に同意する\u003c/span\u003e\n\u003c/label\u003e",
        "init":  ".check-label {\n  \n}\n.check-input:checked + span {\n  \n}",
        "goal":  ".check-label {\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n}\n.check-input:checked + span {\n  color: #2563eb;\n  font-weight: bold;\n}",
        "tags":  [
                     ".check-label",
                     ":checked",
                     "cursor",
                     "gap",
                     "color"
                 ]
    },
    {
        "id":  36,
        "category":  "初級",
        "title":  "プレースホルダーの文字色調整",
        "explanation":  "::placeholder 疑似要素を使うと、入力欄のヒント文字の色やサイズをカスタマイズできます。",
        "syntax":  ".search-input { padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; color: #1e293b; }\n.search-input::placeholder { color: #94a3b8; font-style: italic; }",
        "tip":  "疑似クラス（:hover）はコロン1つ、疑似要素（::placeholder）はコロン2つで書きます。",
        "mission":  ".search-input に余白 8px 12px・枠線 1px solid #cbd5e1・角丸 6px を設定し、::placeholder に文字色 #94a3b8 と斜体（italic）を設定しましょう。",
        "html":  "\u003cinput type=\"text\" class=\"search-input\" placeholder=\"キーワードを検索...\"\u003e",
        "init":  ".search-input {\n  \n}\n.search-input::placeholder {\n  \n}",
        "goal":  ".search-input {\n  padding: 8px 12px;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n}\n.search-input::placeholder {\n  color: #94a3b8;\n  font-style: italic;\n}",
        "tags":  [
                     ".search-input",
                     "::placeholder",
                     "padding",
                     "border",
                     "font-style"
                 ]
    },
    {
        "id":  37,
        "category":  "初級",
        "title":  "全幅ボタン（ブロックボタン）",
        "explanation":  "ログインフォームの送信ボタンなどでは、width: 100% を使って親要素の幅いっぱいにボタンを広げます。",
        "syntax":  ".btn-block { display: block; width: 100%; padding: 12px; background-color: #10b981; color: #fff; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; }",
        "tip":  "テキストは自動的に中央揃えになります。",
        "mission":  ".btn-block に display: block、幅 100%、余白 12px、背景色 #10b981、白文字、角丸 8px、太字を設定しましょう。",
        "html":  "\u003cdiv style=\"max-width:300px;\"\u003e\n  \u003cbutton class=\"btn-block\"\u003eログイン\u003c/button\u003e\n\u003c/div\u003e",
        "init":  ".btn-block {\n  border: none;\n  cursor: pointer;\n}",
        "goal":  ".btn-block {\n  border: none;\n  cursor: pointer;\n  display: block;\n  width: 100%;\n  padding: 12px;\n  background-color: #10b981;\n  color: #fff;\n  border-radius: 8px;\n  font-weight: bold;\n}",
        "tags":  [
                     ".btn-block",
                     "width",
                     "display",
                     "padding",
                     "background-color"
                 ]
    },
    {
        "id":  38,
        "category":  "初級",
        "title":  "テキスト選択時のハイライト色（::selection）",
        "explanation":  "::selection 疑似要素を使うと、ユーザーがマウスで文字をドラッグ選択したときの背景色と文字色を変えられます。",
        "syntax":  ".custom-select::selection { background-color: #fde047; color: #0f172a; }",
        "tip":  "サイト全体のアクセントカラーに合わせると細部までこだわった印象になります。",
        "mission":  ".custom-select に文字色 #334155・行間 1.6 を設定し、::selection に背景色 #fde047・文字色 #0f172a を設定しましょう。",
        "html":  "\u003cp class=\"custom-select\"\u003eこの文章をドラッグして選択してみてください。\u003c/p\u003e",
        "init":  ".custom-select {\n  \n}\n.custom-select::selection {\n  \n}",
        "goal":  ".custom-select {\n  color: #334155;\n  line-height: 1.6;\n}\n.custom-select::selection {\n  background-color: #fde047;\n  color: #0f172a;\n}",
        "tags":  [
                     ".custom-select",
                     "::selection",
                     "background-color",
                     "color",
                     "line-height"
                 ]
    },
    {
        "id":  39,
        "category":  "初級",
        "title":  "アイコン付きピルボタン",
        "explanation":  "左右の余白を広めに取り、border-radius: 9999px を指定した丸いボタンは親しみやすいUIになります。",
        "syntax":  ".pill-btn { display: inline-flex; align-items: center; gap: 6px; padding: 8px 20px; border-radius: 9999px; background-color: #0f172a; color: #fff; border: none; cursor: pointer; }",
        "tip":  "inline-flex と gap を組み合わせると、アイコンと文字が綺麗に中央揃いになります。",
        "mission":  ".pill-btn に inline-flex、align-items: center、gap: 6px、余白 8px 20px、角丸 9999px、背景 #0f172a、白文字を設定しましょう。",
        "html":  "\u003cbutton class=\"pill-btn\"\u003e\n  \u003cspan\u003e＋\u003c/span\u003e\n  \u003cspan\u003e新規作成\u003c/span\u003e\n\u003c/button\u003e",
        "init":  ".pill-btn {\n  border: none;\n  cursor: pointer;\n}",
        "goal":  ".pill-btn {\n  border: none;\n  cursor: pointer;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  padding: 8px 20px;\n  border-radius: 9999px;\n  background-color: #0f172a;\n  color: #fff;\n}",
        "tags":  [
                     ".pill-btn",
                     "display",
                     "align-items",
                     "gap",
                     "border-radius"
                 ]
    },
    {
        "id":  40,
        "category":  "初級",
        "title":  "ホバーで色が変わるリストメニュー",
        "explanation":  "サイドバーやドロップダウンの項目は、ホバー時に背景色を変えてクリック可能であることを示します。",
        "syntax":  ".menu-item { display: block; padding: 10px 14px; border-radius: 6px; color: #334155; text-decoration: none; }\n.menu-item:hover { background-color: #f1f5f9; color: #0f172a; }",
        "tip":  "a タグを display: block にすると、文字だけでなく行全体がクリック範囲になります。",
        "mission":  ".menu-item に display: block、余白 10px 14px、角丸 6px、文字色 #334155、下線なしを設定し、:hover で背景 #f1f5f9・文字色 #0f172a にしましょう。",
        "html":  "\u003cnav class=\"menu\"\u003e\n  \u003ca href=\"#\" class=\"menu-item\"\u003eダッシュボード\u003c/a\u003e\n  \u003ca href=\"#\" class=\"menu-item\"\u003eプロフィール\u003c/a\u003e\n\u003c/nav\u003e",
        "init":  ".menu-item {\n  \n}\n.menu-item:hover {\n  \n}",
        "goal":  ".menu-item {\n  display: block;\n  padding: 10px 14px;\n  border-radius: 6px;\n  color: #334155;\n  text-decoration: none;\n}\n.menu-item:hover {\n  background-color: #f1f5f9;\n  color: #0f172a;\n}",
        "tags":  [
                     ".menu-item",
                     "display",
                     "padding",
                     ":hover",
                     "background-color"
                 ]
    },
    {
        "id":  41,
        "category":  "初級",
        "title":  "リストマーカーを消したナビゲーション",
        "explanation":  "ul のデフォルトの黒丸（list-style: none）と余白をリセットし、横並びメニューの土台を作ります。",
        "syntax":  ".nav-list { list-style: none; padding: 0; margin: 0; display: flex; gap: 16px; }",
        "tip":  "ブラウザ標準の ul には左側に約40pxの padding があるため、padding: 0 でリセットします。",
        "mission":  ".nav-list に list-style: none、padding: 0、margin: 0、display: flex、gap: 16px を設定しましょう。",
        "html":  "\u003cul class=\"nav-list\"\u003e\n  \u003cli\u003eホーム\u003c/li\u003e\n  \u003cli\u003e機能\u003c/li\u003e\n  \u003cli\u003e料金\u003c/li\u003e\n\u003c/ul\u003e",
        "init":  ".nav-list {\n  \n}",
        "goal":  ".nav-list {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n  display: flex;\n  gap: 16px;\n}",
        "tags":  [
                     ".nav-list",
                     "list-style",
                     "padding",
                     "display",
                     "gap"
                 ]
    },
    {
        "id":  42,
        "category":  "初級",
        "title":  "見やすいデータテーブルの基礎",
        "explanation":  "table に border-collapse: collapse を指定すると、セル同士の二重線が1本の綺麗な線になります。",
        "syntax":  ".data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { border-bottom: 1px solid #e2e8f0; padding: 10px 12px; text-align: left; }",
        "tip":  "すべての辺に線を引くより、横線（border-bottom）だけにする方がモダンで読みやすい表になります。",
        "mission":  ".data-table に幅 100%・border-collapse: collapse を設定し、th と td に下線 1px solid #e2e8f0・余白 10px 12px・左揃えを設定しましょう。",
        "html":  "\u003ctable class=\"data-table\"\u003e\n  \u003cthead\u003e\u003ctr\u003e\u003cth\u003e名前\u003c/th\u003e\u003cth\u003e役割\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n  \u003ctbody\u003e\u003ctr\u003e\u003ctd\u003e田中\u003c/td\u003e\u003ctd\u003e開発\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003e佐藤\u003c/td\u003e\u003ctd\u003eデザイン\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\n\u003c/table\u003e",
        "init":  ".data-table {\n  \n}\n.data-table th, .data-table td {\n  \n}",
        "goal":  ".data-table {\n  width: 100%;\n  border-collapse: collapse;\n}\n.data-table th, .data-table td {\n  border-bottom: 1px solid #e2e8f0;\n  padding: 10px 12px;\n  text-align: left;\n}",
        "tags":  [
                     ".data-table",
                     "border-collapse",
                     "border-bottom",
                     "padding",
                     "text-align"
                 ]
    },
    {
        "id":  43,
        "category":  "初級",
        "title":  "テーブルのストライプとホバー行",
        "explanation":  ":nth-child(even) で偶数行に背景色を付け、さらに tr:hover でマウスを乗せた行を強調します。",
        "syntax":  ".stripe-table tbody tr:nth-child(even) { background-color: #f8fafc; }\n.stripe-table tbody tr:hover { background-color: #eff6ff; }",
        "tip":  "行数が多くても視線が迷子にならない定番のテーブル装飾です。",
        "mission":  ".stripe-table の偶数行（:nth-child(even)）に背景 #f8fafc を設定し、行の :hover 時に背景 #eff6ff を設定しましょう。",
        "html":  "\u003ctable class=\"stripe-table\" style=\"width:100%;border-collapse:collapse;\"\u003e\n  \u003ctbody\u003e\n    \u003ctr\u003e\u003ctd style=\"padding:8px;\"\u003e項目1\u003c/td\u003e\u003c/tr\u003e\n    \u003ctr\u003e\u003ctd style=\"padding:8px;\"\u003e項目2\u003c/td\u003e\u003c/tr\u003e\n    \u003ctr\u003e\u003ctd style=\"padding:8px;\"\u003e項目3\u003c/td\u003e\u003c/tr\u003e\n  \u003c/tbody\u003e\n\u003c/table\u003e",
        "init":  ".stripe-table tbody tr:nth-child(even) {\n  \n}\n.stripe-table tbody tr:hover {\n  \n}",
        "goal":  ".stripe-table tbody tr:nth-child(even) {\n  background-color: #f8fafc;\n}\n.stripe-table tbody tr:hover {\n  background-color: #eff6ff;\n}",
        "tags":  [
                     ".stripe-table",
                     ":nth-child(even)",
                     ":hover",
                     "background-color"
                 ]
    },
    {
        "id":  44,
        "category":  "初級",
        "title":  "パンくずリストの区切り文字",
        "explanation":  "パンくずリストでは ::before 疑似要素を使って、2番目以降の項目（li + li）の前に「/」を自動挿入できます。",
        "syntax":  ".breadcrumb { display: flex; list-style: none; padding: 0; gap: 8px; font-size: 14px; }\n.breadcrumb li + li::before { content: \"/\"; margin-right: 8px; color: #94a3b8; }",
        "tip":  "HTMLに区切り文字を書かずに済むため、マークアップが綺麗に保てます。",
        "mission":  ".breadcrumb に flex・list-style: none・gap: 8px を設定し、li + li::before に content: \"/\"・右余白 8px・文字色 #94a3b8 を設定しましょう。",
        "html":  "\u003col class=\"breadcrumb\"\u003e\n  \u003cli\u003eホーム\u003c/li\u003e\n  \u003cli\u003e商品一覧\u003c/li\u003e\n  \u003cli\u003e詳細\u003c/li\u003e\n\u003c/ol\u003e",
        "init":  ".breadcrumb {\n  padding: 0;\n}\n.breadcrumb li + li::before {\n  \n}",
        "goal":  ".breadcrumb {\n  padding: 0;\n  display: flex;\n  list-style: none;\n  gap: 8px;\n}\n.breadcrumb li + li::before {\n  content: \"/\";\n  margin-right: 8px;\n  color: #94a3b8;\n}",
        "tags":  [
                     ".breadcrumb",
                     "display",
                     "list-style",
                     "::before",
                     "content"
                 ]
    },
    {
        "id":  45,
        "category":  "初級",
        "title":  "アクティブタブの下線強調",
        "explanation":  "タブメニューでは、現在選択中のタブ（.active）にだけ太い下線と濃い文字色を付けます。",
        "syntax":  ".tab { padding: 10px 16px; color: #64748b; border-bottom: 2px solid transparent; cursor: pointer; }\n.tab.active { color: #2563eb; border-bottom-color: #2563eb; font-weight: bold; }",
        "tip":  "非アクティブ時も transparent の 2px ボーダーを入れておくと、切り替えたときに高さがズレません。",
        "mission":  ".tab に余白 10px 16px・文字色 #64748b・透明な下線 2px を設定し、.tab.active に文字色 #2563eb・下線色 #2563eb・太字を設定しましょう。",
        "html":  "\u003cdiv style=\"display:flex;border-bottom:1px solid #e2e8f0;\"\u003e\n  \u003cdiv class=\"tab active\"\u003e概要\u003c/div\u003e\n  \u003cdiv class=\"tab\"\u003e設定\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".tab {\n  cursor: pointer;\n}\n.tab.active {\n  \n}",
        "goal":  ".tab {\n  cursor: pointer;\n  padding: 10px 16px;\n  color: #64748b;\n  border-bottom: 2px solid transparent;\n}\n.tab.active {\n  color: #2563eb;\n  border-bottom-color: #2563eb;\n  font-weight: bold;\n}",
        "tags":  [
                     ".tab",
                     ".tab.active",
                     "border-bottom",
                     "border-bottom-color",
                     "padding"
                 ]
    },
    {
        "id":  46,
        "category":  "初級",
        "title":  "ステップ番号バッジ付きリスト",
        "explanation":  "円形の番号バッジとテキストを横並びにし、手順を分かりやすく見せるUIです。",
        "syntax":  ".step { display: flex; align-items: center; gap: 12px; margin-bottom: 12px; }\n.step-num { width: 28px; height: 28px; border-radius: 50%; background: #2563eb; color: #fff; display: flex; align-items: center; justify-content: center; font-weight: bold; }",
        "tip":  "flex で align-items: center と justify-content: center を組み合わせると、数字が円のど真ん中に来ます。",
        "mission":  ".step に flex・中央揃え・gap: 12px を設定し、.step-num に 28px 正円・背景 #2563eb・白文字・中央配置を設定しましょう。",
        "html":  "\u003cdiv class=\"step\"\u003e\n  \u003cspan class=\"step-num\"\u003e1\u003c/span\u003e\n  \u003cspan\u003eアカウントを作成する\u003c/span\u003e\n\u003c/div\u003e",
        "init":  ".step {\n  \n}\n.step-num {\n  \n}",
        "goal":  ".step {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.step-num {\n  width: 28px;\n  height: 28px;\n  border-radius: 50%;\n  background: #2563eb;\n  color: #fff;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}",
        "tags":  [
                     ".step",
                     ".step-num",
                     "display",
                     "border-radius",
                     "justify-content"
                 ]
    },
    {
        "id":  47,
        "category":  "初級",
        "title":  "フッターのダークテーマ装飾",
        "explanation":  "ページ最下部のフッターは、暗い背景色と控えめな文字色で全体を引き締めます。",
        "syntax":  ".footer { background-color: #0f172a; color: #94a3b8; padding: 32px 20px; text-align: center; font-size: 14px; }",
        "tip":  "真っ黒（#000）ではなく濃いネイビー（#0f172a）を使うと上品な印象になります。",
        "mission":  ".footer に背景色 #0f172a、文字色 #94a3b8、余白 32px 20px、中央揃え、文字サイズ 14px を設定しましょう。",
        "html":  "\u003cfooter class=\"footer\"\u003e\n  \u003cp\u003e© 2026 Web Learning. All rights reserved.\u003c/p\u003e\n\u003c/footer\u003e",
        "init":  ".footer {\n  \n}",
        "goal":  ".footer {\n  background-color: #0f172a;\n  color: #94a3b8;\n  padding: 32px 20px;\n  text-align: center;\n  font-size: 14px;\n}",
        "tags":  [
                     ".footer",
                     "background-color",
                     "color",
                     "padding",
                     "text-align"
                 ]
    },
    {
        "id":  48,
        "category":  "初級",
        "title":  "テーブルヘッダーの背景と文字装飾",
        "explanation":  "thead 内の th 要素に薄い背景色と大文字・小さめの文字サイズを指定すると、見出し行が明確になります。",
        "syntax":  ".tbl th { background-color: #f1f5f9; color: #475569; font-size: 12px; text-transform: uppercase; padding: 10px 12px; }",
        "tip":  "データ行とヘッダー行の視覚的なメリハリが付きます。",
        "mission":  ".tbl th に背景色 #f1f5f9、文字色 #475569、サイズ 12px、uppercase、余白 10px 12px を設定しましょう。",
        "html":  "\u003ctable class=\"tbl\" style=\"width:100%;border-collapse:collapse;\"\u003e\n  \u003cthead\u003e\u003ctr\u003e\u003cth\u003eUser\u003c/th\u003e\u003cth\u003eStatus\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n  \u003ctbody\u003e\u003ctr\u003e\u003ctd style=\"padding:10px 12px;\"\u003eAlice\u003c/td\u003e\u003ctd style=\"padding:10px 12px;\"\u003eActive\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\n\u003c/table\u003e",
        "init":  ".tbl th {\n  text-align: left;\n}",
        "goal":  ".tbl th {\n  text-align: left;\n  background-color: #f1f5f9;\n  color: #475569;\n  font-size: 12px;\n  text-transform: uppercase;\n  padding: 10px 12px;\n}",
        "tags":  [
                     ".tbl th",
                     "background-color",
                     "color",
                     "font-size",
                     "text-transform"
                 ]
    },
    {
        "id":  49,
        "category":  "初級",
        "title":  "ページネーションのボタン並び",
        "explanation":  "ページ番号ボタンを横並びにし、現在のページ（.current）だけ背景色を塗ります。",
        "syntax":  ".pagination { display: flex; gap: 6px; }\n.page-btn { padding: 6px 12px; border: 1px solid #cbd5e1; border-radius: 6px; color: #334155; text-decoration: none; }\n.page-btn.current { background-color: #2563eb; color: #fff; border-color: #2563eb; }",
        "tip":  "gap を使うとボタン間の余白を均一に保てます。",
        "mission":  ".pagination に flex と gap: 6px、.page-btn に余白 6px 12px・枠線・角丸 6px、.page-btn.current に背景 #2563eb・白文字を設定しましょう。",
        "html":  "\u003cdiv class=\"pagination\"\u003e\n  \u003ca href=\"#\" class=\"page-btn current\"\u003e1\u003c/a\u003e\n  \u003ca href=\"#\" class=\"page-btn\"\u003e2\u003c/a\u003e\n  \u003ca href=\"#\" class=\"page-btn\"\u003e3\u003c/a\u003e\n\u003c/div\u003e",
        "init":  ".pagination {\n  \n}\n.page-btn {\n  text-decoration: none;\n}\n.page-btn.current {\n  \n}",
        "goal":  ".pagination {\n  display: flex;\n  gap: 6px;\n}\n.page-btn {\n  text-decoration: none;\n  padding: 6px 12px;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  color: #334155;\n}\n.page-btn.current {\n  background-color: #2563eb;\n  color: #fff;\n  border-color: #2563eb;\n}",
        "tags":  [
                     ".pagination",
                     ".page-btn",
                     ".page-btn.current",
                     "display",
                     "gap"
                 ]
    },
    {
        "id":  50,
        "category":  "初級",
        "title":  "定義リスト（dl/dt/dd）の整列",
        "explanation":  "項目名（dt）と値（dd）をスッキリ見せるため、余白と文字色の対比を付けます。",
        "syntax":  ".dl-row { padding: 10px 0; border-bottom: 1px solid #e2e8f0; }\n.dl-row dt { font-size: 12px; color: #64748b; margin-bottom: 4px; }\n.dl-row dd { margin: 0; font-weight: 600; color: #0f172a; }",
        "tip":  "dd 要素にはブラウザ標準で左余白（margin-left: 40px）があるため margin: 0 でリセットします。",
        "mission":  ".dl-row に上下余白 10px と下線、dt にサイズ 12px・色 #64748b、dd に margin: 0・太さ 600・色 #0f172a を設定しましょう。",
        "html":  "\u003cdl class=\"dl-list\"\u003e\n  \u003cdiv class=\"dl-row\"\u003e\u003cdt\u003eプラン\u003c/dt\u003e\u003cdd\u003eProプラン\u003c/dd\u003e\u003c/div\u003e\n  \u003cdiv class=\"dl-row\"\u003e\u003cdt\u003e請求日\u003c/dt\u003e\u003cdd\u003e毎月1日\u003c/dd\u003e\u003c/div\u003e\n\u003c/dl\u003e",
        "init":  ".dl-row {\n  \n}\n.dl-row dt {\n  \n}\n.dl-row dd {\n  \n}",
        "goal":  ".dl-row {\n  padding: 10px 0;\n  border-bottom: 1px solid #e2e8f0;\n}\n.dl-row dt {\n  font-size: 12px;\n  color: #64748b;\n  margin-bottom: 4px;\n}\n.dl-row dd {\n  margin: 0;\n  font-weight: 600;\n  color: #0f172a;\n}",
        "tags":  [
                     ".dl-row",
                     "border-bottom",
                     "margin",
                     "font-weight",
                     "color"
                 ]
    },
    {
        "id":  51,
        "category":  "初級",
        "title":  "ヘッダーの両端揃え（space-between）",
        "explanation":  "左にロゴ、右にナビゲーションを配置する定番のヘッダーは justify-content: space-between で実現します。",
        "syntax":  ".header { display: flex; justify-content: space-between; align-items: center; padding: 14px 24px; background: #fff; border-bottom: 1px solid #e2e8f0; }",
        "tip":  "align-items: center を忘れると、ロゴとメニューの上下位置がズレてしまいます。",
        "mission":  ".header に flex、justify-content: space-between、align-items: center、余白 14px 24px、下線 1px solid #e2e8f0 を設定しましょう。",
        "html":  "\u003cheader class=\"header\"\u003e\n  \u003cdiv class=\"logo\"\u003eMyApp\u003c/div\u003e\n  \u003cnav\u003eログイン\u003c/nav\u003e\n\u003c/header\u003e",
        "init":  ".header {\n  background: #fff;\n}",
        "goal":  ".header {\n  background: #fff;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 14px 24px;\n  border-bottom: 1px solid #e2e8f0;\n}",
        "tags":  [
                     ".header",
                     "display",
                     "justify-content",
                     "align-items",
                     "padding"
                 ]
    },
    {
        "id":  52,
        "category":  "初級",
        "title":  "上下左右の完全中央配置",
        "explanation":  "Flexbox を使うと、高さを指定した領域のど真ん中に要素を配置できます。",
        "syntax":  ".center-stage { display: flex; justify-content: center; align-items: center; height: 200px; background-color: #f1f5f9; border-radius: 8px; }",
        "tip":  "justify-content が水平方向、align-items が垂直方向の中央揃えを担当します。",
        "mission":  ".center-stage に flex、justify-content: center、align-items: center、高さ 200px、背景色 #f1f5f9、角丸 8px を設定しましょう。",
        "html":  "\u003cdiv class=\"center-stage\"\u003e\n  \u003cdiv style=\"padding:12px 20px;background:#fff;border-radius:6px;\"\u003e中央の要素\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".center-stage {\n  \n}",
        "goal":  ".center-stage {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 200px;\n  background-color: #f1f5f9;\n  border-radius: 8px;\n}",
        "tags":  [
                     ".center-stage",
                     "display",
                     "justify-content",
                     "align-items",
                     "height"
                 ]
    },
    {
        "id":  53,
        "category":  "初級",
        "title":  "折り返し可能なタグ一覧（flex-wrap）",
        "explanation":  "flex-wrap: wrap を指定すると、横幅に収まらない要素が自動的に次の行へ折り返されます。",
        "syntax":  ".wrap-list { display: flex; flex-wrap: wrap; gap: 8px; max-width: 260px; }",
        "tip":  "gap は行間と列間の両方に効くため、折り返しても綺麗な間隔が保たれます。",
        "mission":  ".wrap-list に flex、flex-wrap: wrap、gap: 8px、最大幅 260px を設定しましょう。",
        "html":  "\u003cdiv class=\"wrap-list\"\u003e\n  \u003cspan style=\"padding:4px 10px;background:#e2e8f0;border-radius:4px;\"\u003eReact\u003c/span\u003e\n  \u003cspan style=\"padding:4px 10px;background:#e2e8f0;border-radius:4px;\"\u003eTypeScript\u003c/span\u003e\n  \u003cspan style=\"padding:4px 10px;background:#e2e8f0;border-radius:4px;\"\u003eNext.js\u003c/span\u003e\n  \u003cspan style=\"padding:4px 10px;background:#e2e8f0;border-radius:4px;\"\u003eTailwind\u003c/span\u003e\n\u003c/div\u003e",
        "init":  ".wrap-list {\n  \n}",
        "goal":  ".wrap-list {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n  max-width: 260px;\n}",
        "tags":  [
                     ".wrap-list",
                     "display",
                     "flex-wrap",
                     "gap",
                     "max-width"
                 ]
    },
    {
        "id":  54,
        "category":  "初級",
        "title":  "縦並びフレックス（flex-direction: column）",
        "explanation":  "flex-direction: column を使うと、縦方向に要素を並べつつ gap で均一な余白を空けられます。",
        "syntax":  ".stack { display: flex; flex-direction: column; gap: 12px; }",
        "tip":  "margin-bottom を個別に書くよりも、親に gap を指定する方が管理が楽になります。",
        "mission":  ".stack に flex、flex-direction: column、gap: 12px、余白 16px、背景色 #f8fafc を設定しましょう。",
        "html":  "\u003cdiv class=\"stack\"\u003e\n  \u003cdiv style=\"padding:10px;background:#fff;border:1px solid #e2e8f0;\"\u003eアイテム1\u003c/div\u003e\n  \u003cdiv style=\"padding:10px;background:#fff;border:1px solid #e2e8f0;\"\u003eアイテム2\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".stack {\n  \n}",
        "goal":  ".stack {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  padding: 16px;\n  background-color: #f8fafc;\n}",
        "tags":  [
                     ".stack",
                     "display",
                     "flex-direction",
                     "gap",
                     "padding"
                 ]
    },
    {
        "id":  55,
        "category":  "初級",
        "title":  "均等幅のボタンバー（flex: 1）",
        "explanation":  "子要素に flex: 1 を指定すると、親の幅を均等に分け合って同じ幅になります。",
        "syntax":  ".btn-group { display: flex; gap: 8px; }\n.btn-group button { flex: 1; padding: 10px; border: 1px solid #cbd5e1; border-radius: 6px; background: #fff; }",
        "tip":  "「キャンセル」と「保存」を同じ幅で並べたいときなどに便利です。",
        "mission":  ".btn-group に flex と gap: 8px、中の button に flex: 1・余白 10px・角丸 6px を設定しましょう。",
        "html":  "\u003cdiv class=\"btn-group\"\u003e\n  \u003cbutton\u003eキャンセル\u003c/button\u003e\n  \u003cbutton\u003e保存する\u003c/button\u003e\n\u003c/div\u003e",
        "init":  ".btn-group {\n  \n}\n.btn-group button {\n  background: #fff;\n  border: 1px solid #cbd5e1;\n}",
        "goal":  ".btn-group {\n  display: flex;\n  gap: 8px;\n}\n.btn-group button {\n  background: #fff;\n  border: 1px solid #cbd5e1;\n  flex: 1;\n  padding: 10px;\n  border-radius: 6px;\n}",
        "tags":  [
                     ".btn-group",
                     "display",
                     "gap",
                     "flex",
                     "border-radius"
                 ]
    },
    {
        "id":  56,
        "category":  "初級",
        "title":  "右寄せアクションバー（flex-end）",
        "explanation":  "モーダルの下部などでボタンを右端に寄せたいときは justify-content: flex-end を使います。",
        "syntax":  ".modal-footer { display: flex; justify-content: flex-end; gap: 10px; padding-top: 16px; border-top: 1px solid #e2e8f0; }",
        "tip":  "ボタンの順番（キャンセルが左、確定が右）も自然に配置できます。",
        "mission":  ".modal-footer に flex、justify-content: flex-end、gap: 10px、上余白 16px、上線 1px solid #e2e8f0 を設定しましょう。",
        "html":  "\u003cdiv class=\"modal-footer\"\u003e\n  \u003cbutton\u003e閉じる\u003c/button\u003e\n  \u003cbutton\u003e確定\u003c/button\u003e\n\u003c/div\u003e",
        "init":  ".modal-footer {\n  \n}",
        "goal":  ".modal-footer {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  padding-top: 16px;\n  border-top: 1px solid #e2e8f0;\n}",
        "tags":  [
                     ".modal-footer",
                     "display",
                     "justify-content",
                     "gap",
                     "border-top"
                 ]
    },
    {
        "id":  57,
        "category":  "初級",
        "title":  "最後の要素だけ右端に押し出す（margin-left: auto）",
        "explanation":  "Flexbox 内で特定の子要素に margin-left: auto を付けると、その要素以降を右端に押し出せます。",
        "syntax":  ".toolbar { display: flex; align-items: center; gap: 12px; padding: 10px; background: #f8fafc; }\n.push-right { margin-left: auto; }",
        "tip":  "space-between と違い、左側に複数の要素をまとめたまま1つだけ右に寄せられます。",
        "mission":  ".toolbar に flex・align-items: center・gap: 12px を設定し、.push-right に margin-left: auto を設定しましょう。",
        "html":  "\u003cdiv class=\"toolbar\"\u003e\n  \u003cbutton\u003e太字\u003c/button\u003e\n  \u003cbutton\u003e斜体\u003c/button\u003e\n  \u003cbutton class=\"push-right\"\u003e公開\u003c/button\u003e\n\u003c/div\u003e",
        "init":  ".toolbar {\n  padding: 10px;\n  background: #f8fafc;\n}\n.push-right {\n  \n}",
        "goal":  ".toolbar {\n  padding: 10px;\n  background: #f8fafc;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.push-right {\n  margin-left: auto;\n}",
        "tags":  [
                     ".toolbar",
                     "display",
                     "gap",
                     ".push-right",
                     "margin-left"
                 ]
    },
    {
        "id":  58,
        "category":  "初級",
        "title":  "縮まないアイコン（flex-shrink: 0）",
        "explanation":  "テキストが長いと隣のアイコンが潰れてしまうことがあります。flex-shrink: 0 でアイコンの縮小を防ぎます。",
        "syntax":  ".notice { display: flex; align-items: flex-start; gap: 10px; max-width: 260px; }\n.notice-icon { width: 24px; height: 24px; flex-shrink: 0; background: #3b82f6; border-radius: 50%; }",
        "tip":  "アバターやアイコンには flex-shrink: 0 を付けるのが鉄則です。",
        "mission":  ".notice に flex・gap: 10px・最大幅 260px を設定し、.notice-icon に幅高さ 24px・flex-shrink: 0・正円・背景 #3b82f6 を設定しましょう。",
        "html":  "\u003cdiv class=\"notice\"\u003e\n  \u003cdiv class=\"notice-icon\"\u003e\u003c/div\u003e\n  \u003cp style=\"margin:0;\"\u003eとても長い通知メッセージが入ってもアイコンは潰れません。\u003c/p\u003e\n\u003c/div\u003e",
        "init":  ".notice {\n  \n}\n.notice-icon {\n  \n}",
        "goal":  ".notice {\n  display: flex;\n  gap: 10px;\n  max-width: 260px;\n}\n.notice-icon {\n  width: 24px;\n  height: 24px;\n  flex-shrink: 0;\n  border-radius: 50%;\n  background: #3b82f6;\n}",
        "tags":  [
                     ".notice",
                     ".notice-icon",
                     "flex-shrink",
                     "display",
                     "border-radius"
                 ]
    },
    {
        "id":  59,
        "category":  "初級",
        "title":  "カード内のフッターを最下部に固定",
        "explanation":  "縦方向の Flexbox カードで、本文の量に関わらずフッターを常に下端に揃えるには margin-top: auto を使います。",
        "syntax":  ".flex-card { display: flex; flex-direction: column; height: 180px; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.card-footer { margin-top: auto; color: #2563eb; font-weight: bold; }",
        "tip":  "高さの違うカードを横並びにしたとき、ボタンの位置を綺麗に揃えられます。",
        "mission":  ".flex-card に縦方向 flex・高さ 180px・余白 16px・枠線を設定し、.card-footer に margin-top: auto と文字色 #2563eb を設定しましょう。",
        "html":  "\u003cdiv class=\"flex-card\"\u003e\n  \u003ch4\u003e記事タイトル\u003c/h4\u003e\n  \u003cp\u003e短い説明文\u003c/p\u003e\n  \u003cdiv class=\"card-footer\"\u003e続きを読む →\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".flex-card {\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n}\n.card-footer {\n  \n}",
        "goal":  ".flex-card {\n  border: 1px solid #e2e8f0;\n  border-radius: 8px;\n  display: flex;\n  flex-direction: column;\n  height: 180px;\n  padding: 16px;\n}\n.card-footer {\n  margin-top: auto;\n  color: #2563eb;\n}",
        "tags":  [
                     ".flex-card",
                     "flex-direction",
                     "height",
                     ".card-footer",
                     "margin-top"
                 ]
    },
    {
        "id":  60,
        "category":  "初級",
        "title":  "テキスト入力とボタンの連結バー",
        "explanation":  "検索ボックスで入力欄が残り幅いっぱいに伸びる（flex: 1）レイアウトを作ります。",
        "syntax":  ".search-bar { display: flex; gap: 6px; max-width: 320px; }\n.search-bar input { flex: 1; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.search-bar button { padding: 8px 16px; background: #2563eb; color: #fff; border: none; border-radius: 6px; }",
        "tip":  "ボタンは文字幅のまま、入力欄だけが柔軟に伸び縮みします。",
        "mission":  ".search-bar に flex・gap: 6px、input に flex: 1・余白 8px 12px、button に余白 8px 16px・背景 #2563eb・白文字を設定しましょう。",
        "html":  "\u003cdiv class=\"search-bar\"\u003e\n  \u003cinput type=\"text\" placeholder=\"検索...\"\u003e\n  \u003cbutton\u003e検索\u003c/button\u003e\n\u003c/div\u003e",
        "init":  ".search-bar {\n  max-width: 320px;\n}\n.search-bar input {\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n}\n.search-bar button {\n  border: none;\n  border-radius: 6px;\n}",
        "goal":  ".search-bar {\n  max-width: 320px;\n  display: flex;\n  gap: 6px;\n}\n.search-bar input {\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  flex: 1;\n  padding: 8px 12px;\n}\n.search-bar button {\n  border: none;\n  border-radius: 6px;\n  padding: 8px 16px;\n  background: #2563eb;\n  color: #fff;\n}",
        "tags":  [
                     ".search-bar",
                     "display",
                     "flex",
                     "padding",
                     "background"
                 ]
    },
    {
        "id":  61,
        "category":  "中級",
        "title":  "CSS Gridによる均等3カラムレイアウト",
        "explanation":  "display: grid と grid-template-columns: repeat(3, 1fr) を使うと、均等幅の3列グリッドを1行で定義できます。",
        "syntax":  ".grid-3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px; }",
        "tip":  "1fr は利用可能な残りスペースの1等分を意味します。",
        "mission":  ".grid-3 に display: grid、grid-template-columns: repeat(3, 1fr)、gap: 16px を設定し、.grid-item に余白 16px・白背景・角丸 8px を設定しましょう。",
        "html":  "\u003cdiv class=\"grid-3\"\u003e\n  \u003cdiv class=\"grid-item\"\u003eカード1\u003c/div\u003e\n  \u003cdiv class=\"grid-item\"\u003eカード2\u003c/div\u003e\n  \u003cdiv class=\"grid-item\"\u003eカード3\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".grid-3 {\n  \n}\n.grid-item {\n  border: 1px solid #e2e8f0;\n}",
        "goal":  ".grid-3 {\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: 16px;\n}\n.grid-item {\n  border: 1px solid #e2e8f0;\n  padding: 16px;\n  background: #fff;\n  border-radius: 8px;\n}",
        "tags":  [
                     ".grid-3",
                     "display",
                     "grid-template-columns",
                     "gap",
                     ".grid-item"
                 ]
    },
    {
        "id":  62,
        "category":  "中級",
        "title":  "メディアクエリ不要の自動折り返しGrid",
        "explanation":  "repeat(auto-fit, minmax(180px, 1fr)) を使うと、画面幅に応じて列数が自動的に増減します。",
        "syntax":  ".auto-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }",
        "tip":  "最小幅 180px を下回りそうになると自動で次の行に折り返されます。",
        "mission":  ".auto-grid に display: grid、repeat(auto-fit, minmax(180px, 1fr))、gap: 12px を設定しましょう。",
        "html":  "\u003cdiv class=\"auto-grid\"\u003e\n  \u003cdiv style=\"padding:16px;background:#e0f2fe;border-radius:6px;\"\u003eBox A\u003c/div\u003e\n  \u003cdiv style=\"padding:16px;background:#e0f2fe;border-radius:6px;\"\u003eBox B\u003c/div\u003e\n  \u003cdiv style=\"padding:16px;background:#e0f2fe;border-radius:6px;\"\u003eBox C\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".auto-grid {\n  \n}",
        "goal":  ".auto-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));\n  gap: 12px;\n}",
        "tags":  [
                     ".auto-grid",
                     "display",
                     "grid-template-columns",
                     "gap"
                 ]
    },
    {
        "id":  63,
        "category":  "中級",
        "title":  "サイドバー＋メインの2カラムGrid",
        "explanation":  "固定幅のサイドバーと可変幅のメインエリアを組み合わせるには 200px 1fr のように指定します。",
        "syntax":  ".layout { display: grid; grid-template-columns: 200px 1fr; gap: 20px; min-height: 200px; }",
        "tip":  "サイドバーは常に 200px を保ち、メインエリアだけが画面幅に合わせて伸縮します。",
        "mission":  ".layout に display: grid、grid-template-columns: 200px 1fr、gap: 20px を設定し、.sidebar に背景 #f1f5f9 と余白 16px を設定しましょう。",
        "html":  "\u003cdiv class=\"layout\"\u003e\n  \u003caside class=\"sidebar\"\u003eメニュー\u003c/aside\u003e\n  \u003cmain style=\"padding:16px;background:#fff;border:1px solid #e2e8f0;\"\u003eメインコンテンツ\u003c/main\u003e\n\u003c/div\u003e",
        "init":  ".layout {\n  \n}\n.sidebar {\n  \n}",
        "goal":  ".layout {\n  display: grid;\n  grid-template-columns: 200px 1fr;\n  gap: 20px;\n}\n.sidebar {\n  background: #f1f5f9;\n  padding: 16px;\n}",
        "tags":  [
                     ".layout",
                     "display",
                     "grid-template-columns",
                     "gap",
                     ".sidebar"
                 ]
    },
    {
        "id":  64,
        "category":  "中級",
        "title":  "グリッドアイテムの列結合（grid-column: span 2）",
        "explanation":  "特定のカードだけ2列分の幅を持たせたいときは grid-column: span 2 を使います。",
        "syntax":  ".featured { grid-column: span 2; background-color: #eff6ff; border-color: #3b82f6; }",
        "tip":  "ダッシュボードで重要なグラフや注目記事を大きく見せたいときに便利です。",
        "mission":  ".board に2列グリッドと gap: 12px を設定し、.featured に grid-column: span 2 と背景色 #eff6ff を設定しましょう。",
        "html":  "\u003cdiv class=\"board\"\u003e\n  \u003cdiv class=\"featured\" style=\"padding:16px;border:1px solid #3b82f6;border-radius:8px;\"\u003e注目レポート（2列分）\u003c/div\u003e\n  \u003cdiv style=\"padding:16px;border:1px solid #e2e8f0;border-radius:8px;\"\u003eデータA\u003c/div\u003e\n  \u003cdiv style=\"padding:16px;border:1px solid #e2e8f0;border-radius:8px;\"\u003eデータB\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".board {\n  \n}\n.featured {\n  \n}",
        "goal":  ".board {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  gap: 12px;\n}\n.featured {\n  grid-column: span 2;\n  background-color: #eff6ff;\n}",
        "tags":  [
                     ".board",
                     "grid-template-columns",
                     ".featured",
                     "grid-column",
                     "background-color"
                 ]
    },
    {
        "id":  65,
        "category":  "中級",
        "title":  "place-items: center による最短中央配置",
        "explanation":  "CSS Grid なら place-items: center の1行だけで上下左右の中央配置ができます。",
        "syntax":  ".grid-center { display: grid; place-items: center; height: 180px; background-color: #f8fafc; border: 1px dashed #cbd5e1; }",
        "tip":  "place-items は align-items と justify-items を同時に指定するショートハンドです。",
        "mission":  ".grid-center に display: grid、place-items: center、高さ 180px、背景色 #f8fafc、破線枠 1px dashed #cbd5e1 を設定しましょう。",
        "html":  "\u003cdiv class=\"grid-center\"\u003e\n  \u003cspan\u003e中央に配置\u003c/span\u003e\n\u003c/div\u003e",
        "init":  ".grid-center {\n  \n}",
        "goal":  ".grid-center {\n  display: grid;\n  place-items: center;\n  height: 180px;\n  background-color: #f8fafc;\n  border: 1px dashed #cbd5e1;\n}",
        "tags":  [
                     ".grid-center",
                     "display",
                     "place-items",
                     "height",
                     "border"
                 ]
    },
    {
        "id":  66,
        "category":  "中級",
        "title":  "行と列で異なるギャップ（row-gap / column-gap）",
        "explanation":  "gap を2つの値で指定すると、縦方向（行間）と横方向（列間）の余白を別々に設定できます。",
        "syntax":  ".card-grid { display: grid; grid-template-columns: repeat(2, 1fr); row-gap: 24px; column-gap: 12px; }",
        "tip":  "gap: 24px 12px; のようにショートハンドで書くこともできます。",
        "mission":  ".card-grid に2列グリッド、row-gap: 24px、column-gap: 12px を設定しましょう。",
        "html":  "\u003cdiv class=\"card-grid\"\u003e\n  \u003cdiv style=\"padding:12px;background:#f1f5f9;\"\u003e1\u003c/div\u003e\n  \u003cdiv style=\"padding:12px;background:#f1f5f9;\"\u003e2\u003c/div\u003e\n  \u003cdiv style=\"padding:12px;background:#f1f5f9;\"\u003e3\u003c/div\u003e\n  \u003cdiv style=\"padding:12px;background:#f1f5f9;\"\u003e4\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".card-grid {\n  \n}",
        "goal":  ".card-grid {\n  display: grid;\n  grid-template-columns: repeat(2, 1fr);\n  row-gap: 24px;\n  column-gap: 12px;\n}",
        "tags":  [
                     ".card-grid",
                     "display",
                     "grid-template-columns",
                     "row-gap",
                     "column-gap"
                 ]
    },
    {
        "id":  67,
        "category":  "中級",
        "title":  "聖杯レイアウトのヘッダー・フッター配置",
        "explanation":  "grid-template-rows: auto 1fr auto を使うと、コンテンツが少なくてもフッターが最下部に張り付くレイアウトになります。",
        "syntax":  ".page-shell { display: grid; grid-template-rows: auto 1fr auto; min-height: 240px; border: 1px solid #e2e8f0; }",
        "tip":  "1fr がメイン領域に割り当てられ、残りの空間をすべて埋めてくれます。",
        "mission":  ".page-shell に display: grid、grid-template-rows: auto 1fr auto、min-height: 240px、枠線 1px solid #e2e8f0 を設定しましょう。",
        "html":  "\u003cdiv class=\"page-shell\"\u003e\n  \u003cheader style=\"padding:10px;background:#f8fafc;\"\u003eHeader\u003c/header\u003e\n  \u003cmain style=\"padding:10px;\"\u003eMain\u003c/main\u003e\n  \u003cfooter style=\"padding:10px;background:#0f172a;color:#fff;\"\u003eFooter\u003c/footer\u003e\n\u003c/div\u003e",
        "init":  ".page-shell {\n  \n}",
        "goal":  ".page-shell {\n  display: grid;\n  grid-template-rows: auto 1fr auto;\n  min-height: 240px;\n  border: 1px solid #e2e8f0;\n}",
        "tags":  [
                     ".page-shell",
                     "display",
                     "grid-template-rows",
                     "min-height",
                     "border"
                 ]
    },
    {
        "id":  68,
        "category":  "中級",
        "title":  "Flexboxの折り返しと均等配置の注意点",
        "explanation":  "flex-basis を使うと、アイテムの基準幅を指定しつつ余白があれば伸ばす（flex-grow: 1）設定ができます。",
        "syntax":  ".flex-cards { display: flex; flex-wrap: wrap; gap: 12px; }\n.flex-cards \u003e div { flex: 1 1 140px; padding: 14px; background: #fff; border: 1px solid #cbd5e1; border-radius: 6px; }",
        "tip":  "flex: 1 1 140px は grow: 1, shrink: 1, basis: 140px の略記です。",
        "mission":  ".flex-cards に flex・flex-wrap: wrap・gap: 12px を設定し、直下の div に flex: 1 1 140px・余白 14px・枠線を設定しましょう。",
        "html":  "\u003cdiv class=\"flex-cards\"\u003e\n  \u003cdiv\u003eCard A\u003c/div\u003e\n  \u003cdiv\u003eCard B\u003c/div\u003e\n  \u003cdiv\u003eCard C\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".flex-cards {\n  \n}\n.flex-cards \u003e div {\n  background: #fff;\n  border-radius: 6px;\n}",
        "goal":  ".flex-cards {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 12px;\n}\n.flex-cards \u003e div {\n  background: #fff;\n  border-radius: 6px;\n  flex: 1 1 140px;\n  padding: 14px;\n  border: 1px solid #cbd5e1;\n}",
        "tags":  [
                     ".flex-cards",
                     "flex-wrap",
                     "gap",
                     "flex",
                     "padding"
                 ]
    },
    {
        "id":  69,
        "category":  "中級",
        "title":  "order プロパティによる視覚的順序の入れ替え",
        "explanation":  "HTMLの記述順を変えずに、Flexbox や Grid の子要素の表示順だけを order で変更できます。",
        "syntax":  ".first-visual { order: -1; background-color: #fef3c7; }",
        "tip":  "初期値は 0 なので、-1 を指定すると先頭に移動します。アクセシビリティのため、意味的な順序はHTMLで保つのが基本です。",
        "mission":  ".row-list に flex と gap: 10px を設定し、.first-visual に order: -1 と背景色 #fef3c7 を設定しましょう。",
        "html":  "\u003cdiv class=\"row-list\"\u003e\n  \u003cdiv style=\"padding:10px;border:1px solid #cbd5e1;\"\u003e通常1\u003c/div\u003e\n  \u003cdiv style=\"padding:10px;border:1px solid #cbd5e1;\"\u003e通常2\u003c/div\u003e\n  \u003cdiv class=\"first-visual\" style=\"padding:10px;border:1px solid #f59e0b;\"\u003e先頭へ\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".row-list {\n  \n}\n.first-visual {\n  \n}",
        "goal":  ".row-list {\n  display: flex;\n  gap: 10px;\n}\n.first-visual {\n  order: -1;\n  background-color: #fef3c7;\n}",
        "tags":  [
                     ".row-list",
                     "display",
                     "gap",
                     ".first-visual",
                     "order"
                 ]
    },
    {
        "id":  70,
        "category":  "中級",
        "title":  "個別の上下配置（align-self）",
        "explanation":  "親の align-items を上書きして、特定の子要素だけを中央や下端に配置するには align-self を使います。",
        "syntax":  ".align-box { display: flex; height: 120px; gap: 10px; background: #f8fafc; padding: 10px; }\n.self-end { align-self: flex-end; }",
        "tip":  "カード内の特定のボタンだけ下に落としたいときなどに便利です。",
        "mission":  ".align-box に flex・高さ 120px・gap: 10px を設定し、.self-end に align-self: flex-end を設定しましょう。",
        "html":  "\u003cdiv class=\"align-box\"\u003e\n  \u003cdiv style=\"padding:8px;background:#cbd5e1;\"\u003e上\u003c/div\u003e\n  \u003cdiv class=\"self-end\" style=\"padding:8px;background:#3b82f6;color:#fff;\"\u003e右下\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".align-box {\n  background: #f8fafc;\n  padding: 10px;\n}\n.self-end {\n  \n}",
        "goal":  ".align-box {\n  background: #f8fafc;\n  padding: 10px;\n  display: flex;\n  height: 120px;\n  gap: 10px;\n}\n.self-end {\n  align-self: flex-end;\n}",
        "tags":  [
                     ".align-box",
                     "display",
                     "height",
                     ".self-end",
                     "align-self"
                 ]
    },
    {
        "id":  71,
        "category":  "中級",
        "title":  "アイコン右上の通知バッジ（relative / absolute）",
        "explanation":  "親要素に position: relative、バッジに position: absolute を指定して、角にぴったり重ねます。",
        "syntax":  ".icon-wrap { position: relative; display: inline-block; }\n.notify-dot { position: absolute; top: -4px; right: -4px; width: 12px; height: 12px; background: #ef4444; border-radius: 50%; border: 2px solid #fff; }",
        "tip":  "white の border を付けると、下のアイコンと境界がくっきり分かれます。",
        "mission":  ".icon-wrap に relative・inline-block を設定し、.notify-dot に absolute・top: -4px・right: -4px・12px 正円・赤背景を設定しましょう。",
        "html":  "\u003cdiv class=\"icon-wrap\"\u003e\n  \u003cdiv style=\"width:36px;height:36px;background:#cbd5e1;border-radius:8px;\"\u003e\u003c/div\u003e\n  \u003cspan class=\"notify-dot\"\u003e\u003c/span\u003e\n\u003c/div\u003e",
        "init":  ".icon-wrap {\n  \n}\n.notify-dot {\n  border: 2px solid #fff;\n}",
        "goal":  ".icon-wrap {\n  position: relative;\n  display: inline-block;\n}\n.notify-dot {\n  border: 2px solid #fff;\n  position: absolute;\n  top: -4px;\n  right: -4px;\n  width: 12px;\n  height: 12px;\n  background: #ef4444;\n  border-radius: 50%;\n}",
        "tags":  [
                     ".icon-wrap",
                     "position",
                     ".notify-dot",
                     "top",
                     "right"
                 ]
    },
    {
        "id":  72,
        "category":  "中級",
        "title":  "スクロールに追従するスティッキーヘッダー",
        "explanation":  "position: sticky と top: 0 を組み合わせると、スクロールして上端に到達した時点で固定されます。",
        "syntax":  ".sticky-bar { position: sticky; top: 0; background-color: #ffffff; border-bottom: 1px solid #e2e8f0; padding: 10px 16px; z-index: 10; }",
        "tip":  "fixed と違い、元の位置のスペースを保持するため下のコンテンツが隠れません。",
        "mission":  ".sticky-bar に position: sticky、top: 0、白背景、下線、余白 10px 16px、z-index: 10 を設定しましょう。",
        "html":  "\u003cdiv style=\"height:140px;overflow-y:auto;border:1px solid #cbd5e1;\"\u003e\n  \u003cdiv class=\"sticky-bar\"\u003e固定される見出し\u003c/div\u003e\n  \u003cp style=\"padding:16px;\"\u003eスクロール用の長いコンテンツ...\u003cbr\u003e\u003cbr\u003e\u003cbr\u003e\u003cbr\u003e下部\u003c/p\u003e\n\u003c/div\u003e",
        "init":  ".sticky-bar {\n  \n}",
        "goal":  ".sticky-bar {\n  position: sticky;\n  top: 0;\n  background-color: #ffffff;\n  border-bottom: 1px solid #e2e8f0;\n  padding: 10px 16px;\n  z-index: 10;\n}",
        "tags":  [
                     ".sticky-bar",
                     "position",
                     "top",
                     "z-index",
                     "background-color"
                 ]
    },
    {
        "id":  73,
        "category":  "中級",
        "title":  "absolute 要素の中央配置（transform）",
        "explanation":  "top: 50%; left: 50%; transform: translate(-50%, -50%) は、サイズ不明の要素を親の中央に重ねる定番テクニックです。",
        "syntax":  ".center-badge { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); background: rgba(0,0,0,0.7); color: #fff; padding: 6px 14px; border-radius: 9999px; }",
        "tip":  "translate(-50%, -50%) は要素自身の幅と高さの半分だけ戻す役割を果たします。",
        "mission":  ".center-badge に absolute、top: 50%、left: 50%、transform: translate(-50%, -50%)、背景 rgba(0,0,0,0.7)、白文字を設定しましょう。",
        "html":  "\u003cdiv style=\"position:relative;height:140px;background:#cbd5e1;border-radius:8px;\"\u003e\n  \u003cspan class=\"center-badge\"\u003e再生する\u003c/span\u003e\n\u003c/div\u003e",
        "init":  ".center-badge {\n  padding: 6px 14px;\n  border-radius: 9999px;\n}",
        "goal":  ".center-badge {\n  padding: 6px 14px;\n  border-radius: 9999px;\n  position: absolute;\n  top: 50%;\n  left: 50%;\n  transform: translate(-50%, -50%);\n  background: rgba(0,0,0,0.7);\n  color: #fff;\n}",
        "tags":  [
                     ".center-badge",
                     "position",
                     "top",
                     "left",
                     "transform"
                 ]
    },
    {
        "id":  74,
        "category":  "中級",
        "title":  "z-index による重なり順の制御",
        "explanation":  "重なり合う要素の前後関係は z-index の数値（大きい方が手前）で制御します。",
        "syntax":  ".layer-back { position: relative; z-index: 1; background: #cbd5e1; padding: 20px; }\n.layer-front { position: relative; z-index: 2; background: #3b82f6; color: #fff; padding: 16px; margin-top: -20px; margin-left: 20px; }",
        "tip":  "z-index は position が static 以外（relative, absolute, fixed, sticky）のときに有効になります。",
        "mission":  ".layer-back に relative と z-index: 1、.layer-front に relative・z-index: 2・margin-top: -20px・背景 #3b82f6 を設定しましょう。",
        "html":  "\u003cdiv\u003e\n  \u003cdiv class=\"layer-back\"\u003e後ろのレイヤー\u003c/div\u003e\n  \u003cdiv class=\"layer-front\"\u003e手前のレイヤー\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".layer-back {\n  background: #cbd5e1;\n  padding: 20px;\n}\n.layer-front {\n  color: #fff;\n  padding: 16px;\n  margin-left: 20px;\n}",
        "goal":  ".layer-back {\n  background: #cbd5e1;\n  padding: 20px;\n  position: relative;\n  z-index: 1;\n}\n.layer-front {\n  color: #fff;\n  padding: 16px;\n  margin-left: 20px;\n  position: relative;\n  z-index: 2;\n  margin-top: -20px;\n  background: #3b82f6;\n}",
        "tags":  [
                     ".layer-back",
                     ".layer-front",
                     "position",
                     "z-index",
                     "margin-top"
                 ]
    },
    {
        "id":  75,
        "category":  "中級",
        "title":  "inset: 0 による全面オーバーレイ",
        "explanation":  "top: 0; right: 0; bottom: 0; left: 0; の4つは inset: 0; の1行でまとめて書けます。",
        "syntax":  ".backdrop { position: absolute; inset: 0; background-color: rgba(15, 23, 42, 0.5); display: grid; place-items: center; }",
        "tip":  "モーダルの背景幕や画像上の暗幕を作るときに非常に便利です。",
        "mission":  ".backdrop に absolute、inset: 0、背景 rgba(15, 23, 42, 0.5)、display: grid、place-items: center を設定しましょう。",
        "html":  "\u003cdiv style=\"position:relative;height:160px;background:#e2e8f0;border-radius:8px;overflow:hidden;\"\u003e\n  \u003cdiv class=\"backdrop\"\u003e\n    \u003cdiv style=\"background:#fff;padding:14px 20px;border-radius:8px;\"\u003eモーダル\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".backdrop {\n  \n}",
        "goal":  ".backdrop {\n  position: absolute;\n  inset: 0;\n  background-color: rgba(15, 23, 42, 0.5);\n  display: grid;\n  place-items: center;\n}",
        "tags":  [
                     ".backdrop",
                     "position",
                     "inset",
                     "background-color",
                     "place-items"
                 ]
    },
    {
        "id":  76,
        "category":  "中級",
        "title":  "下部グラデーションオーバーレイ",
        "explanation":  "画像の下部に文字を載せる際、下から上へ向かう半透明黒のグラデーションを敷くと文字がくっきり読めます。",
        "syntax":  ".card-caption { position: absolute; bottom: 0; left: 0; right: 0; padding: 16px; background: linear-gradient(transparent, rgba(0,0,0,0.75)); color: #fff; }",
        "tip":  "上端を transparent にすることで、画像との境界が自然になじみます。",
        "mission":  ".card-caption に absolute、bottom/left/right: 0、余白 16px、linear-gradient(transparent, rgba(0,0,0,0.75))、白文字を設定しましょう。",
        "html":  "\u003cdiv style=\"position:relative;height:150px;background:#64748b;border-radius:8px;overflow:hidden;\"\u003e\n  \u003cdiv class=\"card-caption\"\u003e記事タイトルがここに入ります\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".card-caption {\n  \n}",
        "goal":  ".card-caption {\n  position: absolute;\n  bottom: 0;\n  left: 0;\n  right: 0;\n  padding: 16px;\n  background: linear-gradient(transparent, rgba(0,0,0,0.75));\n  color: #fff;\n}",
        "tags":  [
                     ".card-caption",
                     "position",
                     "bottom",
                     "background",
                     "color"
                 ]
    },
    {
        "id":  77,
        "category":  "中級",
        "title":  "親からはみ出すリボンバッジ",
        "explanation":  "カードの左上に負の値（top: 12px; left: -6px）で配置し、セールや新着をアピールします。",
        "syntax":  ".ribbon { position: absolute; top: 12px; left: -6px; background: #ef4444; color: #fff; padding: 4px 12px; font-size: 12px; font-weight: bold; border-radius: 0 4px 4px 0; }",
        "tip":  "親要素に overflow: hidden があると切れてしまうため、親の overflow は visible（初期値）にしておきます。",
        "mission":  ".ribbon に absolute、top: 12px、left: -6px、背景 #ef4444、白文字、余白 4px 12px、右角丸 4px を設定しましょう。",
        "html":  "\u003cdiv style=\"position:relative;height:100px;background:#fff;border:1px solid #e2e8f0;border-radius:8px;padding:16px;\"\u003e\n  \u003cspan class=\"ribbon\"\u003eNEW\u003c/span\u003e\n\u003c/div\u003e",
        "init":  ".ribbon {\n  font-size: 12px;\n  font-weight: bold;\n}",
        "goal":  ".ribbon {\n  font-size: 12px;\n  font-weight: bold;\n  position: absolute;\n  top: 12px;\n  left: -6px;\n  background: #ef4444;\n  color: #fff;\n  padding: 4px 12px;\n  border-radius: 0 4px 4px 0;\n}",
        "tags":  [
                     ".ribbon",
                     "position",
                     "top",
                     "left",
                     "background"
                 ]
    },
    {
        "id":  78,
        "category":  "中級",
        "title":  "ホバーで表示されるツールチップ",
        "explanation":  "通常時は opacity: 0 と pointer-events: none で隠し、親の :hover 時に opacity: 1 で表示します。",
        "syntax":  ".tip-wrap { position: relative; display: inline-block; }\n.tip-text { position: absolute; bottom: 120%; left: 50%; transform: translateX(-50%); background: #0f172a; color: #fff; padding: 4px 8px; border-radius: 4px; font-size: 12px; opacity: 0; pointer-events: none; transition: opacity 0.2s; white-space: nowrap; }\n.tip-wrap:hover .tip-text { opacity: 1; }",
        "tip":  "pointer-events: none を付けることで、透明なツールチップにマウスが反応するのを防ぎます。",
        "mission":  ".tip-wrap に relative、.tip-text に absolute・opacity: 0・pointer-events: none、.tip-wrap:hover .tip-text に opacity: 1 を設定しましょう。",
        "html":  "\u003cdiv class=\"tip-wrap\" style=\"margin-top:32px;\"\u003e\n  \u003cbutton\u003eヘルプ\u003c/button\u003e\n  \u003cspan class=\"tip-text\"\u003e詳細情報を表示\u003c/span\u003e\n\u003c/div\u003e",
        "init":  ".tip-wrap {\n  display: inline-block;\n}\n.tip-text {\n  position: absolute;\n  bottom: 120%;\n  left: 50%;\n  transform: translateX(-50%);\n  background: #0f172a;\n  color: #fff;\n  padding: 4px 8px;\n  border-radius: 4px;\n  font-size: 12px;\n  white-space: nowrap;\n}\n.tip-wrap:hover .tip-text {\n  \n}",
        "goal":  ".tip-wrap {\n  display: inline-block;\n  position: relative;\n}\n.tip-text {\n  position: absolute;\n  bottom: 120%;\n  left: 50%;\n  transform: translateX(-50%);\n  background: #0f172a;\n  color: #fff;\n  padding: 4px 8px;\n  border-radius: 4px;\n  font-size: 12px;\n  white-space: nowrap;\n  opacity: 0;\n  pointer-events: none;\n  transition: opacity 0.2s;\n}\n.tip-wrap:hover .tip-text {\n  opacity: 1;\n}",
        "tags":  [
                     ".tip-wrap",
                     ".tip-text",
                     "opacity",
                     "pointer-events",
                     ":hover"
                 ]
    },
    {
        "id":  79,
        "category":  "中級",
        "title":  "横スクロール可能なカードリスト",
        "explanation":  "overflow-x: auto と flex-shrink: 0 の子要素を組み合わせると、スマホ風の横スワイプリストが作れます。",
        "syntax":  ".h-scroll { display: flex; gap: 12px; overflow-x: auto; padding-bottom: 8px; max-width: 320px; }\n.h-card { flex-shrink: 0; width: 140px; padding: 16px; background: #f1f5f9; border-radius: 8px; }",
        "tip":  "flex-shrink: 0 がないと、すべてのカードが親の幅に収まるように縮んでしまいます。",
        "mission":  ".h-scroll に flex・gap: 12px・overflow-x: auto を設定し、.h-card に flex-shrink: 0・幅 140px・余白 16px を設定しましょう。",
        "html":  "\u003cdiv class=\"h-scroll\"\u003e\n  \u003cdiv class=\"h-card\"\u003eItem 1\u003c/div\u003e\n  \u003cdiv class=\"h-card\"\u003eItem 2\u003c/div\u003e\n  \u003cdiv class=\"h-card\"\u003eItem 3\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".h-scroll {\n  max-width: 320px;\n}\n.h-card {\n  background: #f1f5f9;\n  border-radius: 8px;\n}",
        "goal":  ".h-scroll {\n  max-width: 320px;\n  display: flex;\n  gap: 12px;\n  overflow-x: auto;\n}\n.h-card {\n  background: #f1f5f9;\n  border-radius: 8px;\n  flex-shrink: 0;\n  width: 140px;\n  padding: 16px;\n}",
        "tags":  [
                     ".h-scroll",
                     "overflow-x",
                     ".h-card",
                     "flex-shrink",
                     "width"
                 ]
    },
    {
        "id":  80,
        "category":  "中級",
        "title":  "スクロールスナップ（scroll-snap）",
        "explanation":  "scroll-snap-type を設定すると、横スクロール時にカードがぴったり中央や左端に吸い付くようになります。",
        "syntax":  ".snap-row { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; max-width: 280px; }\n.snap-item { flex-shrink: 0; width: 200px; scroll-snap-align: start; padding: 20px; background: #dbeafe; border-radius: 8px; }",
        "tip":  "カルーセルUIをJavaScriptなしで実装できる強力なCSS機能です。",
        "mission":  ".snap-row に flex・overflow-x: auto・scroll-snap-type: x mandatory を、.snap-item に flex-shrink: 0・幅 200px・scroll-snap-align: start を設定しましょう。",
        "html":  "\u003cdiv class=\"snap-row\"\u003e\n  \u003cdiv class=\"snap-item\"\u003eSlide 1\u003c/div\u003e\n  \u003cdiv class=\"snap-item\"\u003eSlide 2\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".snap-row {\n  max-width: 280px;\n  gap: 12px;\n}\n.snap-item {\n  padding: 20px;\n  background: #dbeafe;\n  border-radius: 8px;\n}",
        "goal":  ".snap-row {\n  max-width: 280px;\n  gap: 12px;\n  display: flex;\n  overflow-x: auto;\n  scroll-snap-type: x mandatory;\n}\n.snap-item {\n  padding: 20px;\n  background: #dbeafe;\n  border-radius: 8px;\n  flex-shrink: 0;\n  width: 200px;\n  scroll-snap-align: start;\n}",
        "tags":  [
                     ".snap-row",
                     "scroll-snap-type",
                     ".snap-item",
                     "scroll-snap-align",
                     "overflow-x"
                 ]
    },
    {
        "id":  81,
        "category":  "中級",
        "title":  "必須マーク（*）の自動付与",
        "explanation":  "::after 疑似要素を使うと、HTMLにアスタリスクを書かずに必須項目のラベル装飾ができます。",
        "syntax":  ".req-label { font-weight: 600; font-size: 14px; color: #1e293b; }\n.req-label::after { content: \" *\"; color: #ef4444; }",
        "tip":  "content プロパティの文字列の先頭に半角スペースを入れると自然な間隔が空きます。",
        "mission":  ".req-label に太さ 600・サイズ 14px・色 #1e293b を設定し、::after に content: \" *\" と文字色 #ef4444 を設定しましょう。",
        "html":  "\u003clabel class=\"req-label\"\u003eメールアドレス\u003c/label\u003e",
        "init":  ".req-label {\n  \n}\n.req-label::after {\n  \n}",
        "goal":  ".req-label {\n  font-weight: 600;\n  font-size: 14px;\n  color: #1e293b;\n}\n.req-label::after {\n  content: \" *\";\n  color: #ef4444;\n}",
        "tags":  [
                     ".req-label",
                     "::after",
                     "content",
                     "color",
                     "font-weight"
                 ]
    },
    {
        "id":  82,
        "category":  "中級",
        "title":  "入力グループの装飾（:focus-within）",
        "explanation":  ":focus-within は、自身または子孫要素にフォーカスが当たったときに親要素のスタイルを変えられる疑似クラスです。",
        "syntax":  ".input-group { display: flex; align-items: center; border: 1px solid #cbd5e1; border-radius: 6px; padding: 6px 10px; }\n.input-group:focus-within { border-color: #2563eb; box-shadow: 0 0 0 3px rgba(37,99,235,0.15); }",
        "tip":  "アイコン付きの入力欄全体を一つの枠として光らせたいときに最適です。",
        "mission":  ".input-group に flex・枠線 1px solid #cbd5e1・角丸 6px・余白 6px 10px を設定し、:focus-within で枠線色 #2563eb と影を設定しましょう。",
        "html":  "\u003cdiv class=\"input-group\"\u003e\n  \u003cspan style=\"margin-right:8px;\"\u003e🔍\u003c/span\u003e\n  \u003cinput type=\"text\" style=\"border:none;outline:none;flex:1;\" placeholder=\"検索...\"\u003e\n\u003c/div\u003e",
        "init":  ".input-group {\n  \n}\n.input-group:focus-within {\n  \n}",
        "goal":  ".input-group {\n  display: flex;\n  align-items: center;\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  padding: 6px 10px;\n}\n.input-group:focus-within {\n  border-color: #2563eb;\n  box-shadow: 0 0 0 3px rgba(37,99,235,0.15);\n}",
        "tags":  [
                     ".input-group",
                     ":focus-within",
                     "border-color",
                     "box-shadow",
                     "display"
                 ]
    },
    {
        "id":  83,
        "category":  "中級",
        "title":  "エラー状態の入力欄とメッセージ",
        "explanation":  ".is-error クラスを付与することで、入力欄の枠線を赤くし、下のエラー文言を目立たせます。",
        "syntax":  ".field.is-error input { border-color: #ef4444; background-color: #fef2f2; }\n.error-msg { color: #dc2626; font-size: 12px; margin-top: 4px; }",
        "tip":  "色だけでなくエラーメッセージを併記することで、色覚多様性にも配慮できます。",
        "mission":  ".field.is-error input に枠線色 #ef4444・背景 #fef2f2 を設定し、.error-msg に文字色 #dc2626・サイズ 12px・上余白 4px を設定しましょう。",
        "html":  "\u003cdiv class=\"field is-error\"\u003e\n  \u003cinput type=\"text\" value=\"invalid\" style=\"padding:8px;border:1px solid #cbd5e1;border-radius:6px;\"\u003e\n  \u003cdiv class=\"error-msg\"\u003e正しい形式で入力してください\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".field.is-error input {\n  \n}\n.error-msg {\n  \n}",
        "goal":  ".field.is-error input {\n  border-color: #ef4444;\n  background-color: #fef2f2;\n}\n.error-msg {\n  color: #dc2626;\n  font-size: 12px;\n  margin-top: 4px;\n}",
        "tags":  [
                     ".field.is-error",
                     "border-color",
                     "background-color",
                     ".error-msg",
                     "font-size"
                 ]
    },
    {
        "id":  84,
        "category":  "中級",
        "title":  "アクセントカラーによるチェックボックス装飾",
        "explanation":  "accent-color プロパティを使うと、標準のチェックボックスやラジオボタンの色を1行でブランドカラーに変更できます。",
        "syntax":  ".custom-check { accent-color: #8b5cf6; width: 18px; height: 18px; cursor: pointer; }",
        "tip":  "複雑な疑似要素ハックを使わずに統一感を出せるモダンなプロパティです。",
        "mission":  ".custom-check に accent-color: #8b5cf6、幅 18px、高さ 18px、cursor: pointer を設定しましょう。",
        "html":  "\u003clabel style=\"display:flex;align-items:center;gap:8px;\"\u003e\n  \u003cinput type=\"checkbox\" class=\"custom-check\" checked\u003e\n  \u003cspan\u003eメール通知を受け取る\u003c/span\u003e\n\u003c/label\u003e",
        "init":  ".custom-check {\n  \n}",
        "goal":  ".custom-check {\n  accent-color: #8b5cf6;\n  width: 18px;\n  height: 18px;\n  cursor: pointer;\n}",
        "tags":  [
                     ".custom-check",
                     "accent-color",
                     "width",
                     "height",
                     "cursor"
                 ]
    },
    {
        "id":  85,
        "category":  "中級",
        "title":  "リサイズ制限付きのテキストエリア",
        "explanation":  "textarea はデフォルトで斜め方向にリサイズできレイアウトが崩れやすいため、resize: vertical で縦方向のみに制限します。",
        "syntax":  ".textarea { width: 100%; min-height: 80px; resize: vertical; padding: 10px; border: 1px solid #cbd5e1; border-radius: 6px; box-sizing: border-box; }",
        "tip":  "box-sizing: border-box を忘れると width: 100% 時に親からはみ出してしまいます。",
        "mission":  ".textarea に幅 100%、min-height: 80px、resize: vertical、余白 10px、box-sizing: border-box を設定しましょう。",
        "html":  "\u003ctextarea class=\"textarea\" placeholder=\"ご意見をお聞かせください\"\u003e\u003c/textarea\u003e",
        "init":  ".textarea {\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n}",
        "goal":  ".textarea {\n  border: 1px solid #cbd5e1;\n  border-radius: 6px;\n  width: 100%;\n  min-height: 80px;\n  resize: vertical;\n  padding: 10px;\n  box-sizing: border-box;\n}",
        "tags":  [
                     ".textarea",
                     "resize",
                     "min-height",
                     "box-sizing",
                     "padding"
                 ]
    },
    {
        "id":  86,
        "category":  "中級",
        "title":  "属性セレクタによる外部リンクアイコン",
        "explanation":  "a[target=\"_blank\"] のように属性セレクタを使うと、別タブで開くリンクだけに自動でアイコンを付けられます。",
        "syntax":  "a[target=\"_blank\"]::after { content: \" ↗\"; font-size: 12px; color: #64748b; }",
        "tip":  "クラスを付け忘れてもHTMLの属性から自動判定されるため非常に便利です。",
        "mission":  "a[target=\"_blank\"] に文字色 #2563eb を設定し、::after に content: \" ↗\"、サイズ 12px、文字色 #64748b を設定しましょう。",
        "html":  "\u003cp\u003e\u003ca href=\"https://example.com\" target=\"_blank\"\u003e公式サイトを開く\u003c/a\u003e\u003c/p\u003e",
        "init":  "a[target=\"_blank\"] {\n  \n}\na[target=\"_blank\"]::after {\n  \n}",
        "goal":  "a[target=\"_blank\"] {\n  color: #2563eb;\n}\na[target=\"_blank\"]::after {\n  content: \" ↗\";\n  font-size: 12px;\n  color: #64748b;\n}",
        "tags":  [
                     "a[target=\"_blank\"]",
                     "::after",
                     "content",
                     "font-size",
                     "color"
                 ]
    },
    {
        "id":  87,
        "category":  "中級",
        "title":  ":not() 疑似クラスによる除外指定",
        "explanation":  ":not(:last-child) を使うと、「最後の要素以外」すべてに右余白や区切り線を適用できます。",
        "syntax":  ".chip-row .chip:not(:last-child) { margin-right: 8px; }",
        "tip":  "後からリセットするコードを書かずに済むため、CSSがすっきりします。",
        "mission":  ".chip に inline-block・余白 4px 10px・背景 #e2e8f0・角丸 4px を設定し、.chip:not(:last-child) に右余白 8px を設定しましょう。",
        "html":  "\u003cdiv class=\"chip-row\"\u003e\n  \u003cspan class=\"chip\"\u003eA\u003c/span\u003e\n  \u003cspan class=\"chip\"\u003eB\u003c/span\u003e\n  \u003cspan class=\"chip\"\u003eC\u003c/span\u003e\n\u003c/div\u003e",
        "init":  ".chip {\n  \n}\n.chip:not(:last-child) {\n  \n}",
        "goal":  ".chip {\n  display: inline-block;\n  padding: 4px 10px;\n  background: #e2e8f0;\n  border-radius: 4px;\n}\n.chip:not(:last-child) {\n  margin-right: 8px;\n}",
        "tags":  [
                     ".chip",
                     ":not(:last-child)",
                     "margin-right",
                     "display",
                     "padding"
                 ]
    },
    {
        "id":  88,
        "category":  "中級",
        "title":  "テキスト付き水平区切り線",
        "explanation":  "左右の線を ::before と ::after の flex: 1 で引き伸ばし、中央に「または」などの文字を配置します。",
        "syntax":  ".divider { display: flex; align-items: center; gap: 12px; color: #64748b; font-size: 13px; }\n.divider::before, .divider::after { content: \"\"; flex: 1; height: 1px; background-color: #cbd5e1; }",
        "tip":  "ログイン画面の「または」区切りでよく使われる洗練されたテクニックです。",
        "mission":  ".divider に flex・align-items: center・gap: 12px を設定し、::before と ::after に content: \"\"・flex: 1・高さ 1px・背景 #cbd5e1 を設定しましょう。",
        "html":  "\u003cdiv class=\"divider\"\u003eまたは\u003c/div\u003e",
        "init":  ".divider {\n  color: #64748b;\n  font-size: 13px;\n}\n.divider::before, .divider::after {\n  \n}",
        "goal":  ".divider {\n  color: #64748b;\n  font-size: 13px;\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n.divider::before, .divider::after {\n  content: \"\";\n  flex: 1;\n  height: 1px;\n  background-color: #cbd5e1;\n}",
        "tags":  [
                     ".divider",
                     "::before",
                     "::after",
                     "flex",
                     "height"
                 ]
    },
    {
        "id":  89,
        "category":  "中級",
        "title":  "最初の文字だけ大きくするドロップキャップ",
        "explanation":  "::first-letter 疑似要素を使うと、雑誌の記事のように段落の1文字目だけを大きく装飾できます。",
        "syntax":  ".article-p::first-letter { font-size: 32px; font-weight: bold; color: #2563eb; float: left; line-height: 1; margin-right: 6px; }",
        "tip":  "float: left と line-height: 1 を組み合わせると、2行目以降の文字が綺麗に回り込みます。",
        "mission":  ".article-p に line-height: 1.6 を設定し、::first-letter にサイズ 32px・太字・色 #2563eb・float: left・右余白 6px を設定しましょう。",
        "html":  "\u003cp class=\"article-p\"\u003e昔々あるところに、美しいWebページを作りたいと願う開発者がいました。今日もCSSを学んでいます。\u003c/p\u003e",
        "init":  ".article-p {\n  \n}\n.article-p::first-letter {\n  \n}",
        "goal":  ".article-p {\n  line-height: 1.6;\n}\n.article-p::first-letter {\n  font-size: 32px;\n  font-weight: bold;\n  color: #2563eb;\n  float: left;\n  line-height: 1;\n  margin-right: 6px;\n}",
        "tags":  [
                     ".article-p",
                     "::first-letter",
                     "font-size",
                     "float",
                     "margin-right"
                 ]
    },
    {
        "id":  90,
        "category":  "中級",
        "title":  "空の要素の非表示（:empty）",
        "explanation":  ":empty 疑似クラスを使うと、テキストも子要素も入っていない空の要素を自動的に非表示にできます。",
        "syntax":  ".alert-box { padding: 12px; background: #fee2e2; color: #991b1b; border-radius: 6px; }\n.alert-box:empty { display: none; }",
        "tip":  "動的にメッセージが入る領域で、メッセージがないときの余白崩れを防げます。",
        "mission":  ".alert-box に余白 12px・背景 #fee2e2・角丸 6px を設定し、.alert-box:empty に display: none を設定しましょう。",
        "html":  "\u003cdiv class=\"alert-box\"\u003e\u003c/div\u003e\n\u003cdiv class=\"alert-box\"\u003eエラーが発生しました\u003c/div\u003e",
        "init":  ".alert-box {\n  \n}\n.alert-box:empty {\n  \n}",
        "goal":  ".alert-box {\n  padding: 12px;\n  background: #fee2e2;\n  color: #991b1b;\n  border-radius: 6px;\n}\n.alert-box:empty {\n  display: none;\n}",
        "tags":  [
                     ".alert-box",
                     ":empty",
                     "display",
                     "padding",
                     "background"
                 ]
    },
    {
        "id":  91,
        "category":  "上級",
        "title":  "CSS変数（カスタムプロパティ）によるテーマ管理",
        "explanation":  "--primary などのCSS変数を定義し var(--primary) で参照すると、テーマカラーの一括変更が容易になります。",
        "syntax":  ".theme-box { --accent: #8b5cf6; border: 2px solid var(--accent); padding: 16px; border-radius: 8px; }\n.theme-btn { background-color: var(--accent); color: #fff; border: none; padding: 8px 16px; border-radius: 6px; }",
        "tip":  "親要素で変数を上書きするだけで、その中のすべてのパーツの色を切り替えられます。",
        "mission":  ".theme-box に --accent: #8b5cf6 と var(--accent) を使った枠線・余白を設定し、.theme-btn に背景 var(--accent) と白文字を設定しましょう。",
        "html":  "\u003cdiv class=\"theme-box\"\u003e\n  \u003cbutton class=\"theme-btn\"\u003eテーマボタン\u003c/button\u003e\n\u003c/div\u003e",
        "init":  ".theme-box {\n  border-radius: 8px;\n}\n.theme-btn {\n  border: none;\n  border-radius: 6px;\n}",
        "goal":  ".theme-box {\n  border-radius: 8px;\n  --accent: #8b5cf6;\n  border: 2px solid var(--accent);\n  padding: 16px;\n}\n.theme-btn {\n  border: none;\n  border-radius: 6px;\n  background-color: var(--accent);\n  color: #fff;\n  padding: 8px 16px;\n}",
        "tags":  [
                     ".theme-box",
                     "--accent",
                     "var(--accent)",
                     ".theme-btn",
                     "background-color"
                 ]
    },
    {
        "id":  92,
        "category":  "上級",
        "title":  "ダークモード対応の変数切り替え",
        "explanation":  ".dark クラスが付与されたときだけCSS変数の値を書き換えることで、少ないコードでダークモードを実装できます。",
        "syntax":  ".panel { --bg: #ffffff; --fg: #0f172a; background: var(--bg); color: var(--fg); padding: 20px; border-radius: 8px; border: 1px solid #cbd5e1; }\n.panel.dark { --bg: #0f172a; --fg: #f8fafc; }",
        "tip":  "色を参照する側は変数のままなので、プロパティを何度も書き直す必要がありません。",
        "mission":  ".panel に --bg: #ffffff, --fg: #0f172a と var() を使った背景・文字色を設定し、.panel.dark で --bg: #0f172a, --fg: #f8fafc に上書きしましょう。",
        "html":  "\u003cdiv class=\"panel dark\"\u003e\n  \u003ch4\u003eダークパネル\u003c/h4\u003e\n  \u003cp\u003e目に優しい配色です。\u003c/p\u003e\n\u003c/div\u003e",
        "init":  ".panel {\n  padding: 20px;\n  border-radius: 8px;\n  border: 1px solid #cbd5e1;\n}\n.panel.dark {\n  \n}",
        "goal":  ".panel {\n  padding: 20px;\n  border-radius: 8px;\n  border: 1px solid #cbd5e1;\n  --bg: #ffffff;\n  --fg: #0f172a;\n  background: var(--bg);\n  color: var(--fg);\n}\n.panel.dark {\n  --bg: #0f172a;\n  --fg: #f8fafc;\n}",
        "tags":  [
                     ".panel",
                     ".panel.dark",
                     "--bg",
                     "--fg",
                     "var(--bg)"
                 ]
    },
    {
        "id":  93,
        "category":  "上級",
        "title":  "clamp() による流動的タイポグラフィ",
        "explanation":  "clamp(最小値, 推奨値, 最大値) を使うと、メディアクエリなしで画面幅に応じた滑らかな文字サイズ調整ができます。",
        "syntax":  ".fluid-title { font-size: clamp(18px, 4vw, 32px); font-weight: 800; line-height: 1.2; color: #0f172a; }",
        "tip":  "最小 18px 未満にはならず、最大 32px を超えないため、どの画面サイズでも破綻しません。",
        "mission":  ".fluid-title に font-size: clamp(18px, 4vw, 32px)、太さ 800、行間 1.2、文字色 #0f172a を設定しましょう。",
        "html":  "\u003ch1 class=\"fluid-title\"\u003e画面幅に合わせて伸縮する見出し\u003c/h1\u003e",
        "init":  ".fluid-title {\n  \n}",
        "goal":  ".fluid-title {\n  font-size: clamp(18px, 4vw, 32px);\n  font-weight: 800;\n  line-height: 1.2;\n  color: #0f172a;\n}",
        "tags":  [
                     ".fluid-title",
                     "font-size",
                     "clamp",
                     "font-weight",
                     "line-height"
                 ]
    },
    {
        "id":  94,
        "category":  "上級",
        "title":  "メディアクエリによるレスポンシブ切替",
        "explanation":  "@media (max-width: 600px) を使って、画面が狭いときだけ横並びを縦並びに切り替えます。",
        "syntax":  ".resp-box { display: flex; gap: 12px; }\n@media (max-width: 600px) { .resp-box { flex-direction: column; } }",
        "tip":  "モバイルファーストで書く場合は min-width を使うことも多いです。",
        "mission":  ".resp-box に flex と gap: 12px を設定し、@media (max-width: 600px) 内で flex-direction: column に切り替えましょう。",
        "html":  "\u003cdiv class=\"resp-box\"\u003e\n  \u003cdiv style=\"flex:1;padding:12px;background:#e2e8f0;\"\u003e左\u003c/div\u003e\n  \u003cdiv style=\"flex:1;padding:12px;background:#e2e8f0;\"\u003e右\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".resp-box {\n  \n}\n@media (max-width: 600px) {\n  \n}",
        "goal":  ".resp-box {\n  display: flex;\n  gap: 12px;\n}\n@media (max-width: 600px) {\n  .resp-box {\n    flex-direction: column;\n  }\n}",
        "tags":  [
                     ".resp-box",
                     "@media",
                     "max-width",
                     "flex-direction",
                     "display"
                 ]
    },
    {
        "id":  95,
        "category":  "上級",
        "title":  "ガラスモーフィズム（backdrop-filter）",
        "explanation":  "半透明の背景と backdrop-filter: blur() を組み合わせると、すりガラスのような質感のカードが作れます。",
        "syntax":  ".glass-card { background: rgba(255, 255, 255, 0.25); backdrop-filter: blur(10px); border: 1px solid rgba(255, 255, 255, 0.4); border-radius: 12px; padding: 20px; color: #fff; }",
        "tip":  "背景にカラフルなグラデーションや画像があると、すりガラス効果がより際立ちます。",
        "mission":  ".glass-card に半透明白背景 rgba(255,255,255,0.25)、backdrop-filter: blur(10px)、半透明枠線、角丸 12px、余白 20px を設定しましょう。",
        "html":  "\u003cdiv style=\"padding:24px;background:linear-gradient(135deg,#ec4899,#8b5cf6);border-radius:12px;\"\u003e\n  \u003cdiv class=\"glass-card\"\u003eGlassmorphism UI\u003c/div\u003e\n\u003c/div\u003e",
        "init":  ".glass-card {\n  color: #fff;\n}",
        "goal":  ".glass-card {\n  color: #fff;\n  background: rgba(255, 255, 255, 0.25);\n  backdrop-filter: blur(10px);\n  border: 1px solid rgba(255, 255, 255, 0.4);\n  border-radius: 12px;\n  padding: 20px;\n}",
        "tags":  [
                     ".glass-card",
                     "backdrop-filter",
                     "background",
                     "border",
                     "border-radius"
                 ]
    },
    {
        "id":  96,
        "category":  "上級",
        "title":  "キーフレームによる回転スピナー",
        "explanation":  "@keyframes で 0deg から 360deg への回転を定義し、animation で無限ループさせるとローディングスピナーになります。",
        "syntax":  "@keyframes spin { to { transform: rotate(360deg); } }\n.spinner { width: 32px; height: 32px; border: 3px solid #e2e8f0; border-top-color: #3b82f6; border-radius: 50%; animation: spin 0.8s linear infinite; }",
        "tip":  "linear を指定すると一定速度で滑らかに回転し続けます。",
        "mission":  "@keyframes spin を定義し、.spinner に 32px 正円・灰枠線・上枠線のみ #3b82f6・animation: spin 0.8s linear infinite を設定しましょう。",
        "html":  "\u003cdiv class=\"spinner\"\u003e\u003c/div\u003e",
        "init":  "@keyframes spin {\n  \n}\n.spinner {\n  \n}",
        "goal":  "@keyframes spin {\n  to { transform: rotate(360deg); }\n}\n.spinner {\n  width: 32px;\n  height: 32px;\n  border: 3px solid #e2e8f0;\n  border-top-color: #3b82f6;\n  border-radius: 50%;\n  animation: spin 0.8s linear infinite;\n}",
        "tags":  [
                     "@keyframes",
                     ".spinner",
                     "animation",
                     "border-top-color",
                     "transform"
                 ]
    },
    {
        "id":  97,
        "category":  "上級",
        "title":  "パルスアニメーション（通知強調）",
        "explanation":  "透明度やスケールを往復（alternate）させるアニメーションで、オンライン状態やライブ配信中を表現します。",
        "syntax":  "@keyframes pulse { 0% { opacity: 1; transform: scale(1); } 100% { opacity: 0.4; transform: scale(1.2); } }\n.live-dot { width: 12px; height: 12px; background: #ef4444; border-radius: 50%; animation: pulse 1s ease-in-out infinite alternate; }",
        "tip":  "alternate を指定すると、0%→100%→0% と滑らかに往復します。",
        "mission":  "@keyframes pulse を定義し、.live-dot に 12px 赤い正円と animation: pulse 1s ease-in-out infinite alternate を設定しましょう。",
        "html":  "\u003cdiv style=\"display:flex;align-items:center;gap:8px;\"\u003e\n  \u003cspan class=\"live-dot\"\u003e\u003c/span\u003e\n  \u003cspan\u003eLIVE\u003c/span\u003e\n\u003c/div\u003e",
        "init":  "@keyframes pulse {\n  \n}\n.live-dot {\n  \n}",
        "goal":  "@keyframes pulse {\n  0% { opacity: 1; transform: scale(1); }\n  100% { opacity: 0.4; transform: scale(1.2); }\n}\n.live-dot {\n  width: 12px;\n  height: 12px;\n  background: #ef4444;\n  border-radius: 50%;\n  animation: pulse 1s ease-in-out infinite alternate;\n}",
        "tags":  [
                     "@keyframes",
                     ".live-dot",
                     "animation",
                     "opacity",
                     "transform"
                 ]
    },
    {
        "id":  98,
        "category":  "上級",
        "title":  "スケルトンローダーのシマー効果",
        "explanation":  "background-size: 200% 100% と background-position のアニメーションで、読み込み中の光沢演出を作ります。",
        "syntax":  "@keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }\n.skeleton { height: 20px; border-radius: 4px; background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%); background-size: 200% 100%; animation: shimmer 1.5s infinite; }",
        "tip":  "コンテンツ読み込み中の体感待ち時間を減らすモダンなUIパターンです。",
        "mission":  "@keyframes shimmer を定義し、.skeleton に高さ 20px・グラデーション背景・background-size: 200% 100%・animation を設定しましょう。",
        "html":  "\u003cdiv class=\"skeleton\" style=\"width:240px;\"\u003e\u003c/div\u003e",
        "init":  "@keyframes shimmer {\n  \n}\n.skeleton {\n  \n}",
        "goal":  "@keyframes shimmer {\n  0% { background-position: 200% 0; }\n  100% { background-position: -200% 0; }\n}\n.skeleton {\n  height: 20px;\n  border-radius: 4px;\n  background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);\n  background-size: 200% 100%;\n  animation: shimmer 1.5s infinite;\n}",
        "tags":  [
                     "@keyframes",
                     ".skeleton",
                     "background-size",
                     "background-position",
                     "animation"
                 ]
    },
    {
        "id":  99,
        "category":  "上級",
        "title":  ":has() 疑似クラスによる親要素のスタイル変更",
        "explanation":  ":has() を使うと、「特定の状態の子要素を含む親要素」のスタイルをCSSだけで変更できます。",
        "syntax":  ".task-card:has(input:checked) { background-color: #f0fdf4; border-color: #22c55e; text-decoration: line-through; }",
        "tip":  "「親セレクタ」とも呼ばれる画期的な機能で、JavaScriptなしの状態連動UIが作れます。",
        "mission":  ".task-card に余白 12px・枠線 1px solid #cbd5e1・角丸 8px を設定し、:has(input:checked) で背景 #f0fdf4・枠線色 #22c55e・取り消し線を設定しましょう。",
        "html":  "\u003clabel class=\"task-card\" style=\"display:flex;gap:8px;align-items:center;\"\u003e\n  \u003cinput type=\"checkbox\" checked\u003e\n  \u003cspan\u003eCSSの課題を完了する\u003c/span\u003e\n\u003c/label\u003e",
        "init":  ".task-card {\n  \n}\n.task-card:has(input:checked) {\n  \n}",
        "goal":  ".task-card {\n  padding: 12px;\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n}\n.task-card:has(input:checked) {\n  background-color: #f0fdf4;\n  border-color: #22c55e;\n  text-decoration: line-through;\n}",
        "tags":  [
                     ".task-card",
                     ":has",
                     "background-color",
                     "border-color",
                     "text-decoration"
                 ]
    },
    {
        "id":  100,
        "category":  "上級",
        "title":  "details / summary による純CSSアコーディオン",
        "explanation":  "HTML標準の details と summary 要素に [open] 属性セレクタを組み合わせると、JS不要のアコーディオンが作れます。",
        "syntax":  ".acc { border: 1px solid #cbd5e1; border-radius: 8px; padding: 12px; }\n.acc summary { font-weight: bold; cursor: pointer; }\n.acc[open] summary { color: #2563eb; margin-bottom: 8px; }",
        "tip":  "details が開いているときだけ自動的に open 属性が付与されます。",
        "mission":  ".acc に枠線・角丸 8px・余白 12px を設定し、summary に太字・cursor: pointer、.acc[open] summary に文字色 #2563eb・下余白 8px を設定しましょう。",
        "html":  "\u003cdetails class=\"acc\" open\u003e\n  \u003csummary\u003eよくある質問：無料プランはありますか？\u003c/summary\u003e\n  \u003cp style=\"margin:0;\"\u003eはい、基本機能はすべて無料でご利用いただけます。\u003c/p\u003e\n\u003c/details\u003e",
        "init":  ".acc {\n  \n}\n.acc summary {\n  \n}\n.acc[open] summary {\n  \n}",
        "goal":  ".acc {\n  border: 1px solid #cbd5e1;\n  border-radius: 8px;\n  padding: 12px;\n}\n.acc summary {\n  font-weight: bold;\n  cursor: pointer;\n}\n.acc[open] summary {\n  color: #2563eb;\n  margin-bottom: 8px;\n}",
        "tags":  [
                     ".acc",
                     "summary",
                     "[open]",
                     "cursor",
                     "border-radius"
                 ]
    }
];