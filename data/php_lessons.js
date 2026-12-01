window.LESSONS_DATA = window.LESSONS_DATA || {};
window.LESSONS_DATA.php = [
    {
        "id":  1,
        "category":  "初級",
        "title":  "はじめてのPHP：echoで文字を出そう",
        "explanation":  "PHPのコードは `\u003c?php` と `?\u003e` の間に書きます。画面に文字を表示するには `echo` を使い、文の終わりには必ずセミコロン `;` をつけます。",
        "syntax":  "\u003c?php\necho \u0027Hello\u0027;\n?\u003e",
        "tip":  "シングルクォート `\u0027...\u0027` で文字を囲みます。セミコロン `;` を忘れるとエラーになるので注意しましょう。",
        "mission":  "`echo` を使って画面に `Hello` と表示してください。",
        "html":  "Hello",
        "init":  "\u003c?php\n// ここにコードを書いてください\n?\u003e",
        "goal":  "\u003c?php\necho \u0027Hello\u0027;\n?\u003e",
        "tags":  [
                     "echo",
                     "基本",
                     "超入門"
                 ]
    },
    {
        "id":  2,
        "category":  "初級",
        "title":  "日本語を表示してみよう",
        "explanation":  "`echo` を使えば、英語だけでなく日本語の文章もそのまま画面に表示できます。",
        "syntax":  "\u003c?php\necho \u0027こんにちは\u0027;\n?\u003e",
        "tip":  "PHPファイルの文字コードはUTF-8を使うのが一般的です。",
        "mission":  "`echo` を使って `こんにちは` と表示してください。",
        "html":  "こんにちは",
        "init":  "\u003c?php\n\n?\u003e",
        "goal":  "\u003c?php\necho \u0027こんにちは\u0027;\n?\u003e",
        "tags":  [
                     "echo",
                     "日本語"
                 ]
    },
    {
        "id":  3,
        "category":  "初級",
        "title":  "複数のechoと改行(\\n)",
        "explanation":  "`echo` を複数回書くと続けて表示されます。改行を入れたいときはダブルクォート `\"...\"` の中に `\\n` を書きます。",
        "syntax":  "\u003c?php\necho \"1行目\\n\";\necho \"2行目\";\n?\u003e",
        "tip":  "シングルクォート `\u0027\\n\u0027` だとそのまま `\\n` という文字が出てしまうため、改行にはダブルクォート `\"\\n\"` を使います。",
        "mission":  "`1行目` と `2行目` を改行して表示してください。",
        "html":  "1行目\n2行目",
        "init":  "\u003c?php\n\n?\u003e",
        "goal":  "\u003c?php\necho \"1行目\\n\";\necho \"2行目\";\n?\u003e",
        "tags":  [
                     "echo",
                     "改行"
                 ]
    },
    {
        "id":  4,
        "category":  "初級",
        "title":  "変数 $name に文字を入れる",
        "explanation":  "データを一時的に保存する箱を「変数」と呼びます。PHPでは変数名の先頭に必ず `$`（ドル記号）をつけます。",
        "syntax":  "$name = \u0027太郎\u0027;\necho $name;",
        "tip":  "`=` は「等しい」ではなく「右の値を左の変数に入れる（代入）」という意味です。",
        "mission":  "変数 `$name` に `\u0027太郎\u0027` を代入し、`echo` で表示してください。",
        "html":  "太郎",
        "init":  "\u003c?php\n\n?\u003e",
        "goal":  "\u003c?php\n$name = \u0027太郎\u0027;\necho $name;\n?\u003e",
        "tags":  [
                     "変数",
                     "代入"
                 ]
    },
    {
        "id":  5,
        "category":  "初級",
        "title":  "変数の値を上書きする",
        "explanation":  "同じ変数に別の値をもう一度代入すると、中身が新しい値に上書きされます。",
        "syntax":  "$city = \u0027東京\u0027;\n$city = \u0027大阪\u0027;\necho $city;",
        "tip":  "プログラムは上から順番に実行されるため、最後に代入した値が残ります。",
        "mission":  "`$city` に `\u0027東京\u0027` を入れたあと、`\u0027大阪\u0027` で上書きして表示してください。",
        "html":  "大阪",
        "init":  "\u003c?php\n$city = \u0027東京\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$city = \u0027東京\u0027;\n$city = \u0027大阪\u0027;\necho $city;\n?\u003e",
        "tags":  [
                     "変数",
                     "上書き"
                 ]
    },
    {
        "id":  6,
        "category":  "初級",
        "title":  "数値の変数と足し算",
        "explanation":  "数字を扱うときはクォートで囲まずそのまま書きます。`+` を使うと足し算ができます。",
        "syntax":  "$a = 10;\n$b = 5;\necho $a + $b;",
        "tip":  "計算結果を別の変数 `$sum = $a + $b;` に入れてから表示することもできます。",
        "mission":  "`$a = 10` と `$b = 5` を足した結果を `echo` で表示してください。",
        "html":  "15",
        "init":  "\u003c?php\n$a = 10;\n$b = 5;\n\n?\u003e",
        "goal":  "\u003c?php\n$a = 10;\n$b = 5;\necho $a + $b;\n?\u003e",
        "tags":  [
                     "数値",
                     "四則演算"
                 ]
    },
    {
        "id":  7,
        "category":  "初級",
        "title":  "引き算・掛け算・割り算",
        "explanation":  "引き算は `-`、掛け算は `*`（アスタリスク）、割り算は `/`（スラッシュ）を使います。",
        "syntax":  "echo 10 - 3;\necho 4 * 5;\necho 20 / 4;",
        "tip":  "数学と同じく、掛け算・割り算は足し算・引き算より先に計算されます。括弧 `()` で順序を変えられます。",
        "mission":  "`100` から `30` を引き、その結果を `2` 倍した値（`(100 - 30) * 2`）を表示してください。",
        "html":  "140",
        "init":  "\u003c?php\n\n?\u003e",
        "goal":  "\u003c?php\necho (100 - 30) * 2;\n?\u003e",
        "tags":  [
                     "四則演算",
                     "計算"
                 ]
    },
    {
        "id":  8,
        "category":  "初級",
        "title":  "割り算の余りを求める（%）",
        "explanation":  "`%` を使うと、割り算の「余り」を求められます。偶数・奇数の判定などでよく使います。",
        "syntax":  "echo 10 % 3; // 1",
        "tip":  "`$num % 2 === 0` なら偶数、そうでなければ奇数と判定できます。",
        "mission":  "`17` を `5` で割った余りを表示してください。",
        "html":  "2",
        "init":  "\u003c?php\n\n?\u003e",
        "goal":  "\u003c?php\necho 17 % 5;\n?\u003e",
        "tags":  [
                     "剰余",
                     "演算子"
                 ]
    },
    {
        "id":  9,
        "category":  "初級",
        "title":  "複合代入演算子（+=, -=）",
        "explanation":  "変数の値に数を足してそのまま上書きしたいときは `$score += 10;` のように書けます。",
        "syntax":  "$score = 50;\n$score += 20;\necho $score;",
        "tip":  "`$score = $score + 20;` と同じ意味です。`-=` や `*=` も使えます。",
        "mission":  "`$hp = 100;` から `30` を引いて（`-=`）、結果を表示してください。",
        "html":  "70",
        "init":  "\u003c?php\n$hp = 100;\n\n?\u003e",
        "goal":  "\u003c?php\n$hp = 100;\n$hp -= 30;\necho $hp;\n?\u003e",
        "tags":  [
                     "複合代入",
                     "変数"
                 ]
    },
    {
        "id":  10,
        "category":  "初級",
        "title":  "文字列の結合（ドット .）",
        "explanation":  "PHPでは、文字列同士や文字列と変数をつなげる（結合する）ときに `.`（ドット）を使います。",
        "syntax":  "$first = \u0027山田\u0027;\n$last = \u0027花子\u0027;\necho $first . $last;",
        "tip":  "JavaScriptの `+` と違い、PHPは `.` で文字列をつなぎます。",
        "mission":  "`$greeting = \u0027おはよう\u0027;` と `\u0027ございます\u0027` を `.` でつなげて表示してください。",
        "html":  "おはようございます",
        "init":  "\u003c?php\n$greeting = \u0027おはよう\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$greeting = \u0027おはよう\u0027;\necho $greeting . \u0027ございます\u0027;\n?\u003e",
        "tags":  [
                     "文字列結合",
                     "ドット"
                 ]
    },
    {
        "id":  11,
        "category":  "初級",
        "title":  "文字列の連結代入（.=）",
        "explanation":  "変数に入っている文字列の後ろに別の文字を追加したいときは `.=` を使います。",
        "syntax":  "$msg = \u0027Hello\u0027;\n$msg .= \u0027 World\u0027;\necho $msg;",
        "tip":  "ループの中で文章を少しずつ組み立てるときに便利です。",
        "mission":  "`$text = \u0027PHP\u0027;` の後ろに `.=` で `\u0027入門\u0027` を追加して表示してください。",
        "html":  "PHP入門",
        "init":  "\u003c?php\n$text = \u0027PHP\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$text = \u0027PHP\u0027;\n$text .= \u0027入門\u0027;\necho $text;\n?\u003e",
        "tags":  [
                     "文字列結合",
                     "複合代入"
                 ]
    },
    {
        "id":  12,
        "category":  "初級",
        "title":  "ダブルクォート内の変数展開",
        "explanation":  "ダブルクォート `\"...\"` の中に `$変数名` を書くと、その変数の中身が自動的に展開されます。",
        "syntax":  "$name = \u0027佐藤\u0027;\necho \"こんにちは、$name\";",
        "tip":  "シングルクォート `\u0027こんにちは、$name\u0027` だと変数展開されず `$name` のまま表示されます。",
        "mission":  "`$name = \u0027鈴木\u0027;` を使い、ダブルクォートの変数展開で `ようこそ、鈴木` と表示してください。",
        "html":  "ようこそ、鈴木",
        "init":  "\u003c?php\n$name = \u0027鈴木\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$name = \u0027鈴木\u0027;\necho \"ようこそ、$name\";\n?\u003e",
        "tags":  [
                     "変数展開",
                     "ダブルクォート"
                 ]
    },
    {
        "id":  13,
        "category":  "初級",
        "title":  "波括弧 {} を使った変数展開",
        "explanation":  "変数のすぐ後ろに日本語や英数字が続くときは、`{$name}さん` のように `{}` で変数名を囲むと境界が明確になります。",
        "syntax":  "$name = \u0027田中\u0027;\necho \"{$name}さん、こんにちは\";",
        "tip":  "`\"$nameさん\"` と書くと、PHPは `$nameさん` という別の変数だと勘違いしてエラーになります。",
        "mission":  "`$item = \u0027りんご\u0027;` を使い、`{$item}を3個買いました` と表示してください。",
        "html":  "りんごを3個買いました",
        "init":  "\u003c?php\n$item = \u0027りんご\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$item = \u0027りんご\u0027;\necho \"{$item}を3個買いました\";\n?\u003e",
        "tags":  [
                     "変数展開",
                     "波括弧"
                 ]
    },
    {
        "id":  14,
        "category":  "初級",
        "title":  "シングルクォートとダブルクォートの違い",
        "explanation":  "シングルクォートは文字をそのまま扱い、ダブルクォートは変数展開や `\\n` などの特殊文字を解釈します。",
        "syntax":  "echo \u0027価格: $price\u0027; // そのまま\necho \"価格: $price\"; // 展開される",
        "tip":  "変数展開や改行が不要なときはシングルクォートを使うのがシンプルです。",
        "mission":  "`$lang = \u0027PHP\u0027;` を使い、ダブルクォートで `学習中: PHP` と表示してください。",
        "html":  "学習中: PHP",
        "init":  "\u003c?php\n$lang = \u0027PHP\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$lang = \u0027PHP\u0027;\necho \"学習中: $lang\";\n?\u003e",
        "tags":  [
                     "クォート",
                     "文字列"
                 ]
    },
    {
        "id":  15,
        "category":  "初級",
        "title":  "定数 const で変わらない値を定義する",
        "explanation":  "消費税率など、途中で書き換えてほしくない値には `const` で「定数」を作ります。定数名には `$` をつけません。",
        "syntax":  "const TAX_RATE = 0.1;\necho TAX_RATE;",
        "tip":  "定数名はすべて大文字とアンダースコアで書くのが慣例です。",
        "mission":  "定数 `SITE_NAME` に `\u0027MyBlog\u0027` を定義し、`echo` で表示してください。",
        "html":  "MyBlog",
        "init":  "\u003c?php\n\n?\u003e",
        "goal":  "\u003c?php\nconst SITE_NAME = \u0027MyBlog\u0027;\necho SITE_NAME;\n?\u003e",
        "tags":  [
                     "定数",
                     "const"
                 ]
    },
    {
        "id":  16,
        "category":  "初級",
        "title":  "if文の基本（条件分岐）",
        "explanation":  "`if (条件)` を使うと、条件が正しい（true）ときだけ `{ ... }` の中の処理を実行できます。",
        "syntax":  "$age = 20;\nif ($age \u003e= 18) {\n    echo \u0027成人です\u0027;\n}",
        "tip":  "条件式の後ろにセミコロン `;` をつけないように注意しましょう。",
        "mission":  "`$score = 85;` が `80` 以上のとき `合格` と表示する `if` 文を書いてください。",
        "html":  "合格",
        "init":  "\u003c?php\n$score = 85;\n\n?\u003e",
        "goal":  "\u003c?php\n$score = 85;\nif ($score \u003e= 80) {\n    echo \u0027合格\u0027;\n}\n?\u003e",
        "tags":  [
                     "if",
                     "条件分岐"
                 ]
    },
    {
        "id":  17,
        "category":  "初級",
        "title":  "if 〜 else（そうでないとき）",
        "explanation":  "`else` をつなげると、条件を満たさなかった場合の処理も書けます。",
        "syntax":  "if ($score \u003e= 60) {\n    echo \u0027合格\u0027;\n} else {\n    echo \u0027不合格\u0027;\n}",
        "tip":  "どちらか一方のブロックだけが必ず実行されます。",
        "mission":  "`$temp = 15;` が `20` 以上なら `暖かい`、そうでなければ `肌寒い` と表示してください。",
        "html":  "肌寒い",
        "init":  "\u003c?php\n$temp = 15;\n\n?\u003e",
        "goal":  "\u003c?php\n$temp = 15;\nif ($temp \u003e= 20) {\n    echo \u0027暖かい\u0027;\n} else {\n    echo \u0027肌寒い\u0027;\n}\n?\u003e",
        "tags":  [
                     "if",
                     "else"
                 ]
    },
    {
        "id":  18,
        "category":  "初級",
        "title":  "if 〜 elseif 〜 else（3つ以上の分岐）",
        "explanation":  "条件をいくつも分けたいときは `elseif` を使います。上から順にチェックされ、最初に当てはまったものが実行されます。",
        "syntax":  "if ($score \u003e= 80) {\n    echo \u0027A\u0027;\n} elseif ($score \u003e= 60) {\n    echo \u0027B\u0027;\n} else {\n    echo \u0027C\u0027;\n}",
        "tip":  "順番が大事です。厳しい条件（大きい数値など）を上に書くのがコツです。",
        "mission":  "`$rank = 2;` が `1` なら `金`、`2` なら `銀`、それ以外なら `銅` と表示してください。",
        "html":  "銀",
        "init":  "\u003c?php\n$rank = 2;\n\n?\u003e",
        "goal":  "\u003c?php\n$rank = 2;\nif ($rank === 1) {\n    echo \u0027金\u0027;\n} elseif ($rank === 2) {\n    echo \u0027銀\u0027;\n} else {\n    echo \u0027銅\u0027;\n}\n?\u003e",
        "tags":  [
                     "if",
                     "elseif"
                 ]
    },
    {
        "id":  19,
        "category":  "初級",
        "title":  "比較演算子（=== と !==）",
        "explanation":  "「等しい」は `===`、「等しくない」は `!==` を使います。型も含めて厳密に比較できます。",
        "syntax":  "if ($role === \u0027admin\u0027) {\n    echo \u0027管理者\u0027;\n}",
        "tip":  "`==` ではなく `===` を使うと、予期せぬ型の自動変換によるバグを防げます。",
        "mission":  "`$status = \u0027ok\u0027;` が `\u0027ok\u0027` と等しいとき `成功` と表示してください。",
        "html":  "成功",
        "init":  "\u003c?php\n$status = \u0027ok\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$status = \u0027ok\u0027;\nif ($status === \u0027ok\u0027) {\n    echo \u0027成功\u0027;\n}\n?\u003e",
        "tags":  [
                     "比較演算子",
                     "==="
                 ]
    },
    {
        "id":  20,
        "category":  "初級",
        "title":  "大小の比較（\u003e, \u003c, \u003e=, \u003c=）",
        "explanation":  "数値の大小を比べるには `\u003e`（より大きい）、`\u003c`（より小さい）、`\u003e=`（以上）、`\u003c=`（以下）を使います。",
        "syntax":  "if ($age \u003c 12) {\n    echo \u0027子供料金\u0027;\n}",
        "tip":  "`\u003e=` はその数自身を含みますが、`\u003e` は含みません。",
        "mission":  "`$stock = 0;` が `0` 以下のとき `在庫切れ` と表示してください。",
        "html":  "在庫切れ",
        "init":  "\u003c?php\n$stock = 0;\n\n?\u003e",
        "goal":  "\u003c?php\n$stock = 0;\nif ($stock \u003c= 0) {\n    echo \u0027在庫切れ\u0027;\n}\n?\u003e",
        "tags":  [
                     "比較演算子",
                     "数値"
                 ]
    },
    {
        "id":  21,
        "category":  "初級",
        "title":  "論理演算子 \u0026\u0026（かつ）",
        "explanation":  "「AかつB」のように2つの条件を両方とも満たすか調べたいときは `\u0026\u0026` を使います。",
        "syntax":  "if ($age \u003e= 18 \u0026\u0026 $hasTicket) {\n    echo \u0027入場可能\u0027;\n}",
        "tip":  "左右の条件がどちらも `true` のときだけ全体が `true` になります。",
        "mission":  "`$age = 25;` が `20` 以上 **かつ** `$isMember = true;` のとき `割引対象` と表示してください。",
        "html":  "割引対象",
        "init":  "\u003c?php\n$age = 25;\n$isMember = true;\n\n?\u003e",
        "goal":  "\u003c?php\n$age = 25;\n$isMember = true;\nif ($age \u003e= 20 \u0026\u0026 $isMember) {\n    echo \u0027割引対象\u0027;\n}\n?\u003e",
        "tags":  [
                     "論理演算子",
                     "\u0026\u0026"
                 ]
    },
    {
        "id":  22,
        "category":  "初級",
        "title":  "論理演算子 ||（または）と !（否定）",
        "explanation":  "`||` は「どちらか一方でも満たせばOK」、`!` は「〜ではない（真偽を反転）」を表します。",
        "syntax":  "if ($isAdmin || $isEditor) {\n    echo \u0027編集できます\u0027;\n}",
        "tip":  "`!$isLoggedIn` は「ログインしていない」という意味になります。",
        "mission":  "`$day = \u0027日\u0027;` が `\u0027土\u0027` または `\u0027日\u0027` のとき `休日` と表示してください。",
        "html":  "休日",
        "init":  "\u003c?php\n$day = \u0027日\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$day = \u0027日\u0027;\nif ($day === \u0027土\u0027 || $day === \u0027日\u0027) {\n    echo \u0027休日\u0027;\n}\n?\u003e",
        "tags":  [
                     "論理演算子",
                     "||"
                 ]
    },
    {
        "id":  23,
        "category":  "初級",
        "title":  "match式でスマートに分岐する",
        "explanation":  "PHP 8の `match` 式を使うと、値に応じた分岐を短く安全に書けます。",
        "syntax":  "$label = match ($code) {\n    200 =\u003e \u0027OK\u0027,\n    404 =\u003e \u0027Not Found\u0027,\n    default =\u003e \u0027Unknown\u0027,\n};\necho $label;",
        "tip":  "`match` は厳密比較 `===` を行い、`break` を書く必要もありません。",
        "mission":  "`$code = 200;` を `match` で判定し、`200` なら `\u0027成功\u0027`、それ以外は `\u0027エラー\u0027` を変数に入れて表示してください。",
        "html":  "成功",
        "init":  "\u003c?php\n$code = 200;\n\n?\u003e",
        "goal":  "\u003c?php\n$code = 200;\n$msg = match ($code) {\n    200 =\u003e \u0027成功\u0027,\n    default =\u003e \u0027エラー\u0027,\n};\necho $msg;\n?\u003e",
        "tags":  [
                     "match",
                     "条件分岐"
                 ]
    },
    {
        "id":  24,
        "category":  "初級",
        "title":  "配列の基本（複数の値をまとめる）",
        "explanation":  "複数のデータを1つの変数にまとめて入れられるのが「配列」です。`[ ]` で囲み、先頭から `0, 1, 2...` の番号（インデックス）で取り出します。",
        "syntax":  "$fruits = [\u0027りんご\u0027, \u0027バナナ\u0027, \u0027みかん\u0027];\necho $fruits[0]; // りんご",
        "tip":  "プログラミングでは番号は `1` ではなく `0` から始まります。",
        "mission":  "`$colors = [\u0027赤\u0027, \u0027青\u0027, \u0027黄\u0027];` の2番目（インデックス `1`）の `\u0027青\u0027` を表示してください。",
        "html":  "青",
        "init":  "\u003c?php\n$colors = [\u0027赤\u0027, \u0027青\u0027, \u0027黄\u0027];\n\n?\u003e",
        "goal":  "\u003c?php\n$colors = [\u0027赤\u0027, \u0027青\u0027, \u0027黄\u0027];\necho $colors[1];\n?\u003e",
        "tags":  [
                     "配列",
                     "インデックス"
                 ]
    },
    {
        "id":  25,
        "category":  "初級",
        "title":  "配列への要素追加と上書き",
        "explanation":  "`$arr[] = 値;` と書くと配列の末尾に新しい要素を追加できます。`$arr[0] = 値;` で特定の位置を上書きできます。",
        "syntax":  "$list = [\u0027A\u0027, \u0027B\u0027];\n$list[] = \u0027C\u0027;\necho $list[2];",
        "tip":  "空の配列 `$list = [];` を作ってから少しずつ追加していく使い方もよくします。",
        "mission":  "`$nums = [10, 20];` の末尾に `30` を追加し、`echo $nums[2];` で表示してください。",
        "html":  "30",
        "init":  "\u003c?php\n$nums = [10, 20];\n\n?\u003e",
        "goal":  "\u003c?php\n$nums = [10, 20];\n$nums[] = 30;\necho $nums[2];\n?\u003e",
        "tags":  [
                     "配列",
                     "追加"
                 ]
    },
    {
        "id":  26,
        "category":  "初級",
        "title":  "foreachループで配列を順番に処理する",
        "explanation":  "`foreach ($配列 as $要素)` を使うと、配列の中身を先頭から1つずつ取り出して繰り返し処理できます。",
        "syntax":  "$items = [\u0027ペン\u0027, \u0027ノート\u0027];\nforeach ($items as $item) {\n    echo $item . \"\\n\";\n}",
        "tip":  "配列の要素数がいくつあっても自動で最後まで繰り返してくれます。",
        "mission":  "`$animals = [\u0027犬\u0027, \u0027猫\u0027, \u0027鳥\u0027];` を `foreach` で1行ずつ表示してください。",
        "html":  "犬\n猫\n鳥",
        "init":  "\u003c?php\n$animals = [\u0027犬\u0027, \u0027猫\u0027, \u0027鳥\u0027];\n\n?\u003e",
        "goal":  "\u003c?php\n$animals = [\u0027犬\u0027, \u0027猫\u0027, \u0027鳥\u0027];\nforeach ($animals as $animal) {\n    echo $animal . \"\\n\";\n}\n?\u003e",
        "tags":  [
                     "foreach",
                     "ループ"
                 ]
    },
    {
        "id":  27,
        "category":  "初級",
        "title":  "foreachでキーと値を同時に取り出す",
        "explanation":  "`foreach ($配列 as $key =\u003e $value)` と書くと、番号（またはキー）と値の両方を受け取れます。",
        "syntax":  "foreach ($items as $i =\u003e $val) {\n    echo \"$i: $val\\n\";\n}",
        "tip":  "番号付きリストを作りたいときに便利です。",
        "mission":  "`$items = [\u0027A\u0027, \u0027B\u0027];` を `foreach ($items as $i =\u003e $v)` で `0:A` `1:B` のように改行区切りで表示してください。",
        "html":  "0:A\n1:B",
        "init":  "\u003c?php\n$items = [\u0027A\u0027, \u0027B\u0027];\n\n?\u003e",
        "goal":  "\u003c?php\n$items = [\u0027A\u0027, \u0027B\u0027];\nforeach ($items as $i =\u003e $v) {\n    echo \"{$i}:{$v}\\n\";\n}\n?\u003e",
        "tags":  [
                     "foreach",
                     "キー"
                 ]
    },
    {
        "id":  28,
        "category":  "初級",
        "title":  "forループ（決まった回数繰り返す）",
        "explanation":  "`for ($i = 1; $i \u003c= 3; $i++)` のように書くと、カウンタ変数 `$i` を増やしながら決まった回数だけ繰り返せます。",
        "syntax":  "for ($i = 1; $i \u003c= 3; $i++) {\n    echo $i;\n}",
        "tip":  "`$i++` は「`$i` に1を足す」という意味です。",
        "mission":  "`for` 文を使って `1` から `3` までを連続で（`123`）表示してください。",
        "html":  "123",
        "init":  "\u003c?php\n\n?\u003e",
        "goal":  "\u003c?php\nfor ($i = 1; $i \u003c= 3; $i++) {\n    echo $i;\n}\n?\u003e",
        "tags":  [
                     "for",
                     "ループ"
                 ]
    },
    {
        "id":  29,
        "category":  "初級",
        "title":  "関数の基本（処理をまとめる）",
        "explanation":  "よく使う処理を `function 関数名() { ... }` としてまとめておくと、何度でも呼び出して再利用できます。",
        "syntax":  "function sayHello() {\n    echo \u0027Hello!\u0027;\n}\nsayHello();",
        "tip":  "関数を定義しただけでは実行されません。`sayHello();` のように呼び出して初めて動きます。",
        "mission":  "`greet` という関数を定義して中で `こんにちは` と出力し、その関数を呼び出してください。",
        "html":  "こんにちは",
        "init":  "\u003c?php\n\n?\u003e",
        "goal":  "\u003c?php\nfunction greet() {\n    echo \u0027こんにちは\u0027;\n}\ngreet();\n?\u003e",
        "tags":  [
                     "関数",
                     "function"
                 ]
    },
    {
        "id":  30,
        "category":  "初級",
        "title":  "引数と戻り値（return）のある関数",
        "explanation":  "関数に値を渡すのを「引数」、計算結果を呼び出し元に返すのを「戻り値（`return`）」と言います。",
        "syntax":  "function add($a, $b) {\n    return $a + $b;\n}\necho add(3, 4);",
        "tip":  "`return` が実行されると関数はその時点で終了し、値が返されます。",
        "mission":  "数値を受け取って2倍にして返す関数 `doubleNum($n)` を作り、`doubleNum(5)` の結果を表示してください。",
        "html":  "10",
        "init":  "\u003c?php\n\n?\u003e",
        "goal":  "\u003c?php\nfunction doubleNum($n) {\n    return $n * 2;\n}\necho doubleNum(5);\n?\u003e",
        "tags":  [
                     "関数",
                     "引数",
                     "return"
                 ]
    },
    {
        "id":  31,
        "category":  "初級",
        "title":  "連想配列の基本（キーと値）",
        "explanation":  "番号ではなく `\u0027name\u0027` や `\u0027age\u0027` のような名前（キー）でデータを管理できる配列を「連想配列」と言います。",
        "syntax":  "$user = [\n    \u0027name\u0027 =\u003e \u0027太郎\u0027,\n    \u0027age\u0027 =\u003e 25,\n];\necho $user[\u0027name\u0027];",
        "tip":  "`=\u003e`（太い矢印）でキーと値を結びつけます。",
        "mission":  "`$book = [\u0027title\u0027 =\u003e \u0027PHP入門\u0027, \u0027price\u0027 =\u003e 2000];` から `title` を取り出して表示してください。",
        "html":  "PHP入門",
        "init":  "\u003c?php\n$book = [\u0027title\u0027 =\u003e \u0027PHP入門\u0027, \u0027price\u0027 =\u003e 2000];\n\n?\u003e",
        "goal":  "\u003c?php\n$book = [\u0027title\u0027 =\u003e \u0027PHP入門\u0027, \u0027price\u0027 =\u003e 2000];\necho $book[\u0027title\u0027];\n?\u003e",
        "tags":  [
                     "連想配列",
                     "配列"
                 ]
    },
    {
        "id":  32,
        "category":  "初級",
        "title":  "連想配列の値を更新・追加する",
        "explanation":  "連想配列も `$user[\u0027age\u0027] = 26;` のようにキーを指定して値を更新したり、新しいキーを追加したりできます。",
        "syntax":  "$user[\u0027role\u0027] = \u0027admin\u0027;",
        "tip":  "存在しないキーに代入すると、新しい項目として追加されます。",
        "mission":  "`$user = [\u0027name\u0027 =\u003e \u0027花子\u0027];` に `\u0027city\u0027 =\u003e \u0027東京\u0027` を追加し、`echo $user[\u0027city\u0027];` で表示してください。",
        "html":  "東京",
        "init":  "\u003c?php\n$user = [\u0027name\u0027 =\u003e \u0027花子\u0027];\n\n?\u003e",
        "goal":  "\u003c?php\n$user = [\u0027name\u0027 =\u003e \u0027花子\u0027];\n$user[\u0027city\u0027] = \u0027東京\u0027;\necho $user[\u0027city\u0027];\n?\u003e",
        "tags":  [
                     "連想配列",
                     "更新"
                 ]
    },
    {
        "id":  33,
        "category":  "初級",
        "title":  "多次元配列（配列の中に連想配列）",
        "explanation":  "ユーザー一覧のように、同じ構造の連想配列を配列の中に複数入れる形を「多次元配列」と呼びます。",
        "syntax":  "$users = [\n    [\u0027name\u0027 =\u003e \u0027太郎\u0027],\n    [\u0027name\u0027 =\u003e \u0027花子\u0027],\n];\necho $users[1][\u0027name\u0027];",
        "tip":  "データベースから取得した一覧データは、この多次元配列の形で返ってくることがほとんどです。",
        "mission":  "`$items = [[\u0027name\u0027 =\u003e \u0027ペン\u0027, \u0027price\u0027 =\u003e 100], [\u0027name\u0027 =\u003e \u0027ノート\u0027, \u0027price\u0027 =\u003e 200]];` から `ノート` を表示してください。",
        "html":  "ノート",
        "init":  "\u003c?php\n$items = [\n    [\u0027name\u0027 =\u003e \u0027ペン\u0027, \u0027price\u0027 =\u003e 100],\n    [\u0027name\u0027 =\u003e \u0027ノート\u0027, \u0027price\u0027 =\u003e 200],\n];\n\n?\u003e",
        "goal":  "\u003c?php\n$items = [\n    [\u0027name\u0027 =\u003e \u0027ペン\u0027, \u0027price\u0027 =\u003e 100],\n    [\u0027name\u0027 =\u003e \u0027ノート\u0027, \u0027price\u0027 =\u003e 200],\n];\necho $items[1][\u0027name\u0027];\n?\u003e",
        "tags":  [
                     "多次元配列",
                     "連想配列"
                 ]
    },
    {
        "id":  34,
        "category":  "初級",
        "title":  "count()で配列の要素数を数える",
        "explanation":  "`count($配列)` を使うと、配列の中にいくつ要素が入っているかを取得できます。",
        "syntax":  "$list = [\u0027A\u0027, \u0027B\u0027, \u0027C\u0027];\necho count($list); // 3",
        "tip":  "データが0件かどうかを調べるときにもよく使います。",
        "mission":  "`$tags = [\u0027PHP\u0027, \u0027HTML\u0027, \u0027CSS\u0027, \u0027JS\u0027];` の要素数を `count()` で表示してください。",
        "html":  "4",
        "init":  "\u003c?php\n$tags = [\u0027PHP\u0027, \u0027HTML\u0027, \u0027CSS\u0027, \u0027JS\u0027];\n\n?\u003e",
        "goal":  "\u003c?php\n$tags = [\u0027PHP\u0027, \u0027HTML\u0027, \u0027CSS\u0027, \u0027JS\u0027];\necho count($tags);\n?\u003e",
        "tags":  [
                     "count",
                     "配列関数"
                 ]
    },
    {
        "id":  35,
        "category":  "初級",
        "title":  "in_array()で配列に値が含まれるか調べる",
        "explanation":  "`in_array(探す値, 配列, true)` を使うと、配列の中に特定の値があるか（true/false）を調べられます。",
        "syntax":  "if (in_array(\u0027admin\u0027, $roles, true)) {\n    echo \u0027権限あり\u0027;\n}",
        "tip":  "第3引数に `true` を渡すと型も厳密にチェックしてくれるので安全です。",
        "mission":  "`$exts = [\u0027jpg\u0027, \u0027png\u0027, \u0027gif\u0027];` に `\u0027png\u0027` が含まれていれば `許可` と表示してください。",
        "html":  "許可",
        "init":  "\u003c?php\n$exts = [\u0027jpg\u0027, \u0027png\u0027, \u0027gif\u0027];\n\n?\u003e",
        "goal":  "\u003c?php\n$exts = [\u0027jpg\u0027, \u0027png\u0027, \u0027gif\u0027];\nif (in_array(\u0027png\u0027, $exts, true)) {\n    echo \u0027許可\u0027;\n}\n?\u003e",
        "tags":  [
                     "in_array",
                     "配列関数"
                 ]
    },
    {
        "id":  36,
        "category":  "初級",
        "title":  "array_merge()で配列を結合する",
        "explanation":  "`array_merge($配列1, $配列2)` を使うと、2つの配列を1つに合体させることができます。",
        "syntax":  "$all = array_merge($a, $b);",
        "tip":  "連想配列で同じキーがある場合は、後ろの配列の値で上書きされます。",
        "mission":  "`$a = [1, 2];` と `$b = [3, 4];` を結合し、`count()` で合計要素数を表示してください。",
        "html":  "4",
        "init":  "\u003c?php\n$a = [1, 2];\n$b = [3, 4];\n\n?\u003e",
        "goal":  "\u003c?php\n$a = [1, 2];\n$b = [3, 4];\n$all = array_merge($a, $b);\necho count($all);\n?\u003e",
        "tags":  [
                     "array_merge",
                     "配列関数"
                 ]
    },
    {
        "id":  37,
        "category":  "初級",
        "title":  "implode()で配列を1つの文字列につなぐ",
        "explanation":  "`implode(\u0027区切り文字\u0027, $配列)` を使うと、配列の要素を指定した文字でつなげて1つの文字列にできます。",
        "syntax":  "$tags = [\u0027PHP\u0027, \u0027Web\u0027];\necho implode(\u0027, \u0027, $tags);",
        "tip":  "CSVの1行を作ったり、タグをカンマ区切りで表示したいときに便利です。",
        "mission":  "`$words = [\u00272026\u0027, \u002704\u0027, \u002701\u0027];` を `implode` でハイフン `-` でつないで表示してください。",
        "html":  "2026-04-01",
        "init":  "\u003c?php\n$words = [\u00272026\u0027, \u002704\u0027, \u002701\u0027];\n\n?\u003e",
        "goal":  "\u003c?php\n$words = [\u00272026\u0027, \u002704\u0027, \u002701\u0027];\necho implode(\u0027-\u0027, $words);\n?\u003e",
        "tags":  [
                     "implode",
                     "文字列"
                 ]
    },
    {
        "id":  38,
        "category":  "初級",
        "title":  "explode()で文字列を配列に分割する",
        "explanation":  "`explode(\u0027区切り文字\u0027, $文字列)` は `implode` の逆で、文字列を指定した文字で分割して配列にします。",
        "syntax":  "$arr = explode(\u0027,\u0027, \u0027A,B,C\u0027);\necho $arr[1]; // B",
        "tip":  "カンマ区切りのデータやURLのパスを分解するときによく使います。",
        "mission":  "`$csv = \u0027りんご,みかん,ぶどう\u0027;` を `,` で分割し、2番目の要素（`みかん`）を表示してください。",
        "html":  "みかん",
        "init":  "\u003c?php\n$csv = \u0027りんご,みかん,ぶどう\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$csv = \u0027りんご,みかん,ぶどう\u0027;\n$fruits = explode(\u0027,\u0027, $csv);\necho $fruits[1];\n?\u003e",
        "tags":  [
                     "explode",
                     "配列"
                 ]
    },
    {
        "id":  39,
        "category":  "初級",
        "title":  "mb_strlen()で日本語の文字数を数える",
        "explanation":  "`strlen()` はバイト数を数えるため日本語では大きくなります。日本語の文字数を正確に数えるには `mb_strlen()` を使います。",
        "syntax":  "echo mb_strlen(\u0027こんにちは\u0027); // 5",
        "tip":  "フォームの文字数制限チェックでは必ず `mb_strlen()` を使いましょう。",
        "mission":  "`$text = \u0027あいうえお\u0027;` の文字数を `mb_strlen()` で表示してください。",
        "html":  "5",
        "init":  "\u003c?php\n$text = \u0027あいうえお\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$text = \u0027あいうえお\u0027;\necho mb_strlen($text);\n?\u003e",
        "tags":  [
                     "mb_strlen",
                     "文字列関数"
                 ]
    },
    {
        "id":  40,
        "category":  "初級",
        "title":  "trim()で前後の空白を取り除く",
        "explanation":  "`trim($文字列)` を使うと、文字列の先頭と末尾にある余分なスペースや改行を取り除けます。",
        "syntax":  "$input = trim(\u0027  hello  \u0027);\necho $input; // \u0027hello\u0027",
        "tip":  "ユーザーがフォームに入力した前後のうっかりスペースを消すのに必須です。",
        "mission":  "`$name = \u0027  佐藤  \u0027;` の前後の空白を `trim()` で消して表示してください。",
        "html":  "佐藤",
        "init":  "\u003c?php\n$name = \u0027  佐藤  \u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$name = \u0027  佐藤  \u0027;\necho trim($name);\n?\u003e",
        "tags":  [
                     "trim",
                     "サニタイズ"
                 ]
    },
    {
        "id":  41,
        "category":  "初級",
        "title":  "str_replace()で文字列を置換する",
        "explanation":  "`str_replace(\u0027探す文字\u0027, \u0027置換後の文字\u0027, $元の文字列)` で、文字列の一部を別の文字に置き換えられます。",
        "syntax":  "echo str_replace(\u0027Java\u0027, \u0027PHP\u0027, \u0027Java入門\u0027);",
        "tip":  "テンプレートのプレースホルダーを書き換えるときにも使えます。",
        "mission":  "`$msg = \u0027こんにちは、{name}さん\u0027;` の `{name}` を `\u0027田中\u0027` に置換して表示してください。",
        "html":  "こんにちは、田中さん",
        "init":  "\u003c?php\n$msg = \u0027こんにちは、{name}さん\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$msg = \u0027こんにちは、{name}さん\u0027;\necho str_replace(\u0027{name}\u0027, \u0027田中\u0027, $msg);\n?\u003e",
        "tags":  [
                     "str_replace",
                     "文字列関数"
                 ]
    },
    {
        "id":  42,
        "category":  "初級",
        "title":  "str_contains()で文字列が含まれるか調べる",
        "explanation":  "PHP 8の `str_contains($全体, $探す文字)` を使うと、特定の文字が含まれているかを `true`/`false` で判定できます。",
        "syntax":  "if (str_contains($email, \u0027@\u0027)) {\n    echo \u0027OK\u0027;\n}",
        "tip":  "先頭一致は `str_starts_with()`、末尾一致は `str_ends_with()` が使えます。",
        "mission":  "`$url = \u0027https://example.com\u0027;` に `\u0027https://\u0027` が含まれていれば `安全` と表示してください。",
        "html":  "安全",
        "init":  "\u003c?php\n$url = \u0027https://example.com\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$url = \u0027https://example.com\u0027;\nif (str_contains($url, \u0027https://\u0027)) {\n    echo \u0027安全\u0027;\n}\n?\u003e",
        "tags":  [
                     "str_contains",
                     "文字列関数"
                 ]
    },
    {
        "id":  43,
        "category":  "初級",
        "title":  "strtolower()とstrtoupper()で大文字・小文字変換",
        "explanation":  "`strtolower()` はすべて小文字に、`strtoupper()` はすべて大文字に変換します。",
        "syntax":  "echo strtolower(\u0027PHP\u0027); // php",
        "tip":  "メールアドレスやユーザーIDを小文字に統一して比較したいときに便利です。",
        "mission":  "`$code = \u0027abc\u0027;` を `strtoupper()` で大文字にして表示してください。",
        "html":  "ABC",
        "init":  "\u003c?php\n$code = \u0027abc\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$code = \u0027abc\u0027;\necho strtoupper($code);\n?\u003e",
        "tags":  [
                     "strtolower",
                     "strtoupper"
                 ]
    },
    {
        "id":  44,
        "category":  "初級",
        "title":  "isset()とempty()で存在・空チェック",
        "explanation":  "`isset($x)` は「変数が存在してnullではないか」、`empty($x)` は「空（`\u0027\u0027`, `0`, `null`, `[]` など）かどうか」を調べます。",
        "syntax":  "if (isset($user[\u0027name\u0027])) {\n    echo $user[\u0027name\u0027];\n}",
        "tip":  "`empty(\u00270\u0027)` も `true` になるため、`\u00270\u0027` を有効な値として扱いたいときは `=== \u0027\u0027` で比較します。",
        "mission":  "`$data = [\u0027title\u0027 =\u003e \u0027お知らせ\u0027];` に `\u0027title\u0027` が `isset` されていればその値を表示してください。",
        "html":  "お知らせ",
        "init":  "\u003c?php\n$data = [\u0027title\u0027 =\u003e \u0027お知らせ\u0027];\n\n?\u003e",
        "goal":  "\u003c?php\n$data = [\u0027title\u0027 =\u003e \u0027お知らせ\u0027];\nif (isset($data[\u0027title\u0027])) {\n    echo $data[\u0027title\u0027];\n}\n?\u003e",
        "tags":  [
                     "isset",
                     "empty"
                 ]
    },
    {
        "id":  45,
        "category":  "初級",
        "title":  "Null合体演算子 ?? でデフォルト値を設定する",
        "explanation":  "`$a ?? \u0027デフォルト\u0027` と書くと、`$a` が存在しないか `null` のときに右側の値が使われます。",
        "syntax":  "$page = $_GET[\u0027page\u0027] ?? 1;",
        "tip":  "`isset($_GET[\u0027page\u0027]) ? $_GET[\u0027page\u0027] : 1` を短く書けるとても便利な演算子です。",
        "mission":  "`$config = [];` から `$config[\u0027theme\u0027] ?? \u0027light\u0027` を取り出して表示してください。",
        "html":  "light",
        "init":  "\u003c?php\n$config = [];\n\n?\u003e",
        "goal":  "\u003c?php\n$config = [];\n$theme = $config[\u0027theme\u0027] ?? \u0027light\u0027;\necho $theme;\n?\u003e",
        "tags":  [
                     "Null合体演算子",
                     "??"
                 ]
    },
    {
        "id":  46,
        "category":  "初級",
        "title":  "三項演算子 ? : で1行の条件分岐",
        "explanation":  "`条件 ? 真のときの値 : 偽のときの値` と書くと、簡単な `if/else` を1行で表現できます。",
        "syntax":  "$label = ($age \u003e= 18) ? \u0027大人\u0027 : \u0027子供\u0027;",
        "tip":  "複雑な条件には向かないので、シンプルな2択にだけ使いましょう。",
        "mission":  "`$isOpen = true;` を三項演算子で判定し、`true` なら `\u0027営業中\u0027`、そうでなければ `\u0027準備中\u0027` を表示してください。",
        "html":  "営業中",
        "init":  "\u003c?php\n$isOpen = true;\n\n?\u003e",
        "goal":  "\u003c?php\n$isOpen = true;\necho $isOpen ? \u0027営業中\u0027 : \u0027準備中\u0027;\n?\u003e",
        "tags":  [
                     "三項演算子",
                     "条件分岐"
                 ]
    },
    {
        "id":  47,
        "category":  "初級",
        "title":  "$_GETでURLパラメータを受け取る",
        "explanation":  "URLの末尾につく `?keyword=php` のような値は、スーパーグローバル変数 `$_GET` に連想配列として入ります。",
        "syntax":  "$kw = $_GET[\u0027keyword\u0027] ?? \u0027\u0027;\necho $kw;",
        "tip":  "パラメータが渡されないこともあるため、必ず `?? \u0027\u0027` でデフォルト値を用意しましょう。",
        "mission":  "`$_GET = [\u0027q\u0027 =\u003e \u0027検索ワード\u0027];` から `\u0027q\u0027` を安全に取り出して表示してください。",
        "html":  "検索ワード",
        "init":  "\u003c?php\n$_GET = [\u0027q\u0027 =\u003e \u0027検索ワード\u0027];\n\n?\u003e",
        "goal":  "\u003c?php\n$_GET = [\u0027q\u0027 =\u003e \u0027検索ワード\u0027];\n$q = $_GET[\u0027q\u0027] ?? \u0027\u0027;\necho $q;\n?\u003e",
        "tags":  [
                     "$_GET",
                     "フォーム"
                 ]
    },
    {
        "id":  48,
        "category":  "初級",
        "title":  "$_POSTでフォーム送信値を受け取る",
        "explanation":  "お問い合わせフォームなどで送信されたデータは `$_POST` に連想配列として入ります。",
        "syntax":  "$email = $_POST[\u0027email\u0027] ?? \u0027\u0027;",
        "tip":  "パスワードや長い文章を送るときはURLに出ない `POST` 送信を使います。",
        "mission":  "`$_POST = [\u0027username\u0027 =\u003e \u0027yamada\u0027];` から `\u0027username\u0027` を取り出して表示してください。",
        "html":  "yamada",
        "init":  "\u003c?php\n$_POST = [\u0027username\u0027 =\u003e \u0027yamada\u0027];\n\n?\u003e",
        "goal":  "\u003c?php\n$_POST = [\u0027username\u0027 =\u003e \u0027yamada\u0027];\n$username = $_POST[\u0027username\u0027] ?? \u0027\u0027;\necho $username;\n?\u003e",
        "tags":  [
                     "$_POST",
                     "フォーム"
                 ]
    },
    {
        "id":  49,
        "category":  "初級",
        "title":  "htmlspecialchars()でXSS対策（サニタイズ）",
        "explanation":  "ユーザーが入力した文字をそのままHTMLに出力すると、悪意ある `\u003cscript\u003e` が動く危険（XSS）があります。`htmlspecialchars()` で無害化します。",
        "syntax":  "echo htmlspecialchars($input, ENT_QUOTES, \u0027UTF-8\u0027);",
        "tip":  "`\u003c` が `\u0026lt;` に変換されるため、タグとして実行されなくなります。",
        "mission":  "`$input = \u0027\u003cscript\u003ealert(1)\u003c/script\u003e\u0027;` を `htmlspecialchars($input, ENT_QUOTES, \u0027UTF-8\u0027)` で無害化して表示してください。",
        "html":  "\u0026lt;script\u0026gt;alert(1)\u0026lt;/script\u0026gt;",
        "init":  "\u003c?php\n$input = \u0027\u003cscript\u003ealert(1)\u003c/script\u003e\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$input = \u0027\u003cscript\u003ealert(1)\u003c/script\u003e\u0027;\necho htmlspecialchars($input, ENT_QUOTES, \u0027UTF-8\u0027);\n?\u003e",
        "tags":  [
                     "htmlspecialchars",
                     "XSS",
                     "セキュリティ"
                 ]
    },
    {
        "id":  50,
        "category":  "初級",
        "title":  "必須入力チェック（空文字のバリデーション）",
        "explanation":  "フォームの必須項目が空のまま送信されていないか、`trim()` した結果が `\u0027\u0027` かどうかでチェックします。",
        "syntax":  "$name = trim($_POST[\u0027name\u0027] ?? \u0027\u0027);\nif ($name === \u0027\u0027) {\n    echo \u0027名前は必須です\u0027;\n}",
        "tip":  "スペースだけ入力された場合も弾けるように、先に `trim()` するのがポイントです。",
        "mission":  "`$name = trim(\u0027   \u0027);` が空文字 `\u0027\u0027` なら `必須項目です` と表示してください。",
        "html":  "必須項目です",
        "init":  "\u003c?php\n$name = trim(\u0027   \u0027);\n\n?\u003e",
        "goal":  "\u003c?php\n$name = trim(\u0027   \u0027);\nif ($name === \u0027\u0027) {\n    echo \u0027必須項目です\u0027;\n}\n?\u003e",
        "tags":  [
                     "バリデーション",
                     "必須チェック"
                 ]
    },
    {
        "id":  51,
        "category":  "初級",
        "title":  "文字数制限のバリデーション",
        "explanation":  "`mb_strlen()` を使って、入力された文字が長すぎないか・短すぎないかをチェックできます。",
        "syntax":  "if (mb_strlen($bio) \u003e 100) {\n    echo \u0027100文字以内で入力してください\u0027;\n}",
        "tip":  "データベースのカラム長を超えないようにするためにも重要です。",
        "mission":  "`$pass = \u00271234\u0027;` が8文字未満（`mb_strlen($pass) \u003c 8`）なら `8文字以上必要です` と表示してください。",
        "html":  "8文字以上必要です",
        "init":  "\u003c?php\n$pass = \u00271234\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$pass = \u00271234\u0027;\nif (mb_strlen($pass) \u003c 8) {\n    echo \u00278文字以上必要です\u0027;\n}\n?\u003e",
        "tags":  [
                     "バリデーション",
                     "mb_strlen"
                 ]
    },
    {
        "id":  52,
        "category":  "初級",
        "title":  "数値チェック（is_numeric）",
        "explanation":  "フォームから届く値はすべて文字列型です。数字として正しいか調べるには `is_numeric()` を使います。",
        "syntax":  "if (is_numeric($age)) {\n    echo (int)$age;\n}",
        "tip":  "`(int)$age` のようにキャストすると整数型に変換できます。",
        "mission":  "`$price = \u00271500\u0027;` が数値なら `有効な数値` と表示してください。",
        "html":  "有効な数値",
        "init":  "\u003c?php\n$price = \u00271500\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$price = \u00271500\u0027;\nif (is_numeric($price)) {\n    echo \u0027有効な数値\u0027;\n}\n?\u003e",
        "tags":  [
                     "is_numeric",
                     "バリデーション"
                 ]
    },
    {
        "id":  53,
        "category":  "初級",
        "title":  "メールアドレス形式チェック（filter_var）",
        "explanation":  "`filter_var($email, FILTER_VALIDATE_EMAIL)` を使うと、正しいメールアドレスの形式かどうかを簡単に検証できます。",
        "syntax":  "if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {\n    echo \u0027形式が不正です\u0027;\n}",
        "tip":  "正規表現を自分で書くよりも安全で確実です。",
        "mission":  "`$email = \u0027user@example.com\u0027;` を `filter_var` で検証し、正しければ `OK` と表示してください。",
        "html":  "OK",
        "init":  "\u003c?php\n$email = \u0027user@example.com\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$email = \u0027user@example.com\u0027;\nif (filter_var($email, FILTER_VALIDATE_EMAIL) !== false) {\n    echo \u0027OK\u0027;\n}\n?\u003e",
        "tags":  [
                     "filter_var",
                     "バリデーション"
                 ]
    },
    {
        "id":  54,
        "category":  "初級",
        "title":  "array_push()とarray_pop()",
        "explanation":  "`array_push($arr, 値)` は末尾に追加、`array_pop($arr)` は末尾の要素を取り出して削除します。",
        "syntax":  "$stack = [\u0027a\u0027, \u0027b\u0027];\n$last = array_pop($stack);\necho $last; // b",
        "tip":  "1つだけ追加するときは `$arr[] = 値;` の方が高速でよく使われます。",
        "mission":  "`$stack = [\u00271st\u0027, \u00272nd\u0027, \u00273rd\u0027];` から `array_pop` で末尾を取り出して表示してください。",
        "html":  "3rd",
        "init":  "\u003c?php\n$stack = [\u00271st\u0027, \u00272nd\u0027, \u00273rd\u0027];\n\n?\u003e",
        "goal":  "\u003c?php\n$stack = [\u00271st\u0027, \u00272nd\u0027, \u00273rd\u0027];\necho array_pop($stack);\n?\u003e",
        "tags":  [
                     "array_pop",
                     "配列関数"
                 ]
    },
    {
        "id":  55,
        "category":  "初級",
        "title":  "sort()とrsort()で配列を並び替える",
        "explanation":  "`sort($arr)` は昇順（小さい順）、`rsort($arr)` は降順（大きい順）に配列を並び替えます。",
        "syntax":  "$nums = [3, 1, 2];\nsort($nums);\necho $nums[0]; // 1",
        "tip":  "`sort()` は元の配列自体を書き換える点に注意しましょう。",
        "mission":  "`$scores = [50, 90, 70];` を `rsort()` で大きい順に並び替え、先頭（`$scores[0]`）を表示してください。",
        "html":  "90",
        "init":  "\u003c?php\n$scores = [50, 90, 70];\n\n?\u003e",
        "goal":  "\u003c?php\n$scores = [50, 90, 70];\nrsort($scores);\necho $scores[0];\n?\u003e",
        "tags":  [
                     "sort",
                     "rsort"
                 ]
    },
    {
        "id":  56,
        "category":  "初級",
        "title":  "array_keys()とarray_values()",
        "explanation":  "`array_keys($配列)` はキーだけを集めた配列、`array_values($配列)` は値だけを集めた配列を返します。",
        "syntax":  "$keys = array_keys([\u0027a\u0027 =\u003e 1, \u0027b\u0027 =\u003e 2]); // [\u0027a\u0027, \u0027b\u0027]",
        "tip":  "連想配列のキー一覧をCSVのヘッダーにしたいときなどに便利です。",
        "mission":  "`$user = [\u0027id\u0027 =\u003e 1, \u0027name\u0027 =\u003e \u0027Ken\u0027];` のキー一覧を `array_keys` で取得し、`implode(\u0027,\u0027, ...)` で表示してください。",
        "html":  "id,name",
        "init":  "\u003c?php\n$user = [\u0027id\u0027 =\u003e 1, \u0027name\u0027 =\u003e \u0027Ken\u0027];\n\n?\u003e",
        "goal":  "\u003c?php\n$user = [\u0027id\u0027 =\u003e 1, \u0027name\u0027 =\u003e \u0027Ken\u0027];\necho implode(\u0027,\u0027, array_keys($user));\n?\u003e",
        "tags":  [
                     "array_keys",
                     "配列関数"
                 ]
    },
    {
        "id":  57,
        "category":  "初級",
        "title":  "number_format()で金額をカンマ区切りにする",
        "explanation":  "`number_format($数値)` を使うと、3桁ごとにカンマ `,` を入れた見やすい数値文字列にできます。",
        "syntax":  "echo number_format(12800); // 12,800",
        "tip":  "ECサイトの商品価格表示などで定番の関数です。",
        "mission":  "`$price = 25000;` を `number_format()` でカンマ区切りにして表示してください。",
        "html":  "25,000",
        "init":  "\u003c?php\n$price = 25000;\n\n?\u003e",
        "goal":  "\u003c?php\n$price = 25000;\necho number_format($price);\n?\u003e",
        "tags":  [
                     "number_format",
                     "フォーマット"
                 ]
    },
    {
        "id":  58,
        "category":  "初級",
        "title":  "sprintf()で書式付き文字列を作る",
        "explanation":  "`sprintf(\u0027フォーマット\u0027, 値1, 値2)` を使うと、ゼロ埋め（`%04d`）や小数点以下の桁数指定（`%.2f`）ができます。",
        "syntax":  "echo sprintf(\u0027%04d\u0027, 7); // 0007",
        "tip":  "会員番号を `0001` のように4桁に揃えたいときに便利です。",
        "mission":  "`$id = 42;` を `sprintf(\u0027%05d\u0027, $id)` で5桁のゼロ埋めにして表示してください。",
        "html":  "00042",
        "init":  "\u003c?php\n$id = 42;\n\n?\u003e",
        "goal":  "\u003c?php\n$id = 42;\necho sprintf(\u0027%05d\u0027, $id);\n?\u003e",
        "tags":  [
                     "sprintf",
                     "フォーマット"
                 ]
    },
    {
        "id":  59,
        "category":  "初級",
        "title":  "require_onceでファイルを読み込む",
        "explanation":  "共通の関数や設定ファイルを別ファイルに分けておき、`require_once \u0027config.php\u0027;` で読み込むことができます。",
        "syntax":  "require_once __DIR__ . \u0027/helpers.php\u0027;",
        "tip":  "`__DIR__` をつけると「このファイルがあるフォルダ」基準のパスになるため安全です。",
        "mission":  "定数 `APP_ENV` を `\u0027production\u0027` として定義し、表示してください（ファイル分割の基本イメージ）。",
        "html":  "production",
        "init":  "\u003c?php\n// config.php を読み込む想定\n\n?\u003e",
        "goal":  "\u003c?php\nconst APP_ENV = \u0027production\u0027;\necho APP_ENV;\n?\u003e",
        "tags":  [
                     "require_once",
                     "ファイル分割"
                 ]
    },
    {
        "id":  60,
        "category":  "初級",
        "title":  "初級まとめ：フォーム入力のサニタイズと検証",
        "explanation":  "ここまで学んだ `trim()`、`??`、`htmlspecialchars()`、必須チェックを組み合わせて安全な入力処理を書きましょう。",
        "syntax":  "$name = trim($_POST[\u0027name\u0027] ?? \u0027\u0027);\nif ($name !== \u0027\u0027) {\n    echo htmlspecialchars($name, ENT_QUOTES, \u0027UTF-8\u0027);\n}",
        "tip":  "「受け取る → 整える（trim） → 検証する → 無害化して出力する」がWebの基本フローです。",
        "mission":  "`$_POST = [\u0027name\u0027 =\u003e \u0027  \u003cb\u003eKen\u003c/b\u003e  \u0027];` を `trim` し、`htmlspecialchars(..., ENT_QUOTES, \u0027UTF-8\u0027)` で出力してください。",
        "html":  "\u0026lt;b\u0026gt;Ken\u0026lt;/b\u0026gt;",
        "init":  "\u003c?php\n$_POST = [\u0027name\u0027 =\u003e \u0027  \u003cb\u003eKen\u003c/b\u003e  \u0027];\n\n?\u003e",
        "goal":  "\u003c?php\n$_POST = [\u0027name\u0027 =\u003e \u0027  \u003cb\u003eKen\u003c/b\u003e  \u0027];\n$name = trim($_POST[\u0027name\u0027] ?? \u0027\u0027);\necho htmlspecialchars($name, ENT_QUOTES, \u0027UTF-8\u0027);\n?\u003e",
        "tags":  [
                     "まとめ",
                     "サニタイズ",
                     "フォーム"
                 ]
    },
    {
        "id":  61,
        "category":  "中級",
        "title":  "strict_types=1と型宣言付き関数",
        "explanation":  "ファイルの先頭に `declare(strict_types=1);` を書き、関数の引数と戻り値に型（`int`, `string` など）を指定するとバグを早期に防げます。",
        "syntax":  "declare(strict_types=1);\nfunction add(int $a, int $b): int {\n    return $a + $b;\n}",
        "tip":  "型が違う値を渡すと `TypeError` が発生するため、意図しない型変換を防げます。",
        "mission":  "`int $price` と `int $qty` を受け取り `int` を返す `calcTotal` 関数を作り、`calcTotal(500, 3)` を表示してください。",
        "html":  "1500",
        "init":  "\u003c?php\ndeclare(strict_types=1);\n\n?\u003e",
        "goal":  "\u003c?php\ndeclare(strict_types=1);\nfunction calcTotal(int $price, int $qty): int {\n    return $price * $qty;\n}\necho calcTotal(500, 3);\n?\u003e",
        "tags":  [
                     "型宣言",
                     "strict_types"
                 ]
    },
    {
        "id":  62,
        "category":  "中級",
        "title":  "Nullable型（?string）とvoid",
        "explanation":  "型の前に `?` をつけると「その型または `null`」を許容できます。値を返さない関数には戻り値型 `void` を指定します。",
        "syntax":  "function findUser(int $id): ?string {\n    return $id === 1 ? \u0027Alice\u0027 : null;\n}",
        "tip":  "検索で見つからない可能性がある関数では `?string` や `?array` をよく使います。",
        "mission":  "`?string` を返す関数 `getLabel(bool $ok)` を作り、`true` なら `\u0027OK\u0027`、`false` なら `null` を返すようにし、`getLabel(false) ?? \u0027NONE\u0027` を表示してください。",
        "html":  "NONE",
        "init":  "\u003c?php\n\n?\u003e",
        "goal":  "\u003c?php\nfunction getLabel(bool $ok): ?string {\n    return $ok ? \u0027OK\u0027 : null;\n}\necho getLabel(false) ?? \u0027NONE\u0027;\n?\u003e",
        "tags":  [
                     "Nullable",
                     "型宣言"
                 ]
    },
    {
        "id":  63,
        "category":  "中級",
        "title":  "デフォルト引数と名前付き引数",
        "explanation":  "引数に `= 値` を書くと省略時のデフォルト値になります。PHP 8では `tax: 0.08` のように名前付き引数も使えます。",
        "syntax":  "function greet(string $name = \u0027ゲスト\u0027): string {\n    return \"ようこそ、{$name}さん\";\n}",
        "tip":  "引数の順番を気にせず渡したいときに名前付き引数が便利です。",
        "mission":  "`function taxPrice(int $price, float $rate = 0.1): int` を作り、`taxPrice(1000)` の結果を表示してください。",
        "html":  "1100",
        "init":  "\u003c?php\n\n?\u003e",
        "goal":  "\u003c?php\nfunction taxPrice(int $price, float $rate = 0.1): int {\n    return (int)($price * (1 + $rate));\n}\necho taxPrice(1000);\n?\u003e",
        "tags":  [
                     "デフォルト引数",
                     "関数"
                 ]
    },
    {
        "id":  64,
        "category":  "中級",
        "title":  "無名関数（クロージャ）とuse",
        "explanation":  "名前のない関数を変数に入れたり、別の関数に渡したりできます。外の変数を使うには `use ($変数)` を書きます。",
        "syntax":  "$tax = 0.1;\n$calc = function (int $p) use ($tax) {\n    return (int)($p * (1 + $tax));\n};",
        "tip":  "コールバック処理を渡すときによく使われます。",
        "mission":  "`$prefix = \u0027ID:\u0027;` を `use ($prefix)` で取り込む無名関数 `$fmt` を作り、`$fmt(10)` で `ID:10` を表示してください。",
        "html":  "ID:10",
        "init":  "\u003c?php\n$prefix = \u0027ID:\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$prefix = \u0027ID:\u0027;\n$fmt = function (int $id) use ($prefix): string {\n    return $prefix . $id;\n};\necho $fmt(10);\n?\u003e",
        "tags":  [
                     "無名関数",
                     "クロージャ"
                 ]
    },
    {
        "id":  65,
        "category":  "中級",
        "title":  "アロー関数 fn($x) =\u003e ...",
        "explanation":  "1行で終わる無名関数は `fn($x) =\u003e 式` と短く書けます。外の変数も `use` なしで自動的に使えます。",
        "syntax":  "$double = fn(int $n): int =\u003e $n * 2;\necho $double(4);",
        "tip":  "`array_map` や `array_filter` と組み合わせるとコードがとてもスッキリします。",
        "mission":  "アロー関数 `$addTen = fn(int $n): int =\u003e $n + 10;` を定義し、`$addTen(5)` を表示してください。",
        "html":  "15",
        "init":  "\u003c?php\n\n?\u003e",
        "goal":  "\u003c?php\n$addTen = fn(int $n): int =\u003e $n + 10;\necho $addTen(5);\n?\u003e",
        "tags":  [
                     "アロー関数",
                     "PHP8"
                 ]
    },
    {
        "id":  66,
        "category":  "中級",
        "title":  "array_map()で配列の全要素を変換する",
        "explanation":  "`array_map(関数, $配列)` を使うと、配列のすべての要素に同じ処理を適用した新しい配列を作れます。",
        "syntax":  "$prices = [100, 200];\n$withTax = array_map(fn($p) =\u003e (int)($p * 1.1), $prices);",
        "tip":  "`foreach` で空配列に詰めるよりも意図が明確になります。",
        "mission":  "`$nums = [1, 2, 3];` の各要素を `array_map` で2倍にし、`implode(\u0027,\u0027, ...)` で表示してください。",
        "html":  "2,4,6",
        "init":  "\u003c?php\n$nums = [1, 2, 3];\n\n?\u003e",
        "goal":  "\u003c?php\n$nums = [1, 2, 3];\n$doubled = array_map(fn($n) =\u003e $n * 2, $nums);\necho implode(\u0027,\u0027, $doubled);\n?\u003e",
        "tags":  [
                     "array_map",
                     "配列関数"
                 ]
    },
    {
        "id":  67,
        "category":  "中級",
        "title":  "array_filter()で条件に合う要素を抽出する",
        "explanation":  "`array_filter($配列, 条件関数)` を使うと、条件が `true` になった要素だけを残した配列を作れます。",
        "syntax":  "$evens = array_filter($nums, fn($n) =\u003e $n % 2 === 0);",
        "tip":  "元のキーが保持されるため、連番に振り直したいときは `array_values()` を併用します。",
        "mission":  "`$scores = [45, 80, 60, 95];` から `70` 以上だけを `array_filter` で抽出し、`implode(\u0027,\u0027, ...)` で表示してください。",
        "html":  "80,95",
        "init":  "\u003c?php\n$scores = [45, 80, 60, 95];\n\n?\u003e",
        "goal":  "\u003c?php\n$scores = [45, 80, 60, 95];\n$passed = array_filter($scores, fn($s) =\u003e $s \u003e= 70);\necho implode(\u0027,\u0027, $passed);\n?\u003e",
        "tags":  [
                     "array_filter",
                     "配列関数"
                 ]
    },
    {
        "id":  68,
        "category":  "中級",
        "title":  "array_reduce()で配列を1つの値に集計する",
        "explanation":  "`array_reduce($配列, fn($合計, $要素) =\u003e ..., 初期値)` で、合計や積などの集計ができます。",
        "syntax":  "$sum = array_reduce($nums, fn($carry, $n) =\u003e $carry + $n, 0);",
        "tip":  "買い物カゴの合計金額計算などでよく使われます。",
        "mission":  "`$cart = [120, 300, 80];` の合計を `array_reduce` で計算して表示してください。",
        "html":  "500",
        "init":  "\u003c?php\n$cart = [120, 300, 80];\n\n?\u003e",
        "goal":  "\u003c?php\n$cart = [120, 300, 80];\n$total = array_reduce($cart, fn($sum, $p) =\u003e $sum + $p, 0);\necho $total;\n?\u003e",
        "tags":  [
                     "array_reduce",
                     "集計"
                 ]
    },
    {
        "id":  69,
        "category":  "中級",
        "title":  "usort()で連想配列をカスタムソートする",
        "explanation":  "`usort($配列, fn($a, $b) =\u003e $a[\u0027price\u0027] \u003c=\u003e $b[\u0027price\u0027])` を使うと、連想配列の特定のキーで並び替えできます。",
        "syntax":  "usort($items, fn($a, $b) =\u003e $a[\u0027age\u0027] \u003c=\u003e $b[\u0027age\u0027]);",
        "tip":  "`\u003c=\u003e`（宇宙船演算子）は左が小さければ -1、同じなら 0、大きければ 1 を返します。",
        "mission":  "`$users = [[\u0027name\u0027 =\u003e \u0027B\u0027, \u0027age\u0027 =\u003e 30], [\u0027name\u0027 =\u003e \u0027A\u0027, \u0027age\u0027 =\u003e 20]];` を `age` 昇順に `usort` し、先頭の `name` を表示してください。",
        "html":  "A",
        "init":  "\u003c?php\n$users = [\n    [\u0027name\u0027 =\u003e \u0027B\u0027, \u0027age\u0027 =\u003e 30],\n    [\u0027name\u0027 =\u003e \u0027A\u0027, \u0027age\u0027 =\u003e 20],\n];\n\n?\u003e",
        "goal":  "\u003c?php\n$users = [\n    [\u0027name\u0027 =\u003e \u0027B\u0027, \u0027age\u0027 =\u003e 30],\n    [\u0027name\u0027 =\u003e \u0027A\u0027, \u0027age\u0027 =\u003e 20],\n];\nusort($users, fn($a, $b) =\u003e $a[\u0027age\u0027] \u003c=\u003e $b[\u0027age\u0027]);\necho $users[0][\u0027name\u0027];\n?\u003e",
        "tags":  [
                     "usort",
                     "宇宙船演算子"
                 ]
    },
    {
        "id":  70,
        "category":  "中級",
        "title":  "複数条件のバリデーション関数",
        "explanation":  "実務では `$errors = [];` にエラーメッセージを溜めて返し、配列が空なら成功とするパターンがよく使われます。",
        "syntax":  "$errors = [];\nif ($name === \u0027\u0027) $errors[] = \u0027名前必須\u0027;",
        "tip":  "すべてのエラーを一度にユーザーへ伝えられるため親切です。",
        "mission":  "`$name = \u0027\u0027;` と `$age = 15;` を検証し、空なら `\u0027名前必須\u0027`、20未満なら `\u002720歳以上\u0027` を `$errors` に入れ、`implode(\u0027/\u0027, $errors)` で表示してください。",
        "html":  "名前必須/20歳以上",
        "init":  "\u003c?php\n$name = \u0027\u0027;\n$age = 15;\n$errors = [];\n\n?\u003e",
        "goal":  "\u003c?php\n$name = \u0027\u0027;\n$age = 15;\n$errors = [];\nif ($name === \u0027\u0027) {\n    $errors[] = \u0027名前必須\u0027;\n}\nif ($age \u003c 20) {\n    $errors[] = \u002720歳以上\u0027;\n}\necho implode(\u0027/\u0027, $errors);\n?\u003e",
        "tags":  [
                     "バリデーション",
                     "エラー処理"
                 ]
    },
    {
        "id":  71,
        "category":  "中級",
        "title":  "$_SESSIONの基本（ログイン状態の保持）",
        "explanation":  "`session_start();` を呼ぶと、`$_SESSION` 配列を使ってページをまたいでログイン情報などを保持できます。",
        "syntax":  "session_start();\n$_SESSION[\u0027user_id\u0027] = 101;",
        "tip":  "セッションはサーバー側にデータを保存し、ブラウザにはIDだけをCookieで渡します。",
        "mission":  "`$_SESSION[\u0027user\u0027] = \u0027tanaka\u0027;` を設定し、`$_SESSION[\u0027user\u0027] ?? \u0027guest\u0027` を表示してください。",
        "html":  "tanaka",
        "init":  "\u003c?php\n$_SESSION = [];\n\n?\u003e",
        "goal":  "\u003c?php\n$_SESSION = [];\n$_SESSION[\u0027user\u0027] = \u0027tanaka\u0027;\necho $_SESSION[\u0027user\u0027] ?? \u0027guest\u0027;\n?\u003e",
        "tags":  [
                     "$_SESSION",
                     "認証"
                 ]
    },
    {
        "id":  72,
        "category":  "中級",
        "title":  "セッションの破棄（ログアウト処理）",
        "explanation":  "ログアウト時は `$_SESSION = [];` で中身を空にし、`session_destroy();` でセッション自体を破棄します。",
        "syntax":  "$_SESSION = [];\nsession_destroy();",
        "tip":  "ログイン成功時にはセッション固定攻撃を防ぐため `session_regenerate_id(true)` も呼びます。",
        "mission":  "`$_SESSION = [\u0027user\u0027 =\u003e \u0027tanaka\u0027];` を空配列 `[]` で初期化し、`$_SESSION[\u0027user\u0027] ?? \u0027logged_out\u0027` を表示してください。",
        "html":  "logged_out",
        "init":  "\u003c?php\n$_SESSION = [\u0027user\u0027 =\u003e \u0027tanaka\u0027];\n\n?\u003e",
        "goal":  "\u003c?php\n$_SESSION = [\u0027user\u0027 =\u003e \u0027tanaka\u0027];\n$_SESSION = [];\necho $_SESSION[\u0027user\u0027] ?? \u0027logged_out\u0027;\n?\u003e",
        "tags":  [
                     "$_SESSION",
                     "ログアウト"
                 ]
    },
    {
        "id":  73,
        "category":  "中級",
        "title":  "Cookieの読み込み（$_COOKIE）",
        "explanation":  "ブラウザに保存されたCookieは `$_COOKIE` から読み取れます。設定には `setcookie()` を使います。",
        "syntax":  "$lang = $_COOKIE[\u0027lang\u0027] ?? \u0027ja\u0027;",
        "tip":  "重要な情報（パスワードや権限など）はCookieに直接保存せず、セッションを使いましょう。",
        "mission":  "`$_COOKIE = [\u0027theme\u0027 =\u003e \u0027dark\u0027];` から `\u0027theme\u0027` を取得して表示してください。",
        "html":  "dark",
        "init":  "\u003c?php\n$_COOKIE = [\u0027theme\u0027 =\u003e \u0027dark\u0027];\n\n?\u003e",
        "goal":  "\u003c?php\n$_COOKIE = [\u0027theme\u0027 =\u003e \u0027dark\u0027];\necho $_COOKIE[\u0027theme\u0027] ?? \u0027light\u0027;\n?\u003e",
        "tags":  [
                     "$_COOKIE",
                     "Cookie"
                 ]
    },
    {
        "id":  74,
        "category":  "中級",
        "title":  "DateTimeImmutableで日時を扱う",
        "explanation":  "`new DateTimeImmutable(\u00272026-04-01\u0027)` を使うと、日付の計算やフォーマットを安全に行えます。",
        "syntax":  "$dt = new DateTimeImmutable(\u00272026-04-01\u0027);\necho $dt-\u003eformat(\u0027Y/m/d\u0027);",
        "tip":  "`DateTime` と違い、`DateTimeImmutable` は変更しても元のオブジェクトが書き換わらないため安全です。",
        "mission":  "`2026-12-25` を `DateTimeImmutable` で作り、`format(\u0027Y年m月d日\u0027)` で表示してください。",
        "html":  "2026年12月25日",
        "init":  "\u003c?php\n\n?\u003e",
        "goal":  "\u003c?php\n$dt = new DateTimeImmutable(\u00272026-12-25\u0027);\necho $dt-\u003eformat(\u0027Y年m月d日\u0027);\n?\u003e",
        "tags":  [
                     "DateTimeImmutable",
                     "日付"
                 ]
    },
    {
        "id":  75,
        "category":  "中級",
        "title":  "DateTimeImmutable::modify()で日時を加算する",
        "explanation":  "`$dt-\u003emodify(\u0027+7 days\u0027)` のように書くと、7日後や1ヶ月後などの新しい日時オブジェクトを作れます。",
        "syntax":  "$nextWeek = $dt-\u003emodify(\u0027+7 days\u0027);",
        "tip":  "`modify()` は新しいインスタンスを返すので、必ず変数で受け取りましょう。",
        "mission":  "`2026-04-01` の `10 days` 後（`+10 days`）を `Y-m-d` 形式で表示してください。",
        "html":  "2026-04-11",
        "init":  "\u003c?php\n$dt = new DateTimeImmutable(\u00272026-04-01\u0027);\n\n?\u003e",
        "goal":  "\u003c?php\n$dt = new DateTimeImmutable(\u00272026-04-01\u0027);\n$later = $dt-\u003emodify(\u0027+10 days\u0027);\necho $later-\u003eformat(\u0027Y-m-d\u0027);\n?\u003e",
        "tags":  [
                     "DateTimeImmutable",
                     "modify"
                 ]
    },
    {
        "id":  76,
        "category":  "中級",
        "title":  "DateTimeImmutable::diff()で日数差を計算する",
        "explanation":  "`$d1-\u003ediff($d2)-\u003edays` を使うと、2つの日付が何日離れているかを計算できます。",
        "syntax":  "$diff = $start-\u003ediff($end);\necho $diff-\u003edays;",
        "tip":  "予約サイトの宿泊日数や、期限までの残り日数の計算に使えます。",
        "mission":  "`2026-04-01` と `2026-04-15` の日数差を `diff()-\u003edays` で表示してください。",
        "html":  "14",
        "init":  "\u003c?php\n$d1 = new DateTimeImmutable(\u00272026-04-01\u0027);\n$d2 = new DateTimeImmutable(\u00272026-04-15\u0027);\n\n?\u003e",
        "goal":  "\u003c?php\n$d1 = new DateTimeImmutable(\u00272026-04-01\u0027);\n$d2 = new DateTimeImmutable(\u00272026-04-15\u0027);\necho $d1-\u003ediff($d2)-\u003edays;\n?\u003e",
        "tags":  [
                     "DateTimeImmutable",
                     "diff"
                 ]
    },
    {
        "id":  77,
        "category":  "中級",
        "title":  "正規表現 preg_match() でパターン検証",
        "explanation":  "`preg_match(\u0027/パターン/\u0027, $文字列)` を使うと、郵便番号や電話番号などの形式をチェックできます。",
        "syntax":  "if (preg_match(\u0027/^\\d{3}-\\d{4}$/\u0027, $zip) === 1) {\n    echo \u0027OK\u0027;\n}",
        "tip":  "`^` は先頭、`$` は末尾、`\\d{3}` は数字3桁を表します。",
        "mission":  "`$zip = \u0027123-4567\u0027;` が `/^\\d{3}-\\d{4}$/` に一致したら `正しい郵便番号` と表示してください。",
        "html":  "正しい郵便番号",
        "init":  "\u003c?php\n$zip = \u0027123-4567\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$zip = \u0027123-4567\u0027;\nif (preg_match(\u0027/^\\d{3}-\\d{4}$/\u0027, $zip) === 1) {\n    echo \u0027正しい郵便番号\u0027;\n}\n?\u003e",
        "tags":  [
                     "preg_match",
                     "正規表現"
                 ]
    },
    {
        "id":  78,
        "category":  "中級",
        "title":  "json_encode()で配列をJSON文字列に変換する",
        "explanation":  "`json_encode($配列, JSON_UNESCAPED_UNICODE)` を使うと、PHPの配列をJSON形式の文字列に変換できます。",
        "syntax":  "echo json_encode([\u0027ok\u0027 =\u003e true], JSON_UNESCAPED_UNICODE);",
        "tip":  "`JSON_UNESCAPED_UNICODE` をつけると、日本語が `\\u3042` のようにエスケープされず読める形で出力されます。",
        "mission":  "`[\u0027status\u0027 =\u003e \u0027ok\u0027, \u0027code\u0027 =\u003e 200]` を `json_encode` で変換して表示してください。",
        "html":  "{\"status\":\"ok\",\"code\":200}",
        "init":  "\u003c?php\n$data = [\u0027status\u0027 =\u003e \u0027ok\u0027, \u0027code\u0027 =\u003e 200];\n\n?\u003e",
        "goal":  "\u003c?php\n$data = [\u0027status\u0027 =\u003e \u0027ok\u0027, \u0027code\u0027 =\u003e 200];\necho json_encode($data, JSON_UNESCAPED_UNICODE);\n?\u003e",
        "tags":  [
                     "json_encode",
                     "JSON"
                 ]
    },
    {
        "id":  79,
        "category":  "中級",
        "title":  "json_decode()でJSONを配列に戻す",
        "explanation":  "`json_decode($json, true)` を使うと、JSON文字列をPHPの連想配列に戻せます。",
        "syntax":  "$arr = json_decode($json, true);\necho $arr[\u0027name\u0027];",
        "tip":  "第2引数に `true` を渡さないと連想配列ではなくオブジェクトになるため注意しましょう。",
        "mission":  "`$json = \u0027{\"user\":\"Alice\",\"role\":\"admin\"}\u0027;` を `json_decode` で配列にし、`role` を表示してください。",
        "html":  "admin",
        "init":  "\u003c?php\n$json = \u0027{\"user\":\"Alice\",\"role\":\"admin\"}\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$json = \u0027{\"user\":\"Alice\",\"role\":\"admin\"}\u0027;\n$data = json_decode($json, true);\necho $data[\u0027role\u0027];\n?\u003e",
        "tags":  [
                     "json_decode",
                     "JSON"
                 ]
    },
    {
        "id":  80,
        "category":  "中級",
        "title":  "try / catch / finally による例外処理",
        "explanation":  "エラー（例外）が起きそうな処理を `try { ... }` に書き、起きたときの対処を `catch (Throwable $e) { ... }` に書きます。",
        "syntax":  "try {\n    // 処理\n} catch (Throwable $e) {\n    echo $e-\u003egetMessage();\n}",
        "tip":  "`finally` ブロックを書くと、成功しても失敗しても最後に必ず実行されます。",
        "mission":  "`try` 内で `throw new Exception(\u0027失敗しました\u0027);` を投げ、`catch (Exception $e)` で `$e-\u003egetMessage()` を表示してください。",
        "html":  "失敗しました",
        "init":  "\u003c?php\n\n?\u003e",
        "goal":  "\u003c?php\ntry {\n    throw new Exception(\u0027失敗しました\u0027);\n} catch (Exception $e) {\n    echo $e-\u003egetMessage();\n}\n?\u003e",
        "tags":  [
                     "try/catch",
                     "例外処理"
                 ]
    },
    {
        "id":  81,
        "category":  "中級",
        "title":  "InvalidArgumentExceptionで不正な引数を弾く",
        "explanation":  "関数に不正な値が渡されたときは `throw new InvalidArgumentException(\u0027メッセージ\u0027);` で例外を投げます。",
        "syntax":  "if ($age \u003c 0) {\n    throw new InvalidArgumentException(\u0027年齢は0以上\u0027);\n}",
        "tip":  "呼び出し元が `try/catch` で安全にハンドリングできるようになります。",
        "mission":  "`$qty = -1;` が0以下のとき `InvalidArgumentException(\u0027数量エラー\u0027)` を投げ、`catch` してメッセージを表示してください。",
        "html":  "数量エラー",
        "init":  "\u003c?php\n$qty = -1;\n\n?\u003e",
        "goal":  "\u003c?php\n$qty = -1;\ntry {\n    if ($qty \u003c= 0) {\n        throw new InvalidArgumentException(\u0027数量エラー\u0027);\n    }\n} catch (InvalidArgumentException $e) {\n    echo $e-\u003egetMessage();\n}\n?\u003e",
        "tags":  [
                     "例外",
                     "InvalidArgumentException"
                 ]
    },
    {
        "id":  82,
        "category":  "中級",
        "title":  "PDO接続の基本（データベース接続）",
        "explanation":  "PHPからMySQLやSQLiteに接続するには `PDO` を使います。`ATTR_ERRMODE =\u003e PDO::ERRMODE_EXCEPTION` を設定するのが鉄則です。",
        "syntax":  "$pdo = new PDO($dsn, $user, $pass, [\n    PDO::ATTR_ERRMODE =\u003e PDO::ERRMODE_EXCEPTION,\n    PDO::ATTR_DEFAULT_FETCH_MODE =\u003e PDO::FETCH_ASSOC,\n]);",
        "tip":  "SQLiteのインメモリDB `sqlite::memory:` を使うとテストが簡単に書けます。",
        "mission":  "SQLiteのインメモリDSN `\u0027sqlite::memory:\u0027` で `PDO` を作成し、`接続成功` と表示してください。",
        "html":  "接続成功",
        "init":  "\u003c?php\n\n?\u003e",
        "goal":  "\u003c?php\n$pdo = new PDO(\u0027sqlite::memory:\u0027, null, null, [\n    PDO::ATTR_ERRMODE =\u003e PDO::ERRMODE_EXCEPTION,\n]);\necho \u0027接続成功\u0027;\n?\u003e",
        "tags":  [
                     "PDO",
                     "データベース"
                 ]
    },
    {
        "id":  83,
        "category":  "中級",
        "title":  "PDO::prepare()とbindValue()（SQLインジェクション対策）",
        "explanation":  "SQLにユーザーの入力を直接埋め込むのは危険です。`prepare()` でプレースホルダー `:id` を作り、`bindValue()` で値を渡します。",
        "syntax":  "$stmt = $pdo-\u003eprepare(\u0027SELECT * FROM users WHERE id = :id\u0027);\n$stmt-\u003ebindValue(\u0027:id\u0027, $id, PDO::PARAM_INT);\n$stmt-\u003eexecute();",
        "tip":  "プリペアドステートメントを使うことでSQLインジェクションを完全に防げます。",
        "mission":  "`prepare` と `bindValue` を使ったクエリ準備の構文を確認し、`準備完了` と出力してください。",
        "html":  "準備完了",
        "init":  "\u003c?php\n$sql = \u0027SELECT name FROM users WHERE id = :id\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$sql = \u0027SELECT name FROM users WHERE id = :id\u0027;\n// $stmt = $pdo-\u003eprepare($sql);\n// $stmt-\u003ebindValue(\u0027:id\u0027, 1, PDO::PARAM_INT);\necho \u0027準備完了\u0027;\n?\u003e",
        "tags":  [
                     "PDO",
                     "prepare",
                     "SQLインジェクション対策"
                 ]
    },
    {
        "id":  84,
        "category":  "中級",
        "title":  "PDOでSELECT結果を取得する（fetch / fetchAll）",
        "explanation":  "`$stmt-\u003efetch()` は1行だけ、`$stmt-\u003efetchAll()` はすべての行を配列として取得します。",
        "syntax":  "$user = $stmt-\u003efetch(PDO::FETCH_ASSOC);\n$users = $stmt-\u003efetchAll(PDO::FETCH_ASSOC);",
        "tip":  "1件も見つからない場合、`fetch()` は `false` を返します。",
        "mission":  "取得結果の連想配列 `$row = [\u0027name\u0027 =\u003e \u0027佐藤\u0027];` から `name` を取り出して表示してください。",
        "html":  "佐藤",
        "init":  "\u003c?php\n$row = [\u0027name\u0027 =\u003e \u0027佐藤\u0027];\n\n?\u003e",
        "goal":  "\u003c?php\n$row = [\u0027name\u0027 =\u003e \u0027佐藤\u0027];\necho $row[\u0027name\u0027];\n?\u003e",
        "tags":  [
                     "PDO",
                     "fetch"
                 ]
    },
    {
        "id":  85,
        "category":  "中級",
        "title":  "PDOでINSERT / UPDATE / DELETEを実行する",
        "explanation":  "データの追加・更新・削除も `prepare()` と `execute()` を使います。影響を受けた行数は `$stmt-\u003erowCount()` で取得できます。",
        "syntax":  "$stmt = $pdo-\u003eprepare(\u0027DELETE FROM posts WHERE id = :id\u0027);\n$stmt-\u003eexecute([\u0027:id\u0027 =\u003e $id]);",
        "tip":  "`execute([\u0027:id\u0027 =\u003e $id])` のように配列で直接値を渡すこともできます。",
        "mission":  "`$affected = 1;` が1以上なら `更新完了` と表示してください。",
        "html":  "更新完了",
        "init":  "\u003c?php\n$affected = 1;\n\n?\u003e",
        "goal":  "\u003c?php\n$affected = 1;\nif ($affected \u003e= 1) {\n    echo \u0027更新完了\u0027;\n}\n?\u003e",
        "tags":  [
                     "PDO",
                     "INSERT",
                     "UPDATE"
                 ]
    },
    {
        "id":  86,
        "category":  "中級",
        "title":  "CSRFトークンの生成（random_bytes + bin2hex）",
        "explanation":  "フォーム送信のなりすまし（CSRF）を防ぐため、`bin2hex(random_bytes(32))` で推測不可能なトークンを生成します。",
        "syntax":  "$token = bin2hex(random_bytes(32));\n$_SESSION[\u0027csrf_token\u0027] = $token;",
        "tip":  "生成したトークンはセッションに保存し、フォームの `hidden` 項目にも埋め込みます。",
        "mission":  "`$token = bin2hex(random_bytes(16));` の文字列長（`strlen($token)`）を表示してください（32文字になります）。",
        "html":  "32",
        "init":  "\u003c?php\n\n?\u003e",
        "goal":  "\u003c?php\n$token = bin2hex(random_bytes(16));\necho strlen($token);\n?\u003e",
        "tags":  [
                     "CSRF",
                     "セキュリティ"
                 ]
    },
    {
        "id":  87,
        "category":  "中級",
        "title":  "CSRFトークンの検証（hash_equals）",
        "explanation":  "送信されたトークンとセッションのトークンを比較するときは、タイミング攻撃を防ぐため `hash_equals()` を使います。",
        "syntax":  "if (hash_equals($_SESSION[\u0027csrf_token\u0027], $postedToken)) {\n    echo \u0027正当なリクエスト\u0027;\n}",
        "tip":  "`===` ではなく `hash_equals()` を使うのがセキュリティのベストプラクティスです。",
        "mission":  "`$sessionToken = \u0027abc123\u0027;` と `$postToken = \u0027abc123\u0027;` を `hash_equals` で比較し、一致したら `OK` と表示してください。",
        "html":  "OK",
        "init":  "\u003c?php\n$sessionToken = \u0027abc123\u0027;\n$postToken = \u0027abc123\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$sessionToken = \u0027abc123\u0027;\n$postToken = \u0027abc123\u0027;\nif (hash_equals($sessionToken, $postToken)) {\n    echo \u0027OK\u0027;\n}\n?\u003e",
        "tags":  [
                     "CSRF",
                     "hash_equals"
                 ]
    },
    {
        "id":  88,
        "category":  "中級",
        "title":  "ファイル読み込み（file_get_contents）と存在確認",
        "explanation":  "`file_exists($path)` でファイルの存在を確認し、`file_get_contents($path)` で中身を丸ごと文字列として読み込めます。",
        "syntax":  "if (file_exists($path)) {\n    $content = file_get_contents($path);\n}",
        "tip":  "外部URLではなくローカルファイルを安全に読むときはパスにユーザー入力を直接入れないよう注意します。",
        "mission":  "`$exists = true;` かつ `$content = \u0027hello\u0027;` のとき `$content` を表示してください。",
        "html":  "hello",
        "init":  "\u003c?php\n$exists = true;\n$content = \u0027hello\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$exists = true;\n$content = \u0027hello\u0027;\nif ($exists) {\n    echo $content;\n}\n?\u003e",
        "tags":  [
                     "ファイル操作",
                     "file_get_contents"
                 ]
    },
    {
        "id":  89,
        "category":  "中級",
        "title":  "ファイル書き込み（file_put_contentsとLOCK_EX）",
        "explanation":  "`file_put_contents($path, $data, LOCK_EX)` を使うと、他プロセスと競合しないようロックをかけながらファイルに書き込めます。",
        "syntax":  "file_put_contents(__DIR__ . \u0027/log.txt\u0027, $line, FILE_APPEND | LOCK_EX);",
        "tip":  "`FILE_APPEND` をつけると上書きではなく末尾への追記になります。",
        "mission":  "`$log = \"2026-04-01 INFO\";` を出力してください。",
        "html":  "2026-04-01 INFO",
        "init":  "\u003c?php\n$log = \"2026-04-01 INFO\";\n\n?\u003e",
        "goal":  "\u003c?php\n$log = \"2026-04-01 INFO\";\necho $log;\n?\u003e",
        "tags":  [
                     "ファイル操作",
                     "file_put_contents"
                 ]
    },
    {
        "id":  90,
        "category":  "中級",
        "title":  "中級まとめ：安全なユーザー登録処理の組み立て",
        "explanation":  "型宣言・バリデーション・例外処理を組み合わせた実践的な登録関数の形を確認しましょう。",
        "syntax":  "function registerUser(string $email): string {\n    if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {\n        throw new InvalidArgumentException(\u0027不正なメール\u0027);\n    }\n    return $email;\n}",
        "tip":  "入力検証で早期に例外を投げることで、以降の処理がシンプルになります。",
        "mission":  "`registerUser(\u0027a@example.com\u0027)` を呼び出し、戻り値を表示してください。",
        "html":  "a@example.com",
        "init":  "\u003c?php\nfunction registerUser(string $email): string {\n    if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {\n        throw new InvalidArgumentException(\u0027不正なメール\u0027);\n    }\n    return $email;\n}\n\n?\u003e",
        "goal":  "\u003c?php\nfunction registerUser(string $email): string {\n    if (filter_var($email, FILTER_VALIDATE_EMAIL) === false) {\n        throw new InvalidArgumentException(\u0027不正なメール\u0027);\n    }\n    return $email;\n}\necho registerUser(\u0027a@example.com\u0027);\n?\u003e",
        "tags":  [
                     "まとめ",
                     "実践"
                 ]
    },
    {
        "id":  91,
        "category":  "上級",
        "title":  "クラスとインスタンスの基本（class / new / $this）",
        "explanation":  "データ（プロパティ）と処理（メソッド）を1つにまとめる設計図が「クラス」です。`new` で実体（インスタンス）を作ります。",
        "syntax":  "class User {\n    public string $name = \u0027Ken\u0027;\n    public function hello(): string {\n        return \u0027Hi, \u0027 . $this-\u003ename;\n    }\n}",
        "tip":  "クラス内のメソッドから自分のプロパティにアクセスするには `$this-\u003eプロパティ名` を使います。",
        "mission":  "`User` クラスを `new User()` で生成し、`hello()` メソッドの結果を表示してください。",
        "html":  "Hi, Ken",
        "init":  "\u003c?php\nclass User {\n    public string $name = \u0027Ken\u0027;\n    public function hello(): string {\n        return \u0027Hi, \u0027 . $this-\u003ename;\n    }\n}\n\n?\u003e",
        "goal":  "\u003c?php\nclass User {\n    public string $name = \u0027Ken\u0027;\n    public function hello(): string {\n        return \u0027Hi, \u0027 . $this-\u003ename;\n    }\n}\n$u = new User();\necho $u-\u003ehello();\n?\u003e",
        "tags":  [
                     "クラス",
                     "OOP"
                 ]
    },
    {
        "id":  92,
        "category":  "上級",
        "title":  "コンストラクタプロパティ昇格（PHP 8）",
        "explanation":  "PHP 8では `__construct(public string $name)` のように書くだけで、プロパティ定義と代入を同時に行えます。",
        "syntax":  "class Product {\n    public function __construct(\n        public string $name,\n        public int $price,\n    ) {}\n}",
        "tip":  "ボイラープレートコードが大幅に減り、読みやすくなります。",
        "mission":  "`new Product(\u0027本\u0027, 1200)` を作り、`$p-\u003ename` を表示してください。",
        "html":  "本",
        "init":  "\u003c?php\nclass Product {\n    public function __construct(\n        public string $name,\n        public int $price,\n    ) {}\n}\n\n?\u003e",
        "goal":  "\u003c?php\nclass Product {\n    public function __construct(\n        public string $name,\n        public int $price,\n    ) {}\n}\n$p = new Product(\u0027本\u0027, 1200);\necho $p-\u003ename;\n?\u003e",
        "tags":  [
                     "コンストラクタ",
                     "PHP8"
                 ]
    },
    {
        "id":  93,
        "category":  "上級",
        "title":  "カプセル化（privateとgetter）",
        "explanation":  "外部から勝手に書き換えられたくないプロパティは `private` にし、読み取り専用のメソッド（getter）を用意します。",
        "syntax":  "class Account {\n    public function __construct(private int $balance) {}\n    public function getBalance(): int { return $this-\u003ebalance; }\n}",
        "tip":  "不正な値が入るのを防ぎ、クラスの安全性を高められます。",
        "mission":  "`new Account(5000)` を作り、`getBalance()` で残高を表示してください。",
        "html":  "5000",
        "init":  "\u003c?php\nclass Account {\n    public function __construct(private int $balance) {}\n    public function getBalance(): int {\n        return $this-\u003ebalance;\n    }\n}\n\n?\u003e",
        "goal":  "\u003c?php\nclass Account {\n    public function __construct(private int $balance) {}\n    public function getBalance(): int {\n        return $this-\u003ebalance;\n    }\n}\n$acc = new Account(5000);\necho $acc-\u003egetBalance();\n?\u003e",
        "tags":  [
                     "カプセル化",
                     "private"
                 ]
    },
    {
        "id":  94,
        "category":  "上級",
        "title":  "継承（extendsとメソッドオーバーライド）",
        "explanation":  "`class Admin extends User` のように書くと、親クラスの機能を引き継ぎつつ新しい機能を追加・上書きできます。",
        "syntax":  "class Admin extends User {\n    public function role(): string { return \u0027admin\u0027; }\n}",
        "tip":  "共通処理は親クラスにまとめ、差分だけを子クラスに書きます。",
        "mission":  "`Admin` クラスをインスタンス化し、親から引き継いだ `hello()` と自身の `role()` を繋げて表示してください。",
        "html":  "Hi,admin",
        "init":  "\u003c?php\nclass User {\n    public function hello(): string { return \u0027Hi\u0027; }\n}\nclass Admin extends User {\n    public function role(): string { return \u0027admin\u0027; }\n}\n\n?\u003e",
        "goal":  "\u003c?php\nclass User {\n    public function hello(): string { return \u0027Hi\u0027; }\n}\nclass Admin extends User {\n    public function role(): string { return \u0027admin\u0027; }\n}\n$a = new Admin();\necho $a-\u003ehello() . \u0027,\u0027 . $a-\u003erole();\n?\u003e",
        "tags":  [
                     "継承",
                     "extends"
                 ]
    },
    {
        "id":  95,
        "category":  "上級",
        "title":  "インターフェース（interfaceとimplements）",
        "explanation":  "`interface` は「このメソッドを必ず持つこと」という契約を定義します。`implements` で実装します。",
        "syntax":  "interface Notifier {\n    public function send(string $msg): string;\n}",
        "tip":  "メール送信とSlack通知を同じインターフェースで扱うなど、差し替え可能な設計に必須です。",
        "mission":  "`EmailNotifier` クラスを `new` し、`send(\u0027完了\u0027)` の結果を表示してください。",
        "html":  "MAIL:完了",
        "init":  "\u003c?php\ninterface Notifier {\n    public function send(string $msg): string;\n}\nclass EmailNotifier implements Notifier {\n    public function send(string $msg): string {\n        return \u0027MAIL:\u0027 . $msg;\n    }\n}\n\n?\u003e",
        "goal":  "\u003c?php\ninterface Notifier {\n    public function send(string $msg): string;\n}\nclass EmailNotifier implements Notifier {\n    public function send(string $msg): string {\n        return \u0027MAIL:\u0027 . $msg;\n    }\n}\n$n = new EmailNotifier();\necho $n-\u003esend(\u0027完了\u0027);\n?\u003e",
        "tags":  [
                     "interface",
                     "ポリモーフィズム"
                 ]
    },
    {
        "id":  96,
        "category":  "上級",
        "title":  "readonlyクラス・プロパティ（不変オブジェクト）",
        "explanation":  "`readonly` をつけると、コンストラクタで初期化したあとに値を変更できない「不変オブジェクト」になります。",
        "syntax":  "readonly class Money {\n    public function __construct(public int $amount) {}\n}",
        "tip":  "DTO（データ転送オブジェクト）や値オブジェクトを作るときに非常に強力です。",
        "mission":  "`new Money(1000)` を作り、`$m-\u003eamount` を表示してください。",
        "html":  "1000",
        "init":  "\u003c?php\nreadonly class Money {\n    public function __construct(public int $amount) {}\n}\n\n?\u003e",
        "goal":  "\u003c?php\nreadonly class Money {\n    public function __construct(public int $amount) {}\n}\n$m = new Money(1000);\necho $m-\u003eamount;\n?\u003e",
        "tags":  [
                     "readonly",
                     "PHP8.2"
                 ]
    },
    {
        "id":  97,
        "category":  "上級",
        "title":  "enum（列挙型）の活用",
        "explanation":  "PHP 8.1の `enum` を使うと、ステータスなどの取りうる値を型安全に限定できます。",
        "syntax":  "enum Status: string {\n    case Draft = \u0027draft\u0027;\n    case Published = \u0027published\u0027;\n}\necho Status::Published-\u003evalue;",
        "tip":  "文字列の打ち間違いによるバグを完全に防げます。",
        "mission":  "`Status::Published-\u003evalue` を表示してください。",
        "html":  "published",
        "init":  "\u003c?php\nenum Status: string {\n    case Draft = \u0027draft\u0027;\n    case Published = \u0027published\u0027;\n}\n\n?\u003e",
        "goal":  "\u003c?php\nenum Status: string {\n    case Draft = \u0027draft\u0027;\n    case Published = \u0027published\u0027;\n}\necho Status::Published-\u003evalue;\n?\u003e",
        "tags":  [
                     "enum",
                     "PHP8.1"
                 ]
    },
    {
        "id":  98,
        "category":  "上級",
        "title":  "PDOトランザクション（beginTransaction / commit / rollBack）",
        "explanation":  "複数のSQLを「すべて成功するか、すべて取り消すか」でまとめたいときはトランザクションを使います。",
        "syntax":  "$pdo-\u003ebeginTransaction();\ntry {\n    // SQL実行\n    $pdo-\u003ecommit();\n} catch (Throwable $e) {\n    $pdo-\u003erollBack();\n    throw $e;\n}",
        "tip":  "銀行の振込処理（出金と入金）など、整合性が絶対に必要な処理で使います。",
        "mission":  "トランザクション成功時の流れとして `commit` と表示してください。",
        "html":  "commit",
        "init":  "\u003c?php\n// $pdo-\u003ebeginTransaction();\n// $pdo-\u003ecommit();\n\n?\u003e",
        "goal":  "\u003c?php\n// $pdo-\u003ebeginTransaction();\n// $pdo-\u003ecommit();\necho \u0027commit\u0027;\n?\u003e",
        "tags":  [
                     "PDO",
                     "トランザクション"
                 ]
    },
    {
        "id":  99,
        "category":  "上級",
        "title":  "JSON APIレスポンスの設計",
        "explanation":  "REST APIを返すときは `http_response_code(200)`、`header(\u0027Content-Type: application/json; charset=utf-8\u0027)`、`json_encode()` を組み合わせます。",
        "syntax":  "http_response_code(200);\nheader(\u0027Content-Type: application/json; charset=utf-8\u0027);\necho json_encode([\u0027data\u0027 =\u003e [\u0027id\u0027 =\u003e 1]], JSON_UNESCAPED_UNICODE);",
        "tip":  "エラー時は `400` や `404`、`500` など適切なHTTPステータスコードを返しましょう。",
        "mission":  "`[\u0027ok\u0027 =\u003e true, \u0027id\u0027 =\u003e 1]` を `json_encode` で出力してください。",
        "html":  "{\"ok\":true,\"id\":1}",
        "init":  "\u003c?php\n$res = [\u0027ok\u0027 =\u003e true, \u0027id\u0027 =\u003e 1];\n\n?\u003e",
        "goal":  "\u003c?php\n$res = [\u0027ok\u0027 =\u003e true, \u0027id\u0027 =\u003e 1];\necho json_encode($res, JSON_UNESCAPED_UNICODE);\n?\u003e",
        "tags":  [
                     "API",
                     "JSON",
                     "HTTP"
                 ]
    },
    {
        "id":  100,
        "category":  "上級",
        "title":  "パスワードハッシュ化と検証（password_hash / password_verify）",
        "explanation":  "パスワードは絶対に平文で保存せず、`password_hash($pw, PASSWORD_DEFAULT)` でハッシュ化します。ログイン時は `password_verify()` で照合します。",
        "syntax":  "$hash = password_hash($pw, PASSWORD_DEFAULT);\nif (password_verify($input, $hash)) {\n    echo \u0027認証成功\u0027;\n}",
        "tip":  "`password_hash()` は毎回異なるソルトを自動付与するため、同じパスワードでも別のハッシュ値になります。",
        "mission":  "`$pw = \u0027secret123\u0027;` を `password_hash` でハッシュ化し、`password_verify(\u0027secret123\u0027, $hash)` が `true` なら `認証成功` と表示してください。",
        "html":  "認証成功",
        "init":  "\u003c?php\n$pw = \u0027secret123\u0027;\n\n?\u003e",
        "goal":  "\u003c?php\n$pw = \u0027secret123\u0027;\n$hash = password_hash($pw, PASSWORD_DEFAULT);\nif (password_verify(\u0027secret123\u0027, $hash)) {\n    echo \u0027認証成功\u0027;\n}\n?\u003e",
        "tags":  [
                     "password_hash",
                     "password_verify",
                     "セキュリティ"
                 ]
    }
];
