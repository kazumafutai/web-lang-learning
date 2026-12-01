window.LESSONS_DATA = window.LESSONS_DATA || {};
window.LESSONS_DATA.js = [
    {
        "id":  1,
        "category":  "初級",
        "title":  "はじめてのconsole.log",
        "explanation":  "JavaScriptで画面（コンソール）に文字を表示するには console.log() を使います。文字はダブルクォーテーション \" \" で囲みます。",
        "syntax":  "console.log(\"こんにちは\");",
        "tip":  "行の終わりにはセミコロン ; をつけるのが基本です。",
        "mission":  "コンソールに「Hello World」と表示してください。",
        "html":  "",
        "init":  "",
        "goal":  "console.log(\"Hello World\");",
        "tags":  [
                     "console.log",
                     "超入門"
                 ]
    },
    {
        "id":  2,
        "category":  "初級",
        "title":  "数値を表示してみよう",
        "explanation":  "数値（数字）をそのまま表示するときは、\" \" で囲まずに書きます。",
        "syntax":  "console.log(100);",
        "tip":  "文字の \"100\" と数値の 100 はコンピュータの中では別物として扱われます。",
        "mission":  "コンソールに数値の 2025 を表示してください。",
        "html":  "",
        "init":  "",
        "goal":  "console.log(2025);",
        "tags":  [
                     "console.log",
                     "数値"
                 ]
    },
    {
        "id":  3,
        "category":  "初級",
        "title":  "複数の値を並べて表示",
        "explanation":  "console.log() のカッコの中にカンマ , で区切って複数の値を入れると、スペース区切りで並べて表示できます。",
        "syntax":  "console.log(\"年齢:\", 20);",
        "tip":  "デバッグ（動作確認）のときにラベルと値を一緒に表示すると便利です。",
        "mission":  "コンソールに \"スコア:\" と 100 を並べて表示してください。",
        "html":  "",
        "init":  "",
        "goal":  "console.log(\"スコア:\", 100);",
        "tags":  [
                     "console.log",
                     "基礎"
                 ]
    },
    {
        "id":  4,
        "category":  "初級",
        "title":  "constで定数を作る",
        "explanation":  "値に名前をつけて保存する箱を「変数」といいます。後から中身を変えない場合は const を使います。",
        "syntax":  "const name = \"太郎\";",
        "tip":  "まずは const を使い、中身を変えたいときだけ let を使うのが現代のJavaScriptの基本です。",
        "mission":  "const で変数 country に \"Japan\" を代入し、console.log(country) で表示してください。",
        "html":  "",
        "init":  "",
        "goal":  "const country = \"Japan\";\nconsole.log(country);",
        "tags":  [
                     "const",
                     "変数"
                 ]
    },
    {
        "id":  5,
        "category":  "初級",
        "title":  "letで変数を作る",
        "explanation":  "後から中身を書き換えたい変数には let を使います。",
        "syntax":  "let score = 10;",
        "tip":  "let で作った変数は、あとから「変数名 = 新しい値;」で上書きできます。",
        "mission":  "let で変数 level に 1 を代入し、console.log(level) で表示してください。",
        "html":  "",
        "init":  "",
        "goal":  "let level = 1;\nconsole.log(level);",
        "tags":  [
                     "let",
                     "変数"
                 ]
    },
    {
        "id":  6,
        "category":  "初級",
        "title":  "letの値を書き換える",
        "explanation":  "let で宣言した変数は、再代入（上書き）ができます。書き換えるときは let をもう一度書く必要はありません。",
        "syntax":  "let count = 1;\ncount = 2;",
        "tip":  "const で作った変数を書き換えようとするとエラーになります。",
        "mission":  "let count = 5; を宣言したあと、count を 10 に書き換えて console.log(count) で表示してください。",
        "html":  "",
        "init":  "let count = 5;",
        "goal":  "let count = 5;\ncount = 10;\nconsole.log(count);",
        "tags":  [
                     "let",
                     "再代入"
                 ]
    },
    {
        "id":  7,
        "category":  "初級",
        "title":  "変数を使った計算",
        "explanation":  "変数の中身が数値なら、変数名を使ってそのまま計算ができます。",
        "syntax":  "const price = 100;\nconsole.log(price * 2);",
        "tip":  "元の変数 price の値は変わらず、計算結果だけが表示されます。",
        "mission":  "const a = 10; const b = 20; を定義し、a + b の結果を console.log で表示してください。",
        "html":  "",
        "init":  "",
        "goal":  "const a = 10;\nconst b = 20;\nconsole.log(a + b);",
        "tags":  [
                     "変数",
                     "計算"
                 ]
    },
    {
        "id":  8,
        "category":  "初級",
        "title":  "足し算と引き算",
        "explanation":  "JavaScriptでは + で足し算、- で引き算ができます。",
        "syntax":  "console.log(5 + 3); // 8\nconsole.log(5 - 3); // 2",
        "tip":  "// から行末まではコメントになり、プログラムとして実行されません。",
        "mission":  "15 + 25 の結果と、100 - 40 の結果をそれぞれ console.log で表示してください。",
        "html":  "",
        "init":  "",
        "goal":  "console.log(15 + 25);\nconsole.log(100 - 40);",
        "tags":  [
                     "四則演算",
                     "算術"
                 ]
    },
    {
        "id":  9,
        "category":  "初級",
        "title":  "掛け算と割り算",
        "explanation":  "掛け算は *（アスタリスク）、割り算は /（スラッシュ）を使います。",
        "syntax":  "console.log(4 * 3); // 12\nconsole.log(10 / 2); // 5",
        "tip":  "数学の × や ÷ ではないので注意しましょう。",
        "mission":  "8 * 7 の結果と、20 / 4 の結果をそれぞれ console.log で表示してください。",
        "html":  "",
        "init":  "",
        "goal":  "console.log(8 * 7);\nconsole.log(20 / 4);",
        "tags":  [
                     "四則演算",
                     "算術"
                 ]
    },
    {
        "id":  10,
        "category":  "初級",
        "title":  "余りを求める（剰余）",
        "explanation":  "割り算の「余り」を求めたいときは % を使います。偶数・奇数の判定などでよく使います。",
        "syntax":  "console.log(10 % 3); // 1",
        "tip":  "2で割った余りが 0 なら偶数、1 なら奇数です。",
        "mission":  "17 を 5 で割った余りを console.log で表示してください。",
        "html":  "",
        "init":  "",
        "goal":  "console.log(17 % 5);",
        "tags":  [
                     "剰余",
                     "算術"
                 ]
    },
    {
        "id":  11,
        "category":  "初級",
        "title":  "計算結果を別の変数に入れる",
        "explanation":  "計算した結果を新しい変数に保存して、あとで使うことができます。",
        "syntax":  "const total = 100 * 1.1;",
        "tip":  "消費税の計算など、意味のある名前をつけるとコードが読みやすくなります。",
        "mission":  "const price = 500; const tax = 50; を足した結果を total に代入し、console.log(total) で表示してください。",
        "html":  "",
        "init":  "",
        "goal":  "const price = 500;\nconst tax = 50;\nconst total = price + tax;\nconsole.log(total);",
        "tags":  [
                     "変数",
                     "計算"
                 ]
    },
    {
        "id":  12,
        "category":  "初級",
        "title":  "複合代入演算子（+=）",
        "explanation":  "変数に値を足して上書きするときは、x = x + 1 の代わりに x += 1 と短く書けます。",
        "syntax":  "let score = 10;\nscore += 5; // 15",
        "tip":  "1だけ増やすときは score++ と書くこともできます。",
        "mission":  "let point = 100; に += を使って 20 を足し、console.log(point) で表示してください。",
        "html":  "",
        "init":  "let point = 100;",
        "goal":  "let point = 100;\npoint += 20;\nconsole.log(point);",
        "tags":  [
                     "演算子",
                     "変数"
                 ]
    },
    {
        "id":  13,
        "category":  "初級",
        "title":  "文字列の連結（+）",
        "explanation":  "文字列同士を + でつなぐと、1つの文字列に結合できます。",
        "syntax":  "console.log(\"Hello \" + \"World\");",
        "tip":  "スペースも1つの文字なので、必要な場合は \" \" の中に入れます。",
        "mission":  "\"Java\" と \"Script\" を + でつなげて console.log で表示してください。",
        "html":  "",
        "init":  "",
        "goal":  "console.log(\"Java\" + \"Script\");",
        "tags":  [
                     "文字列",
                     "連結"
                 ]
    },
    {
        "id":  14,
        "category":  "初級",
        "title":  "テンプレートリテラル",
        "explanation":  "バッククォート ` ` で文字列を囲むと、${変数} の形で変数を埋め込めます。",
        "syntax":  "const name = \"花子\";\nconsole.log(`こんにちは、${name}さん`);",
        "tip":  "+ でつなぐより読みやすく、書き間違いも減ります。",
        "mission":  "const item = \"りんご\"; を使い、テンプレートリテラルで「これはりんごです」と表示してください。",
        "html":  "",
        "init":  "const item = \"りんご\";",
        "goal":  "const item = \"りんご\";\nconsole.log(`これは${item}です`);",
        "tags":  [
                     "テンプレートリテラル",
                     "文字列"
                 ]
    },
    {
        "id":  15,
        "category":  "初級",
        "title":  "文字列の長さを調べる",
        "explanation":  "文字列の後ろに .length をつけると、何文字あるかを数値で取得できます。",
        "syntax":  "const word = \"Hello\";\nconsole.log(word.length); // 5",
        "tip":  "パスワードの文字数チェックなどに使われます。",
        "mission":  "const text = \"JavaScript\"; の文字数を console.log で表示してください。",
        "html":  "",
        "init":  "const text = \"JavaScript\";",
        "goal":  "const text = \"JavaScript\";\nconsole.log(text.length);",
        "tags":  [
                     "文字列",
                     "length"
                 ]
    },
    {
        "id":  16,
        "category":  "初級",
        "title":  "if文で条件分岐",
        "explanation":  "「もし〇〇なら〜する」という条件分岐には if 文を使います。条件が成り立つ（true）ときだけ { } の中が実行されます。",
        "syntax":  "if (score \u003e= 80) {\n  console.log(\"合格\");\n}",
        "tip":  "=== は「等しい」、\u003e は「より大きい」、\u003e= は「以上」を表します。",
        "mission":  "const age = 20; について、age \u003e= 18 なら console.log(\"成人\") を実行してください。",
        "html":  "",
        "init":  "const age = 20;",
        "goal":  "const age = 20;\nif (age \u003e= 18) {\n  console.log(\"成人\");\n}",
        "tags":  [
                     "if",
                     "条件分岐"
                 ]
    },
    {
        "id":  17,
        "category":  "初級",
        "title":  "elseで「それ以外」を書く",
        "explanation":  "if の条件に当てはまらなかったときの処理は else { } に書きます。",
        "syntax":  "if (x \u003e 0) {\n  console.log(\"正\");\n} else {\n  console.log(\"0以下\");\n}",
        "tip":  "if と else のどちらか一方だけが必ず実行されます。",
        "mission":  "const num = 3; が 10 以上なら \"OK\"、そうでなければ \"NG\" と表示してください。",
        "html":  "",
        "init":  "const num = 3;",
        "goal":  "const num = 3;\nif (num \u003e= 10) {\n  console.log(\"OK\");\n} else {\n  console.log(\"NG\");\n}",
        "tags":  [
                     "if",
                     "else"
                 ]
    },
    {
        "id":  18,
        "category":  "初級",
        "title":  "else ifで複数の条件を分ける",
        "explanation":  "条件が3つ以上あるときは else if を使います。上から順番に判定されます。",
        "syntax":  "if (a \u003e= 80) { ... } else if (a \u003e= 60) { ... } else { ... }",
        "tip":  "最初に当てはまった1つだけが実行されます。",
        "mission":  "const score = 75; について、80以上なら \"優\"、60以上なら \"良\"、それ以外は \"可\" と表示してください。",
        "html":  "",
        "init":  "const score = 75;",
        "goal":  "const score = 75;\nif (score \u003e= 80) {\n  console.log(\"優\");\n} else if (score \u003e= 60) {\n  console.log(\"良\");\n} else {\n  console.log(\"可\");\n}",
        "tags":  [
                     "else if",
                     "条件分岐"
                 ]
    },
    {
        "id":  19,
        "category":  "初級",
        "title":  "厳密等価演算子（===）",
        "explanation":  "値が等しいか比べるには === を使います。等しくないことを比べるには !== を使います。",
        "syntax":  "if (role === \"admin\") { ... }",
        "tip":  "== ではなく === を使うのがバグを防ぐコツです。",
        "mission":  "const signal = \"red\"; が \"red\" と等しいとき、console.log(\"止まれ\") を実行してください。",
        "html":  "",
        "init":  "const signal = \"red\";",
        "goal":  "const signal = \"red\";\nif (signal === \"red\") {\n  console.log(\"止まれ\");\n}",
        "tags":  [
                     "比較演算子",
                     "==="
                 ]
    },
    {
        "id":  20,
        "category":  "初級",
        "title":  "論理演算子（\u0026\u0026 と ||）",
        "explanation":  "「かつ」は \u0026\u0026、「または」は || を使います。複数の条件を組み合わせたいときに便利です。",
        "syntax":  "if (age \u003e= 18 \u0026\u0026 hasTicket) { ... }",
        "tip":  "! を前につけると「〜ではない（否定）」になります。",
        "mission":  "const a = 10; const b = 20; について、a \u003e 5 かつ b \u003e 15 なら console.log(\"両方OK\") を表示してください。",
        "html":  "",
        "init":  "const a = 10;\nconst b = 20;",
        "goal":  "const a = 10;\nconst b = 20;\nif (a \u003e 5 \u0026\u0026 b \u003e 15) {\n  console.log(\"両方OK\");\n}",
        "tags":  [
                     "論理演算子",
                     "\u0026\u0026"
                 ]
    },
    {
        "id":  21,
        "category":  "初級",
        "title":  "配列を作る",
        "explanation":  "複数のデータをまとめて1つの変数に入れるには「配列」を使います。[ ] の中にカンマ区切りで並べます。",
        "syntax":  "const fruits = [\"りんご\", \"バナナ\", \"みかん\"];",
        "tip":  "配列はリストや一覧を表すのにぴったりです。",
        "mission":  "const colors = [\"赤\", \"青\", \"黄\"]; を作り、console.log(colors) で表示してください。",
        "html":  "",
        "init":  "",
        "goal":  "const colors = [\"赤\", \"青\", \"黄\"];\nconsole.log(colors);",
        "tags":  [
                     "配列",
                     "基礎"
                 ]
    },
    {
        "id":  22,
        "category":  "初級",
        "title":  "配列の要素を取り出す",
        "explanation":  "配列の要素には番号（インデックス）がついています。番号は 0 からスタートします。",
        "syntax":  "const fruits = [\"りんご\", \"バナナ\"];\nconsole.log(fruits[0]); // りんご",
        "tip":  "1番目は [0]、2番目は [1] になる点に注意しましょう。",
        "mission":  "const animals = [\"犬\", \"猫\", \"鳥\"]; の2番目の要素（\"猫\"）を console.log で表示してください。",
        "html":  "",
        "init":  "const animals = [\"犬\", \"猫\", \"鳥\"];",
        "goal":  "const animals = [\"犬\", \"猫\", \"鳥\"];\nconsole.log(animals[1]);",
        "tags":  [
                     "配列",
                     "インデックス"
                 ]
    },
    {
        "id":  23,
        "category":  "初級",
        "title":  "配列の長さと末尾への追加",
        "explanation":  "配列の要素数は .length でわかります。末尾に新しい要素を追加するには .push() を使います。",
        "syntax":  "const list = [1, 2];\nlist.push(3);",
        "tip":  "const で作った配列でも、中身の要素を追加・変更することはできます。",
        "mission":  "const nums = [10, 20]; に push(30) で 30 を追加し、console.log(nums.length) で要素数を表示してください。",
        "html":  "",
        "init":  "const nums = [10, 20];",
        "goal":  "const nums = [10, 20];\nnums.push(30);\nconsole.log(nums.length);",
        "tags":  [
                     "配列",
                     "push",
                     "length"
                 ]
    },
    {
        "id":  24,
        "category":  "初級",
        "title":  "配列の要素を書き換える",
        "explanation":  "インデックスを指定して = で代入すると、配列の特定の位置の値を書き換えられます。",
        "syntax":  "const list = [\"A\", \"B\"];\nlist[0] = \"Z\";",
        "tip":  "存在しない大きい番号に代入すると途中に空きができるので注意しましょう。",
        "mission":  "const items = [\"ペン\", \"ノート\"]; の1番目（インデックス0）を \"鉛筆\" に書き換えて console.log(items) で表示してください。",
        "html":  "",
        "init":  "const items = [\"ペン\", \"ノート\"];",
        "goal":  "const items = [\"ペン\", \"ノート\"];\nitems[0] = \"鉛筆\";\nconsole.log(items);",
        "tags":  [
                     "配列",
                     "書き換え"
                 ]
    },
    {
        "id":  25,
        "category":  "初級",
        "title":  "for文で繰り返し処理",
        "explanation":  "同じ処理を何度も繰り返すには for 文を使います。(初期化; 条件; 更新) の3つを指定します。",
        "syntax":  "for (let i = 0; i \u003c 3; i++) {\n  console.log(i);\n}",
        "tip":  "i++ は「i を 1 増やす」という意味です。",
        "mission":  "for文を使って、0 から 4 までの数字を順番に console.log で表示してください。",
        "html":  "",
        "init":  "",
        "goal":  "for (let i = 0; i \u003c 5; i++) {\n  console.log(i);\n}",
        "tags":  [
                     "for",
                     "ループ"
                 ]
    },
    {
        "id":  26,
        "category":  "初級",
        "title":  "配列をfor文で順番に処理",
        "explanation":  "配列の要素数（arr.length）と for 文を組み合わせると、配列の中身を1つずつ取り出せます。",
        "syntax":  "for (let i = 0; i \u003c arr.length; i++) {\n  console.log(arr[i]);\n}",
        "tip":  "要素数が変わっても arr.length にしておけば自動で対応できます。",
        "mission":  "const fruits = [\"りんご\", \"みかん\", \"ぶどう\"]; の全要素を for 文で順番に console.log してください。",
        "html":  "",
        "init":  "const fruits = [\"りんご\", \"みかん\", \"ぶどう\"];",
        "goal":  "const fruits = [\"りんご\", \"みかん\", \"ぶどう\"];\nfor (let i = 0; i \u003c fruits.length; i++) {\n  console.log(fruits[i]);\n}",
        "tags":  [
                     "for",
                     "配列"
                 ]
    },
    {
        "id":  27,
        "category":  "初級",
        "title":  "for...of文で簡単に繰り返す",
        "explanation":  "配列の中身を順番に取り出すだけなら、for (const 変数 of 配列) と書くとさらにスッキリします。",
        "syntax":  "for (const item of items) {\n  console.log(item);\n}",
        "tip":  "インデックス番号 i が不要なときは for...of が読みやすいです。",
        "mission":  "const scores = [80, 90, 100]; を for...of 文で1つずつ console.log してください。",
        "html":  "",
        "init":  "const scores = [80, 90, 100];",
        "goal":  "const scores = [80, 90, 100];\nfor (const s of scores) {\n  console.log(s);\n}",
        "tags":  [
                     "for...of",
                     "配列"
                 ]
    },
    {
        "id":  28,
        "category":  "初級",
        "title":  "ループで合計値を計算する",
        "explanation":  "ループの外に let sum = 0; を用意し、ループの中で += を使って足していくと合計が求められます。",
        "syntax":  "let sum = 0;\nfor (const n of nums) { sum += n; }",
        "tip":  "sum の初期化をループの中に入れると毎回 0 に戻ってしまうので注意！",
        "mission":  "const nums = [10, 20, 30]; の合計を計算し、console.log(sum) で表示してください。",
        "html":  "",
        "init":  "const nums = [10, 20, 30];",
        "goal":  "const nums = [10, 20, 30];\nlet sum = 0;\nfor (const n of nums) {\n  sum += n;\n}\nconsole.log(sum);",
        "tags":  [
                     "ループ",
                     "合計"
                 ]
    },
    {
        "id":  29,
        "category":  "初級",
        "title":  "関数を定義して呼び出す",
        "explanation":  "よく使う処理をまとめて名前をつけたものを「関数」といいます。function 関数名() { ... } で定義し、関数名() で呼び出します。",
        "syntax":  "function greet() {\n  console.log(\"こんにちは\");\n}\ngreet();",
        "tip":  "定義しただけでは実行されません。呼び出しを忘れないようにしましょう。",
        "mission":  "console.log(\"スタート！\") を実行する関数 start を定義し、呼び出してください。",
        "html":  "",
        "init":  "",
        "goal":  "function start() {\n  console.log(\"スタート！\");\n}\nstart();",
        "tags":  [
                     "関数",
                     "function"
                 ]
    },
    {
        "id":  30,
        "category":  "初級",
        "title":  "引数を受け取る関数",
        "explanation":  "関数にデータを渡したいときは、カッコの中に「引数（ひきすう）」を書きます。",
        "syntax":  "function greet(name) {\n  console.log(`こんにちは、${name}さん`);\n}\ngreet(\"太郎\");",
        "tip":  "引数は複数渡すこともできます（例: function add(a, b)）。",
        "mission":  "引数 name を受け取り、console.log(`Hello, ${name}`) を実行する関数 sayHello を作り、\"Alice\" を渡して呼び出してください。",
        "html":  "",
        "init":  "",
        "goal":  "function sayHello(name) {\n  console.log(`Hello, ${name}`);\n}\nsayHello(\"Alice\");",
        "tags":  [
                     "関数",
                     "引数"
                 ]
    },
    {
        "id":  31,
        "category":  "初級",
        "title":  "戻り値（return）を返す関数",
        "explanation":  "計算結果などを関数の外に返したいときは return を使います。",
        "syntax":  "function double(n) {\n  return n * 2;\n}\nconst res = double(5);",
        "tip":  "return が実行されると、その時点で関数は終了します。",
        "mission":  "2つの引数 a, b を足した結果を return する関数 add を作り、add(3, 4) の結果を console.log で表示してください。",
        "html":  "",
        "init":  "",
        "goal":  "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(3, 4));",
        "tags":  [
                     "関数",
                     "return"
                 ]
    },
    {
        "id":  32,
        "category":  "初級",
        "title":  "アロー関数",
        "explanation":  "モダンなJavaScriptでは (引数) =\u003e { ... } という「アロー関数」がよく使われます。",
        "syntax":  "const double = (n) =\u003e n * 2;",
        "tip":  "処理が1行で return だけなら { } と return を省略できます。",
        "mission":  "アロー関数で引数 x を 10 倍にして返す関数 times10 を作り、times10(5) を console.log で表示してください。",
        "html":  "",
        "init":  "",
        "goal":  "const times10 = (x) =\u003e x * 10;\nconsole.log(times10(5));",
        "tags":  [
                     "アロー関数",
                     "関数"
                 ]
    },
    {
        "id":  33,
        "category":  "初級",
        "title":  "オブジェクトを作る",
        "explanation":  "「名前: 値」のペアでデータをまとめるのが「オブジェクト」です。{ } で囲んで作ります。",
        "syntax":  "const user = { name: \"太郎\", age: 25 };",
        "tip":  "配列は順番、オブジェクトは名前（キー）でデータを管理します。",
        "mission":  "name が \"ポチ\"、age が 3 のオブジェクト dog を作り、console.log(dog) で表示してください。",
        "html":  "",
        "init":  "",
        "goal":  "const dog = { name: \"ポチ\", age: 3 };\nconsole.log(dog);",
        "tags":  [
                     "オブジェクト",
                     "基礎"
                 ]
    },
    {
        "id":  34,
        "category":  "初級",
        "title":  "オブジェクトの値を取り出す",
        "explanation":  "オブジェクトの中の値を取り出すには、オブジェクト名.キー名（ドット記法）を使います。",
        "syntax":  "const user = { name: \"太郎\" };\nconsole.log(user.name);",
        "tip":  "user[\"name\"] のようにブラケット記法で取り出すこともできます。",
        "mission":  "const book = { title: \"JS入門\", price: 2000 }; から title を取り出して console.log で表示してください。",
        "html":  "",
        "init":  "const book = { title: \"JS入門\", price: 2000 };",
        "goal":  "const book = { title: \"JS入門\", price: 2000 };\nconsole.log(book.title);",
        "tags":  [
                     "オブジェクト",
                     "プロパティ"
                 ]
    },
    {
        "id":  35,
        "category":  "初級",
        "title":  "オブジェクトのプロパティを更新・追加",
        "explanation":  "オブジェクトのプロパティに = で代入すると、値の更新や新しいプロパティの追加ができます。",
        "syntax":  "const user = { name: \"太郎\" };\nuser.age = 20;",
        "tip":  "const で宣言したオブジェクトでも、中のプロパティは変更できます。",
        "mission":  "const item = { name: \"ペン\", price: 100 }; の price を 120 に変更し、console.log(item.price) で表示してください。",
        "html":  "",
        "init":  "const item = { name: \"ペン\", price: 100 };",
        "goal":  "const item = { name: \"ペン\", price: 100 };\nitem.price = 120;\nconsole.log(item.price);",
        "tags":  [
                     "オブジェクト",
                     "更新"
                 ]
    },
    {
        "id":  36,
        "category":  "初級",
        "title":  "getElementByIdで要素を取得",
        "explanation":  "HTMLの要素をJavaScriptから操作するには、まず要素を取得します。id属性で探すときは document.getElementById(\"id名\") を使います。",
        "syntax":  "const el = document.getElementById(\"title\");",
        "tip":  "HTML側に id=\"title\" がないと null が返ってきます。",
        "mission":  "id=\"msg\" の要素を取得し、console.log(el.textContent) で文字を表示してください。",
        "html":  "\u003cp id=\"msg\"\u003eようこそ\u003c/p\u003e",
        "init":  "",
        "goal":  "const el = document.getElementById(\"msg\");\nconsole.log(el.textContent);",
        "tags":  [
                     "DOM",
                     "getElementById"
                 ]
    },
    {
        "id":  37,
        "category":  "初級",
        "title":  "textContentで文字を書き換える",
        "explanation":  "取得した要素の .textContent に新しい文字列を代入すると、画面の文字を書き換えられます。",
        "syntax":  "el.textContent = \"新しい文字\";",
        "tip":  "HTMLタグを解釈せず、純粋なテキストとして安全に書き換えます。",
        "mission":  "id=\"greeting\" の要素の文字を「こんばんは」に書き換えてください。",
        "html":  "\u003ch1 id=\"greeting\"\u003eおはよう\u003c/h1\u003e",
        "init":  "",
        "goal":  "const el = document.getElementById(\"greeting\");\nel.textContent = \"こんばんは\";",
        "tags":  [
                     "DOM",
                     "textContent"
                 ]
    },
    {
        "id":  38,
        "category":  "初級",
        "title":  "querySelectorで要素を取得",
        "explanation":  "document.querySelector() を使うと、CSSと同じ書き方（#id や .class、タグ名）で要素を1つ取得できます。",
        "syntax":  "const box = document.querySelector(\".box\");",
        "tip":  "同じクラスが複数ある場合は、一番最初の1つだけが取得されます。",
        "mission":  "class=\"info\" の要素を querySelector で取得し、textContent を「更新完了」にしてください。",
        "html":  "\u003cdiv class=\"info\"\u003e待機中\u003c/div\u003e",
        "init":  "",
        "goal":  "const info = document.querySelector(\".info\");\ninfo.textContent = \"更新完了\";",
        "tags":  [
                     "DOM",
                     "querySelector"
                 ]
    },
    {
        "id":  39,
        "category":  "初級",
        "title":  "styleで文字色を変える",
        "explanation":  "要素の .style.color に色を指定すると、CSSの文字色をJavaScriptから変えられます。",
        "syntax":  "el.style.color = \"red\";",
        "tip":  "background-color のようにハイフンがあるCSSは backgroundColor のようにキャメルケースで書きます。",
        "mission":  "id=\"alert\" の要素の文字色を \"red\" に変更してください。",
        "html":  "\u003cp id=\"alert\"\u003e警告メッセージ\u003c/p\u003e",
        "init":  "",
        "goal":  "const el = document.getElementById(\"alert\");\nel.style.color = \"red\";",
        "tags":  [
                     "DOM",
                     "style"
                 ]
    },
    {
        "id":  40,
        "category":  "初級",
        "title":  "styleで背景色とサイズを変える",
        "explanation":  "style.backgroundColor や style.fontSize を使うと、見た目や大きさを自由に変えられます。",
        "syntax":  "el.style.backgroundColor = \"yellow\";",
        "tip":  "fontSize には \"24px\" のように単位も文字列で指定します。",
        "mission":  "id=\"card\" の背景色を \"lightblue\" にしてください。",
        "html":  "\u003cdiv id=\"card\"\u003eカード\u003c/div\u003e",
        "init":  "",
        "goal":  "const card = document.getElementById(\"card\");\ncard.style.backgroundColor = \"lightblue\";",
        "tags":  [
                     "DOM",
                     "style"
                 ]
    },
    {
        "id":  41,
        "category":  "初級",
        "title":  "classList.addでクラスを追加",
        "explanation":  "直接 style を書く代わりに、あらかじめ用意したCSSクラスを .classList.add(\"クラス名\") で追加するのが実務の定番です。",
        "syntax":  "el.classList.add(\"active\");",
        "tip":  "クラス名の前にドット . はつけません。",
        "mission":  "id=\"box\" の要素に \"highlight\" クラスを追加してください。",
        "html":  "\u003cdiv id=\"box\"\u003eボックス\u003c/div\u003e",
        "init":  "",
        "goal":  "const box = document.getElementById(\"box\");\nbox.classList.add(\"highlight\");",
        "tags":  [
                     "DOM",
                     "classList"
                 ]
    },
    {
        "id":  42,
        "category":  "初級",
        "title":  "classList.removeでクラスを削除",
        "explanation":  "要素についているクラスを外したいときは .classList.remove(\"クラス名\") を使います。",
        "syntax":  "el.classList.remove(\"hidden\");",
        "tip":  "ついていないクラスを remove してもエラーにはなりません。",
        "mission":  "id=\"panel\" から \"hidden\" クラスを削除してください。",
        "html":  "\u003cdiv id=\"panel\" class=\"panel hidden\"\u003eパネル\u003c/div\u003e",
        "init":  "",
        "goal":  "const panel = document.getElementById(\"panel\");\npanel.classList.remove(\"hidden\");",
        "tags":  [
                     "DOM",
                     "classList"
                 ]
    },
    {
        "id":  43,
        "category":  "初級",
        "title":  "classList.toggleでクラスを切り替え",
        "explanation":  ".classList.toggle(\"クラス名\") を使うと、クラスがなければ追加し、あれば削除してくれます。",
        "syntax":  "el.classList.toggle(\"open\");",
        "tip":  "メニューの開閉やダークモードの切り替えに大活躍します。",
        "mission":  "id=\"menu\" に対して classList.toggle(\"open\") を実行してください。",
        "html":  "\u003cnav id=\"menu\"\u003eメニュー\u003c/nav\u003e",
        "init":  "",
        "goal":  "const menu = document.getElementById(\"menu\");\nmenu.classList.toggle(\"open\");",
        "tags":  [
                     "DOM",
                     "classList",
                     "toggle"
                 ]
    },
    {
        "id":  44,
        "category":  "初級",
        "title":  "クリックイベントの基本",
        "explanation":  "ボタンがクリックされたときに処理を実行するには、addEventListener(\"click\", () =\u003e { ... }) を使います。",
        "syntax":  "btn.addEventListener(\"click\", () =\u003e {\n  console.log(\"押された\");\n});",
        "tip":  "第1引数にイベント名（\"click\"）、第2引数に実行したい関数を渡します。",
        "mission":  "id=\"btn\" がクリックされたら console.log(\"クリックされました\") を実行するようにしてください。",
        "html":  "\u003cbutton id=\"btn\"\u003e押す\u003c/button\u003e",
        "init":  "",
        "goal":  "const btn = document.getElementById(\"btn\");\nbtn.addEventListener(\"click\", () =\u003e {\n  console.log(\"クリックされました\");\n});",
        "tags":  [
                     "イベント",
                     "click"
                 ]
    },
    {
        "id":  45,
        "category":  "初級",
        "title":  "クリックで文字を変える",
        "explanation":  "イベントの中で別の要素の textContent を書き換えると、インタラクティブな画面が作れます。",
        "syntax":  "btn.addEventListener(\"click\", () =\u003e {\n  msg.textContent = \"完了\";\n});",
        "tip":  "要素の取得はイベントの外側で1回だけ行っておくのが効率的です。",
        "mission":  "id=\"btn\" をクリックしたら、id=\"status\" の文字を「送信済み」に変えてください。",
        "html":  "\u003cp id=\"status\"\u003e未送信\u003c/p\u003e\u003cbutton id=\"btn\"\u003e送信\u003c/button\u003e",
        "init":  "",
        "goal":  "const btn = document.getElementById(\"btn\");\nconst status = document.getElementById(\"status\");\nbtn.addEventListener(\"click\", () =\u003e {\n  status.textContent = \"送信済み\";\n});",
        "tags":  [
                     "イベント",
                     "DOM"
                 ]
    },
    {
        "id":  46,
        "category":  "初級",
        "title":  "クリックでカウントアップ",
        "explanation":  "let で用意した変数 count をクリックのたびに +1 し、画面に表示してみましょう。",
        "syntax":  "let count = 0;\nbtn.addEventListener(\"click\", () =\u003e {\n  count++;\n  num.textContent = count;\n});",
        "tip":  "変数で状態を管理し、画面に反映するのがアプリ開発の基本です。",
        "mission":  "id=\"plus\" をクリックするたびに count を1増やし、id=\"count\" に表示してください。",
        "html":  "\u003cspan id=\"count\"\u003e0\u003c/span\u003e \u003cbutton id=\"plus\"\u003e+1\u003c/button\u003e",
        "init":  "let count = 0;",
        "goal":  "let count = 0;\nconst countEl = document.getElementById(\"count\");\nconst plusBtn = document.getElementById(\"plus\");\nplusBtn.addEventListener(\"click\", () =\u003e {\n  count++;\n  countEl.textContent = count;\n});",
        "tags":  [
                     "イベント",
                     "カウンター"
                 ]
    },
    {
        "id":  47,
        "category":  "初級",
        "title":  "inputの値を取得する",
        "explanation":  "入力欄（\u003cinput\u003e）に入力された文字は、要素の .value プロパティで取得できます。",
        "syntax":  "const text = input.value;",
        "tip":  "textContent ではなく value を使う点に注意しましょう。",
        "mission":  "id=\"nameInput\" の入力値を取得し、id=\"btn\" クリック時に id=\"out\" に表示してください。",
        "html":  "\u003cinput id=\"nameInput\" value=\"太郎\"\u003e\u003cbutton id=\"btn\"\u003e表示\u003c/button\u003e\u003cp id=\"out\"\u003e\u003c/p\u003e",
        "init":  "",
        "goal":  "const input = document.getElementById(\"nameInput\");\nconst btn = document.getElementById(\"btn\");\nconst out = document.getElementById(\"out\");\nbtn.addEventListener(\"click\", () =\u003e {\n  out.textContent = input.value;\n});",
        "tags":  [
                     "input",
                     "value"
                 ]
    },
    {
        "id":  48,
        "category":  "初級",
        "title":  "innerHTMLでHTMLを挿入",
        "explanation":  "textContent の代わりに .innerHTML を使うと、タグを含んだHTMLを挿入できます。",
        "syntax":  "box.innerHTML = \"\u003cstrong\u003e強調\u003c/strong\u003e\";",
        "tip":  "ユーザー入力をそのまま innerHTML に入れると危険（XSS）なので、固定のHTMLに使いましょう。",
        "mission":  "id=\"box\" の中に \"\u003cspan\u003e完了\u003c/span\u003e\" を innerHTML で入れてください。",
        "html":  "\u003cdiv id=\"box\"\u003e\u003c/div\u003e",
        "init":  "",
        "goal":  "const box = document.getElementById(\"box\");\nbox.innerHTML = \"\u003cspan\u003e完了\u003c/span\u003e\";",
        "tags":  [
                     "DOM",
                     "innerHTML"
                 ]
    },
    {
        "id":  49,
        "category":  "初級",
        "title":  "createElementで要素を作成",
        "explanation":  "document.createElement(\"タグ名\") で新しいHTML要素を作り、親要素.appendChild(子要素) で画面に追加できます。",
        "syntax":  "const li = document.createElement(\"li\");\nli.textContent = \"項目\";\nul.appendChild(li);",
        "tip":  "リストに項目を1つずつ追加したいときに便利です。",
        "mission":  "id=\"list\" の \u003cul\u003e に、テキストが「新しい項目」の \u003cli\u003e を1つ追加してください。",
        "html":  "\u003cul id=\"list\"\u003e\u003c/ul\u003e",
        "init":  "",
        "goal":  "const list = document.getElementById(\"list\");\nconst li = document.createElement(\"li\");\nli.textContent = \"新しい項目\";\nlist.appendChild(li);",
        "tags":  [
                     "DOM",
                     "createElement"
                 ]
    },
    {
        "id":  50,
        "category":  "初級",
        "title":  "要素を削除する（remove）",
        "explanation":  "不要になったHTML要素は、要素.remove() を呼ぶだけで画面から削除できます。",
        "syntax":  "el.remove();",
        "tip":  "確認ダイアログや通知バナーを閉じるときによく使います。",
        "mission":  "id=\"closeBtn\" をクリックしたら、id=\"banner\" を削除してください。",
        "html":  "\u003cdiv id=\"banner\"\u003eお知らせ \u003cbutton id=\"closeBtn\"\u003e×\u003c/button\u003e\u003c/div\u003e",
        "init":  "",
        "goal":  "const banner = document.getElementById(\"banner\");\nconst closeBtn = document.getElementById(\"closeBtn\");\ncloseBtn.addEventListener(\"click\", () =\u003e {\n  banner.remove();\n});",
        "tags":  [
                     "DOM",
                     "remove"
                 ]
    },
    {
        "id":  51,
        "category":  "初級",
        "title":  "querySelectorAllで複数要素を取得",
        "explanation":  "同じクラスを持つ要素をすべて取得したいときは document.querySelectorAll() を使います。for...of で1つずつ処理できます。",
        "syntax":  "const items = document.querySelectorAll(\".item\");\nfor (const item of items) { ... }",
        "tip":  "querySelectorAll の結果は配列のようなリスト（NodeList）です。",
        "mission":  "class=\"item\" のすべての要素の文字色を \"blue\" にしてください。",
        "html":  "\u003cp class=\"item\"\u003eA\u003c/p\u003e\u003cp class=\"item\"\u003eB\u003c/p\u003e",
        "init":  "",
        "goal":  "const items = document.querySelectorAll(\".item\");\nfor (const item of items) {\n  item.style.color = \"blue\";\n}",
        "tags":  [
                     "DOM",
                     "querySelectorAll"
                 ]
    },
    {
        "id":  52,
        "category":  "初級",
        "title":  "属性の取得と設定（getAttribute/setAttribute）",
        "explanation":  "aタグの href や imgタグの src などの属性は getAttribute / setAttribute で読み書きできます。",
        "syntax":  "link.setAttribute(\"href\", \"https://example.com\");",
        "tip":  "el.href のように直接プロパティとして書ける属性もあります。",
        "mission":  "id=\"link\" の href 属性を \"https://example.com\" に設定してください。",
        "html":  "\u003ca id=\"link\" href=\"#\"\u003eリンク\u003c/a\u003e",
        "init":  "",
        "goal":  "const link = document.getElementById(\"link\");\nlink.setAttribute(\"href\", \"https://example.com\");",
        "tags":  [
                     "DOM",
                     "属性"
                 ]
    },
    {
        "id":  53,
        "category":  "初級",
        "title":  "data属性（dataset）を使う",
        "explanation":  "HTMLに data-id=\"123\" のように独自のデータを持たせると、JSから el.dataset.id で簡単に取り出せます。",
        "syntax":  "const id = btn.dataset.id;",
        "tip":  "ボタンごとにどのデータを操作するか紐づけるのに便利です。",
        "mission":  "id=\"userBtn\" の data-name 属性を dataset で取得し、console.log で表示してください。",
        "html":  "\u003cbutton id=\"userBtn\" data-name=\"Ken\"\u003eユーザー\u003c/button\u003e",
        "init":  "",
        "goal":  "const btn = document.getElementById(\"userBtn\");\nconsole.log(btn.dataset.name);",
        "tags":  [
                     "DOM",
                     "dataset"
                 ]
    },
    {
        "id":  54,
        "category":  "初級",
        "title":  "inputイベントでリアルタイム反映",
        "explanation":  "入力欄で文字を打つたびに処理したいときは \"input\" イベントを使います。",
        "syntax":  "input.addEventListener(\"input\", () =\u003e {\n  preview.textContent = input.value;\n});",
        "tip":  "文字数カウンターやリアルタイム検索で使われます。",
        "mission":  "id=\"txt\" に入力された文字をリアルタイムで id=\"preview\" に表示してください。",
        "html":  "\u003cinput id=\"txt\"\u003e\u003cp id=\"preview\"\u003e\u003c/p\u003e",
        "init":  "",
        "goal":  "const txt = document.getElementById(\"txt\");\nconst preview = document.getElementById(\"preview\");\ntxt.addEventListener(\"input\", () =\u003e {\n  preview.textContent = txt.value;\n});",
        "tags":  [
                     "イベント",
                     "input"
                 ]
    },
    {
        "id":  55,
        "category":  "初級",
        "title":  "changeイベントで選択を検知",
        "explanation":  "セレクトボックス（\u003cselect\u003e）やチェックボックスの値が変わったときは \"change\" イベントを使います。",
        "syntax":  "select.addEventListener(\"change\", () =\u003e { ... });",
        "tip":  "select.value で選択された option の value が取れます。",
        "mission":  "id=\"lang\" が変更されたら、選択された値を id=\"selected\" に表示してください。",
        "html":  "\u003cselect id=\"lang\"\u003e\u003coption value=\"js\"\u003eJS\u003c/option\u003e\u003coption value=\"py\"\u003ePython\u003c/option\u003e\u003c/select\u003e\u003cp id=\"selected\"\u003e\u003c/p\u003e",
        "init":  "",
        "goal":  "const lang = document.getElementById(\"lang\");\nconst selected = document.getElementById(\"selected\");\nlang.addEventListener(\"change\", () =\u003e {\n  selected.textContent = lang.value;\n});",
        "tags":  [
                     "イベント",
                     "change"
                 ]
    },
    {
        "id":  56,
        "category":  "初級",
        "title":  "チェックボックスの状態（checked）",
        "explanation":  "チェックボックスがチェックされているかは .checked（true または false）で判定できます。",
        "syntax":  "if (cb.checked) { ... }",
        "tip":  "利用規約の同意チェックなどでよく使われます。",
        "mission":  "id=\"agree\" が変更されたとき、チェックされていれば id=\"msg\" に「同意済み」、なければ「未同意」と表示してください。",
        "html":  "\u003cinput type=\"checkbox\" id=\"agree\"\u003e\u003cspan id=\"msg\"\u003e未同意\u003c/span\u003e",
        "init":  "",
        "goal":  "const agree = document.getElementById(\"agree\");\nconst msg = document.getElementById(\"msg\");\nagree.addEventListener(\"change\", () =\u003e {\n  msg.textContent = agree.checked ? \"同意済み\" : \"未同意\";\n});",
        "tags":  [
                     "DOM",
                     "checked"
                 ]
    },
    {
        "id":  57,
        "category":  "初級",
        "title":  "ボタンの無効化（disabled）",
        "explanation":  "ボタンをクリックできなくするには .disabled = true; を設定します。false にすると再び押せるようになります。",
        "syntax":  "btn.disabled = true;",
        "tip":  "二重送信を防ぐためによく使われます。",
        "mission":  "id=\"submitBtn\" をクリックしたら、そのボタン自身を disabled = true にしてください。",
        "html":  "\u003cbutton id=\"submitBtn\"\u003e送信\u003c/button\u003e",
        "init":  "",
        "goal":  "const btn = document.getElementById(\"submitBtn\");\nbtn.addEventListener(\"click\", () =\u003e {\n  btn.disabled = true;\n});",
        "tags":  [
                     "DOM",
                     "disabled"
                 ]
    },
    {
        "id":  58,
        "category":  "初級",
        "title":  "フォーム送信とpreventDefault",
        "explanation":  "form の \"submit\" イベントでは、デフォルトのページリロードを防ぐために e.preventDefault() を呼びます。",
        "syntax":  "form.addEventListener(\"submit\", (e) =\u003e {\n  e.preventDefault();\n});",
        "tip":  "SPAやJSでのフォーム処理では必須のテクニックです。",
        "mission":  "id=\"myForm\" の送信時にリロードを防ぎ、console.log(\"送信処理\") を実行してください。",
        "html":  "\u003cform id=\"myForm\"\u003e\u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\u003c/form\u003e",
        "init":  "",
        "goal":  "const form = document.getElementById(\"myForm\");\nform.addEventListener(\"submit\", (e) =\u003e {\n  e.preventDefault();\n  console.log(\"送信処理\");\n});",
        "tags":  [
                     "イベント",
                     "preventDefault"
                 ]
    },
    {
        "id":  59,
        "category":  "初級",
        "title":  "イベントオブジェクトのtarget",
        "explanation":  "イベント関数の引数 e の e.target を使うと、実際にクリックされた要素を取得できます。",
        "syntax":  "btn.addEventListener(\"click\", (e) =\u003e {\n  console.log(e.target.textContent);\n});",
        "tip":  "複数のボタンに同じ処理をつけたいときに便利です。",
        "mission":  "id=\"btn\" をクリックしたとき、e.target.style.backgroundColor = \"pink\" にしてください。",
        "html":  "\u003cbutton id=\"btn\"\u003eクリック\u003c/button\u003e",
        "init":  "",
        "goal":  "const btn = document.getElementById(\"btn\");\nbtn.addEventListener(\"click\", (e) =\u003e {\n  e.target.style.backgroundColor = \"pink\";\n});",
        "tags":  [
                     "イベント",
                     "target"
                 ]
    },
    {
        "id":  60,
        "category":  "初級",
        "title":  "マウスオーバーイベント",
        "explanation":  "要素にマウスカーソルが乗ったときは \"mouseenter\"、離れたときは \"mouseleave\" イベントが使えます。",
        "syntax":  "box.addEventListener(\"mouseenter\", () =\u003e { ... });",
        "tip":  "CSSの :hover で足りない複雑な動きをつけたいときに使います。",
        "mission":  "id=\"box\" にマウスが乗ったら textContent を「乗った！」に変えてください。",
        "html":  "\u003cdiv id=\"box\"\u003eここに乗せて\u003c/div\u003e",
        "init":  "",
        "goal":  "const box = document.getElementById(\"box\");\nbox.addEventListener(\"mouseenter\", () =\u003e {\n  box.textContent = \"乗った！\";\n});",
        "tags":  [
                     "イベント",
                     "mouseenter"
                 ]
    },
    {
        "id":  61,
        "category":  "中級",
        "title":  "配列のmapでリストを描画",
        "explanation":  "配列の .map() を使うと、各要素をHTML文字列に変換して一覧を一気に描画できます。",
        "syntax":  "ul.innerHTML = items.map(x =\u003e `\u003cli\u003e${x}\u003c/li\u003e`).join(\"\");",
        "tip":  ".join(\"\") を忘れると配列のカンマが画面に表示されてしまいます。",
        "mission":  "const items = [\"A\", \"B\", \"C\"]; を \u003cli\u003e タグにして id=\"list\" に描画してください。",
        "html":  "\u003cul id=\"list\"\u003e\u003c/ul\u003e",
        "init":  "const items = [\"A\", \"B\", \"C\"];",
        "goal":  "const items = [\"A\", \"B\", \"C\"];\nconst list = document.getElementById(\"list\");\nlist.innerHTML = items.map(x =\u003e `\u003cli\u003e${x}\u003c/li\u003e`).join(\"\");",
        "tags":  [
                     "map",
                     "DOM描画"
                 ]
    },
    {
        "id":  62,
        "category":  "中級",
        "title":  "filterで条件に合う要素を抽出",
        "explanation":  ".filter() を使うと、条件を満たす要素だけを集めた新しい配列を作れます。",
        "syntax":  "const adults = ages.filter(a =\u003e a \u003e= 18);",
        "tip":  "元の配列は変更されません。",
        "mission":  "const nums = [5, 12, 8, 20]; から 10 以上の数値だけを抽出し、id=\"out\" にカンマ区切りで表示してください。",
        "html":  "\u003cp id=\"out\"\u003e\u003c/p\u003e",
        "init":  "const nums = [5, 12, 8, 20];",
        "goal":  "const nums = [5, 12, 8, 20];\nconst res = nums.filter(n =\u003e n \u003e= 10);\ndocument.getElementById(\"out\").textContent = res.join(\", \");",
        "tags":  [
                     "filter",
                     "配列"
                 ]
    },
    {
        "id":  63,
        "category":  "中級",
        "title":  "reduceで合計を計算して表示",
        "explanation":  ".reduce() を使うと、配列の要素を1つの値（合計など）にまとめることができます。",
        "syntax":  "const total = prices.reduce((acc, cur) =\u003e acc + cur, 0);",
        "tip":  "第2引数の 0 は初期値です。",
        "mission":  "const prices = [100, 250, 150]; の合計を reduce で求め、id=\"total\" に表示してください。",
        "html":  "\u003cspan id=\"total\"\u003e0\u003c/span\u003e",
        "init":  "const prices = [100, 250, 150];",
        "goal":  "const prices = [100, 250, 150];\nconst sum = prices.reduce((a, b) =\u003e a + b, 0);\ndocument.getElementById(\"total\").textContent = sum;",
        "tags":  [
                     "reduce",
                     "配列"
                 ]
    },
    {
        "id":  64,
        "category":  "中級",
        "title":  "findで特定のオブジェクトを検索",
        "explanation":  ".find() を使うと、条件に一致する最初の要素を1つだけ取得できます。",
        "syntax":  "const user = users.find(u =\u003e u.id === 2);",
        "tip":  "見つからない場合は undefined が返ります。",
        "mission":  "users 配列から id === 2 のユーザーを見つけ、その name を id=\"userName\" に表示してください。",
        "html":  "\u003cp id=\"userName\"\u003e\u003c/p\u003e",
        "init":  "const users = [{id: 1, name: \"A\"}, {id: 2, name: \"B\"}];",
        "goal":  "const users = [{id: 1, name: \"A\"}, {id: 2, name: \"B\"}];\nconst target = users.find(u =\u003e u.id === 2);\ndocument.getElementById(\"userName\").textContent = target.name;",
        "tags":  [
                     "find",
                     "オブジェクト"
                 ]
    },
    {
        "id":  65,
        "category":  "中級",
        "title":  "someとeveryで条件チェック",
        "explanation":  ".some() は「1つでも条件を満たすか」、.every() は「すべて条件を満たすか」を true/false で返します。",
        "syntax":  "const hasZero = nums.some(n =\u003e n === 0);",
        "tip":  "フォームの一括バリデーションなどで便利です。",
        "mission":  "scores がすべて 60 以上なら id=\"res\" に \"全員合格\" と表示してください。",
        "html":  "\u003cp id=\"res\"\u003e\u003c/p\u003e",
        "init":  "const scores = [70, 85, 90];",
        "goal":  "const scores = [70, 85, 90];\nconst allPass = scores.every(s =\u003e s \u003e= 60);\ndocument.getElementById(\"res\").textContent = allPass ? \"全員合格\" : \"不合格あり\";",
        "tags":  [
                     "every",
                     "some"
                 ]
    },
    {
        "id":  66,
        "category":  "中級",
        "title":  "sortで配列を並び替える",
        "explanation":  "数値を昇順に並び替えるには .sort((a, b) =\u003e a - b) を使います。",
        "syntax":  "nums.sort((a, b) =\u003e a - b);",
        "tip":  "sort() だけだと文字列順（10が2より前）になるため、比較関数を渡します。",
        "mission":  "const nums = [30, 5, 100, 20]; を小さい順に並び替え、id=\"sorted\" に表示してください。",
        "html":  "\u003cp id=\"sorted\"\u003e\u003c/p\u003e",
        "init":  "const nums = [30, 5, 100, 20];",
        "goal":  "const nums = [30, 5, 100, 20];\nnums.sort((a, b) =\u003e a - b);\ndocument.getElementById(\"sorted\").textContent = nums.join(\", \");",
        "tags":  [
                     "sort",
                     "配列"
                 ]
    },
    {
        "id":  67,
        "category":  "中級",
        "title":  "フォームの空文字バリデーション",
        "explanation":  ".trim() で前後の空白を取り除き、空文字ならエラーメッセージを表示する入力チェックを作ります。",
        "syntax":  "if (input.value.trim() === \"\") { ... }",
        "tip":  "スペースだけの入力を弾くために trim() が有効です。",
        "mission":  "id=\"send\" クリック時、id=\"name\" が空なら id=\"err\" に「入力必須です」と表示してください。",
        "html":  "\u003cinput id=\"name\"\u003e\u003cbutton id=\"send\"\u003e送信\u003c/button\u003e\u003cp id=\"err\"\u003e\u003c/p\u003e",
        "init":  "",
        "goal":  "const nameInput = document.getElementById(\"name\");\nconst err = document.getElementById(\"err\");\ndocument.getElementById(\"send\").addEventListener(\"click\", () =\u003e {\n  err.textContent = nameInput.value.trim() === \"\" ? \"入力必須です\" : \"\";\n});",
        "tags":  [
                     "バリデーション",
                     "フォーム"
                 ]
    },
    {
        "id":  68,
        "category":  "中級",
        "title":  "文字数制限カウンター",
        "explanation":  "入力された文字数を数え、上限を超えたら警告色にするUIを作ります。",
        "syntax":  "const len = input.value.length;",
        "tip":  "リアルタイムでフィードバックを返すと親切なUIになります。",
        "mission":  "id=\"bio\" の入力文字数を id=\"len\" に表示し、10文字を超えたら id=\"len\" の文字色を \"red\" にしてください。",
        "html":  "\u003ctextarea id=\"bio\"\u003e\u003c/textarea\u003e\u003cspan id=\"len\"\u003e0\u003c/span\u003e",
        "init":  "",
        "goal":  "const bio = document.getElementById(\"bio\");\nconst len = document.getElementById(\"len\");\nbio.addEventListener(\"input\", () =\u003e {\n  const count = bio.value.length;\n  len.textContent = count;\n  len.style.color = count \u003e 10 ? \"red\" : \"black\";\n});",
        "tags":  [
                     "input",
                     "UI"
                 ]
    },
    {
        "id":  69,
        "category":  "中級",
        "title":  "Todoリストへの項目追加",
        "explanation":  "入力欄の文字をリストに追加し、追加後に入力欄を空にする定番の処理です。",
        "syntax":  "const li = document.createElement(\"li\");\nli.textContent = input.value;\nul.appendChild(li);\ninput.value = \"\";",
        "tip":  "追加後に input.focus() を呼ぶと連続入力しやすくなります。",
        "mission":  "id=\"addBtn\" クリックで id=\"todoInput\" の内容を id=\"todoList\" に \u003cli\u003e として追加し、入力欄を空にしてください。",
        "html":  "\u003cinput id=\"todoInput\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003cul id=\"todoList\"\u003e\u003c/ul\u003e",
        "init":  "",
        "goal":  "const input = document.getElementById(\"todoInput\");\nconst list = document.getElementById(\"todoList\");\ndocument.getElementById(\"addBtn\").addEventListener(\"click\", () =\u003e {\n  if (!input.value.trim()) return;\n  const li = document.createElement(\"li\");\n  li.textContent = input.value;\n  list.appendChild(li);\n  input.value = \"\";\n});",
        "tags":  [
                     "Todo",
                     "DOM"
                 ]
    },
    {
        "id":  70,
        "category":  "中級",
        "title":  "削除ボタン付きリスト項目",
        "explanation":  "動的に作った \u003cli\u003e の中に削除ボタンを置き、クリックで親の \u003cli\u003e ごと削除します。",
        "syntax":  "delBtn.addEventListener(\"click\", () =\u003e li.remove());",
        "tip":  "クロージャにより、各ボタンは自分が属する li を覚えています。",
        "mission":  "id=\"add\" クリックで id=\"list\" に「項目」と「削除」ボタンを持つ \u003cli\u003e を追加し、削除ボタンでその \u003cli\u003e を消せるようにしてください。",
        "html":  "\u003cbutton id=\"add\"\u003e追加\u003c/button\u003e\u003cul id=\"list\"\u003e\u003c/ul\u003e",
        "init":  "",
        "goal":  "const list = document.getElementById(\"list\");\ndocument.getElementById(\"add\").addEventListener(\"click\", () =\u003e {\n  const li = document.createElement(\"li\");\n  li.textContent = \"項目 \";\n  const del = document.createElement(\"button\");\n  del.textContent = \"削除\";\n  del.addEventListener(\"click\", () =\u003e li.remove());\n  li.appendChild(del);\n  list.appendChild(li);\n});",
        "tags":  [
                     "Todo",
                     "remove"
                 ]
    },
    {
        "id":  71,
        "category":  "中級",
        "title":  "タブ切り替えUI",
        "explanation":  "複数のタブボタンとコンテンツを data-tab 属性などで紐づけて表示を切り替えます。",
        "syntax":  "tabs.forEach(t =\u003e t.classList.remove(\"active\"));",
        "tip":  "一度すべて非表示（またはactive解除）にしてから、選ばれたものだけ有効にするのがコツです。",
        "mission":  "class=\"tab\" をクリックしたら、その data-target に対応する id の要素だけを表示（style.display = \"block\"）し、他を \"none\" にしてください。",
        "html":  "\u003cbutton class=\"tab\" data-target=\"p1\"\u003e1\u003c/button\u003e\u003cbutton class=\"tab\" data-target=\"p2\"\u003e2\u003c/button\u003e\u003cdiv id=\"p1\" class=\"panel\"\u003e内容1\u003c/div\u003e\u003cdiv id=\"p2\" class=\"panel\" style=\"display:none\"\u003e内容2\u003c/div\u003e",
        "init":  "",
        "goal":  "const tabs = document.querySelectorAll(\".tab\");\nconst panels = document.querySelectorAll(\".panel\");\ntabs.forEach(tab =\u003e {\n  tab.addEventListener(\"click\", () =\u003e {\n    panels.forEach(p =\u003e p.style.display = \"none\");\n    document.getElementById(tab.dataset.target).style.display = \"block\";\n  });\n});",
        "tags":  [
                     "タブ",
                     "UI"
                 ]
    },
    {
        "id":  72,
        "category":  "中級",
        "title":  "アコーディオンの開閉",
        "explanation":  "見出しをクリックすると、次の要素（nextElementSibling）のクラスを切り替えて開閉するUIです。",
        "syntax":  "header.nextElementSibling.classList.toggle(\"open\");",
        "tip":  "nextElementSibling はすぐ次の兄弟要素を取得します。",
        "mission":  "id=\"accBtn\" をクリックしたら、id=\"accBody\" の \"hidden\" クラスを toggle してください。",
        "html":  "\u003cbutton id=\"accBtn\"\u003e質問\u003c/button\u003e\u003cdiv id=\"accBody\" class=\"hidden\"\u003e回答です\u003c/div\u003e",
        "init":  "",
        "goal":  "document.getElementById(\"accBtn\").addEventListener(\"click\", () =\u003e {\n  document.getElementById(\"accBody\").classList.toggle(\"hidden\");\n});",
        "tags":  [
                     "アコーディオン",
                     "toggle"
                 ]
    },
    {
        "id":  73,
        "category":  "中級",
        "title":  "モーダルウィンドウの開閉",
        "explanation":  "開くボタンでモーダルを表示し、閉じるボタンで非表示にする基本構造です。",
        "syntax":  "modal.style.display = \"block\";",
        "tip":  "実務では \"is-open\" などのクラスで制御することも多いです。",
        "mission":  "id=\"openModal\" で id=\"modal\" を表示（block）し、id=\"closeModal\" で非表示（none）にしてください。",
        "html":  "\u003cbutton id=\"openModal\"\u003e開く\u003c/button\u003e\u003cdiv id=\"modal\" style=\"display:none\"\u003eモーダル\u003cbutton id=\"closeModal\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e",
        "init":  "",
        "goal":  "const modal = document.getElementById(\"modal\");\ndocument.getElementById(\"openModal\").addEventListener(\"click\", () =\u003e modal.style.display = \"block\");\ndocument.getElementById(\"closeModal\").addEventListener(\"click\", () =\u003e modal.style.display = \"none\");",
        "tags":  [
                     "モーダル",
                     "UI"
                 ]
    },
    {
        "id":  74,
        "category":  "中級",
        "title":  "リアルタイム検索フィルター",
        "explanation":  "入力文字を含む（includes）データだけを filter で絞り込んで再描画します。",
        "syntax":  "const matched = data.filter(x =\u003e x.includes(kw));",
        "tip":  "大文字小文字を区別しない場合は .toLowerCase() を併用します。",
        "mission":  "id=\"search\" の入力値を含む要素だけを items から絞り込み、id=\"results\" に \u003cli\u003e で描画してください。",
        "html":  "\u003cinput id=\"search\"\u003e\u003cul id=\"results\"\u003e\u003c/ul\u003e",
        "init":  "const items = [\"Apple\", \"Banana\", \"Orange\"];",
        "goal":  "const items = [\"Apple\", \"Banana\", \"Orange\"];\nconst search = document.getElementById(\"search\");\nconst results = document.getElementById(\"results\");\nsearch.addEventListener(\"input\", () =\u003e {\n  const kw = search.value.toLowerCase();\n  const filtered = items.filter(i =\u003e i.toLowerCase().includes(kw));\n  results.innerHTML = filtered.map(i =\u003e `\u003cli\u003e${i}\u003c/li\u003e`).join(\"\");\n});",
        "tags":  [
                     "検索",
                     "filter"
                 ]
    },
    {
        "id":  75,
        "category":  "中級",
        "title":  "setTimeoutで遅延実行",
        "explanation":  "指定した時間（ミリ秒）後に1回だけ処理を実行するには setTimeout を使います。1000ミリ秒 = 1秒です。",
        "syntax":  "setTimeout(() =\u003e { console.log(\"1秒後\"); }, 1000);",
        "tip":  "通知メッセージを数秒後に自動で消すときなどに使います。",
        "mission":  "id=\"toast\" を 2000ミリ秒後に非表示（style.display = \"none\"）にしてください。",
        "html":  "\u003cdiv id=\"toast\"\u003e保存しました\u003c/div\u003e",
        "init":  "",
        "goal":  "setTimeout(() =\u003e {\n  document.getElementById(\"toast\").style.display = \"none\";\n}, 2000);",
        "tags":  [
                     "setTimeout",
                     "非同期"
                 ]
    },
    {
        "id":  76,
        "category":  "中級",
        "title":  "setIntervalでタイマー処理",
        "explanation":  "一定間隔ごとに処理を繰り返すには setInterval を使います。止めるには clearInterval(id) を使います。",
        "syntax":  "const timer = setInterval(() =\u003e { ... }, 1000);",
        "tip":  "ストップウォッチやカウントダウンタイマーの基本です。",
        "mission":  "1秒ごとに sec を1増やして id=\"sec\" に表示し、5になったら clearInterval で止めてください。",
        "html":  "\u003cspan id=\"sec\"\u003e0\u003c/span\u003e",
        "init":  "let sec = 0;",
        "goal":  "let sec = 0;\nconst secEl = document.getElementById(\"sec\");\nconst timer = setInterval(() =\u003e {\n  sec++;\n  secEl.textContent = sec;\n  if (sec \u003e= 5) clearInterval(timer);\n}, 1000);",
        "tags":  [
                     "setInterval",
                     "タイマー"
                 ]
    },
    {
        "id":  77,
        "category":  "中級",
        "title":  "Dateで現在時刻を表示",
        "explanation":  "new Date() で現在の日時を取得し、getHours() や getMinutes() で時・分を取り出せます。",
        "syntax":  "const now = new Date();\nconst h = now.getHours();",
        "tip":  "getMonth() だけは 0〜11 を返すので +1 が必要です。",
        "mission":  "現在の日付の「年」を new Date().getFullYear() で取得し、id=\"year\" に表示してください。",
        "html":  "\u003cspan id=\"year\"\u003e\u003c/span\u003e",
        "init":  "",
        "goal":  "document.getElementById(\"year\").textContent = new Date().getFullYear();",
        "tags":  [
                     "Date",
                     "日時"
                 ]
    },
    {
        "id":  78,
        "category":  "中級",
        "title":  "Math.randomでランダム表示",
        "explanation":  "Math.random() は 0以上1未満のランダムな小数を返します。Math.floor() と組み合わせてランダムな整数を作れます。",
        "syntax":  "const idx = Math.floor(Math.random() * arr.length);",
        "tip":  "おみくじやガチャの抽選ロジックに使われます。",
        "mission":  "id=\"draw\" クリック時、fortunes からランダムに1つ選んで id=\"fortune\" に表示してください。",
        "html":  "\u003cbutton id=\"draw\"\u003eおみくじ\u003c/button\u003e\u003cp id=\"fortune\"\u003e\u003c/p\u003e",
        "init":  "const fortunes = [\"大吉\", \"中吉\", \"小吉\"];",
        "goal":  "const fortunes = [\"大吉\", \"中吉\", \"小吉\"];\ndocument.getElementById(\"draw\").addEventListener(\"click\", () =\u003e {\n  const i = Math.floor(Math.random() * fortunes.length);\n  document.getElementById(\"fortune\").textContent = fortunes[i];\n});",
        "tags":  [
                     "Math.random",
                     "配列"
                 ]
    },
    {
        "id":  79,
        "category":  "中級",
        "title":  "JSON.stringifyとJSON.parse",
        "explanation":  "オブジェクトを文字列に変換するには JSON.stringify()、文字列からオブジェクトに戻すには JSON.parse() を使います。",
        "syntax":  "const str = JSON.stringify(obj);",
        "tip":  "データの保存やサーバーとの通信で必須の変換です。",
        "mission":  "const data = { a: 1, b: 2 }; を JSON.stringify で文字列化し、id=\"jsonOut\" に表示してください。",
        "html":  "\u003cpre id=\"jsonOut\"\u003e\u003c/pre\u003e",
        "init":  "const data = { a: 1, b: 2 };",
        "goal":  "const data = { a: 1, b: 2 };\ndocument.getElementById(\"jsonOut\").textContent = JSON.stringify(data);",
        "tags":  [
                     "JSON",
                     "変換"
                 ]
    },
    {
        "id":  80,
        "category":  "中級",
        "title":  "スプレッド構文で配列を結合",
        "explanation":  "...配列 と書くスプレッド構文を使うと、配列の中身を展開して新しい配列を作れます。",
        "syntax":  "const merged = [...arr1, ...arr2];",
        "tip":  "元の配列を壊さずにコピーや追加ができるため、状態管理でよく使われます。",
        "mission":  "const a = [1, 2]; const b = [3, 4]; をスプレッド構文で結合し、id=\"out\" に表示してください。",
        "html":  "\u003cp id=\"out\"\u003e\u003c/p\u003e",
        "init":  "const a = [1, 2];\nconst b = [3, 4];",
        "goal":  "const a = [1, 2];\nconst b = [3, 4];\nconst c = [...a, ...b];\ndocument.getElementById(\"out\").textContent = c.join(\", \");",
        "tags":  [
                     "スプレッド構文",
                     "配列"
                 ]
    },
    {
        "id":  81,
        "category":  "中級",
        "title":  "分割代入でオブジェクトから取り出す",
        "explanation":  "const { name, age } = user; のように書くと、オブジェクトのプロパティを一度に変数へ取り出せます。",
        "syntax":  "const { title, price } = book;",
        "tip":  "コードが短くなり、どのプロパティを使うかも一目でわかります。",
        "mission":  "user から分割代入で name と role を取り出し、id=\"info\" に「太郎 (admin)」のように表示してください。",
        "html":  "\u003cp id=\"info\"\u003e\u003c/p\u003e",
        "init":  "const user = { name: \"太郎\", role: \"admin\" };",
        "goal":  "const user = { name: \"太郎\", role: \"admin\" };\nconst { name, role } = user;\ndocument.getElementById(\"info\").textContent = ${name} ();",
        "tags":  [
                     "分割代入",
                     "オブジェクト"
                 ]
    },
    {
        "id":  82,
        "category":  "中級",
        "title":  "三項演算子で条件付き表示",
        "explanation":  "条件 ? 真の値 : 偽の値 と書く三項演算子を使うと、if/else を1行で書けます。",
        "syntax":  "const label = isLogin ? \"ログアウト\" : \"ログイン\";",
        "tip":  "テンプレートリテラルの中にも埋め込めるので便利です。",
        "mission":  "const stock = 0; について、0より大きければ「在庫あり」、そうでなければ「売り切れ」と id=\"stock\" に表示してください。",
        "html":  "\u003cspan id=\"stock\"\u003e\u003c/span\u003e",
        "init":  "const stock = 0;",
        "goal":  "const stock = 0;\ndocument.getElementById(\"stock\").textContent = stock \u003e 0 ? \"在庫あり\" : \"売り切れ\";",
        "tags":  [
                     "三項演算子",
                     "条件分岐"
                 ]
    },
    {
        "id":  83,
        "category":  "中級",
        "title":  "イベント委譲（Event Delegation）",
        "explanation":  "親要素（ulなど）に1つだけイベントをつけ、e.target.matches(\"li\") でクリックされた子要素を判定するテクニックです。",
        "syntax":  "ul.addEventListener(\"click\", (e) =\u003e {\n  if (e.target.matches(\"li\")) { ... }\n});",
        "tip":  "後から要素が増えてもイベントを付け直す必要がありません。",
        "mission":  "id=\"list\" をクリックしたとき、クリックされたのが \u003cli\u003e ならその文字色を \"green\" にしてください。",
        "html":  "\u003cul id=\"list\"\u003e\u003cli\u003e項目1\u003c/li\u003e\u003cli\u003e項目2\u003c/li\u003e\u003c/ul\u003e",
        "init":  "",
        "goal":  "document.getElementById(\"list\").addEventListener(\"click\", (e) =\u003e {\n  if (e.target.matches(\"li\")) {\n    e.target.style.color = \"green\";\n  }\n});",
        "tags":  [
                     "イベント委譲",
                     "DOM"
                 ]
    },
    {
        "id":  84,
        "category":  "中級",
        "title":  "キーボードイベント（Enterキー検知）",
        "explanation":  "keydown イベントで e.key === \"Enter\" を判定すると、Enterキーが押された瞬間を検知できます。",
        "syntax":  "input.addEventListener(\"keydown\", (e) =\u003e {\n  if (e.key === \"Enter\") { ... }\n});",
        "tip":  "チャット送信や検索ボックスでよく使われます。",
        "mission":  "id=\"box\" で Enter キーが押されたら、id=\"msg\" に「Enterが押されました」と表示してください。",
        "html":  "\u003cinput id=\"box\"\u003e\u003cp id=\"msg\"\u003e\u003c/p\u003e",
        "init":  "",
        "goal":  "document.getElementById(\"box\").addEventListener(\"keydown\", (e) =\u003e {\n  if (e.key === \"Enter\") {\n    document.getElementById(\"msg\").textContent = \"Enterが押されました\";\n  }\n});",
        "tags":  [
                     "キーボード",
                     "keydown"
                 ]
    },
    {
        "id":  85,
        "category":  "中級",
        "title":  "スクロール量の取得",
        "explanation":  "window.scrollY で現在の縦スクロール量を取得できます。scroll イベントと組み合わせて「トップへ戻る」ボタンなどに使います。",
        "syntax":  "window.addEventListener(\"scroll\", () =\u003e {\n  console.log(window.scrollY);\n});",
        "tip":  "scrollTo({ top: 0, behavior: \"smooth\" }) で滑らかにトップへ戻れます。",
        "mission":  "id=\"topBtn\" をクリックしたら window.scrollTo({ top: 0, behavior: \"smooth\" }) を実行してください。",
        "html":  "\u003cbutton id=\"topBtn\"\u003eトップへ\u003c/button\u003e",
        "init":  "",
        "goal":  "document.getElementById(\"topBtn\").addEventListener(\"click\", () =\u003e {\n  window.scrollTo({ top: 0, behavior: \"smooth\" });\n});",
        "tags":  [
                     "スクロール",
                     "window"
                 ]
    },
    {
        "id":  86,
        "category":  "中級",
        "title":  "デフォルト引数",
        "explanation":  "関数の引数に = で初期値を設定しておくと、引数が渡されなかったときにその値が使われます。",
        "syntax":  "function greet(name = \"ゲスト\") { ... }",
        "tip":  "undefined を防ぐ安全な設計になります。",
        "mission":  "引数 name のデフォルト値が \"ゲスト\" の関数 welcome を作り、welcome() の結果を id=\"out\" に表示してください。",
        "html":  "\u003cp id=\"out\"\u003e\u003c/p\u003e",
        "init":  "",
        "goal":  "function welcome(name = \"ゲスト\") {\n  return `ようこそ、${name}さん`;\n}\ndocument.getElementById(\"out\").textContent = welcome();",
        "tags":  [
                     "関数",
                     "デフォルト引数"
                 ]
    },
    {
        "id":  87,
        "category":  "中級",
        "title":  "オプショナルチェイニング（?.）",
        "explanation":  "obj?.prop と書くと、obj が null や undefined でもエラーにならず undefined を返してくれます。",
        "syntax":  "const city = user?.address?.city;",
        "tip":  "APIから取得した不完全なデータを扱うときに非常に安全です。",
        "mission":  "const user = {}; から user?.profile?.name ?? \"未設定\" を取得し、id=\"name\" に表示してください。",
        "html":  "\u003cspan id=\"name\"\u003e\u003c/span\u003e",
        "init":  "const user = {};",
        "goal":  "const user = {};\ndocument.getElementById(\"name\").textContent = user?.profile?.name ?? \"未設定\";",
        "tags":  [
                     "オプショナルチェイニング",
                     "安全性"
                 ]
    },
    {
        "id":  88,
        "category":  "中級",
        "title":  "Setで重複を削除する",
        "explanation":  "new Set(配列) を使うと重複のないコレクションが作れます。[...new Set(配列)] で重複なしの配列に戻せます。",
        "syntax":  "const unique = [...new Set(arr)];",
        "tip":  "タグ一覧の重複排除などに便利です。",
        "mission":  "const tags = [\"JS\", \"HTML\", \"JS\", \"CSS\"]; から重複を除き、id=\"tags\" に表示してください。",
        "html":  "\u003cp id=\"tags\"\u003e\u003c/p\u003e",
        "init":  "const tags = [\"JS\", \"HTML\", \"JS\", \"CSS\"];",
        "goal":  "const tags = [\"JS\", \"HTML\", \"JS\", \"CSS\"];\nconst unique = [...new Set(tags)];\ndocument.getElementById(\"tags\").textContent = unique.join(\", \");",
        "tags":  [
                     "Set",
                     "重複削除"
                 ]
    },
    {
        "id":  89,
        "category":  "中級",
        "title":  "Object.entriesでオブジェクトをループ",
        "explanation":  "Object.entries(obj) を使うと、オブジェクトを [キー, 値] の配列に変換してループできます。",
        "syntax":  "for (const [k, v] of Object.entries(obj)) { ... }",
        "tip":  "設定一覧を画面に描画するときなどに便利です。",
        "mission":  "const scores = { A: 80, B: 90 }; を Object.entries で \"A: 80\" のような \u003cli\u003e にして id=\"list\" に描画してください。",
        "html":  "\u003cul id=\"list\"\u003e\u003c/ul\u003e",
        "init":  "const scores = { A: 80, B: 90 };",
        "goal":  "const scores = { A: 80, B: 90 };\nconst html = Object.entries(scores).map(([k, v]) =\u003e \u003cli\u003e: \u003c/li\u003e).join(\"\");\ndocument.getElementById(\"list\").innerHTML = html;",
        "tags":  [
                     "Object.entries",
                     "オブジェクト"
                 ]
    },
    {
        "id":  90,
        "category":  "中級",
        "title":  "ショッピングカート合計計算",
        "explanation":  "配列内のオブジェクト（価格×数量）を reduce で合計し、画面に反映する実践的な処理です。",
        "syntax":  "cart.reduce((sum, item) =\u003e sum + item.price * item.qty, 0);",
        "tip":  "ECサイトのカート画面の基本ロジックです。",
        "mission":  "cart の合計金額を計算し、id=\"total\" に「合計: 〇〇円」と表示してください。",
        "html":  "\u003cp id=\"total\"\u003e\u003c/p\u003e",
        "init":  "const cart = [{price: 500, qty: 2}, {price: 300, qty: 1}];",
        "goal":  "const cart = [{price: 500, qty: 2}, {price: 300, qty: 1}];\nconst total = cart.reduce((s, item) =\u003e s + item.price * item.qty, 0);\ndocument.getElementById(\"total\").textContent = `合計: ${total}円`;",
        "tags":  [
                     "reduce",
                     "実践"
                 ]
    },
    {
        "id":  91,
        "category":  "上級",
        "title":  "try...catchでエラー処理",
        "explanation":  "エラーが起きそうな処理を try { ... } に書き、起きたときの対処を catch (err) { ... } に書きます。",
        "syntax":  "try { JSON.parse(bad); } catch (e) { console.error(e); }",
        "tip":  "アプリがエラーで突然止まるのを防ぐために重要です。",
        "mission":  "不正なJSON \"{bad}\" を JSON.parse し、catch で id=\"err\" に「パースエラー」と表示してください。",
        "html":  "\u003cp id=\"err\"\u003e\u003c/p\u003e",
        "init":  "",
        "goal":  "try {\n  JSON.parse(\"{bad}\");\n} catch (e) {\n  document.getElementById(\"err\").textContent = \"パースエラー\";\n}",
        "tags":  [
                     "try-catch",
                     "エラー処理"
                 ]
    },
    {
        "id":  92,
        "category":  "上級",
        "title":  "throwで意図的にエラーを投げる",
        "explanation":  "条件を満たさないときに throw new Error(\"メッセージ\") を使うと、自前でエラーを発生させられます。",
        "syntax":  "if (age \u003c 0) throw new Error(\"不正な年齢\");",
        "tip":  "関数の入力チェックでよく使われます。",
        "mission":  "try 内で throw new Error(\"失敗\") を投げ、catch で e.message を id=\"msg\" に表示してください。",
        "html":  "\u003cp id=\"msg\"\u003e\u003c/p\u003e",
        "init":  "",
        "goal":  "try {\n  throw new Error(\"失敗\");\n} catch (e) {\n  document.getElementById(\"msg\").textContent = e.message;\n}",
        "tags":  [
                     "throw",
                     "Error"
                 ]
    },
    {
        "id":  93,
        "category":  "上級",
        "title":  "classで設計図を作る",
        "explanation":  "class を使うと、データ（プロパティ）と処理（メソッド）をまとめた設計図を作れます。",
        "syntax":  "class User {\n  constructor(name) { this.name = name; }\n  greet() { return Hi, ; }\n}",
        "tip":  "new User(\"太郎\") のようにインスタンスを作って使います。",
        "mission":  "constructor で count = 0 を持ち、inc() で +1 する Counter クラスを作り、1回 inc() した値を id=\"val\" に表示してください。",
        "html":  "\u003cspan id=\"val\"\u003e\u003c/span\u003e",
        "init":  "",
        "goal":  "class Counter {\n  constructor() { this.count = 0; }\n  inc() { this.count++; }\n}\nconst c = new Counter();\nc.inc();\ndocument.getElementById(\"val\").textContent = c.count;",
        "tags":  [
                     "class",
                     "OOP"
                 ]
    },
    {
        "id":  94,
        "category":  "上級",
        "title":  "localStorageへの保存",
        "explanation":  "localStorage.setItem(キー, 値) を使うと、ブラウザを閉じても消えないデータを保存できます。",
        "syntax":  "localStorage.setItem(\"theme\", \"dark\");",
        "tip":  "文字列しか保存できないため、オブジェクトは JSON.stringify します。",
        "mission":  "id=\"save\" クリック時、id=\"memo\" の値を localStorage の \"memo\" キーに保存してください。",
        "html":  "\u003cinput id=\"memo\"\u003e\u003cbutton id=\"save\"\u003e保存\u003c/button\u003e",
        "init":  "",
        "goal":  "document.getElementById(\"save\").addEventListener(\"click\", () =\u003e {\n  const val = document.getElementById(\"memo\").value;\n  localStorage.setItem(\"memo\", val);\n});",
        "tags":  [
                     "localStorage",
                     "保存"
                 ]
    },
    {
        "id":  95,
        "category":  "上級",
        "title":  "localStorageからの読み込み",
        "explanation":  "保存したデータは localStorage.getItem(キー) で取得できます。存在しない場合は null が返ります。",
        "syntax":  "const saved = localStorage.getItem(\"theme\") ?? \"light\";",
        "tip":  "ページ読み込み時に初期値として復元するのが定番です。",
        "mission":  "localStorage.getItem(\"memo\") を取得し、値がなければ \"なし\" として id=\"out\" に表示してください。",
        "html":  "\u003cp id=\"out\"\u003e\u003c/p\u003e",
        "init":  "",
        "goal":  "const val = localStorage.getItem(\"memo\") ?? \"なし\";\ndocument.getElementById(\"out\").textContent = val;",
        "tags":  [
                     "localStorage",
                     "読み込み"
                 ]
    },
    {
        "id":  96,
        "category":  "上級",
        "title":  "Promiseの基本",
        "explanation":  "非同期処理の完了や失敗を表すオブジェクトが Promise です。resolve() で成功、reject() で失敗を通知します。",
        "syntax":  "const p = new Promise((resolve) =\u003e resolve(\"OK\"));",
        "tip":  "async/await の土台になっている仕組みです。",
        "mission":  "100ms後に \"完了\" を resolve する Promise を作り、.then() で id=\"res\" に表示してください。",
        "html":  "\u003cp id=\"res\"\u003e\u003c/p\u003e",
        "init":  "",
        "goal":  "const p = new Promise((resolve) =\u003e {\n  setTimeout(() =\u003e resolve(\"完了\"), 100);\n});\np.then(v =\u003e document.getElementById(\"res\").textContent = v);",
        "tags":  [
                     "Promise",
                     "非同期"
                 ]
    },
    {
        "id":  97,
        "category":  "上級",
        "title":  "async / awaitで非同期処理",
        "explanation":  "async 関数の中で await を使うと、Promise の結果を同期処理のようにスッキリ書けます。",
        "syntax":  "async function run() {\n  const data = await fetchData();\n}",
        "tip":  "await は async 関数の中でしか使えません。",
        "mission":  "async 関数 load() 内で Promise.resolve(\"取得成功\") を await し、id=\"status\" に表示して load() を呼んでください。",
        "html":  "\u003cp id=\"status\"\u003e\u003c/p\u003e",
        "init":  "",
        "goal":  "async function load() {\n  const msg = await Promise.resolve(\"取得成功\");\n  document.getElementById(\"status\").textContent = msg;\n}\nload();",
        "tags":  [
                     "async",
                     "await"
                 ]
    },
    {
        "id":  98,
        "category":  "上級",
        "title":  "fetch APIとエラーハンドリング",
        "explanation":  "fetch() で外部データを取得するときは、try/catch と res.ok のチェックを組み合わせるのが安全です。",
        "syntax":  "const res = await fetch(url);\nif (!res.ok) throw new Error(\"HTTP Error\");",
        "tip":  "ネットワークエラーや404エラーを適切にユーザーへ伝えられます。",
        "mission":  "async 関数 getData() で try/catch を使い、fetch(\"/api/test\") が失敗したときに id=\"out\" に「通信エラー」と表示する骨組みを書いてください。",
        "html":  "\u003cp id=\"out\"\u003e\u003c/p\u003e",
        "init":  "",
        "goal":  "async function getData() {\n  try {\n    const res = await fetch(\"/api/test\");\n    if (!res.ok) throw new Error(\"Error\");\n  } catch (e) {\n    document.getElementById(\"out\").textContent = \"通信エラー\";\n  }\n}",
        "tags":  [
                     "fetch",
                     "async/await"
                 ]
    },
    {
        "id":  99,
        "category":  "上級",
        "title":  "状態（State）駆動のUI更新",
        "explanation":  "データを state オブジェクトにまとめ、状態が変わるたびに render() 関数で画面を再描画する設計です。",
        "syntax":  "function render() { el.textContent = state.count; }",
        "tip":  "ReactやVueなどのフレームワークもこの考え方をベースにしています。",
        "mission":  "state = { count: 0 } を持ち、id=\"btn\" クリックで state.count を増やして render() で id=\"view\" を更新してください。",
        "html":  "\u003cspan id=\"view\"\u003e0\u003c/span\u003e \u003cbutton id=\"btn\"\u003e+1\u003c/button\u003e",
        "init":  "const state = { count: 0 };",
        "goal":  "const state = { count: 0 };\nfunction render() {\n  document.getElementById(\"view\").textContent = state.count;\n}\ndocument.getElementById(\"btn\").addEventListener(\"click\", () =\u003e {\n  state.count++;\n  render();\n});",
        "tags":  [
                     "状態管理",
                     "設計"
                 ]
    },
    {
        "id":  100,
        "category":  "上級",
        "title":  "デバウンス（Debounce）処理",
        "explanation":  "連続して発生するイベント（検索入力など）を、最後の入力から一定時間待ってから1回だけ実行する最適化手法です。",
        "syntax":  "clearTimeout(timer);\ntimer = setTimeout(() =\u003e { ... }, 300);",
        "tip":  "APIリクエストの無駄遣いを防ぐ実務必須のテクニックです。",
        "mission":  "id=\"q\" の input イベントで clearTimeout(timer) し、300ms後に id=\"log\" に q.value を表示してください。",
        "html":  "\u003cinput id=\"q\"\u003e\u003cp id=\"log\"\u003e\u003c/p\u003e",
        "init":  "let timer;",
        "goal":  "let timer;\nconst q = document.getElementById(\"q\");\nq.addEventListener(\"input\", () =\u003e {\n  clearTimeout(timer);\n  timer = setTimeout(() =\u003e {\n    document.getElementById(\"log\").textContent = q.value;\n  }, 300);\n});",
        "tags":  [
                     "デバウンス",
                     "最適化"
                 ]
    }
];
