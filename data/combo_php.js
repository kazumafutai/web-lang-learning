window.LESSONS_DATA = window.LESSONS_DATA || {};
window.LESSONS_DATA.combo = (window.LESSONS_DATA.combo || []).concat([
    {
        "id":  401,
        "category":  "PHP複合",
        "title":  "会員登録フォームと入力検証",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "会員登録フォームと入力検証を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "会員登録フォームと入力検証のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e会員登録フォームと入力検証\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e新規登録\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eusername \u003cinput type=\"text\" name=\"username\"\u003e\u003c/label\u003e\n    \u003clabel\u003eemail \u003cinput type=\"text\" name=\"email\"\u003e\u003c/label\u003e\n    \u003clabel\u003epassword \u003cinput type=\"text\" name=\"password\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e会員登録フォームと入力検証\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e新規登録\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eusername \u003cinput type=\"text\" name=\"username\"\u003e\u003c/label\u003e\n    \u003clabel\u003eemail \u003cinput type=\"text\" name=\"email\"\u003e\u003c/label\u003e\n    \u003clabel\u003epassword \u003cinput type=\"text\" name=\"password\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027username\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027email\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027password\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  402,
        "category":  "PHP複合",
        "title":  "ログイン認証とエラー表示",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "ログイン認証とエラー表示を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "ログイン認証とエラー表示のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eログイン認証とエラー表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e認証\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eemail \u003cinput type=\"text\" name=\"email\"\u003e\u003c/label\u003e\n    \u003clabel\u003epassword \u003cinput type=\"text\" name=\"password\"\u003e\u003c/label\u003e\n    \u003clabel\u003eremember \u003cinput type=\"text\" name=\"remember\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eログイン認証とエラー表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e認証\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eemail \u003cinput type=\"text\" name=\"email\"\u003e\u003c/label\u003e\n    \u003clabel\u003epassword \u003cinput type=\"text\" name=\"password\"\u003e\u003c/label\u003e\n    \u003clabel\u003eremember \u003cinput type=\"text\" name=\"remember\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027email\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027password\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027remember\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  403,
        "category":  "PHP複合",
        "title":  "パスワード変更と一致チェック",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "パスワード変更と一致チェックを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "パスワード変更と一致チェックのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eパスワード変更と一致チェック\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eセキュリティ\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ecurrent_pw \u003cinput type=\"text\" name=\"current_pw\"\u003e\u003c/label\u003e\n    \u003clabel\u003enew_pw \u003cinput type=\"text\" name=\"new_pw\"\u003e\u003c/label\u003e\n    \u003clabel\u003econfirm_pw \u003cinput type=\"text\" name=\"confirm_pw\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eパスワード変更と一致チェック\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eセキュリティ\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ecurrent_pw \u003cinput type=\"text\" name=\"current_pw\"\u003e\u003c/label\u003e\n    \u003clabel\u003enew_pw \u003cinput type=\"text\" name=\"new_pw\"\u003e\u003c/label\u003e\n    \u003clabel\u003econfirm_pw \u003cinput type=\"text\" name=\"confirm_pw\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027current_pw\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027new_pw\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027confirm_pw\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  404,
        "category":  "PHP複合",
        "title":  "プロフィール編集とサニタイズ",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "プロフィール編集とサニタイズを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "プロフィール編集とサニタイズのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eプロフィール編集とサニタイズ\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eプロフィール\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003edisplay_name \u003cinput type=\"text\" name=\"display_name\"\u003e\u003c/label\u003e\n    \u003clabel\u003ebio \u003cinput type=\"text\" name=\"bio\"\u003e\u003c/label\u003e\n    \u003clabel\u003ewebsite \u003cinput type=\"text\" name=\"website\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eプロフィール編集とサニタイズ\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eプロフィール\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003edisplay_name \u003cinput type=\"text\" name=\"display_name\"\u003e\u003c/label\u003e\n    \u003clabel\u003ebio \u003cinput type=\"text\" name=\"bio\"\u003e\u003c/label\u003e\n    \u003clabel\u003ewebsite \u003cinput type=\"text\" name=\"website\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027display_name\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027bio\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027website\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  405,
        "category":  "PHP複合",
        "title":  "退会確認フォームと理由選択",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "退会確認フォームと理由選択を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "退会確認フォームと理由選択のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e退会確認フォームと理由選択\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e退会処理\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ereason \u003cinput type=\"text\" name=\"reason\"\u003e\u003c/label\u003e\n    \u003clabel\u003epassword \u003cinput type=\"text\" name=\"password\"\u003e\u003c/label\u003e\n    \u003clabel\u003eagree \u003cinput type=\"text\" name=\"agree\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e退会確認フォームと理由選択\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e退会処理\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ereason \u003cinput type=\"text\" name=\"reason\"\u003e\u003c/label\u003e\n    \u003clabel\u003epassword \u003cinput type=\"text\" name=\"password\"\u003e\u003c/label\u003e\n    \u003clabel\u003eagree \u003cinput type=\"text\" name=\"agree\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027reason\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027password\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027agree\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  406,
        "category":  "PHP複合",
        "title":  "メールアドレス変更と確認",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "メールアドレス変更と確認を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "メールアドレス変更と確認のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eメールアドレス変更と確認\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eアカウント\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003enew_email \u003cinput type=\"text\" name=\"new_email\"\u003e\u003c/label\u003e\n    \u003clabel\u003epassword \u003cinput type=\"text\" name=\"password\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecode \u003cinput type=\"text\" name=\"code\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eメールアドレス変更と確認\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eアカウント\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003enew_email \u003cinput type=\"text\" name=\"new_email\"\u003e\u003c/label\u003e\n    \u003clabel\u003epassword \u003cinput type=\"text\" name=\"password\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecode \u003cinput type=\"text\" name=\"code\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027new_email\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027password\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027code\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  407,
        "category":  "PHP複合",
        "title":  "二段階認証コード検証",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "二段階認証コード検証を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "二段階認証コード検証のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e二段階認証コード検証\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e2FA\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003euser_id \u003cinput type=\"text\" name=\"user_id\"\u003e\u003c/label\u003e\n    \u003clabel\u003eotp_code \u003cinput type=\"text\" name=\"otp_code\"\u003e\u003c/label\u003e\n    \u003clabel\u003etrust_device \u003cinput type=\"text\" name=\"trust_device\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e二段階認証コード検証\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e2FA\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003euser_id \u003cinput type=\"text\" name=\"user_id\"\u003e\u003c/label\u003e\n    \u003clabel\u003eotp_code \u003cinput type=\"text\" name=\"otp_code\"\u003e\u003c/label\u003e\n    \u003clabel\u003etrust_device \u003cinput type=\"text\" name=\"trust_device\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027user_id\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027otp_code\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027trust_device\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "session"
                 ]
    },
    {
        "id":  408,
        "category":  "PHP複合",
        "title":  "アバター設定とファイル名検証",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "アバター設定とファイル名検証を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "アバター設定とファイル名検証のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eアバター設定とファイル名検証\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e画像設定\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003enickname \u003cinput type=\"text\" name=\"nickname\"\u003e\u003c/label\u003e\n    \u003clabel\u003efilename \u003cinput type=\"text\" name=\"filename\"\u003e\u003c/label\u003e\n    \u003clabel\u003ealt_text \u003cinput type=\"text\" name=\"alt_text\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eアバター設定とファイル名検証\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e画像設定\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003enickname \u003cinput type=\"text\" name=\"nickname\"\u003e\u003c/label\u003e\n    \u003clabel\u003efilename \u003cinput type=\"text\" name=\"filename\"\u003e\u003c/label\u003e\n    \u003clabel\u003ealt_text \u003cinput type=\"text\" name=\"alt_text\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027nickname\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027filename\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027alt_text\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  409,
        "category":  "PHP複合",
        "title":  "SNSアカウント連携設定",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "SNSアカウント連携設定を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "SNSアカウント連携設定のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eSNSアカウント連携設定\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e連携\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003etwitter \u003cinput type=\"text\" name=\"twitter\"\u003e\u003c/label\u003e\n    \u003clabel\u003egithub \u003cinput type=\"text\" name=\"github\"\u003e\u003c/label\u003e\n    \u003clabel\u003epublic_flag \u003cinput type=\"text\" name=\"public_flag\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eSNSアカウント連携設定\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e連携\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003etwitter \u003cinput type=\"text\" name=\"twitter\"\u003e\u003c/label\u003e\n    \u003clabel\u003egithub \u003cinput type=\"text\" name=\"github\"\u003e\u003c/label\u003e\n    \u003clabel\u003epublic_flag \u003cinput type=\"text\" name=\"public_flag\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027twitter\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027github\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027public_flag\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  410,
        "category":  "PHP複合",
        "title":  "メール通知設定の保存",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "メール通知設定の保存を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "メール通知設定の保存のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eメール通知設定の保存\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e通知\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003edigest \u003cinput type=\"text\" name=\"digest\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecampaign \u003cinput type=\"text\" name=\"campaign\"\u003e\u003c/label\u003e\n    \u003clabel\u003esecurity_alert \u003cinput type=\"text\" name=\"security_alert\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eメール通知設定の保存\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e通知\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003edigest \u003cinput type=\"text\" name=\"digest\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecampaign \u003cinput type=\"text\" name=\"campaign\"\u003e\u003c/label\u003e\n    \u003clabel\u003esecurity_alert \u003cinput type=\"text\" name=\"security_alert\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027digest\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027campaign\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027security_alert\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "session"
                 ]
    },
    {
        "id":  411,
        "category":  "PHP複合",
        "title":  "商品一覧テーブルと価格フォーマット",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "商品一覧テーブルと価格フォーマットを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "商品一覧テーブルと価格フォーマットのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003e商品一覧テーブルと価格フォーマット\u003c/h3\u003e\u003cspan class=\"badge\"\u003e在庫あり\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003ename\u003c/th\u003e\u003cth\u003eprice\u003c/th\u003e\u003cth\u003estock\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e商品一覧テーブルと価格フォーマット\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e在庫あり\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003ename\u003c/th\u003e\u003cth\u003eprice\u003c/th\u003e\u003cth\u003estock\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027name\u0027 =\u003e \u0027サンプルA\u0027, \u0027price\u0027 =\u003e \u0027値1\u0027, \u0027stock\u0027 =\u003e \u0027完了\u0027],\n  [\u0027name\u0027 =\u003e \u0027サンプルB\u0027, \u0027price\u0027 =\u003e \u0027値2\u0027, \u0027stock\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e商品一覧テーブルと価格フォーマット\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e在庫あり\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003ename\u003c/th\u003e\u003cth\u003eprice\u003c/th\u003e\u003cth\u003estock\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027name\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027price\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027stock\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027name\u0027 =\u003e \u0027サンプルA\u0027, \u0027price\u0027 =\u003e \u0027値1\u0027, \u0027stock\u0027 =\u003e \u0027完了\u0027],\n  [\u0027name\u0027 =\u003e \u0027サンプルB\u0027, \u0027price\u0027 =\u003e \u0027値2\u0027, \u0027stock\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  412,
        "category":  "PHP複合",
        "title":  "ショッピングカート追加と小計計算",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "ショッピングカート追加と小計計算を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "ショッピングカート追加と小計計算のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eショッピングカート追加と小計計算\u003c/h3\u003e\u003cspan class=\"badge\"\u003eカート\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eitem_name\u003c/th\u003e\u003cth\u003eunit_price\u003c/th\u003e\u003cth\u003eqty\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eショッピングカート追加と小計計算\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eカート\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eitem_name\u003c/th\u003e\u003cth\u003eunit_price\u003c/th\u003e\u003cth\u003eqty\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027item_name\u0027 =\u003e \u0027サンプルA\u0027, \u0027unit_price\u0027 =\u003e \u0027値1\u0027, \u0027qty\u0027 =\u003e \u0027完了\u0027],\n  [\u0027item_name\u0027 =\u003e \u0027サンプルB\u0027, \u0027unit_price\u0027 =\u003e \u0027値2\u0027, \u0027qty\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eショッピングカート追加と小計計算\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eカート\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eitem_name\u003c/th\u003e\u003cth\u003eunit_price\u003c/th\u003e\u003cth\u003eqty\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027item_name\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027unit_price\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027qty\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// session 処理と配列データ準備\n$rows = [\n  [\u0027item_name\u0027 =\u003e \u0027サンプルA\u0027, \u0027unit_price\u0027 =\u003e \u0027値1\u0027, \u0027qty\u0027 =\u003e \u0027完了\u0027],\n  [\u0027item_name\u0027 =\u003e \u0027サンプルB\u0027, \u0027unit_price\u0027 =\u003e \u0027値2\u0027, \u0027qty\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "session"
                 ]
    },
    {
        "id":  413,
        "category":  "PHP複合",
        "title":  "クーポンコード適用と割引計算",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "クーポンコード適用と割引計算を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "クーポンコード適用と割引計算のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eクーポンコード適用と割引計算\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e割引適用\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003esubtotal \u003cinput type=\"text\" name=\"subtotal\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecoupon_code \u003cinput type=\"text\" name=\"coupon_code\"\u003e\u003c/label\u003e\n    \u003clabel\u003ediscount \u003cinput type=\"text\" name=\"discount\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eクーポンコード適用と割引計算\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e割引適用\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003esubtotal \u003cinput type=\"text\" name=\"subtotal\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecoupon_code \u003cinput type=\"text\" name=\"coupon_code\"\u003e\u003c/label\u003e\n    \u003clabel\u003ediscount \u003cinput type=\"text\" name=\"discount\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027subtotal\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027coupon_code\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027discount\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  414,
        "category":  "PHP複合",
        "title":  "注文履歴一覧とステータスバッジ",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "注文履歴一覧とステータスバッジを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "注文履歴一覧とステータスバッジのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003e注文履歴一覧とステータスバッジ\u003c/h3\u003e\u003cspan class=\"badge\"\u003e発送済み\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eorder_id\u003c/th\u003e\u003cth\u003etotal\u003c/th\u003e\u003cth\u003estatus\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e注文履歴一覧とステータスバッジ\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e発送済み\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eorder_id\u003c/th\u003e\u003cth\u003etotal\u003c/th\u003e\u003cth\u003estatus\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027order_id\u0027 =\u003e \u0027サンプルA\u0027, \u0027total\u0027 =\u003e \u0027値1\u0027, \u0027status\u0027 =\u003e \u0027完了\u0027],\n  [\u0027order_id\u0027 =\u003e \u0027サンプルB\u0027, \u0027total\u0027 =\u003e \u0027値2\u0027, \u0027status\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e注文履歴一覧とステータスバッジ\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e発送済み\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eorder_id\u003c/th\u003e\u003cth\u003etotal\u003c/th\u003e\u003cth\u003estatus\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027order_id\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027total\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027status\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027order_id\u0027 =\u003e \u0027サンプルA\u0027, \u0027total\u0027 =\u003e \u0027値1\u0027, \u0027status\u0027 =\u003e \u0027完了\u0027],\n  [\u0027order_id\u0027 =\u003e \u0027サンプルB\u0027, \u0027total\u0027 =\u003e \u0027値2\u0027, \u0027status\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  415,
        "category":  "PHP複合",
        "title":  "配送先住所フォームと郵便番号検証",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "配送先住所フォームと郵便番号検証を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "配送先住所フォームと郵便番号検証のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e配送先住所フォームと郵便番号検証\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e配送先\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003erecipient \u003cinput type=\"text\" name=\"recipient\"\u003e\u003c/label\u003e\n    \u003clabel\u003ezip \u003cinput type=\"text\" name=\"zip\"\u003e\u003c/label\u003e\n    \u003clabel\u003eaddress \u003cinput type=\"text\" name=\"address\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e配送先住所フォームと郵便番号検証\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e配送先\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003erecipient \u003cinput type=\"text\" name=\"recipient\"\u003e\u003c/label\u003e\n    \u003clabel\u003ezip \u003cinput type=\"text\" name=\"zip\"\u003e\u003c/label\u003e\n    \u003clabel\u003eaddress \u003cinput type=\"text\" name=\"address\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027recipient\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027zip\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027address\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  416,
        "category":  "PHP複合",
        "title":  "在庫アラート一覧の条件付き装飾",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "在庫アラート一覧の条件付き装飾を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "在庫アラート一覧の条件付き装飾のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003e在庫アラート一覧の条件付き装飾\u003c/h3\u003e\u003cspan class=\"badge\"\u003e残りわずか\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003esku\u003c/th\u003e\u003cth\u003eproduct\u003c/th\u003e\u003cth\u003eremain\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e在庫アラート一覧の条件付き装飾\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e残りわずか\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003esku\u003c/th\u003e\u003cth\u003eproduct\u003c/th\u003e\u003cth\u003eremain\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027sku\u0027 =\u003e \u0027サンプルA\u0027, \u0027product\u0027 =\u003e \u0027値1\u0027, \u0027remain\u0027 =\u003e \u0027完了\u0027],\n  [\u0027sku\u0027 =\u003e \u0027サンプルB\u0027, \u0027product\u0027 =\u003e \u0027値2\u0027, \u0027remain\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e在庫アラート一覧の条件付き装飾\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e残りわずか\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003esku\u003c/th\u003e\u003cth\u003eproduct\u003c/th\u003e\u003cth\u003eremain\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027sku\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027product\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027remain\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027sku\u0027 =\u003e \u0027サンプルA\u0027, \u0027product\u0027 =\u003e \u0027値1\u0027, \u0027remain\u0027 =\u003e \u0027完了\u0027],\n  [\u0027sku\u0027 =\u003e \u0027サンプルB\u0027, \u0027product\u0027 =\u003e \u0027値2\u0027, \u0027remain\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  417,
        "category":  "PHP複合",
        "title":  "商品レビュー投稿と星評価表示",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "商品レビュー投稿と星評価表示を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "商品レビュー投稿と星評価表示のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e商品レビュー投稿と星評価表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eレビュー\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eauthor \u003cinput type=\"text\" name=\"author\"\u003e\u003c/label\u003e\n    \u003clabel\u003erating \u003cinput type=\"text\" name=\"rating\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecomment \u003cinput type=\"text\" name=\"comment\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e商品レビュー投稿と星評価表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eレビュー\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eauthor \u003cinput type=\"text\" name=\"author\"\u003e\u003c/label\u003e\n    \u003clabel\u003erating \u003cinput type=\"text\" name=\"rating\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecomment \u003cinput type=\"text\" name=\"comment\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027author\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027rating\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027comment\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  418,
        "category":  "PHP複合",
        "title":  "お気に入り商品リスト管理",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "お気に入り商品リスト管理を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "お気に入り商品リスト管理のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eお気に入り商品リスト管理\u003c/h3\u003e\u003cspan class=\"badge\"\u003eお気に入り\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eproduct_id\u003c/th\u003e\u003cth\u003etitle\u003c/th\u003e\u003cth\u003eprice\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eお気に入り商品リスト管理\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eお気に入り\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eproduct_id\u003c/th\u003e\u003cth\u003etitle\u003c/th\u003e\u003cth\u003eprice\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027product_id\u0027 =\u003e \u0027サンプルA\u0027, \u0027title\u0027 =\u003e \u0027値1\u0027, \u0027price\u0027 =\u003e \u0027完了\u0027],\n  [\u0027product_id\u0027 =\u003e \u0027サンプルB\u0027, \u0027title\u0027 =\u003e \u0027値2\u0027, \u0027price\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eお気に入り商品リスト管理\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eお気に入り\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eproduct_id\u003c/th\u003e\u003cth\u003etitle\u003c/th\u003e\u003cth\u003eprice\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027product_id\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027title\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027price\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// session 処理と配列データ準備\n$rows = [\n  [\u0027product_id\u0027 =\u003e \u0027サンプルA\u0027, \u0027title\u0027 =\u003e \u0027値1\u0027, \u0027price\u0027 =\u003e \u0027完了\u0027],\n  [\u0027product_id\u0027 =\u003e \u0027サンプルB\u0027, \u0027title\u0027 =\u003e \u0027値2\u0027, \u0027price\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "session"
                 ]
    },
    {
        "id":  419,
        "category":  "PHP複合",
        "title":  "領収書発行フォームと税額計算",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "領収書発行フォームと税額計算を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "領収書発行フォームと税額計算のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e領収書発行フォームと税額計算\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e領収書\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ecompany \u003cinput type=\"text\" name=\"company\"\u003e\u003c/label\u003e\n    \u003clabel\u003eamount \u003cinput type=\"text\" name=\"amount\"\u003e\u003c/label\u003e\n    \u003clabel\u003etax_rate \u003cinput type=\"text\" name=\"tax_rate\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e領収書発行フォームと税額計算\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e領収書\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ecompany \u003cinput type=\"text\" name=\"company\"\u003e\u003c/label\u003e\n    \u003clabel\u003eamount \u003cinput type=\"text\" name=\"amount\"\u003e\u003c/label\u003e\n    \u003clabel\u003etax_rate \u003cinput type=\"text\" name=\"tax_rate\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027company\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027amount\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027tax_rate\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  420,
        "category":  "PHP複合",
        "title":  "日別売上集計テーブル出力",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "日別売上集計テーブル出力を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "日別売上集計テーブル出力のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003e日別売上集計テーブル出力\u003c/h3\u003e\u003cspan class=\"badge\"\u003e売上\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003edate\u003c/th\u003e\u003cth\u003eorders\u003c/th\u003e\u003cth\u003erevenue\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e日別売上集計テーブル出力\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e売上\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003edate\u003c/th\u003e\u003cth\u003eorders\u003c/th\u003e\u003cth\u003erevenue\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027date\u0027 =\u003e \u0027サンプルA\u0027, \u0027orders\u0027 =\u003e \u0027値1\u0027, \u0027revenue\u0027 =\u003e \u0027完了\u0027],\n  [\u0027date\u0027 =\u003e \u0027サンプルB\u0027, \u0027orders\u0027 =\u003e \u0027値2\u0027, \u0027revenue\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e日別売上集計テーブル出力\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e売上\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003edate\u003c/th\u003e\u003cth\u003eorders\u003c/th\u003e\u003cth\u003erevenue\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027date\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027orders\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027revenue\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027date\u0027 =\u003e \u0027サンプルA\u0027, \u0027orders\u0027 =\u003e \u0027値1\u0027, \u0027revenue\u0027 =\u003e \u0027完了\u0027],\n  [\u0027date\u0027 =\u003e \u0027サンプルB\u0027, \u0027orders\u0027 =\u003e \u0027値2\u0027, \u0027revenue\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  421,
        "category":  "PHP複合",
        "title":  "お問い合わせフォームと完了画面",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "お問い合わせフォームと完了画面を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "お問い合わせフォームと完了画面のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eお問い合わせフォームと完了画面\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e受付完了\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ename \u003cinput type=\"text\" name=\"name\"\u003e\u003c/label\u003e\n    \u003clabel\u003eemail \u003cinput type=\"text\" name=\"email\"\u003e\u003c/label\u003e\n    \u003clabel\u003emessage \u003cinput type=\"text\" name=\"message\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eお問い合わせフォームと完了画面\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e受付完了\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ename \u003cinput type=\"text\" name=\"name\"\u003e\u003c/label\u003e\n    \u003clabel\u003eemail \u003cinput type=\"text\" name=\"email\"\u003e\u003c/label\u003e\n    \u003clabel\u003emessage \u003cinput type=\"text\" name=\"message\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027name\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027email\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027message\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  422,
        "category":  "PHP複合",
        "title":  "会議室予約フォームと時間帯チェック",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "会議室予約フォームと時間帯チェックを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "会議室予約フォームと時間帯チェックのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e会議室予約フォームと時間帯チェック\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e予約確定\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eroom \u003cinput type=\"text\" name=\"room\"\u003e\u003c/label\u003e\n    \u003clabel\u003edate \u003cinput type=\"text\" name=\"date\"\u003e\u003c/label\u003e\n    \u003clabel\u003etime_slot \u003cinput type=\"text\" name=\"time_slot\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e会議室予約フォームと時間帯チェック\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e予約確定\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eroom \u003cinput type=\"text\" name=\"room\"\u003e\u003c/label\u003e\n    \u003clabel\u003edate \u003cinput type=\"text\" name=\"date\"\u003e\u003c/label\u003e\n    \u003clabel\u003etime_slot \u003cinput type=\"text\" name=\"time_slot\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027room\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027date\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027time_slot\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  423,
        "category":  "PHP複合",
        "title":  "イベント参加申込と人数制限",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "イベント参加申込と人数制限を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "イベント参加申込と人数制限のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eイベント参加申込と人数制限\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e申込済\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eparticipant \u003cinput type=\"text\" name=\"participant\"\u003e\u003c/label\u003e\n    \u003clabel\u003eemail \u003cinput type=\"text\" name=\"email\"\u003e\u003c/label\u003e\n    \u003clabel\u003eguests \u003cinput type=\"text\" name=\"guests\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eイベント参加申込と人数制限\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e申込済\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eparticipant \u003cinput type=\"text\" name=\"participant\"\u003e\u003c/label\u003e\n    \u003clabel\u003eemail \u003cinput type=\"text\" name=\"email\"\u003e\u003c/label\u003e\n    \u003clabel\u003eguests \u003cinput type=\"text\" name=\"guests\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027participant\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027email\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027guests\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  424,
        "category":  "PHP複合",
        "title":  "資料請求フォームと送付方法選択",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "資料請求フォームと送付方法選択を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "資料請求フォームと送付方法選択のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e資料請求フォームと送付方法選択\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e資料請求\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ecompany \u003cinput type=\"text\" name=\"company\"\u003e\u003c/label\u003e\n    \u003clabel\u003edept \u003cinput type=\"text\" name=\"dept\"\u003e\u003c/label\u003e\n    \u003clabel\u003edelivery \u003cinput type=\"text\" name=\"delivery\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e資料請求フォームと送付方法選択\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e資料請求\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ecompany \u003cinput type=\"text\" name=\"company\"\u003e\u003c/label\u003e\n    \u003clabel\u003edept \u003cinput type=\"text\" name=\"dept\"\u003e\u003c/label\u003e\n    \u003clabel\u003edelivery \u003cinput type=\"text\" name=\"delivery\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027company\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027dept\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027delivery\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  425,
        "category":  "PHP複合",
        "title":  "見積もり依頼フォームと概算表示",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "見積もり依頼フォームと概算表示を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "見積もり依頼フォームと概算表示のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e見積もり依頼フォームと概算表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e見積もり\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eplan \u003cinput type=\"text\" name=\"plan\"\u003e\u003c/label\u003e\n    \u003clabel\u003eusers \u003cinput type=\"text\" name=\"users\"\u003e\u003c/label\u003e\n    \u003clabel\u003emonths \u003cinput type=\"text\" name=\"months\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e見積もり依頼フォームと概算表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e見積もり\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eplan \u003cinput type=\"text\" name=\"plan\"\u003e\u003c/label\u003e\n    \u003clabel\u003eusers \u003cinput type=\"text\" name=\"users\"\u003e\u003c/label\u003e\n    \u003clabel\u003emonths \u003cinput type=\"text\" name=\"months\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027plan\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027users\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027months\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  426,
        "category":  "PHP複合",
        "title":  "来店予約フォームと店舗選択",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "来店予約フォームと店舗選択を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "来店予約フォームと店舗選択のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e来店予約フォームと店舗選択\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e来店予約\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003estore \u003cinput type=\"text\" name=\"store\"\u003e\u003c/label\u003e\n    \u003clabel\u003evisit_date \u003cinput type=\"text\" name=\"visit_date\"\u003e\u003c/label\u003e\n    \u003clabel\u003etel \u003cinput type=\"text\" name=\"tel\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e来店予約フォームと店舗選択\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e来店予約\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003estore \u003cinput type=\"text\" name=\"store\"\u003e\u003c/label\u003e\n    \u003clabel\u003evisit_date \u003cinput type=\"text\" name=\"visit_date\"\u003e\u003c/label\u003e\n    \u003clabel\u003etel \u003cinput type=\"text\" name=\"tel\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027store\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027visit_date\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027tel\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  427,
        "category":  "PHP複合",
        "title":  "顧客アンケート回答と集計表示",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "顧客アンケート回答と集計表示を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "顧客アンケート回答と集計表示のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e顧客アンケート回答と集計表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e回答済\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003esatisfaction \u003cinput type=\"text\" name=\"satisfaction\"\u003e\u003c/label\u003e\n    \u003clabel\u003erecommend \u003cinput type=\"text\" name=\"recommend\"\u003e\u003c/label\u003e\n    \u003clabel\u003efeedback \u003cinput type=\"text\" name=\"feedback\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e顧客アンケート回答と集計表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e回答済\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003esatisfaction \u003cinput type=\"text\" name=\"satisfaction\"\u003e\u003c/label\u003e\n    \u003clabel\u003erecommend \u003cinput type=\"text\" name=\"recommend\"\u003e\u003c/label\u003e\n    \u003clabel\u003efeedback \u003cinput type=\"text\" name=\"feedback\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027satisfaction\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027recommend\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027feedback\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  428,
        "category":  "PHP複合",
        "title":  "サポートチケット起票と優先度",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "サポートチケット起票と優先度を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "サポートチケット起票と優先度のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eサポートチケット起票と優先度\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e起票\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003esubject \u003cinput type=\"text\" name=\"subject\"\u003e\u003c/label\u003e\n    \u003clabel\u003epriority \u003cinput type=\"text\" name=\"priority\"\u003e\u003c/label\u003e\n    \u003clabel\u003edetail \u003cinput type=\"text\" name=\"detail\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eサポートチケット起票と優先度\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e起票\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003esubject \u003cinput type=\"text\" name=\"subject\"\u003e\u003c/label\u003e\n    \u003clabel\u003epriority \u003cinput type=\"text\" name=\"priority\"\u003e\u003c/label\u003e\n    \u003clabel\u003edetail \u003cinput type=\"text\" name=\"detail\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027subject\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027priority\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027detail\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  429,
        "category":  "PHP複合",
        "title":  "採用応募フォームとスキル入力",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "採用応募フォームとスキル入力を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "採用応募フォームとスキル入力のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e採用応募フォームとスキル入力\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e応募\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eapplicant \u003cinput type=\"text\" name=\"applicant\"\u003e\u003c/label\u003e\n    \u003clabel\u003eposition \u003cinput type=\"text\" name=\"position\"\u003e\u003c/label\u003e\n    \u003clabel\u003eexperience \u003cinput type=\"text\" name=\"experience\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e採用応募フォームとスキル入力\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e応募\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eapplicant \u003cinput type=\"text\" name=\"applicant\"\u003e\u003c/label\u003e\n    \u003clabel\u003eposition \u003cinput type=\"text\" name=\"position\"\u003e\u003c/label\u003e\n    \u003clabel\u003eexperience \u003cinput type=\"text\" name=\"experience\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027applicant\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027position\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027experience\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  430,
        "category":  "PHP複合",
        "title":  "ワークショップ申込一覧テーブル",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "ワークショップ申込一覧テーブルを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "ワークショップ申込一覧テーブルのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eワークショップ申込一覧テーブル\u003c/h3\u003e\u003cspan class=\"badge\"\u003e募集中\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003etitle\u003c/th\u003e\u003cth\u003einstructor\u003c/th\u003e\u003cth\u003eseats\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eワークショップ申込一覧テーブル\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e募集中\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003etitle\u003c/th\u003e\u003cth\u003einstructor\u003c/th\u003e\u003cth\u003eseats\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027title\u0027 =\u003e \u0027サンプルA\u0027, \u0027instructor\u0027 =\u003e \u0027値1\u0027, \u0027seats\u0027 =\u003e \u0027完了\u0027],\n  [\u0027title\u0027 =\u003e \u0027サンプルB\u0027, \u0027instructor\u0027 =\u003e \u0027値2\u0027, \u0027seats\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eワークショップ申込一覧テーブル\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e募集中\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003etitle\u003c/th\u003e\u003cth\u003einstructor\u003c/th\u003e\u003cth\u003eseats\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027title\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027instructor\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027seats\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027title\u0027 =\u003e \u0027サンプルA\u0027, \u0027instructor\u0027 =\u003e \u0027値1\u0027, \u0027seats\u0027 =\u003e \u0027完了\u0027],\n  [\u0027title\u0027 =\u003e \u0027サンプルB\u0027, \u0027instructor\u0027 =\u003e \u0027値2\u0027, \u0027seats\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  431,
        "category":  "PHP複合",
        "title":  "ブログ記事一覧と公開日表示",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "ブログ記事一覧と公開日表示を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "ブログ記事一覧と公開日表示のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eブログ記事一覧と公開日表示\u003c/h3\u003e\u003cspan class=\"badge\"\u003e公開中\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003etitle\u003c/th\u003e\u003cth\u003eauthor\u003c/th\u003e\u003cth\u003epublished_at\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eブログ記事一覧と公開日表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e公開中\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003etitle\u003c/th\u003e\u003cth\u003eauthor\u003c/th\u003e\u003cth\u003epublished_at\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027title\u0027 =\u003e \u0027サンプルA\u0027, \u0027author\u0027 =\u003e \u0027値1\u0027, \u0027published_at\u0027 =\u003e \u0027完了\u0027],\n  [\u0027title\u0027 =\u003e \u0027サンプルB\u0027, \u0027author\u0027 =\u003e \u0027値2\u0027, \u0027published_at\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eブログ記事一覧と公開日表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e公開中\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003etitle\u003c/th\u003e\u003cth\u003eauthor\u003c/th\u003e\u003cth\u003epublished_at\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027title\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027author\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027published_at\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027title\u0027 =\u003e \u0027サンプルA\u0027, \u0027author\u0027 =\u003e \u0027値1\u0027, \u0027published_at\u0027 =\u003e \u0027完了\u0027],\n  [\u0027title\u0027 =\u003e \u0027サンプルB\u0027, \u0027author\u0027 =\u003e \u0027値2\u0027, \u0027published_at\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  432,
        "category":  "PHP複合",
        "title":  "新規記事投稿とプレビュー出力",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "新規記事投稿とプレビュー出力を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "新規記事投稿とプレビュー出力のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e新規記事投稿とプレビュー出力\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e投稿\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003etitle \u003cinput type=\"text\" name=\"title\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecategory \u003cinput type=\"text\" name=\"category\"\u003e\u003c/label\u003e\n    \u003clabel\u003ebody \u003cinput type=\"text\" name=\"body\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e新規記事投稿とプレビュー出力\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e投稿\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003etitle \u003cinput type=\"text\" name=\"title\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecategory \u003cinput type=\"text\" name=\"category\"\u003e\u003c/label\u003e\n    \u003clabel\u003ebody \u003cinput type=\"text\" name=\"body\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027title\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027category\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027body\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  433,
        "category":  "PHP複合",
        "title":  "記事コメント投稿とXSS対策",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "記事コメント投稿とXSS対策を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "記事コメント投稿とXSS対策のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e記事コメント投稿とXSS対策\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eコメント\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ehandle \u003cinput type=\"text\" name=\"handle\"\u003e\u003c/label\u003e\n    \u003clabel\u003epost_id \u003cinput type=\"text\" name=\"post_id\"\u003e\u003c/label\u003e\n    \u003clabel\u003econtent \u003cinput type=\"text\" name=\"content\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e記事コメント投稿とXSS対策\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eコメント\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ehandle \u003cinput type=\"text\" name=\"handle\"\u003e\u003c/label\u003e\n    \u003clabel\u003epost_id \u003cinput type=\"text\" name=\"post_id\"\u003e\u003c/label\u003e\n    \u003clabel\u003econtent \u003cinput type=\"text\" name=\"content\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027handle\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027post_id\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027content\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  434,
        "category":  "PHP複合",
        "title":  "タグ別記事検索と件数表示",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "タグ別記事検索と件数表示を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "タグ別記事検索と件数表示のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eタグ別記事検索と件数表示\u003c/h3\u003e\u003cspan class=\"badge\"\u003e検索結果\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003etag\u003c/th\u003e\u003cth\u003ekeyword\u003c/th\u003e\u003cth\u003esort\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eタグ別記事検索と件数表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e検索結果\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003etag\u003c/th\u003e\u003cth\u003ekeyword\u003c/th\u003e\u003cth\u003esort\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027tag\u0027 =\u003e \u0027サンプルA\u0027, \u0027keyword\u0027 =\u003e \u0027値1\u0027, \u0027sort\u0027 =\u003e \u0027完了\u0027],\n  [\u0027tag\u0027 =\u003e \u0027サンプルB\u0027, \u0027keyword\u0027 =\u003e \u0027値2\u0027, \u0027sort\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eタグ別記事検索と件数表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e検索結果\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003etag\u003c/th\u003e\u003cth\u003ekeyword\u003c/th\u003e\u003cth\u003esort\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027tag\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027keyword\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027sort\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027tag\u0027 =\u003e \u0027サンプルA\u0027, \u0027keyword\u0027 =\u003e \u0027値1\u0027, \u0027sort\u0027 =\u003e \u0027完了\u0027],\n  [\u0027tag\u0027 =\u003e \u0027サンプルB\u0027, \u0027keyword\u0027 =\u003e \u0027値2\u0027, \u0027sort\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  435,
        "category":  "PHP複合",
        "title":  "記事下書き保存とステータス管理",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "記事下書き保存とステータス管理を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "記事下書き保存とステータス管理のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e記事下書き保存とステータス管理\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e下書き\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003etitle \u003cinput type=\"text\" name=\"title\"\u003e\u003c/label\u003e\n    \u003clabel\u003eslug \u003cinput type=\"text\" name=\"slug\"\u003e\u003c/label\u003e\n    \u003clabel\u003estatus \u003cinput type=\"text\" name=\"status\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e記事下書き保存とステータス管理\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e下書き\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003etitle \u003cinput type=\"text\" name=\"title\"\u003e\u003c/label\u003e\n    \u003clabel\u003eslug \u003cinput type=\"text\" name=\"slug\"\u003e\u003c/label\u003e\n    \u003clabel\u003estatus \u003cinput type=\"text\" name=\"status\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027title\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027slug\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027status\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "session"
                 ]
    },
    {
        "id":  436,
        "category":  "PHP複合",
        "title":  "カテゴリ別記事絞り込み",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "カテゴリ別記事絞り込みを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "カテゴリ別記事絞り込みのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eカテゴリ別記事絞り込み\u003c/h3\u003e\u003cspan class=\"badge\"\u003e絞り込み\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003ecategory\u003c/th\u003e\u003cth\u003elimit\u003c/th\u003e\u003cth\u003eorder\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eカテゴリ別記事絞り込み\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e絞り込み\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003ecategory\u003c/th\u003e\u003cth\u003elimit\u003c/th\u003e\u003cth\u003eorder\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027category\u0027 =\u003e \u0027サンプルA\u0027, \u0027limit\u0027 =\u003e \u0027値1\u0027, \u0027order\u0027 =\u003e \u0027完了\u0027],\n  [\u0027category\u0027 =\u003e \u0027サンプルB\u0027, \u0027limit\u0027 =\u003e \u0027値2\u0027, \u0027order\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eカテゴリ別記事絞り込み\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e絞り込み\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003ecategory\u003c/th\u003e\u003cth\u003elimit\u003c/th\u003e\u003cth\u003eorder\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027category\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027limit\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027order\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027category\u0027 =\u003e \u0027サンプルA\u0027, \u0027limit\u0027 =\u003e \u0027値1\u0027, \u0027order\u0027 =\u003e \u0027完了\u0027],\n  [\u0027category\u0027 =\u003e \u0027サンプルB\u0027, \u0027limit\u0027 =\u003e \u0027値2\u0027, \u0027order\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  437,
        "category":  "PHP複合",
        "title":  "記事公開ステータス一括更新",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "記事公開ステータス一括更新を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "記事公開ステータス一括更新のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003e記事公開ステータス一括更新\u003c/h3\u003e\u003cspan class=\"badge\"\u003e更新\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003epost_id\u003c/th\u003e\u003cth\u003eold_status\u003c/th\u003e\u003cth\u003enew_status\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e記事公開ステータス一括更新\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e更新\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003epost_id\u003c/th\u003e\u003cth\u003eold_status\u003c/th\u003e\u003cth\u003enew_status\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027post_id\u0027 =\u003e \u0027サンプルA\u0027, \u0027old_status\u0027 =\u003e \u0027値1\u0027, \u0027new_status\u0027 =\u003e \u0027完了\u0027],\n  [\u0027post_id\u0027 =\u003e \u0027サンプルB\u0027, \u0027old_status\u0027 =\u003e \u0027値2\u0027, \u0027new_status\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e記事公開ステータス一括更新\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e更新\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003epost_id\u003c/th\u003e\u003cth\u003eold_status\u003c/th\u003e\u003cth\u003enew_status\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027post_id\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027old_status\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027new_status\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// post 処理と配列データ準備\n$rows = [\n  [\u0027post_id\u0027 =\u003e \u0027サンプルA\u0027, \u0027old_status\u0027 =\u003e \u0027値1\u0027, \u0027new_status\u0027 =\u003e \u0027完了\u0027],\n  [\u0027post_id\u0027 =\u003e \u0027サンプルB\u0027, \u0027old_status\u0027 =\u003e \u0027値2\u0027, \u0027new_status\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  438,
        "category":  "PHP複合",
        "title":  "ページネーション付き記事一覧",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "ページネーション付き記事一覧を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "ページネーション付き記事一覧のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eページネーション付き記事一覧\u003c/h3\u003e\u003cspan class=\"badge\"\u003e一覧\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003epage\u003c/th\u003e\u003cth\u003eper_page\u003c/th\u003e\u003cth\u003etotal\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eページネーション付き記事一覧\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e一覧\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003epage\u003c/th\u003e\u003cth\u003eper_page\u003c/th\u003e\u003cth\u003etotal\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027page\u0027 =\u003e \u0027サンプルA\u0027, \u0027per_page\u0027 =\u003e \u0027値1\u0027, \u0027total\u0027 =\u003e \u0027完了\u0027],\n  [\u0027page\u0027 =\u003e \u0027サンプルB\u0027, \u0027per_page\u0027 =\u003e \u0027値2\u0027, \u0027total\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eページネーション付き記事一覧\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e一覧\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003epage\u003c/th\u003e\u003cth\u003eper_page\u003c/th\u003e\u003cth\u003etotal\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027page\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027per_page\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027total\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027page\u0027 =\u003e \u0027サンプルA\u0027, \u0027per_page\u0027 =\u003e \u0027値1\u0027, \u0027total\u0027 =\u003e \u0027完了\u0027],\n  [\u0027page\u0027 =\u003e \u0027サンプルB\u0027, \u0027per_page\u0027 =\u003e \u0027値2\u0027, \u0027total\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  439,
        "category":  "PHP複合",
        "title":  "関連記事リストの自動抽出",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "関連記事リストの自動抽出を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "関連記事リストの自動抽出のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003e関連記事リストの自動抽出\u003c/h3\u003e\u003cspan class=\"badge\"\u003e関連\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003ebase_tag\u003c/th\u003e\u003cth\u003etitle\u003c/th\u003e\u003cth\u003eviews\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e関連記事リストの自動抽出\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e関連\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003ebase_tag\u003c/th\u003e\u003cth\u003etitle\u003c/th\u003e\u003cth\u003eviews\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027base_tag\u0027 =\u003e \u0027サンプルA\u0027, \u0027title\u0027 =\u003e \u0027値1\u0027, \u0027views\u0027 =\u003e \u0027完了\u0027],\n  [\u0027base_tag\u0027 =\u003e \u0027サンプルB\u0027, \u0027title\u0027 =\u003e \u0027値2\u0027, \u0027views\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e関連記事リストの自動抽出\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e関連\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003ebase_tag\u003c/th\u003e\u003cth\u003etitle\u003c/th\u003e\u003cth\u003eviews\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027base_tag\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027title\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027views\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027base_tag\u0027 =\u003e \u0027サンプルA\u0027, \u0027title\u0027 =\u003e \u0027値1\u0027, \u0027views\u0027 =\u003e \u0027完了\u0027],\n  [\u0027base_tag\u0027 =\u003e \u0027サンプルB\u0027, \u0027title\u0027 =\u003e \u0027値2\u0027, \u0027views\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  440,
        "category":  "PHP複合",
        "title":  "JSONフィード生成と記事データ出力",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "JSONフィード生成と記事データ出力を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "JSONフィード生成と記事データ出力のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eJSONフィード生成と記事データ出力\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eJSON\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eid \u003cinput type=\"text\" name=\"id\"\u003e\u003c/label\u003e\n    \u003clabel\u003etitle \u003cinput type=\"text\" name=\"title\"\u003e\u003c/label\u003e\n    \u003clabel\u003eurl \u003cinput type=\"text\" name=\"url\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eJSONフィード生成と記事データ出力\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eJSON\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eid \u003cinput type=\"text\" name=\"id\"\u003e\u003c/label\u003e\n    \u003clabel\u003etitle \u003cinput type=\"text\" name=\"title\"\u003e\u003c/label\u003e\n    \u003clabel\u003eurl \u003cinput type=\"text\" name=\"url\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027id\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027title\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027url\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "json"
                 ]
    },
    {
        "id":  441,
        "category":  "PHP複合",
        "title":  "セッション利用の簡易カート",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "セッション利用の簡易カートを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "セッション利用の簡易カートのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eセッション利用の簡易カート\u003c/h3\u003e\u003cspan class=\"badge\"\u003eSession\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eitem\u003c/th\u003e\u003cth\u003eprice\u003c/th\u003e\u003cth\u003ecount\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eセッション利用の簡易カート\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eSession\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eitem\u003c/th\u003e\u003cth\u003eprice\u003c/th\u003e\u003cth\u003ecount\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027item\u0027 =\u003e \u0027サンプルA\u0027, \u0027price\u0027 =\u003e \u0027値1\u0027, \u0027count\u0027 =\u003e \u0027完了\u0027],\n  [\u0027item\u0027 =\u003e \u0027サンプルB\u0027, \u0027price\u0027 =\u003e \u0027値2\u0027, \u0027count\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eセッション利用の簡易カート\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eSession\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eitem\u003c/th\u003e\u003cth\u003eprice\u003c/th\u003e\u003cth\u003ecount\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027item\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027price\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027count\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// session 処理と配列データ準備\n$rows = [\n  [\u0027item\u0027 =\u003e \u0027サンプルA\u0027, \u0027price\u0027 =\u003e \u0027値1\u0027, \u0027count\u0027 =\u003e \u0027完了\u0027],\n  [\u0027item\u0027 =\u003e \u0027サンプルB\u0027, \u0027price\u0027 =\u003e \u0027値2\u0027, \u0027count\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "session"
                 ]
    },
    {
        "id":  442,
        "category":  "PHP複合",
        "title":  "フラッシュメッセージ表示制御",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "フラッシュメッセージ表示制御を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "フラッシュメッセージ表示制御のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eフラッシュメッセージ表示制御\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e通知\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003etype \u003cinput type=\"text\" name=\"type\"\u003e\u003c/label\u003e\n    \u003clabel\u003emessage \u003cinput type=\"text\" name=\"message\"\u003e\u003c/label\u003e\n    \u003clabel\u003etarget \u003cinput type=\"text\" name=\"target\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eフラッシュメッセージ表示制御\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e通知\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003etype \u003cinput type=\"text\" name=\"type\"\u003e\u003c/label\u003e\n    \u003clabel\u003emessage \u003cinput type=\"text\" name=\"message\"\u003e\u003c/label\u003e\n    \u003clabel\u003etarget \u003cinput type=\"text\" name=\"target\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027type\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027message\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027target\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "session"
                 ]
    },
    {
        "id":  443,
        "category":  "PHP複合",
        "title":  "多段階フォームのステップ保持",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "多段階フォームのステップ保持を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "多段階フォームのステップ保持のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e多段階フォームのステップ保持\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eStep2\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003estep1_name \u003cinput type=\"text\" name=\"step1_name\"\u003e\u003c/label\u003e\n    \u003clabel\u003estep2_plan \u003cinput type=\"text\" name=\"step2_plan\"\u003e\u003c/label\u003e\n    \u003clabel\u003econfirm \u003cinput type=\"text\" name=\"confirm\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e多段階フォームのステップ保持\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eStep2\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003estep1_name \u003cinput type=\"text\" name=\"step1_name\"\u003e\u003c/label\u003e\n    \u003clabel\u003estep2_plan \u003cinput type=\"text\" name=\"step2_plan\"\u003e\u003c/label\u003e\n    \u003clabel\u003econfirm \u003cinput type=\"text\" name=\"confirm\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027step1_name\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027step2_plan\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027confirm\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "session"
                 ]
    },
    {
        "id":  444,
        "category":  "PHP複合",
        "title":  "Cookieによるテーマカラー切替",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "Cookieによるテーマカラー切替を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "Cookieによるテーマカラー切替のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eCookieによるテーマカラー切替\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eCookie\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003etheme \u003cinput type=\"text\" name=\"theme\"\u003e\u003c/label\u003e\n    \u003clabel\u003efont_size \u003cinput type=\"text\" name=\"font_size\"\u003e\u003c/label\u003e\n    \u003clabel\u003esaved \u003cinput type=\"text\" name=\"saved\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eCookieによるテーマカラー切替\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eCookie\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003etheme \u003cinput type=\"text\" name=\"theme\"\u003e\u003c/label\u003e\n    \u003clabel\u003efont_size \u003cinput type=\"text\" name=\"font_size\"\u003e\u003c/label\u003e\n    \u003clabel\u003esaved \u003cinput type=\"text\" name=\"saved\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027theme\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027font_size\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027saved\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "session"
                 ]
    },
    {
        "id":  445,
        "category":  "PHP複合",
        "title":  "最近閲覧した商品の履歴表示",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "最近閲覧した商品の履歴表示を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "最近閲覧した商品の履歴表示のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003e最近閲覧した商品の履歴表示\u003c/h3\u003e\u003cspan class=\"badge\"\u003e履歴\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eitem_id\u003c/th\u003e\u003cth\u003ename\u003c/th\u003e\u003cth\u003eviewed_at\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e最近閲覧した商品の履歴表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e履歴\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eitem_id\u003c/th\u003e\u003cth\u003ename\u003c/th\u003e\u003cth\u003eviewed_at\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027item_id\u0027 =\u003e \u0027サンプルA\u0027, \u0027name\u0027 =\u003e \u0027値1\u0027, \u0027viewed_at\u0027 =\u003e \u0027完了\u0027],\n  [\u0027item_id\u0027 =\u003e \u0027サンプルB\u0027, \u0027name\u0027 =\u003e \u0027値2\u0027, \u0027viewed_at\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e最近閲覧した商品の履歴表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e履歴\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eitem_id\u003c/th\u003e\u003cth\u003ename\u003c/th\u003e\u003cth\u003eviewed_at\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027item_id\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027name\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027viewed_at\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// session 処理と配列データ準備\n$rows = [\n  [\u0027item_id\u0027 =\u003e \u0027サンプルA\u0027, \u0027name\u0027 =\u003e \u0027値1\u0027, \u0027viewed_at\u0027 =\u003e \u0027完了\u0027],\n  [\u0027item_id\u0027 =\u003e \u0027サンプルB\u0027, \u0027name\u0027 =\u003e \u0027値2\u0027, \u0027viewed_at\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "session"
                 ]
    },
    {
        "id":  446,
        "category":  "PHP複合",
        "title":  "CSRFトークン生成と検証",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "CSRFトークン生成と検証を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "CSRFトークン生成と検証のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eCSRFトークン生成と検証\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eCSRF対策\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003etoken \u003cinput type=\"text\" name=\"token\"\u003e\u003c/label\u003e\n    \u003clabel\u003eposted_token \u003cinput type=\"text\" name=\"posted_token\"\u003e\u003c/label\u003e\n    \u003clabel\u003eaction \u003cinput type=\"text\" name=\"action\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eCSRFトークン生成と検証\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eCSRF対策\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003etoken \u003cinput type=\"text\" name=\"token\"\u003e\u003c/label\u003e\n    \u003clabel\u003eposted_token \u003cinput type=\"text\" name=\"posted_token\"\u003e\u003c/label\u003e\n    \u003clabel\u003eaction \u003cinput type=\"text\" name=\"action\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027token\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027posted_token\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027action\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "session"
                 ]
    },
    {
        "id":  447,
        "category":  "PHP複合",
        "title":  "ログイン試行回数制限カウンター",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "ログイン試行回数制限カウンターを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "ログイン試行回数制限カウンターのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eログイン試行回数制限カウンター\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e制限\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003euser \u003cinput type=\"text\" name=\"user\"\u003e\u003c/label\u003e\n    \u003clabel\u003eattempts \u003cinput type=\"text\" name=\"attempts\"\u003e\u003c/label\u003e\n    \u003clabel\u003elocked \u003cinput type=\"text\" name=\"locked\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eログイン試行回数制限カウンター\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e制限\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003euser \u003cinput type=\"text\" name=\"user\"\u003e\u003c/label\u003e\n    \u003clabel\u003eattempts \u003cinput type=\"text\" name=\"attempts\"\u003e\u003c/label\u003e\n    \u003clabel\u003elocked \u003cinput type=\"text\" name=\"locked\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027user\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027attempts\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027locked\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "session"
                 ]
    },
    {
        "id":  448,
        "category":  "PHP複合",
        "title":  "フォーム入力値の一時保存",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "フォーム入力値の一時保存を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "フォーム入力値の一時保存のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eフォーム入力値の一時保存\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e一時保存\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003etitle \u003cinput type=\"text\" name=\"title\"\u003e\u003c/label\u003e\n    \u003clabel\u003ememo \u003cinput type=\"text\" name=\"memo\"\u003e\u003c/label\u003e\n    \u003clabel\u003eupdated \u003cinput type=\"text\" name=\"updated\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eフォーム入力値の一時保存\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e一時保存\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003etitle \u003cinput type=\"text\" name=\"title\"\u003e\u003c/label\u003e\n    \u003clabel\u003ememo \u003cinput type=\"text\" name=\"memo\"\u003e\u003c/label\u003e\n    \u003clabel\u003eupdated \u003cinput type=\"text\" name=\"updated\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027title\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027memo\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027updated\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "session"
                 ]
    },
    {
        "id":  449,
        "category":  "PHP複合",
        "title":  "表示言語のCookie切替",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "表示言語のCookie切替を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "表示言語のCookie切替のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e表示言語のCookie切替\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e言語設定\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003elang \u003cinput type=\"text\" name=\"lang\"\u003e\u003c/label\u003e\n    \u003clabel\u003egreeting \u003cinput type=\"text\" name=\"greeting\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecurrency \u003cinput type=\"text\" name=\"currency\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e表示言語のCookie切替\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e言語設定\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003elang \u003cinput type=\"text\" name=\"lang\"\u003e\u003c/label\u003e\n    \u003clabel\u003egreeting \u003cinput type=\"text\" name=\"greeting\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecurrency \u003cinput type=\"text\" name=\"currency\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027lang\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027greeting\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027currency\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "session"
                 ]
    },
    {
        "id":  450,
        "category":  "PHP複合",
        "title":  "PRGパターン風の登録結果表示",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "PRGパターン風の登録結果表示を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "PRGパターン風の登録結果表示のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003ePRGパターン風の登録結果表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e完了\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ename \u003cinput type=\"text\" name=\"name\"\u003e\u003c/label\u003e\n    \u003clabel\u003eplan \u003cinput type=\"text\" name=\"plan\"\u003e\u003c/label\u003e\n    \u003clabel\u003estatus \u003cinput type=\"text\" name=\"status\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003ePRGパターン風の登録結果表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e完了\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ename \u003cinput type=\"text\" name=\"name\"\u003e\u003c/label\u003e\n    \u003clabel\u003eplan \u003cinput type=\"text\" name=\"plan\"\u003e\u003c/label\u003e\n    \u003clabel\u003estatus \u003cinput type=\"text\" name=\"status\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027name\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027plan\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027status\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "session"
                 ]
    },
    {
        "id":  451,
        "category":  "PHP複合",
        "title":  "PDOによるユーザー一覧取得",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "PDOによるユーザー一覧取得を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "PDOによるユーザー一覧取得のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003ePDOによるユーザー一覧取得\u003c/h3\u003e\u003cspan class=\"badge\"\u003ePDO\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eid\u003c/th\u003e\u003cth\u003ename\u003c/th\u003e\u003cth\u003erole\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003ePDOによるユーザー一覧取得\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003ePDO\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eid\u003c/th\u003e\u003cth\u003ename\u003c/th\u003e\u003cth\u003erole\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027id\u0027 =\u003e \u0027サンプルA\u0027, \u0027name\u0027 =\u003e \u0027値1\u0027, \u0027role\u0027 =\u003e \u0027完了\u0027],\n  [\u0027id\u0027 =\u003e \u0027サンプルB\u0027, \u0027name\u0027 =\u003e \u0027値2\u0027, \u0027role\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003ePDOによるユーザー一覧取得\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003ePDO\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eid\u003c/th\u003e\u003cth\u003ename\u003c/th\u003e\u003cth\u003erole\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027id\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027name\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027role\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// pdo 処理と配列データ準備\n$rows = [\n  [\u0027id\u0027 =\u003e \u0027サンプルA\u0027, \u0027name\u0027 =\u003e \u0027値1\u0027, \u0027role\u0027 =\u003e \u0027完了\u0027],\n  [\u0027id\u0027 =\u003e \u0027サンプルB\u0027, \u0027name\u0027 =\u003e \u0027値2\u0027, \u0027role\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "pdo"
                 ]
    },
    {
        "id":  452,
        "category":  "PHP複合",
        "title":  "プリペアドステートメント検索",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "プリペアドステートメント検索を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "プリペアドステートメント検索のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eプリペアドステートメント検索\u003c/h3\u003e\u003cspan class=\"badge\"\u003e安全検索\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003ekeyword\u003c/th\u003e\u003cth\u003ecategory\u003c/th\u003e\u003cth\u003eresults\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eプリペアドステートメント検索\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e安全検索\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003ekeyword\u003c/th\u003e\u003cth\u003ecategory\u003c/th\u003e\u003cth\u003eresults\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027keyword\u0027 =\u003e \u0027サンプルA\u0027, \u0027category\u0027 =\u003e \u0027値1\u0027, \u0027results\u0027 =\u003e \u0027完了\u0027],\n  [\u0027keyword\u0027 =\u003e \u0027サンプルB\u0027, \u0027category\u0027 =\u003e \u0027値2\u0027, \u0027results\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eプリペアドステートメント検索\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e安全検索\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003ekeyword\u003c/th\u003e\u003cth\u003ecategory\u003c/th\u003e\u003cth\u003eresults\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027keyword\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027category\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027results\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// pdo 処理と配列データ準備\n$rows = [\n  [\u0027keyword\u0027 =\u003e \u0027サンプルA\u0027, \u0027category\u0027 =\u003e \u0027値1\u0027, \u0027results\u0027 =\u003e \u0027完了\u0027],\n  [\u0027keyword\u0027 =\u003e \u0027サンプルB\u0027, \u0027category\u0027 =\u003e \u0027値2\u0027, \u0027results\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "pdo"
                 ]
    },
    {
        "id":  453,
        "category":  "PHP複合",
        "title":  "PDOによる新規レコードINSERT",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "PDOによる新規レコードINSERTを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "PDOによる新規レコードINSERTのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003ePDOによる新規レコードINSERT\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eINSERT\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ename \u003cinput type=\"text\" name=\"name\"\u003e\u003c/label\u003e\n    \u003clabel\u003eemail \u003cinput type=\"text\" name=\"email\"\u003e\u003c/label\u003e\n    \u003clabel\u003edept \u003cinput type=\"text\" name=\"dept\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003ePDOによる新規レコードINSERT\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eINSERT\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ename \u003cinput type=\"text\" name=\"name\"\u003e\u003c/label\u003e\n    \u003clabel\u003eemail \u003cinput type=\"text\" name=\"email\"\u003e\u003c/label\u003e\n    \u003clabel\u003edept \u003cinput type=\"text\" name=\"dept\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027name\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027email\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027dept\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "pdo"
                 ]
    },
    {
        "id":  454,
        "category":  "PHP複合",
        "title":  "PDOによる既存レコードUPDATE",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "PDOによる既存レコードUPDATEを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "PDOによる既存レコードUPDATEのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003ePDOによる既存レコードUPDATE\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eUPDATE\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eid \u003cinput type=\"text\" name=\"id\"\u003e\u003c/label\u003e\n    \u003clabel\u003ename \u003cinput type=\"text\" name=\"name\"\u003e\u003c/label\u003e\n    \u003clabel\u003estatus \u003cinput type=\"text\" name=\"status\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003ePDOによる既存レコードUPDATE\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eUPDATE\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eid \u003cinput type=\"text\" name=\"id\"\u003e\u003c/label\u003e\n    \u003clabel\u003ename \u003cinput type=\"text\" name=\"name\"\u003e\u003c/label\u003e\n    \u003clabel\u003estatus \u003cinput type=\"text\" name=\"status\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027id\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027name\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027status\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "pdo"
                 ]
    },
    {
        "id":  455,
        "category":  "PHP複合",
        "title":  "PDOによるレコードDELETE確認",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "PDOによるレコードDELETE確認を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "PDOによるレコードDELETE確認のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003ePDOによるレコードDELETE確認\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eDELETE\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eid \u003cinput type=\"text\" name=\"id\"\u003e\u003c/label\u003e\n    \u003clabel\u003etarget_name \u003cinput type=\"text\" name=\"target_name\"\u003e\u003c/label\u003e\n    \u003clabel\u003econfirm \u003cinput type=\"text\" name=\"confirm\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003ePDOによるレコードDELETE確認\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eDELETE\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eid \u003cinput type=\"text\" name=\"id\"\u003e\u003c/label\u003e\n    \u003clabel\u003etarget_name \u003cinput type=\"text\" name=\"target_name\"\u003e\u003c/label\u003e\n    \u003clabel\u003econfirm \u003cinput type=\"text\" name=\"confirm\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027id\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027target_name\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027confirm\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "pdo"
                 ]
    },
    {
        "id":  456,
        "category":  "PHP複合",
        "title":  "PDOトランザクションによる振込処理",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "PDOトランザクションによる振込処理を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "PDOトランザクションによる振込処理のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003ePDOトランザクションによる振込処理\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eTX完了\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003efrom_id \u003cinput type=\"text\" name=\"from_id\"\u003e\u003c/label\u003e\n    \u003clabel\u003eto_id \u003cinput type=\"text\" name=\"to_id\"\u003e\u003c/label\u003e\n    \u003clabel\u003eamount \u003cinput type=\"text\" name=\"amount\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003ePDOトランザクションによる振込処理\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eTX完了\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003efrom_id \u003cinput type=\"text\" name=\"from_id\"\u003e\u003c/label\u003e\n    \u003clabel\u003eto_id \u003cinput type=\"text\" name=\"to_id\"\u003e\u003c/label\u003e\n    \u003clabel\u003eamount \u003cinput type=\"text\" name=\"amount\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027from_id\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027to_id\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027amount\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "pdo"
                 ]
    },
    {
        "id":  457,
        "category":  "PHP複合",
        "title":  "JOIN結果の注文明細テーブル",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "JOIN結果の注文明細テーブルを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "JOIN結果の注文明細テーブルのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eJOIN結果の注文明細テーブル\u003c/h3\u003e\u003cspan class=\"badge\"\u003eJOIN\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eorder_id\u003c/th\u003e\u003cth\u003euser_name\u003c/th\u003e\u003cth\u003eitem_name\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eJOIN結果の注文明細テーブル\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eJOIN\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eorder_id\u003c/th\u003e\u003cth\u003euser_name\u003c/th\u003e\u003cth\u003eitem_name\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027order_id\u0027 =\u003e \u0027サンプルA\u0027, \u0027user_name\u0027 =\u003e \u0027値1\u0027, \u0027item_name\u0027 =\u003e \u0027完了\u0027],\n  [\u0027order_id\u0027 =\u003e \u0027サンプルB\u0027, \u0027user_name\u0027 =\u003e \u0027値2\u0027, \u0027item_name\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eJOIN結果の注文明細テーブル\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eJOIN\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eorder_id\u003c/th\u003e\u003cth\u003euser_name\u003c/th\u003e\u003cth\u003eitem_name\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027order_id\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027user_name\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027item_name\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// pdo 処理と配列データ準備\n$rows = [\n  [\u0027order_id\u0027 =\u003e \u0027サンプルA\u0027, \u0027user_name\u0027 =\u003e \u0027値1\u0027, \u0027item_name\u0027 =\u003e \u0027完了\u0027],\n  [\u0027order_id\u0027 =\u003e \u0027サンプルB\u0027, \u0027user_name\u0027 =\u003e \u0027値2\u0027, \u0027item_name\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "pdo"
                 ]
    },
    {
        "id":  458,
        "category":  "PHP複合",
        "title":  "PDO集計クエリと部門別人数",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "PDO集計クエリと部門別人数を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "PDO集計クエリと部門別人数のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003ePDO集計クエリと部門別人数\u003c/h3\u003e\u003cspan class=\"badge\"\u003e集計\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003edept\u003c/th\u003e\u003cth\u003emember_count\u003c/th\u003e\u003cth\u003eavg_score\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003ePDO集計クエリと部門別人数\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e集計\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003edept\u003c/th\u003e\u003cth\u003emember_count\u003c/th\u003e\u003cth\u003eavg_score\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027dept\u0027 =\u003e \u0027サンプルA\u0027, \u0027member_count\u0027 =\u003e \u0027値1\u0027, \u0027avg_score\u0027 =\u003e \u0027完了\u0027],\n  [\u0027dept\u0027 =\u003e \u0027サンプルB\u0027, \u0027member_count\u0027 =\u003e \u0027値2\u0027, \u0027avg_score\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003ePDO集計クエリと部門別人数\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e集計\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003edept\u003c/th\u003e\u003cth\u003emember_count\u003c/th\u003e\u003cth\u003eavg_score\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027dept\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027member_count\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027avg_score\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// pdo 処理と配列データ準備\n$rows = [\n  [\u0027dept\u0027 =\u003e \u0027サンプルA\u0027, \u0027member_count\u0027 =\u003e \u0027値1\u0027, \u0027avg_score\u0027 =\u003e \u0027完了\u0027],\n  [\u0027dept\u0027 =\u003e \u0027サンプルB\u0027, \u0027member_count\u0027 =\u003e \u0027値2\u0027, \u0027avg_score\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "pdo"
                 ]
    },
    {
        "id":  459,
        "category":  "PHP複合",
        "title":  "PDOのLIMIT/OFFSETページング",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "PDOのLIMIT/OFFSETページングを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "PDOのLIMIT/OFFSETページングのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003ePDOのLIMIT/OFFSETページング\u003c/h3\u003e\u003cspan class=\"badge\"\u003ePaging\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003epage\u003c/th\u003e\u003cth\u003eoffset\u003c/th\u003e\u003cth\u003erows\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003ePDOのLIMIT/OFFSETページング\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003ePaging\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003epage\u003c/th\u003e\u003cth\u003eoffset\u003c/th\u003e\u003cth\u003erows\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027page\u0027 =\u003e \u0027サンプルA\u0027, \u0027offset\u0027 =\u003e \u0027値1\u0027, \u0027rows\u0027 =\u003e \u0027完了\u0027],\n  [\u0027page\u0027 =\u003e \u0027サンプルB\u0027, \u0027offset\u0027 =\u003e \u0027値2\u0027, \u0027rows\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003ePDOのLIMIT/OFFSETページング\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003ePaging\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003epage\u003c/th\u003e\u003cth\u003eoffset\u003c/th\u003e\u003cth\u003erows\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027page\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027offset\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027rows\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// pdo 処理と配列データ準備\n$rows = [\n  [\u0027page\u0027 =\u003e \u0027サンプルA\u0027, \u0027offset\u0027 =\u003e \u0027値1\u0027, \u0027rows\u0027 =\u003e \u0027完了\u0027],\n  [\u0027page\u0027 =\u003e \u0027サンプルB\u0027, \u0027offset\u0027 =\u003e \u0027値2\u0027, \u0027rows\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "pdo"
                 ]
    },
    {
        "id":  460,
        "category":  "PHP複合",
        "title":  "PDO例外キャッチとエラー表示",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "PDO例外キャッチとエラー表示を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "PDO例外キャッチとエラー表示のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003ePDO例外キャッチとエラー表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e例外処理\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003edsn \u003cinput type=\"text\" name=\"dsn\"\u003e\u003c/label\u003e\n    \u003clabel\u003equery \u003cinput type=\"text\" name=\"query\"\u003e\u003c/label\u003e\n    \u003clabel\u003eerror_msg \u003cinput type=\"text\" name=\"error_msg\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003ePDO例外キャッチとエラー表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e例外処理\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003edsn \u003cinput type=\"text\" name=\"dsn\"\u003e\u003c/label\u003e\n    \u003clabel\u003equery \u003cinput type=\"text\" name=\"query\"\u003e\u003c/label\u003e\n    \u003clabel\u003eerror_msg \u003cinput type=\"text\" name=\"error_msg\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027dsn\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027query\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027error_msg\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "pdo"
                 ]
    },
    {
        "id":  461,
        "category":  "PHP複合",
        "title":  "JSON APIレスポンスの生成",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "JSON APIレスポンスの生成を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "JSON APIレスポンスの生成のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eJSON APIレスポンスの生成\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eAPI\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003estatus \u003cinput type=\"text\" name=\"status\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecode \u003cinput type=\"text\" name=\"code\"\u003e\u003c/label\u003e\n    \u003clabel\u003eitems \u003cinput type=\"text\" name=\"items\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eJSON APIレスポンスの生成\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eAPI\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003estatus \u003cinput type=\"text\" name=\"status\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecode \u003cinput type=\"text\" name=\"code\"\u003e\u003c/label\u003e\n    \u003clabel\u003eitems \u003cinput type=\"text\" name=\"items\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027status\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027code\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027items\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "json"
                 ]
    },
    {
        "id":  462,
        "category":  "PHP複合",
        "title":  "JSONデータのデコードと一覧表示",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "JSONデータのデコードと一覧表示を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "JSONデータのデコードと一覧表示のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eJSONデータのデコードと一覧表示\u003c/h3\u003e\u003cspan class=\"badge\"\u003eDecode\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eid\u003c/th\u003e\u003cth\u003ename\u003c/th\u003e\u003cth\u003escore\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eJSONデータのデコードと一覧表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eDecode\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eid\u003c/th\u003e\u003cth\u003ename\u003c/th\u003e\u003cth\u003escore\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027id\u0027 =\u003e \u0027サンプルA\u0027, \u0027name\u0027 =\u003e \u0027値1\u0027, \u0027score\u0027 =\u003e \u0027完了\u0027],\n  [\u0027id\u0027 =\u003e \u0027サンプルB\u0027, \u0027name\u0027 =\u003e \u0027値2\u0027, \u0027score\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eJSONデータのデコードと一覧表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eDecode\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eid\u003c/th\u003e\u003cth\u003ename\u003c/th\u003e\u003cth\u003escore\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027id\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027name\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027score\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// json 処理と配列データ準備\n$rows = [\n  [\u0027id\u0027 =\u003e \u0027サンプルA\u0027, \u0027name\u0027 =\u003e \u0027値1\u0027, \u0027score\u0027 =\u003e \u0027完了\u0027],\n  [\u0027id\u0027 =\u003e \u0027サンプルB\u0027, \u0027name\u0027 =\u003e \u0027値2\u0027, \u0027score\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "json"
                 ]
    },
    {
        "id":  463,
        "category":  "PHP複合",
        "title":  "CSV形式データの生成とプレビュー",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "CSV形式データの生成とプレビューを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "CSV形式データの生成とプレビューのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eCSV形式データの生成とプレビュー\u003c/h3\u003e\u003cspan class=\"badge\"\u003eCSV\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eid\u003c/th\u003e\u003cth\u003ename\u003c/th\u003e\u003cth\u003eemail\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eCSV形式データの生成とプレビュー\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eCSV\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eid\u003c/th\u003e\u003cth\u003ename\u003c/th\u003e\u003cth\u003eemail\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027id\u0027 =\u003e \u0027サンプルA\u0027, \u0027name\u0027 =\u003e \u0027値1\u0027, \u0027email\u0027 =\u003e \u0027完了\u0027],\n  [\u0027id\u0027 =\u003e \u0027サンプルB\u0027, \u0027name\u0027 =\u003e \u0027値2\u0027, \u0027email\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eCSV形式データの生成とプレビュー\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eCSV\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eid\u003c/th\u003e\u003cth\u003ename\u003c/th\u003e\u003cth\u003eemail\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027id\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027name\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027email\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027id\u0027 =\u003e \u0027サンプルA\u0027, \u0027name\u0027 =\u003e \u0027値1\u0027, \u0027email\u0027 =\u003e \u0027完了\u0027],\n  [\u0027id\u0027 =\u003e \u0027サンプルB\u0027, \u0027name\u0027 =\u003e \u0027値2\u0027, \u0027email\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  464,
        "category":  "PHP複合",
        "title":  "CSV行データのパースとテーブル化",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "CSV行データのパースとテーブル化を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "CSV行データのパースとテーブル化のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eCSV行データのパースとテーブル化\u003c/h3\u003e\u003cspan class=\"badge\"\u003eParse\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003ecol1\u003c/th\u003e\u003cth\u003ecol2\u003c/th\u003e\u003cth\u003ecol3\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eCSV行データのパースとテーブル化\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eParse\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003ecol1\u003c/th\u003e\u003cth\u003ecol2\u003c/th\u003e\u003cth\u003ecol3\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027col1\u0027 =\u003e \u0027サンプルA\u0027, \u0027col2\u0027 =\u003e \u0027値1\u0027, \u0027col3\u0027 =\u003e \u0027完了\u0027],\n  [\u0027col1\u0027 =\u003e \u0027サンプルB\u0027, \u0027col2\u0027 =\u003e \u0027値2\u0027, \u0027col3\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eCSV行データのパースとテーブル化\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eParse\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003ecol1\u003c/th\u003e\u003cth\u003ecol2\u003c/th\u003e\u003cth\u003ecol3\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027col1\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027col2\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027col3\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027col1\u0027 =\u003e \u0027サンプルA\u0027, \u0027col2\u0027 =\u003e \u0027値1\u0027, \u0027col3\u0027 =\u003e \u0027完了\u0027],\n  [\u0027col1\u0027 =\u003e \u0027サンプルB\u0027, \u0027col2\u0027 =\u003e \u0027値2\u0027, \u0027col3\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  465,
        "category":  "PHP複合",
        "title":  "設定配列のJSON保存と読込",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "設定配列のJSON保存と読込を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "設定配列のJSON保存と読込のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e設定配列のJSON保存と読込\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eConfig\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003esite_name \u003cinput type=\"text\" name=\"site_name\"\u003e\u003c/label\u003e\n    \u003clabel\u003edebug \u003cinput type=\"text\" name=\"debug\"\u003e\u003c/label\u003e\n    \u003clabel\u003etimezone \u003cinput type=\"text\" name=\"timezone\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e設定配列のJSON保存と読込\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eConfig\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003esite_name \u003cinput type=\"text\" name=\"site_name\"\u003e\u003c/label\u003e\n    \u003clabel\u003edebug \u003cinput type=\"text\" name=\"debug\"\u003e\u003c/label\u003e\n    \u003clabel\u003etimezone \u003cinput type=\"text\" name=\"timezone\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027site_name\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027debug\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027timezone\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "json"
                 ]
    },
    {
        "id":  466,
        "category":  "PHP複合",
        "title":  "アクセスログ配列の整形表示",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "アクセスログ配列の整形表示を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "アクセスログ配列の整形表示のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eアクセスログ配列の整形表示\u003c/h3\u003e\u003cspan class=\"badge\"\u003eLog\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003etimestamp\u003c/th\u003e\u003cth\u003eip\u003c/th\u003e\u003cth\u003epath\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eアクセスログ配列の整形表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eLog\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003etimestamp\u003c/th\u003e\u003cth\u003eip\u003c/th\u003e\u003cth\u003epath\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027timestamp\u0027 =\u003e \u0027サンプルA\u0027, \u0027ip\u0027 =\u003e \u0027値1\u0027, \u0027path\u0027 =\u003e \u0027完了\u0027],\n  [\u0027timestamp\u0027 =\u003e \u0027サンプルB\u0027, \u0027ip\u0027 =\u003e \u0027値2\u0027, \u0027path\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eアクセスログ配列の整形表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eLog\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003etimestamp\u003c/th\u003e\u003cth\u003eip\u003c/th\u003e\u003cth\u003epath\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027timestamp\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027ip\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027path\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027timestamp\u0027 =\u003e \u0027サンプルA\u0027, \u0027ip\u0027 =\u003e \u0027値1\u0027, \u0027path\u0027 =\u003e \u0027完了\u0027],\n  [\u0027timestamp\u0027 =\u003e \u0027サンプルB\u0027, \u0027ip\u0027 =\u003e \u0027値2\u0027, \u0027path\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  467,
        "category":  "PHP複合",
        "title":  "APIエラーJSONフォーマット出力",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "APIエラーJSONフォーマット出力を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "APIエラーJSONフォーマット出力のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eAPIエラーJSONフォーマット出力\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e400 Error\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eerror_code \u003cinput type=\"text\" name=\"error_code\"\u003e\u003c/label\u003e\n    \u003clabel\u003emessage \u003cinput type=\"text\" name=\"message\"\u003e\u003c/label\u003e\n    \u003clabel\u003efield \u003cinput type=\"text\" name=\"field\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eAPIエラーJSONフォーマット出力\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e400 Error\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eerror_code \u003cinput type=\"text\" name=\"error_code\"\u003e\u003c/label\u003e\n    \u003clabel\u003emessage \u003cinput type=\"text\" name=\"message\"\u003e\u003c/label\u003e\n    \u003clabel\u003efield \u003cinput type=\"text\" name=\"field\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027error_code\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027message\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027field\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "json"
                 ]
    },
    {
        "id":  468,
        "category":  "PHP複合",
        "title":  "Webhookペイロードの検証と表示",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "Webhookペイロードの検証と表示を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "Webhookペイロードの検証と表示のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eWebhookペイロードの検証と表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eWebhook\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eevent \u003cinput type=\"text\" name=\"event\"\u003e\u003c/label\u003e\n    \u003clabel\u003esignature \u003cinput type=\"text\" name=\"signature\"\u003e\u003c/label\u003e\n    \u003clabel\u003epayload \u003cinput type=\"text\" name=\"payload\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eWebhookペイロードの検証と表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eWebhook\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eevent \u003cinput type=\"text\" name=\"event\"\u003e\u003c/label\u003e\n    \u003clabel\u003esignature \u003cinput type=\"text\" name=\"signature\"\u003e\u003c/label\u003e\n    \u003clabel\u003epayload \u003cinput type=\"text\" name=\"payload\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027event\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027signature\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027payload\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "json"
                 ]
    },
    {
        "id":  469,
        "category":  "PHP複合",
        "title":  "条件フィルタ済みJSONリスト出力",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "条件フィルタ済みJSONリスト出力を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "条件フィルタ済みJSONリスト出力のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e条件フィルタ済みJSONリスト出力\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eFilter\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003emin_price \u003cinput type=\"text\" name=\"min_price\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecategory \u003cinput type=\"text\" name=\"category\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecount \u003cinput type=\"text\" name=\"count\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e条件フィルタ済みJSONリスト出力\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eFilter\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003emin_price \u003cinput type=\"text\" name=\"min_price\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecategory \u003cinput type=\"text\" name=\"category\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecount \u003cinput type=\"text\" name=\"count\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027min_price\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027category\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027count\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "json"
                 ]
    },
    {
        "id":  470,
        "category":  "PHP複合",
        "title":  "バッチ処理結果サマリーJSON",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "バッチ処理結果サマリーJSONを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "バッチ処理結果サマリーJSONのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eバッチ処理結果サマリーJSON\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eBatch\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eprocessed \u003cinput type=\"text\" name=\"processed\"\u003e\u003c/label\u003e\n    \u003clabel\u003esucceeded \u003cinput type=\"text\" name=\"succeeded\"\u003e\u003c/label\u003e\n    \u003clabel\u003efailed \u003cinput type=\"text\" name=\"failed\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eバッチ処理結果サマリーJSON\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eBatch\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eprocessed \u003cinput type=\"text\" name=\"processed\"\u003e\u003c/label\u003e\n    \u003clabel\u003esucceeded \u003cinput type=\"text\" name=\"succeeded\"\u003e\u003c/label\u003e\n    \u003clabel\u003efailed \u003cinput type=\"text\" name=\"failed\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027processed\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027succeeded\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027failed\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "json"
                 ]
    },
    {
        "id":  471,
        "category":  "PHP複合",
        "title":  "XSS対策のhtmlspecialchars徹底",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "XSS対策のhtmlspecialchars徹底を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "XSS対策のhtmlspecialchars徹底のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eXSS対策のhtmlspecialchars徹底\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eXSS対策\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003etitle \u003cinput type=\"text\" name=\"title\"\u003e\u003c/label\u003e\n    \u003clabel\u003eauthor \u003cinput type=\"text\" name=\"author\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecomment \u003cinput type=\"text\" name=\"comment\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eXSS対策のhtmlspecialchars徹底\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eXSS対策\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003etitle \u003cinput type=\"text\" name=\"title\"\u003e\u003c/label\u003e\n    \u003clabel\u003eauthor \u003cinput type=\"text\" name=\"author\"\u003e\u003c/label\u003e\n    \u003clabel\u003ecomment \u003cinput type=\"text\" name=\"comment\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027title\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027author\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027comment\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  472,
        "category":  "PHP複合",
        "title":  "メールとURLのfilter_var検証",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "メールとURLのfilter_var検証を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "メールとURLのfilter_var検証のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eメールとURLのfilter_var検証\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e検証OK\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eemail \u003cinput type=\"text\" name=\"email\"\u003e\u003c/label\u003e\n    \u003clabel\u003eurl \u003cinput type=\"text\" name=\"url\"\u003e\u003c/label\u003e\n    \u003clabel\u003eage \u003cinput type=\"text\" name=\"age\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eメールとURLのfilter_var検証\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e検証OK\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eemail \u003cinput type=\"text\" name=\"email\"\u003e\u003c/label\u003e\n    \u003clabel\u003eurl \u003cinput type=\"text\" name=\"url\"\u003e\u003c/label\u003e\n    \u003clabel\u003eage \u003cinput type=\"text\" name=\"age\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027email\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027url\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027age\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  473,
        "category":  "PHP複合",
        "title":  "数値範囲と整数型チェック",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "数値範囲と整数型チェックを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "数値範囲と整数型チェックのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e数値範囲と整数型チェック\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e範囲検証\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003emin_val \u003cinput type=\"text\" name=\"min_val\"\u003e\u003c/label\u003e\n    \u003clabel\u003emax_val \u003cinput type=\"text\" name=\"max_val\"\u003e\u003c/label\u003e\n    \u003clabel\u003eqty \u003cinput type=\"text\" name=\"qty\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e数値範囲と整数型チェック\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e範囲検証\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003emin_val \u003cinput type=\"text\" name=\"min_val\"\u003e\u003c/label\u003e\n    \u003clabel\u003emax_val \u003cinput type=\"text\" name=\"max_val\"\u003e\u003c/label\u003e\n    \u003clabel\u003eqty \u003cinput type=\"text\" name=\"qty\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027min_val\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027max_val\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027qty\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  474,
        "category":  "PHP複合",
        "title":  "開始日と終了日の前後整合性",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "開始日と終了日の前後整合性を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "開始日と終了日の前後整合性のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e開始日と終了日の前後整合性\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e日付検証\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003estart_date \u003cinput type=\"text\" name=\"start_date\"\u003e\u003c/label\u003e\n    \u003clabel\u003eend_date \u003cinput type=\"text\" name=\"end_date\"\u003e\u003c/label\u003e\n    \u003clabel\u003edays \u003cinput type=\"text\" name=\"days\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e開始日と終了日の前後整合性\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e日付検証\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003estart_date \u003cinput type=\"text\" name=\"start_date\"\u003e\u003c/label\u003e\n    \u003clabel\u003eend_date \u003cinput type=\"text\" name=\"end_date\"\u003e\u003c/label\u003e\n    \u003clabel\u003edays \u003cinput type=\"text\" name=\"days\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027start_date\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027end_date\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027days\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  475,
        "category":  "PHP複合",
        "title":  "アップロード拡張子のホワイトリスト",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "アップロード拡張子のホワイトリストを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "アップロード拡張子のホワイトリストのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eアップロード拡張子のホワイトリスト\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e拡張子OK\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003efilename \u003cinput type=\"text\" name=\"filename\"\u003e\u003c/label\u003e\n    \u003clabel\u003emime \u003cinput type=\"text\" name=\"mime\"\u003e\u003c/label\u003e\n    \u003clabel\u003esize \u003cinput type=\"text\" name=\"size\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eアップロード拡張子のホワイトリスト\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e拡張子OK\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003efilename \u003cinput type=\"text\" name=\"filename\"\u003e\u003c/label\u003e\n    \u003clabel\u003emime \u003cinput type=\"text\" name=\"mime\"\u003e\u003c/label\u003e\n    \u003clabel\u003esize \u003cinput type=\"text\" name=\"size\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027filename\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027mime\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027size\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  476,
        "category":  "PHP複合",
        "title":  "パスワード強度スコア判定",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "パスワード強度スコア判定を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "パスワード強度スコア判定のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eパスワード強度スコア判定\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e強度判定\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003elength \u003cinput type=\"text\" name=\"length\"\u003e\u003c/label\u003e\n    \u003clabel\u003ehas_num \u003cinput type=\"text\" name=\"has_num\"\u003e\u003c/label\u003e\n    \u003clabel\u003ehas_sym \u003cinput type=\"text\" name=\"has_sym\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eパスワード強度スコア判定\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e強度判定\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003elength \u003cinput type=\"text\" name=\"length\"\u003e\u003c/label\u003e\n    \u003clabel\u003ehas_num \u003cinput type=\"text\" name=\"has_num\"\u003e\u003c/label\u003e\n    \u003clabel\u003ehas_sym \u003cinput type=\"text\" name=\"has_sym\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027length\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027has_num\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027has_sym\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  477,
        "category":  "PHP複合",
        "title":  "ロール別アクセス権限チェック",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "ロール別アクセス権限チェックを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "ロール別アクセス権限チェックのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eロール別アクセス権限チェック\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e権限\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003euser_role \u003cinput type=\"text\" name=\"user_role\"\u003e\u003c/label\u003e\n    \u003clabel\u003erequired_role \u003cinput type=\"text\" name=\"required_role\"\u003e\u003c/label\u003e\n    \u003clabel\u003eallowed \u003cinput type=\"text\" name=\"allowed\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eロール別アクセス権限チェック\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e権限\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003euser_role \u003cinput type=\"text\" name=\"user_role\"\u003e\u003c/label\u003e\n    \u003clabel\u003erequired_role \u003cinput type=\"text\" name=\"required_role\"\u003e\u003c/label\u003e\n    \u003clabel\u003eallowed \u003cinput type=\"text\" name=\"allowed\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027user_role\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027required_role\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027allowed\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "session"
                 ]
    },
    {
        "id":  478,
        "category":  "PHP複合",
        "title":  "検索キーワードのサニタイズ",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "検索キーワードのサニタイズを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "検索キーワードのサニタイズのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e検索キーワードのサニタイズ\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e無害化\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eraw_query \u003cinput type=\"text\" name=\"raw_query\"\u003e\u003c/label\u003e\n    \u003clabel\u003etrimmed \u003cinput type=\"text\" name=\"trimmed\"\u003e\u003c/label\u003e\n    \u003clabel\u003eescaped \u003cinput type=\"text\" name=\"escaped\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e検索キーワードのサニタイズ\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e無害化\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eraw_query \u003cinput type=\"text\" name=\"raw_query\"\u003e\u003c/label\u003e\n    \u003clabel\u003etrimmed \u003cinput type=\"text\" name=\"trimmed\"\u003e\u003c/label\u003e\n    \u003clabel\u003eescaped \u003cinput type=\"text\" name=\"escaped\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027raw_query\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027trimmed\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027escaped\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  479,
        "category":  "PHP複合",
        "title":  "APIレート制限ステータス表示",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "APIレート制限ステータス表示を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "APIレート制限ステータス表示のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eAPIレート制限ステータス表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eRateLimit\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eremaining \u003cinput type=\"text\" name=\"remaining\"\u003e\u003c/label\u003e\n    \u003clabel\u003elimit \u003cinput type=\"text\" name=\"limit\"\u003e\u003c/label\u003e\n    \u003clabel\u003ereset_at \u003cinput type=\"text\" name=\"reset_at\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eAPIレート制限ステータス表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eRateLimit\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eremaining \u003cinput type=\"text\" name=\"remaining\"\u003e\u003c/label\u003e\n    \u003clabel\u003elimit \u003cinput type=\"text\" name=\"limit\"\u003e\u003c/label\u003e\n    \u003clabel\u003ereset_at \u003cinput type=\"text\" name=\"reset_at\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027remaining\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027limit\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027reset_at\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "json"
                 ]
    },
    {
        "id":  480,
        "category":  "PHP複合",
        "title":  "全角半角・空白の入力値正規化",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "全角半角・空白の入力値正規化を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "全角半角・空白の入力値正規化のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e全角半角・空白の入力値正規化\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e正規化\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ezip \u003cinput type=\"text\" name=\"zip\"\u003e\u003c/label\u003e\n    \u003clabel\u003etel \u003cinput type=\"text\" name=\"tel\"\u003e\u003c/label\u003e\n    \u003clabel\u003ekana \u003cinput type=\"text\" name=\"kana\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e全角半角・空白の入力値正規化\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e正規化\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ezip \u003cinput type=\"text\" name=\"zip\"\u003e\u003c/label\u003e\n    \u003clabel\u003etel \u003cinput type=\"text\" name=\"tel\"\u003e\u003c/label\u003e\n    \u003clabel\u003ekana \u003cinput type=\"text\" name=\"kana\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027zip\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027tel\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027kana\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  481,
        "category":  "PHP複合",
        "title":  "ユーザー管理テーブルと操作バッジ",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "ユーザー管理テーブルと操作バッジを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "ユーザー管理テーブルと操作バッジのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eユーザー管理テーブルと操作バッジ\u003c/h3\u003e\u003cspan class=\"badge\"\u003e管理\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eid\u003c/th\u003e\u003cth\u003ename\u003c/th\u003e\u003cth\u003estatus\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eユーザー管理テーブルと操作バッジ\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e管理\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eid\u003c/th\u003e\u003cth\u003ename\u003c/th\u003e\u003cth\u003estatus\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027id\u0027 =\u003e \u0027サンプルA\u0027, \u0027name\u0027 =\u003e \u0027値1\u0027, \u0027status\u0027 =\u003e \u0027完了\u0027],\n  [\u0027id\u0027 =\u003e \u0027サンプルB\u0027, \u0027name\u0027 =\u003e \u0027値2\u0027, \u0027status\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eユーザー管理テーブルと操作バッジ\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e管理\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eid\u003c/th\u003e\u003cth\u003ename\u003c/th\u003e\u003cth\u003estatus\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027id\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027name\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027status\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027id\u0027 =\u003e \u0027サンプルA\u0027, \u0027name\u0027 =\u003e \u0027値1\u0027, \u0027status\u0027 =\u003e \u0027完了\u0027],\n  [\u0027id\u0027 =\u003e \u0027サンプルB\u0027, \u0027name\u0027 =\u003e \u0027値2\u0027, \u0027status\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  482,
        "category":  "PHP複合",
        "title":  "アクセス解析サマリーカード",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "アクセス解析サマリーカードを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "アクセス解析サマリーカードのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eアクセス解析サマリーカード\u003c/h3\u003e\u003cspan class=\"badge\"\u003e解析\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003epv\u003c/th\u003e\u003cth\u003euu\u003c/th\u003e\u003cth\u003ecvr\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eアクセス解析サマリーカード\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e解析\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003epv\u003c/th\u003e\u003cth\u003euu\u003c/th\u003e\u003cth\u003ecvr\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027pv\u0027 =\u003e \u0027サンプルA\u0027, \u0027uu\u0027 =\u003e \u0027値1\u0027, \u0027cvr\u0027 =\u003e \u0027完了\u0027],\n  [\u0027pv\u0027 =\u003e \u0027サンプルB\u0027, \u0027uu\u0027 =\u003e \u0027値2\u0027, \u0027cvr\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eアクセス解析サマリーカード\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e解析\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003epv\u003c/th\u003e\u003cth\u003euu\u003c/th\u003e\u003cth\u003ecvr\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027pv\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027uu\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027cvr\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027pv\u0027 =\u003e \u0027サンプルA\u0027, \u0027uu\u0027 =\u003e \u0027値1\u0027, \u0027cvr\u0027 =\u003e \u0027完了\u0027],\n  [\u0027pv\u0027 =\u003e \u0027サンプルB\u0027, \u0027uu\u0027 =\u003e \u0027値2\u0027, \u0027cvr\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  483,
        "category":  "PHP複合",
        "title":  "システム稼働ステータス一覧",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "システム稼働ステータス一覧を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "システム稼働ステータス一覧のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eシステム稼働ステータス一覧\u003c/h3\u003e\u003cspan class=\"badge\"\u003e正常\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eservice\u003c/th\u003e\u003cth\u003euptime\u003c/th\u003e\u003cth\u003estate\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eシステム稼働ステータス一覧\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e正常\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eservice\u003c/th\u003e\u003cth\u003euptime\u003c/th\u003e\u003cth\u003estate\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027service\u0027 =\u003e \u0027サンプルA\u0027, \u0027uptime\u0027 =\u003e \u0027値1\u0027, \u0027state\u0027 =\u003e \u0027完了\u0027],\n  [\u0027service\u0027 =\u003e \u0027サンプルB\u0027, \u0027uptime\u0027 =\u003e \u0027値2\u0027, \u0027state\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eシステム稼働ステータス一覧\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e正常\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eservice\u003c/th\u003e\u003cth\u003euptime\u003c/th\u003e\u003cth\u003estate\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027service\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027uptime\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027state\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027service\u0027 =\u003e \u0027サンプルA\u0027, \u0027uptime\u0027 =\u003e \u0027値1\u0027, \u0027state\u0027 =\u003e \u0027完了\u0027],\n  [\u0027service\u0027 =\u003e \u0027サンプルB\u0027, \u0027uptime\u0027 =\u003e \u0027値2\u0027, \u0027state\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  484,
        "category":  "PHP複合",
        "title":  "権限ロール割り当てフォーム",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "権限ロール割り当てフォームを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "権限ロール割り当てフォームのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e権限ロール割り当てフォーム\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e権限更新\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003euser_id \u003cinput type=\"text\" name=\"user_id\"\u003e\u003c/label\u003e\n    \u003clabel\u003erole \u003cinput type=\"text\" name=\"role\"\u003e\u003c/label\u003e\n    \u003clabel\u003edept \u003cinput type=\"text\" name=\"dept\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e権限ロール割り当てフォーム\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e権限更新\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003euser_id \u003cinput type=\"text\" name=\"user_id\"\u003e\u003c/label\u003e\n    \u003clabel\u003erole \u003cinput type=\"text\" name=\"role\"\u003e\u003c/label\u003e\n    \u003clabel\u003edept \u003cinput type=\"text\" name=\"dept\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027user_id\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027role\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027dept\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  485,
        "category":  "PHP複合",
        "title":  "監査ログの検索とテーブル表示",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "監査ログの検索とテーブル表示を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "監査ログの検索とテーブル表示のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003e監査ログの検索とテーブル表示\u003c/h3\u003e\u003cspan class=\"badge\"\u003e監査\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eactor\u003c/th\u003e\u003cth\u003eaction\u003c/th\u003e\u003cth\u003etarget\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e監査ログの検索とテーブル表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e監査\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eactor\u003c/th\u003e\u003cth\u003eaction\u003c/th\u003e\u003cth\u003etarget\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027actor\u0027 =\u003e \u0027サンプルA\u0027, \u0027action\u0027 =\u003e \u0027値1\u0027, \u0027target\u0027 =\u003e \u0027完了\u0027],\n  [\u0027actor\u0027 =\u003e \u0027サンプルB\u0027, \u0027action\u0027 =\u003e \u0027値2\u0027, \u0027target\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e監査ログの検索とテーブル表示\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e監査\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eactor\u003c/th\u003e\u003cth\u003eaction\u003c/th\u003e\u003cth\u003etarget\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027actor\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027action\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027target\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027actor\u0027 =\u003e \u0027サンプルA\u0027, \u0027action\u0027 =\u003e \u0027値1\u0027, \u0027target\u0027 =\u003e \u0027完了\u0027],\n  [\u0027actor\u0027 =\u003e \u0027サンプルB\u0027, \u0027action\u0027 =\u003e \u0027値2\u0027, \u0027target\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  486,
        "category":  "PHP複合",
        "title":  "システムメンテナンス通知バナー",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "システムメンテナンス通知バナーを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "システムメンテナンス通知バナーのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eシステムメンテナンス通知バナー\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e告知\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003estart \u003cinput type=\"text\" name=\"start\"\u003e\u003c/label\u003e\n    \u003clabel\u003eend \u003cinput type=\"text\" name=\"end\"\u003e\u003c/label\u003e\n    \u003clabel\u003enotice \u003cinput type=\"text\" name=\"notice\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eシステムメンテナンス通知バナー\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e告知\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003estart \u003cinput type=\"text\" name=\"start\"\u003e\u003c/label\u003e\n    \u003clabel\u003eend \u003cinput type=\"text\" name=\"end\"\u003e\u003c/label\u003e\n    \u003clabel\u003enotice \u003cinput type=\"text\" name=\"notice\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027start\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027end\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027notice\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  487,
        "category":  "PHP複合",
        "title":  "タスク進捗管理ボード",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "タスク進捗管理ボードを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "タスク進捗管理ボードのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eタスク進捗管理ボード\u003c/h3\u003e\u003cspan class=\"badge\"\u003e進行中\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003etask\u003c/th\u003e\u003cth\u003eassignee\u003c/th\u003e\u003cth\u003eprogress\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eタスク進捗管理ボード\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e進行中\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003etask\u003c/th\u003e\u003cth\u003eassignee\u003c/th\u003e\u003cth\u003eprogress\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027task\u0027 =\u003e \u0027サンプルA\u0027, \u0027assignee\u0027 =\u003e \u0027値1\u0027, \u0027progress\u0027 =\u003e \u0027完了\u0027],\n  [\u0027task\u0027 =\u003e \u0027サンプルB\u0027, \u0027assignee\u0027 =\u003e \u0027値2\u0027, \u0027progress\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eタスク進捗管理ボード\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e進行中\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003etask\u003c/th\u003e\u003cth\u003eassignee\u003c/th\u003e\u003cth\u003eprogress\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027task\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027assignee\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027progress\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027task\u0027 =\u003e \u0027サンプルA\u0027, \u0027assignee\u0027 =\u003e \u0027値1\u0027, \u0027progress\u0027 =\u003e \u0027完了\u0027],\n  [\u0027task\u0027 =\u003e \u0027サンプルB\u0027, \u0027assignee\u0027 =\u003e \u0027値2\u0027, \u0027progress\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  488,
        "category":  "PHP複合",
        "title":  "月次KPIレポートテーブル",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "月次KPIレポートテーブルを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "月次KPIレポートテーブルのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003e月次KPIレポートテーブル\u003c/h3\u003e\u003cspan class=\"badge\"\u003eKPI\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003emonth\u003c/th\u003e\u003cth\u003etarget\u003c/th\u003e\u003cth\u003eactual\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e月次KPIレポートテーブル\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eKPI\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003emonth\u003c/th\u003e\u003cth\u003etarget\u003c/th\u003e\u003cth\u003eactual\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027month\u0027 =\u003e \u0027サンプルA\u0027, \u0027target\u0027 =\u003e \u0027値1\u0027, \u0027actual\u0027 =\u003e \u0027完了\u0027],\n  [\u0027month\u0027 =\u003e \u0027サンプルB\u0027, \u0027target\u0027 =\u003e \u0027値2\u0027, \u0027actual\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e月次KPIレポートテーブル\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003eKPI\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003emonth\u003c/th\u003e\u003cth\u003etarget\u003c/th\u003e\u003cth\u003eactual\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027month\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027target\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027actual\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027month\u0027 =\u003e \u0027サンプルA\u0027, \u0027target\u0027 =\u003e \u0027値1\u0027, \u0027actual\u0027 =\u003e \u0027完了\u0027],\n  [\u0027month\u0027 =\u003e \u0027サンプルB\u0027, \u0027target\u0027 =\u003e \u0027値2\u0027, \u0027actual\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  489,
        "category":  "PHP複合",
        "title":  "サーバー環境設定チェック一覧",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "サーバー環境設定チェック一覧を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "サーバー環境設定チェック一覧のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eサーバー環境設定チェック一覧\u003c/h3\u003e\u003cspan class=\"badge\"\u003e環境\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003ephp_ver\u003c/th\u003e\u003cth\u003eext_pdo\u003c/th\u003e\u003cth\u003ememory\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eサーバー環境設定チェック一覧\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e環境\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003ephp_ver\u003c/th\u003e\u003cth\u003eext_pdo\u003c/th\u003e\u003cth\u003ememory\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027php_ver\u0027 =\u003e \u0027サンプルA\u0027, \u0027ext_pdo\u0027 =\u003e \u0027値1\u0027, \u0027memory\u0027 =\u003e \u0027完了\u0027],\n  [\u0027php_ver\u0027 =\u003e \u0027サンプルB\u0027, \u0027ext_pdo\u0027 =\u003e \u0027値2\u0027, \u0027memory\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eサーバー環境設定チェック一覧\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e環境\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003ephp_ver\u003c/th\u003e\u003cth\u003eext_pdo\u003c/th\u003e\u003cth\u003ememory\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027php_ver\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027ext_pdo\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027memory\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027php_ver\u0027 =\u003e \u0027サンプルA\u0027, \u0027ext_pdo\u0027 =\u003e \u0027値1\u0027, \u0027memory\u0027 =\u003e \u0027完了\u0027],\n  [\u0027php_ver\u0027 =\u003e \u0027サンプルB\u0027, \u0027ext_pdo\u0027 =\u003e \u0027値2\u0027, \u0027memory\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  490,
        "category":  "PHP複合",
        "title":  "チェックボックス一括削除フォーム",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "チェックボックス一括削除フォームを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "チェックボックス一括削除フォームのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eチェックボックス一括削除フォーム\u003c/h3\u003e\u003cspan class=\"badge\"\u003e一括操作\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eids\u003c/th\u003e\u003cth\u003ecount\u003c/th\u003e\u003cth\u003econfirm\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eチェックボックス一括削除フォーム\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e一括操作\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eids\u003c/th\u003e\u003cth\u003ecount\u003c/th\u003e\u003cth\u003econfirm\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027ids\u0027 =\u003e \u0027サンプルA\u0027, \u0027count\u0027 =\u003e \u0027値1\u0027, \u0027confirm\u0027 =\u003e \u0027完了\u0027],\n  [\u0027ids\u0027 =\u003e \u0027サンプルB\u0027, \u0027count\u0027 =\u003e \u0027値2\u0027, \u0027confirm\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eチェックボックス一括削除フォーム\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e一括操作\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eids\u003c/th\u003e\u003cth\u003ecount\u003c/th\u003e\u003cth\u003econfirm\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027ids\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027count\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027confirm\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// post 処理と配列データ準備\n$rows = [\n  [\u0027ids\u0027 =\u003e \u0027サンプルA\u0027, \u0027count\u0027 =\u003e \u0027値1\u0027, \u0027confirm\u0027 =\u003e \u0027完了\u0027],\n  [\u0027ids\u0027 =\u003e \u0027サンプルB\u0027, \u0027count\u0027 =\u003e \u0027値2\u0027, \u0027confirm\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  491,
        "category":  "PHP複合",
        "title":  "BMI計算と肥満度判定アプリ",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "BMI計算と肥満度判定アプリを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "BMI計算と肥満度判定アプリのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eBMI計算と肥満度判定アプリ\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e健康\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eheight_cm \u003cinput type=\"text\" name=\"height_cm\"\u003e\u003c/label\u003e\n    \u003clabel\u003eweight_kg \u003cinput type=\"text\" name=\"weight_kg\"\u003e\u003c/label\u003e\n    \u003clabel\u003ebmi \u003cinput type=\"text\" name=\"bmi\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eBMI計算と肥満度判定アプリ\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e健康\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eheight_cm \u003cinput type=\"text\" name=\"height_cm\"\u003e\u003c/label\u003e\n    \u003clabel\u003eweight_kg \u003cinput type=\"text\" name=\"weight_kg\"\u003e\u003c/label\u003e\n    \u003clabel\u003ebmi \u003cinput type=\"text\" name=\"bmi\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027height_cm\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027weight_kg\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027bmi\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  492,
        "category":  "PHP複合",
        "title":  "ローン返済額シミュレーター",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "ローン返済額シミュレーターを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "ローン返済額シミュレーターのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eローン返済額シミュレーター\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e試算\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eprincipal \u003cinput type=\"text\" name=\"principal\"\u003e\u003c/label\u003e\n    \u003clabel\u003erate \u003cinput type=\"text\" name=\"rate\"\u003e\u003c/label\u003e\n    \u003clabel\u003eyears \u003cinput type=\"text\" name=\"years\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eローン返済額シミュレーター\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e試算\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eprincipal \u003cinput type=\"text\" name=\"principal\"\u003e\u003c/label\u003e\n    \u003clabel\u003erate \u003cinput type=\"text\" name=\"rate\"\u003e\u003c/label\u003e\n    \u003clabel\u003eyears \u003cinput type=\"text\" name=\"years\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027principal\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027rate\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027years\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  493,
        "category":  "PHP複合",
        "title":  "飲み会割り勘計算ツール",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "飲み会割り勘計算ツールを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "飲み会割り勘計算ツールのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e飲み会割り勘計算ツール\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e割り勘\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003etotal \u003cinput type=\"text\" name=\"total\"\u003e\u003c/label\u003e\n    \u003clabel\u003epeople \u003cinput type=\"text\" name=\"people\"\u003e\u003c/label\u003e\n    \u003clabel\u003eper_person \u003cinput type=\"text\" name=\"per_person\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e飲み会割り勘計算ツール\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e割り勘\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003etotal \u003cinput type=\"text\" name=\"total\"\u003e\u003c/label\u003e\n    \u003clabel\u003epeople \u003cinput type=\"text\" name=\"people\"\u003e\u003c/label\u003e\n    \u003clabel\u003eper_person \u003cinput type=\"text\" name=\"per_person\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027total\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027people\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027per_person\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  494,
        "category":  "PHP複合",
        "title":  "勤務時間と残業代計算",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "勤務時間と残業代計算を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "勤務時間と残業代計算のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e勤務時間と残業代計算\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e勤怠\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ehours \u003cinput type=\"text\" name=\"hours\"\u003e\u003c/label\u003e\n    \u003clabel\u003ehourly_rate \u003cinput type=\"text\" name=\"hourly_rate\"\u003e\u003c/label\u003e\n    \u003clabel\u003eovertime \u003cinput type=\"text\" name=\"overtime\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e勤務時間と残業代計算\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e勤怠\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003ehours \u003cinput type=\"text\" name=\"hours\"\u003e\u003c/label\u003e\n    \u003clabel\u003ehourly_rate \u003cinput type=\"text\" name=\"hourly_rate\"\u003e\u003c/label\u003e\n    \u003clabel\u003eovertime \u003cinput type=\"text\" name=\"overtime\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027hours\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027hourly_rate\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027overtime\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  495,
        "category":  "PHP複合",
        "title":  "3問クイズの自動採点システム",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "3問クイズの自動採点システムを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "3問クイズの自動採点システムのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e3問クイズの自動採点システム\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e採点\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eq1 \u003cinput type=\"text\" name=\"q1\"\u003e\u003c/label\u003e\n    \u003clabel\u003eq2 \u003cinput type=\"text\" name=\"q2\"\u003e\u003c/label\u003e\n    \u003clabel\u003eq3 \u003cinput type=\"text\" name=\"q3\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e3問クイズの自動採点システム\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e採点\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003eq1 \u003cinput type=\"text\" name=\"q1\"\u003e\u003c/label\u003e\n    \u003clabel\u003eq2 \u003cinput type=\"text\" name=\"q2\"\u003e\u003c/label\u003e\n    \u003clabel\u003eq3 \u003cinput type=\"text\" name=\"q3\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027q1\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027q2\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027q3\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  496,
        "category":  "PHP複合",
        "title":  "アンケート投票と得票率バー",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "アンケート投票と得票率バーを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "アンケート投票と得票率バーのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003eアンケート投票と得票率バー\u003c/h3\u003e\u003cspan class=\"badge\"\u003e投票\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eoption\u003c/th\u003e\u003cth\u003evotes\u003c/th\u003e\u003cth\u003epercent\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eアンケート投票と得票率バー\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e投票\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eoption\u003c/th\u003e\u003cth\u003evotes\u003c/th\u003e\u003cth\u003epercent\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027option\u0027 =\u003e \u0027サンプルA\u0027, \u0027votes\u0027 =\u003e \u0027値1\u0027, \u0027percent\u0027 =\u003e \u0027完了\u0027],\n  [\u0027option\u0027 =\u003e \u0027サンプルB\u0027, \u0027votes\u0027 =\u003e \u0027値2\u0027, \u0027percent\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003eアンケート投票と得票率バー\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e投票\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eoption\u003c/th\u003e\u003cth\u003evotes\u003c/th\u003e\u003cth\u003epercent\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027option\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027votes\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027percent\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027option\u0027 =\u003e \u0027サンプルA\u0027, \u0027votes\u0027 =\u003e \u0027値1\u0027, \u0027percent\u0027 =\u003e \u0027完了\u0027],\n  [\u0027option\u0027 =\u003e \u0027サンプルB\u0027, \u0027votes\u0027 =\u003e \u0027値2\u0027, \u0027percent\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  497,
        "category":  "PHP複合",
        "title":  "予約時間の重複チェック",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "予約時間の重複チェックを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "予約時間の重複チェックのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e予約時間の重複チェック\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e重複確認\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003enew_start \u003cinput type=\"text\" name=\"new_start\"\u003e\u003c/label\u003e\n    \u003clabel\u003enew_end \u003cinput type=\"text\" name=\"new_end\"\u003e\u003c/label\u003e\n    \u003clabel\u003econflict \u003cinput type=\"text\" name=\"conflict\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003e予約時間の重複チェック\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e重複確認\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003enew_start \u003cinput type=\"text\" name=\"new_start\"\u003e\u003c/label\u003e\n    \u003clabel\u003enew_end \u003cinput type=\"text\" name=\"new_end\"\u003e\u003c/label\u003e\n    \u003clabel\u003econflict \u003cinput type=\"text\" name=\"conflict\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027new_start\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027new_end\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027conflict\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  498,
        "category":  "PHP複合",
        "title":  "簡易英和辞書検索",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "簡易英和辞書検索を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "簡易英和辞書検索のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003e簡易英和辞書検索\u003c/h3\u003e\u003cspan class=\"badge\"\u003e辞書\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003eword\u003c/th\u003e\u003cth\u003emeaning\u003c/th\u003e\u003cth\u003epart\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e簡易英和辞書検索\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e辞書\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eword\u003c/th\u003e\u003cth\u003emeaning\u003c/th\u003e\u003cth\u003epart\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027word\u0027 =\u003e \u0027サンプルA\u0027, \u0027meaning\u0027 =\u003e \u0027値1\u0027, \u0027part\u0027 =\u003e \u0027完了\u0027],\n  [\u0027word\u0027 =\u003e \u0027サンプルB\u0027, \u0027meaning\u0027 =\u003e \u0027値2\u0027, \u0027part\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e簡易英和辞書検索\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e辞書\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003eword\u003c/th\u003e\u003cth\u003emeaning\u003c/th\u003e\u003cth\u003epart\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027word\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027meaning\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027part\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027word\u0027 =\u003e \u0027サンプルA\u0027, \u0027meaning\u0027 =\u003e \u0027値1\u0027, \u0027part\u0027 =\u003e \u0027完了\u0027],\n  [\u0027word\u0027 =\u003e \u0027サンプルB\u0027, \u0027meaning\u0027 =\u003e \u0027値2\u0027, \u0027part\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    },
    {
        "id":  499,
        "category":  "PHP複合",
        "title":  "ランダムパスワード生成ツール",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "ランダムパスワード生成ツールを題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "ランダムパスワード生成ツールのHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"alert success\"\u003eテスト1 / テスト2 / テスト3\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eランダムパスワード生成ツール\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e生成\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003elength \u003cinput type=\"text\" name=\"length\"\u003e\u003c/label\u003e\n    \u003clabel\u003euse_sym \u003cinput type=\"text\" name=\"use_sym\"\u003e\u003c/label\u003e\n    \u003clabel\u003egenerated \u003cinput type=\"text\" name=\"generated\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = false;\n$summary = \u0027\u0027;\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"card\"\u003e\n  \u003cdiv class=\"card-head\"\u003e\n    \u003ch3\u003eランダムパスワード生成ツール\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e生成\u003c/span\u003e\n  \u003c/div\u003e\n  \u003cform method=\"post\" class=\"form-box\"\u003e\n    \u003clabel\u003elength \u003cinput type=\"text\" name=\"length\"\u003e\u003c/label\u003e\n    \u003clabel\u003euse_sym \u003cinput type=\"text\" name=\"use_sym\"\u003e\u003c/label\u003e\n    \u003clabel\u003egenerated \u003cinput type=\"text\" name=\"generated\"\u003e\u003c/label\u003e\n    \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003c/form\u003e\n\u003c/div\u003e\n\u003c?php if (!empty($errors)): ?\u003e\n  \u003cdiv class=\"alert error\"\u003e\u003c?= htmlspecialchars(implode(\u0027 / \u0027, $errors), ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php elseif ($submitted): ?\u003e\n  \u003cdiv class=\"alert success\"\u003e\u003c?= htmlspecialchars($summary, ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/div\u003e\n\u003c?php endif; ?\u003e",
                     "css":  ".card { max-width: 520px; margin: 16px auto; padding: 18px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #dcfce7; color: #166534; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.form-box { display: grid; gap: 10px; }\n.form-box input { width: 100%; padding: 6px 8px; border: 1px solid #94a3b8; border-radius: 4px; }\n.alert { margin-top: 12px; padding: 10px; border-radius: 6px; }\n.alert.error { background: #fee2e2; color: #991b1b; }\n.alert.success { background: #dcfce7; color: #166534; }",
                     "php":  "\u003c?php\n$errors = [];\n$submitted = ($_SERVER[\u0027REQUEST_METHOD\u0027] ?? \u0027GET\u0027) === \u0027POST\u0027;\n$v1 = trim($_POST[\u0027length\u0027] ?? \u0027テスト1\u0027);\n$v2 = trim($_POST[\u0027use_sym\u0027] ?? \u0027テスト2\u0027);\n$v3 = trim($_POST[\u0027generated\u0027] ?? \u0027テスト3\u0027);\nif ($v1 === \u0027\u0027 || $v2 === \u0027\u0027 || $v3 === \u0027\u0027) {\n  $errors[] = \u0027すべての項目を入力してください\u0027;\n}\n$summary = \"$v1 / $v2 / $v3\";\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "post"
                 ]
    },
    {
        "id":  500,
        "category":  "PHP複合",
        "title":  "学生成績の平均点・ランク評価",
        "modes":  [
                      "html",
                      "css",
                      "php"
                  ],
        "explanation":  "学生成績の平均点・ランク評価を題材に、複数項目のHTMLマークアップ、CSSによるカード・テーブル・バッジ装飾、PHPのバリデーションとhtmlspecialcharsによる安全な出力を組み合わせて実装します。",
        "syntax":  "htmlspecialchars($val, ENT_QUOTES, \u0027UTF-8\u0027) / foreach / trim($_POST[...])",
        "tip":  "ユーザー入力や配列データをHTMLに出力する際は、必ずhtmlspecialcharsでエスケープしてXSSを防ぎましょう。",
        "mission":  "学生成績の平均点・ランク評価のHTML構造・CSSスタイル・PHP処理（検証・エスケープ・出力）を完成させてください。",
        "html":  "\u003cdiv class=\"panel\"\u003e\u003cdiv class=\"panel-head\"\u003e\u003ch3\u003e学生成績の平均点・ランク評価\u003c/h3\u003e\u003cspan class=\"badge\"\u003e成績\u003c/span\u003e\u003c/div\u003e\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003estudent\u003c/th\u003e\u003cth\u003escore\u003c/th\u003e\u003cth\u003erank\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eサンプルA\u003c/td\u003e\u003ctd\u003e値1\u003c/td\u003e\u003ctd\u003e完了\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eサンプルB\u003c/td\u003e\u003ctd\u003e値2\u003c/td\u003e\u003ctd\u003e処理中\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e\u003c/div\u003e",
        "init":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e学生成績の平均点・ランク評価\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e成績\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003estudent\u003c/th\u003e\u003cth\u003escore\u003c/th\u003e\u003cth\u003erank\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\u003c!-- PHPで出力 --\u003e\u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n$rows = [\n  [\u0027student\u0027 =\u003e \u0027サンプルA\u0027, \u0027score\u0027 =\u003e \u0027値1\u0027, \u0027rank\u0027 =\u003e \u0027完了\u0027],\n  [\u0027student\u0027 =\u003e \u0027サンプルB\u0027, \u0027score\u0027 =\u003e \u0027値2\u0027, \u0027rank\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"panel\"\u003e\n  \u003cdiv class=\"panel-head\"\u003e\n    \u003ch3\u003e学生成績の平均点・ランク評価\u003c/h3\u003e\n    \u003cspan class=\"badge\"\u003e成績\u003c/span\u003e\n  \u003c/div\u003e\n  \u003ctable class=\"data-table\"\u003e\n    \u003cthead\u003e\u003ctr\u003e\u003cth\u003estudent\u003c/th\u003e\u003cth\u003escore\u003c/th\u003e\u003cth\u003erank\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\n    \u003ctbody\u003e\n      \u003c?php foreach ($rows as $r): ?\u003e\n      \u003ctr\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027student\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027score\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n        \u003ctd\u003e\u003c?= htmlspecialchars($r[\u0027rank\u0027], ENT_QUOTES, \u0027UTF-8\u0027) ?\u003e\u003c/td\u003e\n      \u003c/tr\u003e\n      \u003c?php endforeach; ?\u003e\n    \u003c/tbody\u003e\n  \u003c/table\u003e\n\u003c/div\u003e",
                     "css":  ".panel { max-width: 640px; margin: 16px auto; padding: 16px; border: 1px solid #e2e8f0; border-radius: 8px; }\n.panel-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px; }\n.badge { background: #e0f2fe; color: #0369a1; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.data-table { width: 100%; border-collapse: collapse; }\n.data-table th, .data-table td { padding: 8px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }",
                     "php":  "\u003c?php\n// loop 処理と配列データ準備\n$rows = [\n  [\u0027student\u0027 =\u003e \u0027サンプルA\u0027, \u0027score\u0027 =\u003e \u0027値1\u0027, \u0027rank\u0027 =\u003e \u0027完了\u0027],\n  [\u0027student\u0027 =\u003e \u0027サンプルB\u0027, \u0027score\u0027 =\u003e \u0027値2\u0027, \u0027rank\u0027 =\u003e \u0027処理中\u0027]\n];\n?\u003e"
                 },
        "tags":  [
                     "PHP",
                     "HTML",
                     "CSS",
                     "loop"
                 ]
    }
]);
