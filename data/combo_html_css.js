window.LESSONS_DATA = window.LESSONS_DATA || {};
window.LESSONS_DATA.combo = (window.LESSONS_DATA.combo || []).concat([
    {
        "init":  {
                     "css":  ".site-header { padding: 16px; background: #ffffff; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand1\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "id":  1,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ナビゲーションヘッダーのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-header { display: flex; align-items: center; justify-content: space-between; padding: 16px; background: #ffffff; color: #0f172a; border-radius: 8px; }\n.nav ul { display: flex; list-style: none; gap: 12px; margin: 0; padding: 0; }\n.nav a { text-decoration: none; color: #0f172a; font-weight: 600; }\n.nav a:hover { color: #2563eb; }\n.cta-btn { background: #2563eb; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; }\n.cta-btn:hover { background: #1d4ed8; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand1\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "explanation":  "ナビゲーションヘッダーを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ナビゲーションヘッダー（基本レイアウト #1）",
        "tags":  [
                     "header",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-header { padding: 12px; background: #ffffff; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand2\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "id":  2,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ナビゲーションヘッダーのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-header { display: flex; align-items: center; justify-content: space-between; padding: 12px; background: #ffffff; color: #0f172a; border-radius: 6px; }\n.nav ul { display: flex; list-style: none; gap: 8px; margin: 0; padding: 0; }\n.nav a { text-decoration: none; color: #0f172a; font-weight: 600; }\n.nav a:hover { color: #2563eb; }\n.cta-btn { background: #2563eb; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; }\n.cta-btn:hover { background: #1d4ed8; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand2\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "explanation":  "ナビゲーションヘッダーをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ナビゲーションヘッダー（コンパクト設計 #2）",
        "tags":  [
                     "header",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-header { padding: 24px; background: #ffffff; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand3\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "id":  3,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ナビゲーションヘッダーのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-header { display: flex; align-items: center; justify-content: space-between; padding: 24px; background: #ffffff; color: #0f172a; border-radius: 12px; }\n.nav ul { display: flex; list-style: none; gap: 16px; margin: 0; padding: 0; }\n.nav a { text-decoration: none; color: #0f172a; font-weight: 600; }\n.nav a:hover { color: #2563eb; }\n.cta-btn { background: #2563eb; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; }\n.cta-btn:hover { background: #1d4ed8; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand3\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "explanation":  "ナビゲーションヘッダーをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ナビゲーションヘッダー（ゆったり余白 #3）",
        "tags":  [
                     "header",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-header { padding: 18px; background: #ffffff; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand4\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "id":  4,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ナビゲーションヘッダーのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-header { display: flex; align-items: center; justify-content: space-between; padding: 18px; background: #ffffff; color: #0f172a; border-radius: 16px; }\n.nav ul { display: flex; list-style: none; gap: 14px; margin: 0; padding: 0; }\n.nav a { text-decoration: none; color: #0f172a; font-weight: 600; }\n.nav a:hover { color: #2563eb; }\n.cta-btn { background: #2563eb; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; }\n.cta-btn:hover { background: #1d4ed8; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand4\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "explanation":  "ナビゲーションヘッダーを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ナビゲーションヘッダー（角丸ピルスタイル #4）",
        "tags":  [
                     "header",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-header { padding: 20px; background: #ffffff; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand5\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "id":  5,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ナビゲーションヘッダーのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-header { display: flex; align-items: center; justify-content: space-between; padding: 20px; background: #ffffff; color: #0f172a; border-radius: 10px; }\n.nav ul { display: flex; list-style: none; gap: 12px; margin: 0; padding: 0; }\n.nav a { text-decoration: none; color: #0f172a; font-weight: 600; }\n.nav a:hover { color: #2563eb; }\n.cta-btn { background: #2563eb; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; }\n.cta-btn:hover { background: #1d4ed8; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand5\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "explanation":  "ナビゲーションヘッダーをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ナビゲーションヘッダー（ボーダー強調型 #5）",
        "tags":  [
                     "header",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-header { padding: 22px; background: #ffffff; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand6\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "id":  6,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ナビゲーションヘッダーのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-header { display: flex; align-items: center; justify-content: space-between; padding: 22px; background: #ffffff; color: #0f172a; border-radius: 12px; }\n.nav ul { display: flex; list-style: none; gap: 16px; margin: 0; padding: 0; }\n.nav a { text-decoration: none; color: #0f172a; font-weight: 600; }\n.nav a:hover { color: #2563eb; }\n.cta-btn { background: #2563eb; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; }\n.cta-btn:hover { background: #1d4ed8; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand6\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "explanation":  "ナビゲーションヘッダーをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ナビゲーションヘッダー（シャドウ立体型 #6）",
        "tags":  [
                     "header",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-header { padding: 16px; background: #ffffff; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand7\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "id":  7,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ナビゲーションヘッダーのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-header { display: flex; align-items: center; justify-content: space-between; padding: 16px; background: #ffffff; color: #0f172a; border-radius: 4px; }\n.nav ul { display: flex; list-style: none; gap: 10px; margin: 0; padding: 0; }\n.nav a { text-decoration: none; color: #0f172a; font-weight: 600; }\n.nav a:hover { color: #2563eb; }\n.cta-btn { background: #2563eb; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; }\n.cta-btn:hover { background: #1d4ed8; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand7\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "explanation":  "ナビゲーションヘッダーを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ナビゲーションヘッダー（高コントラスト型 #7）",
        "tags":  [
                     "header",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-header { padding: 20px; background: #ffffff; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand8\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "id":  8,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ナビゲーションヘッダーのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-header { display: flex; align-items: center; justify-content: space-between; padding: 20px; background: #ffffff; color: #0f172a; border-radius: 8px; }\n.nav ul { display: flex; list-style: none; gap: 14px; margin: 0; padding: 0; }\n.nav a { text-decoration: none; color: #0f172a; font-weight: 600; }\n.nav a:hover { color: #2563eb; }\n.cta-btn { background: #2563eb; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; }\n.cta-btn:hover { background: #1d4ed8; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand8\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "explanation":  "ナビゲーションヘッダーをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ナビゲーションヘッダー（モダンフラット型 #8）",
        "tags":  [
                     "header",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-header { padding: 16px; background: #ffffff; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand9\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "id":  9,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ナビゲーションヘッダーのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-header { display: flex; align-items: center; justify-content: space-between; padding: 16px; background: #ffffff; color: #0f172a; border-radius: 10px; }\n.nav ul { display: flex; list-style: none; gap: 12px; margin: 0; padding: 0; }\n.nav a { text-decoration: none; color: #0f172a; font-weight: 600; }\n.nav a:hover { color: #2563eb; }\n.cta-btn { background: #2563eb; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; }\n.cta-btn:hover { background: #1d4ed8; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand9\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "explanation":  "ナビゲーションヘッダーをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ナビゲーションヘッダー（レスポンシブ対応型 #9）",
        "tags":  [
                     "header",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-header { padding: 20px; background: #ffffff; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand10\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "id":  10,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ナビゲーションヘッダーのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-header { display: flex; align-items: center; justify-content: space-between; padding: 20px; background: #ffffff; color: #0f172a; border-radius: 14px; }\n.nav ul { display: flex; list-style: none; gap: 16px; margin: 0; padding: 0; }\n.nav a { text-decoration: none; color: #0f172a; font-weight: 600; }\n.nav a:hover { color: #2563eb; }\n.cta-btn { background: #2563eb; color: #fff; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; }\n.cta-btn:hover { background: #1d4ed8; }",
                     "html":  "\u003cheader class=\"site-header\"\u003e\u003cdiv class=\"brand\"\u003eBrand10\u003c/div\u003e\u003cnav class=\"nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#home\"\u003eホーム\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#features\"\u003e機能\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#pricing\"\u003e料金\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003cbutton class=\"cta-btn\"\u003e始める\u003c/button\u003e\u003c/header\u003e"
                 },
        "explanation":  "ナビゲーションヘッダーをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ナビゲーションヘッダー（インタラクティブ強化型 #10）",
        "tags":  [
                     "header",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".hero { padding: 16px; background: #f8fafc; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #11\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "id":  11,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ヒーローセクションのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".hero { padding: 16px; background: #f8fafc; color: #1e293b; border-radius: 8px; text-align: center; }\n.badge { display: inline-block; background: #7c3aed; color: #fff; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.hero-actions { display: flex; justify-content: center; gap: 12px; margin-top: 16px; }\n.btn-primary { background: #7c3aed; color: #fff; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; }\n.btn-primary:hover { background: #6d28d9; }\n.btn-link { color: #7c3aed; text-decoration: none; padding: 10px 12px; }\n.btn-link:hover { text-decoration: underline; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #11\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "explanation":  "ヒーローセクションを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ヒーローセクション（基本レイアウト #11）",
        "tags":  [
                     "hero",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".hero { padding: 12px; background: #f8fafc; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #12\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "id":  12,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ヒーローセクションのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".hero { padding: 12px; background: #f8fafc; color: #1e293b; border-radius: 6px; text-align: center; }\n.badge { display: inline-block; background: #7c3aed; color: #fff; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.hero-actions { display: flex; justify-content: center; gap: 8px; margin-top: 16px; }\n.btn-primary { background: #7c3aed; color: #fff; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; }\n.btn-primary:hover { background: #6d28d9; }\n.btn-link { color: #7c3aed; text-decoration: none; padding: 10px 12px; }\n.btn-link:hover { text-decoration: underline; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #12\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "explanation":  "ヒーローセクションをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ヒーローセクション（コンパクト設計 #12）",
        "tags":  [
                     "hero",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".hero { padding: 24px; background: #f8fafc; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #13\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "id":  13,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ヒーローセクションのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".hero { padding: 24px; background: #f8fafc; color: #1e293b; border-radius: 12px; text-align: center; }\n.badge { display: inline-block; background: #7c3aed; color: #fff; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.hero-actions { display: flex; justify-content: center; gap: 16px; margin-top: 16px; }\n.btn-primary { background: #7c3aed; color: #fff; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; }\n.btn-primary:hover { background: #6d28d9; }\n.btn-link { color: #7c3aed; text-decoration: none; padding: 10px 12px; }\n.btn-link:hover { text-decoration: underline; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #13\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "explanation":  "ヒーローセクションをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ヒーローセクション（ゆったり余白 #13）",
        "tags":  [
                     "hero",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".hero { padding: 18px; background: #f8fafc; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #14\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "id":  14,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ヒーローセクションのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".hero { padding: 18px; background: #f8fafc; color: #1e293b; border-radius: 16px; text-align: center; }\n.badge { display: inline-block; background: #7c3aed; color: #fff; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.hero-actions { display: flex; justify-content: center; gap: 14px; margin-top: 16px; }\n.btn-primary { background: #7c3aed; color: #fff; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; }\n.btn-primary:hover { background: #6d28d9; }\n.btn-link { color: #7c3aed; text-decoration: none; padding: 10px 12px; }\n.btn-link:hover { text-decoration: underline; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #14\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "explanation":  "ヒーローセクションを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ヒーローセクション（角丸ピルスタイル #14）",
        "tags":  [
                     "hero",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".hero { padding: 20px; background: #f8fafc; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #15\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "id":  15,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ヒーローセクションのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".hero { padding: 20px; background: #f8fafc; color: #1e293b; border-radius: 10px; text-align: center; }\n.badge { display: inline-block; background: #7c3aed; color: #fff; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.hero-actions { display: flex; justify-content: center; gap: 12px; margin-top: 16px; }\n.btn-primary { background: #7c3aed; color: #fff; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; }\n.btn-primary:hover { background: #6d28d9; }\n.btn-link { color: #7c3aed; text-decoration: none; padding: 10px 12px; }\n.btn-link:hover { text-decoration: underline; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #15\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "explanation":  "ヒーローセクションをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ヒーローセクション（ボーダー強調型 #15）",
        "tags":  [
                     "hero",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".hero { padding: 22px; background: #f8fafc; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #16\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "id":  16,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ヒーローセクションのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".hero { padding: 22px; background: #f8fafc; color: #1e293b; border-radius: 12px; text-align: center; }\n.badge { display: inline-block; background: #7c3aed; color: #fff; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.hero-actions { display: flex; justify-content: center; gap: 16px; margin-top: 16px; }\n.btn-primary { background: #7c3aed; color: #fff; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; }\n.btn-primary:hover { background: #6d28d9; }\n.btn-link { color: #7c3aed; text-decoration: none; padding: 10px 12px; }\n.btn-link:hover { text-decoration: underline; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #16\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "explanation":  "ヒーローセクションをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ヒーローセクション（シャドウ立体型 #16）",
        "tags":  [
                     "hero",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".hero { padding: 16px; background: #f8fafc; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #17\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "id":  17,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ヒーローセクションのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".hero { padding: 16px; background: #f8fafc; color: #1e293b; border-radius: 4px; text-align: center; }\n.badge { display: inline-block; background: #7c3aed; color: #fff; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.hero-actions { display: flex; justify-content: center; gap: 10px; margin-top: 16px; }\n.btn-primary { background: #7c3aed; color: #fff; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; }\n.btn-primary:hover { background: #6d28d9; }\n.btn-link { color: #7c3aed; text-decoration: none; padding: 10px 12px; }\n.btn-link:hover { text-decoration: underline; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #17\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "explanation":  "ヒーローセクションを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ヒーローセクション（高コントラスト型 #17）",
        "tags":  [
                     "hero",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".hero { padding: 20px; background: #f8fafc; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #18\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "id":  18,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ヒーローセクションのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".hero { padding: 20px; background: #f8fafc; color: #1e293b; border-radius: 8px; text-align: center; }\n.badge { display: inline-block; background: #7c3aed; color: #fff; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.hero-actions { display: flex; justify-content: center; gap: 14px; margin-top: 16px; }\n.btn-primary { background: #7c3aed; color: #fff; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; }\n.btn-primary:hover { background: #6d28d9; }\n.btn-link { color: #7c3aed; text-decoration: none; padding: 10px 12px; }\n.btn-link:hover { text-decoration: underline; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #18\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "explanation":  "ヒーローセクションをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ヒーローセクション（モダンフラット型 #18）",
        "tags":  [
                     "hero",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".hero { padding: 16px; background: #f8fafc; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #19\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "id":  19,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ヒーローセクションのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".hero { padding: 16px; background: #f8fafc; color: #1e293b; border-radius: 10px; text-align: center; }\n.badge { display: inline-block; background: #7c3aed; color: #fff; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.hero-actions { display: flex; justify-content: center; gap: 12px; margin-top: 16px; }\n.btn-primary { background: #7c3aed; color: #fff; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; }\n.btn-primary:hover { background: #6d28d9; }\n.btn-link { color: #7c3aed; text-decoration: none; padding: 10px 12px; }\n.btn-link:hover { text-decoration: underline; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #19\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "explanation":  "ヒーローセクションをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ヒーローセクション（レスポンシブ対応型 #19）",
        "tags":  [
                     "hero",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".hero { padding: 20px; background: #f8fafc; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #20\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "id":  20,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ヒーローセクションのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".hero { padding: 20px; background: #f8fafc; color: #1e293b; border-radius: 14px; text-align: center; }\n.badge { display: inline-block; background: #7c3aed; color: #fff; padding: 4px 10px; border-radius: 999px; font-size: 12px; }\n.hero-actions { display: flex; justify-content: center; gap: 16px; margin-top: 16px; }\n.btn-primary { background: #7c3aed; color: #fff; border: none; padding: 10px 20px; border-radius: 6px; cursor: pointer; }\n.btn-primary:hover { background: #6d28d9; }\n.btn-link { color: #7c3aed; text-decoration: none; padding: 10px 12px; }\n.btn-link:hover { text-decoration: underline; }",
                     "html":  "\u003csection class=\"hero\"\u003e\u003cspan class=\"badge\"\u003eNEW\u003c/span\u003e\u003ch1 class=\"hero-title\"\u003e次世代のWeb制作 #20\u003c/h1\u003e\u003cp class=\"hero-desc\"\u003eHTMLとCSSを組み合わせて美しいUIを構築しましょう。\u003c/p\u003e\u003cdiv class=\"hero-actions\"\u003e\u003cbutton class=\"btn-primary\"\u003e今すぐ開始\u003c/button\u003e\u003ca href=\"#more\" class=\"btn-link\"\u003e詳しく見る\u003c/a\u003e\u003c/div\u003e\u003c/section\u003e"
                 },
        "explanation":  "ヒーローセクションをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ヒーローセクション（インタラクティブ強化型 #20）",
        "tags":  [
                     "hero",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".feature-card { padding: 16px; border: 1px solid #e2e8f0; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 21\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  21,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "機能紹介カードのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".feature-card { padding: 16px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 8px; }\n.card-badge { font-size: 11px; font-weight: 700; color: #059669; }\n.card-list { margin: 12px 0; padding-left: 18px; }\n.card-link { color: #059669; text-decoration: none; font-weight: 600; }\n.card-link:hover { color: #047857; text-decoration: underline; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 21\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "機能紹介カードを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "機能紹介カード（基本レイアウト #21）",
        "tags":  [
                     "card",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".feature-card { padding: 12px; border: 1px solid #e2e8f0; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 22\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  22,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "機能紹介カードのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".feature-card { padding: 12px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 6px; }\n.card-badge { font-size: 11px; font-weight: 700; color: #059669; }\n.card-list { margin: 12px 0; padding-left: 18px; }\n.card-link { color: #059669; text-decoration: none; font-weight: 600; }\n.card-link:hover { color: #047857; text-decoration: underline; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 22\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "機能紹介カードをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "機能紹介カード（コンパクト設計 #22）",
        "tags":  [
                     "card",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".feature-card { padding: 24px; border: 1px solid #e2e8f0; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 23\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  23,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "機能紹介カードのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".feature-card { padding: 24px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 12px; }\n.card-badge { font-size: 11px; font-weight: 700; color: #059669; }\n.card-list { margin: 12px 0; padding-left: 18px; }\n.card-link { color: #059669; text-decoration: none; font-weight: 600; }\n.card-link:hover { color: #047857; text-decoration: underline; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 23\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "機能紹介カードをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "機能紹介カード（ゆったり余白 #23）",
        "tags":  [
                     "card",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".feature-card { padding: 18px; border: 1px solid #e2e8f0; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 24\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  24,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "機能紹介カードのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".feature-card { padding: 18px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 16px; }\n.card-badge { font-size: 11px; font-weight: 700; color: #059669; }\n.card-list { margin: 12px 0; padding-left: 18px; }\n.card-link { color: #059669; text-decoration: none; font-weight: 600; }\n.card-link:hover { color: #047857; text-decoration: underline; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 24\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "機能紹介カードを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "機能紹介カード（角丸ピルスタイル #24）",
        "tags":  [
                     "card",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".feature-card { padding: 20px; border: 1px solid #e2e8f0; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 25\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  25,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "機能紹介カードのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".feature-card { padding: 20px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 10px; }\n.card-badge { font-size: 11px; font-weight: 700; color: #059669; }\n.card-list { margin: 12px 0; padding-left: 18px; }\n.card-link { color: #059669; text-decoration: none; font-weight: 600; }\n.card-link:hover { color: #047857; text-decoration: underline; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 25\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "機能紹介カードをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "機能紹介カード（ボーダー強調型 #25）",
        "tags":  [
                     "card",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".feature-card { padding: 22px; border: 1px solid #e2e8f0; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 26\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  26,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "機能紹介カードのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".feature-card { padding: 22px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 12px; }\n.card-badge { font-size: 11px; font-weight: 700; color: #059669; }\n.card-list { margin: 12px 0; padding-left: 18px; }\n.card-link { color: #059669; text-decoration: none; font-weight: 600; }\n.card-link:hover { color: #047857; text-decoration: underline; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 26\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "機能紹介カードをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "機能紹介カード（シャドウ立体型 #26）",
        "tags":  [
                     "card",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".feature-card { padding: 16px; border: 1px solid #e2e8f0; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 27\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  27,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "機能紹介カードのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".feature-card { padding: 16px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 4px; }\n.card-badge { font-size: 11px; font-weight: 700; color: #059669; }\n.card-list { margin: 12px 0; padding-left: 18px; }\n.card-link { color: #059669; text-decoration: none; font-weight: 600; }\n.card-link:hover { color: #047857; text-decoration: underline; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 27\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "機能紹介カードを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "機能紹介カード（高コントラスト型 #27）",
        "tags":  [
                     "card",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".feature-card { padding: 20px; border: 1px solid #e2e8f0; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 28\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  28,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "機能紹介カードのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".feature-card { padding: 20px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 8px; }\n.card-badge { font-size: 11px; font-weight: 700; color: #059669; }\n.card-list { margin: 12px 0; padding-left: 18px; }\n.card-link { color: #059669; text-decoration: none; font-weight: 600; }\n.card-link:hover { color: #047857; text-decoration: underline; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 28\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "機能紹介カードをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "機能紹介カード（モダンフラット型 #28）",
        "tags":  [
                     "card",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".feature-card { padding: 16px; border: 1px solid #e2e8f0; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 29\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  29,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "機能紹介カードのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".feature-card { padding: 16px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 10px; }\n.card-badge { font-size: 11px; font-weight: 700; color: #059669; }\n.card-list { margin: 12px 0; padding-left: 18px; }\n.card-link { color: #059669; text-decoration: none; font-weight: 600; }\n.card-link:hover { color: #047857; text-decoration: underline; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 29\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "機能紹介カードをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "機能紹介カード（レスポンシブ対応型 #29）",
        "tags":  [
                     "card",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".feature-card { padding: 20px; border: 1px solid #e2e8f0; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 30\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  30,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "機能紹介カードのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".feature-card { padding: 20px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 14px; }\n.card-badge { font-size: 11px; font-weight: 700; color: #059669; }\n.card-list { margin: 12px 0; padding-left: 18px; }\n.card-link { color: #059669; text-decoration: none; font-weight: 600; }\n.card-link:hover { color: #047857; text-decoration: underline; }",
                     "html":  "\u003carticle class=\"feature-card\"\u003e\u003cspan class=\"card-badge\"\u003eFEATURE 30\u003c/span\u003e\u003ch2 class=\"card-title\"\u003e高速レンダリング\u003c/h2\u003e\u003cp class=\"card-text\"\u003e軽量な構造でストレスのない操作感を実現します。\u003c/p\u003e\u003cul class=\"card-list\"\u003e\u003cli\u003eシンプル設計\u003c/li\u003e\u003cli\u003e高い拡張性\u003c/li\u003e\u003c/ul\u003e\u003cfooter class=\"card-footer\"\u003e\u003ca href=\"#detail\" class=\"card-link\"\u003e詳細を見る\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "機能紹介カードをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "機能紹介カード（インタラクティブ強化型 #30）",
        "tags":  [
                     "card",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pricing-card { padding: 16px; background: #fffbeb; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #31\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  31,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "料金プランカードのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pricing-card { padding: 16px; background: #fffbeb; color: #1f2937; border: 2px solid #ea580c; border-radius: 8px; }\n.plan-badge { background: #ea580c; color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 12px; }\n.plan-price { font-size: 24px; font-weight: 700; margin: 10px 0; }\n.plan-features { padding-left: 18px; margin-bottom: 16px; }\n.plan-btn { width: 100%; background: #ea580c; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.plan-btn:hover { background: #c2410c; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #31\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "料金プランカードを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "料金プランカード（基本レイアウト #31）",
        "tags":  [
                     "pricing",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pricing-card { padding: 12px; background: #fffbeb; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #32\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  32,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "料金プランカードのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pricing-card { padding: 12px; background: #fffbeb; color: #1f2937; border: 2px solid #ea580c; border-radius: 6px; }\n.plan-badge { background: #ea580c; color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 12px; }\n.plan-price { font-size: 24px; font-weight: 700; margin: 10px 0; }\n.plan-features { padding-left: 18px; margin-bottom: 16px; }\n.plan-btn { width: 100%; background: #ea580c; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.plan-btn:hover { background: #c2410c; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #32\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "料金プランカードをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "料金プランカード（コンパクト設計 #32）",
        "tags":  [
                     "pricing",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pricing-card { padding: 24px; background: #fffbeb; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #33\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  33,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "料金プランカードのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pricing-card { padding: 24px; background: #fffbeb; color: #1f2937; border: 2px solid #ea580c; border-radius: 12px; }\n.plan-badge { background: #ea580c; color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 12px; }\n.plan-price { font-size: 24px; font-weight: 700; margin: 10px 0; }\n.plan-features { padding-left: 18px; margin-bottom: 16px; }\n.plan-btn { width: 100%; background: #ea580c; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.plan-btn:hover { background: #c2410c; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #33\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "料金プランカードをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "料金プランカード（ゆったり余白 #33）",
        "tags":  [
                     "pricing",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pricing-card { padding: 18px; background: #fffbeb; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #34\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  34,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "料金プランカードのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pricing-card { padding: 18px; background: #fffbeb; color: #1f2937; border: 2px solid #ea580c; border-radius: 16px; }\n.plan-badge { background: #ea580c; color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 12px; }\n.plan-price { font-size: 24px; font-weight: 700; margin: 10px 0; }\n.plan-features { padding-left: 18px; margin-bottom: 16px; }\n.plan-btn { width: 100%; background: #ea580c; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.plan-btn:hover { background: #c2410c; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #34\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "料金プランカードを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "料金プランカード（角丸ピルスタイル #34）",
        "tags":  [
                     "pricing",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pricing-card { padding: 20px; background: #fffbeb; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #35\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  35,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "料金プランカードのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pricing-card { padding: 20px; background: #fffbeb; color: #1f2937; border: 2px solid #ea580c; border-radius: 10px; }\n.plan-badge { background: #ea580c; color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 12px; }\n.plan-price { font-size: 24px; font-weight: 700; margin: 10px 0; }\n.plan-features { padding-left: 18px; margin-bottom: 16px; }\n.plan-btn { width: 100%; background: #ea580c; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.plan-btn:hover { background: #c2410c; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #35\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "料金プランカードをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "料金プランカード（ボーダー強調型 #35）",
        "tags":  [
                     "pricing",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pricing-card { padding: 22px; background: #fffbeb; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #36\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  36,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "料金プランカードのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pricing-card { padding: 22px; background: #fffbeb; color: #1f2937; border: 2px solid #ea580c; border-radius: 12px; }\n.plan-badge { background: #ea580c; color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 12px; }\n.plan-price { font-size: 24px; font-weight: 700; margin: 10px 0; }\n.plan-features { padding-left: 18px; margin-bottom: 16px; }\n.plan-btn { width: 100%; background: #ea580c; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.plan-btn:hover { background: #c2410c; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #36\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "料金プランカードをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "料金プランカード（シャドウ立体型 #36）",
        "tags":  [
                     "pricing",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pricing-card { padding: 16px; background: #fffbeb; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #37\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  37,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "料金プランカードのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pricing-card { padding: 16px; background: #fffbeb; color: #1f2937; border: 2px solid #ea580c; border-radius: 4px; }\n.plan-badge { background: #ea580c; color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 12px; }\n.plan-price { font-size: 24px; font-weight: 700; margin: 10px 0; }\n.plan-features { padding-left: 18px; margin-bottom: 16px; }\n.plan-btn { width: 100%; background: #ea580c; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.plan-btn:hover { background: #c2410c; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #37\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "料金プランカードを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "料金プランカード（高コントラスト型 #37）",
        "tags":  [
                     "pricing",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pricing-card { padding: 20px; background: #fffbeb; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #38\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  38,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "料金プランカードのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pricing-card { padding: 20px; background: #fffbeb; color: #1f2937; border: 2px solid #ea580c; border-radius: 8px; }\n.plan-badge { background: #ea580c; color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 12px; }\n.plan-price { font-size: 24px; font-weight: 700; margin: 10px 0; }\n.plan-features { padding-left: 18px; margin-bottom: 16px; }\n.plan-btn { width: 100%; background: #ea580c; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.plan-btn:hover { background: #c2410c; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #38\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "料金プランカードをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "料金プランカード（モダンフラット型 #38）",
        "tags":  [
                     "pricing",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pricing-card { padding: 16px; background: #fffbeb; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #39\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  39,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "料金プランカードのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pricing-card { padding: 16px; background: #fffbeb; color: #1f2937; border: 2px solid #ea580c; border-radius: 10px; }\n.plan-badge { background: #ea580c; color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 12px; }\n.plan-price { font-size: 24px; font-weight: 700; margin: 10px 0; }\n.plan-features { padding-left: 18px; margin-bottom: 16px; }\n.plan-btn { width: 100%; background: #ea580c; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.plan-btn:hover { background: #c2410c; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #39\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "料金プランカードをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "料金プランカード（レスポンシブ対応型 #39）",
        "tags":  [
                     "pricing",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pricing-card { padding: 20px; background: #fffbeb; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #40\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  40,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "料金プランカードのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pricing-card { padding: 20px; background: #fffbeb; color: #1f2937; border: 2px solid #ea580c; border-radius: 14px; }\n.plan-badge { background: #ea580c; color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 12px; }\n.plan-price { font-size: 24px; font-weight: 700; margin: 10px 0; }\n.plan-features { padding-left: 18px; margin-bottom: 16px; }\n.plan-btn { width: 100%; background: #ea580c; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.plan-btn:hover { background: #c2410c; }",
                     "html":  "\u003cdiv class=\"pricing-card\"\u003e\u003cspan class=\"plan-badge\"\u003e人気\u003c/span\u003e\u003ch3 class=\"plan-name\"\u003ePro プラン #40\u003c/h3\u003e\u003cp class=\"plan-price\"\u003e¥1,980\u003cspan\u003e/月\u003c/span\u003e\u003c/p\u003e\u003cul class=\"plan-features\"\u003e\u003cli\u003e無制限プロジェクト\u003c/li\u003e\u003cli\u003e優先サポート\u003c/li\u003e\u003c/ul\u003e\u003cbutton class=\"plan-btn\"\u003e申し込む\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "料金プランカードをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "料金プランカード（インタラクティブ強化型 #40）",
        "tags":  [
                     "pricing",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".login-form { padding: 16px; background: #f1f5f9; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #41\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  41,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ログインフォームのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".login-form { display: flex; flex-direction: column; gap: 12px; padding: 16px; background: #f1f5f9; color: #0f172a; border-radius: 8px; }\n.login-form label { display: flex; flex-direction: column; gap: 4px; font-size: 14px; }\n.login-form input { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.login-form input:focus { outline: none; border-color: #0284c7; }\n.submit-btn { background: #0284c7; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.submit-btn:hover { background: #0369a1; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #41\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "ログインフォームを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ログインフォーム（基本レイアウト #41）",
        "tags":  [
                     "form",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".login-form { padding: 12px; background: #f1f5f9; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #42\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  42,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ログインフォームのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".login-form { display: flex; flex-direction: column; gap: 8px; padding: 12px; background: #f1f5f9; color: #0f172a; border-radius: 6px; }\n.login-form label { display: flex; flex-direction: column; gap: 4px; font-size: 14px; }\n.login-form input { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.login-form input:focus { outline: none; border-color: #0284c7; }\n.submit-btn { background: #0284c7; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.submit-btn:hover { background: #0369a1; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #42\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "ログインフォームをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ログインフォーム（コンパクト設計 #42）",
        "tags":  [
                     "form",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".login-form { padding: 24px; background: #f1f5f9; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #43\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  43,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ログインフォームのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".login-form { display: flex; flex-direction: column; gap: 16px; padding: 24px; background: #f1f5f9; color: #0f172a; border-radius: 12px; }\n.login-form label { display: flex; flex-direction: column; gap: 4px; font-size: 14px; }\n.login-form input { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.login-form input:focus { outline: none; border-color: #0284c7; }\n.submit-btn { background: #0284c7; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.submit-btn:hover { background: #0369a1; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #43\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "ログインフォームをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ログインフォーム（ゆったり余白 #43）",
        "tags":  [
                     "form",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".login-form { padding: 18px; background: #f1f5f9; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #44\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  44,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ログインフォームのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".login-form { display: flex; flex-direction: column; gap: 14px; padding: 18px; background: #f1f5f9; color: #0f172a; border-radius: 16px; }\n.login-form label { display: flex; flex-direction: column; gap: 4px; font-size: 14px; }\n.login-form input { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.login-form input:focus { outline: none; border-color: #0284c7; }\n.submit-btn { background: #0284c7; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.submit-btn:hover { background: #0369a1; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #44\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "ログインフォームを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ログインフォーム（角丸ピルスタイル #44）",
        "tags":  [
                     "form",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".login-form { padding: 20px; background: #f1f5f9; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #45\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  45,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ログインフォームのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".login-form { display: flex; flex-direction: column; gap: 12px; padding: 20px; background: #f1f5f9; color: #0f172a; border-radius: 10px; }\n.login-form label { display: flex; flex-direction: column; gap: 4px; font-size: 14px; }\n.login-form input { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.login-form input:focus { outline: none; border-color: #0284c7; }\n.submit-btn { background: #0284c7; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.submit-btn:hover { background: #0369a1; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #45\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "ログインフォームをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ログインフォーム（ボーダー強調型 #45）",
        "tags":  [
                     "form",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".login-form { padding: 22px; background: #f1f5f9; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #46\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  46,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ログインフォームのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".login-form { display: flex; flex-direction: column; gap: 16px; padding: 22px; background: #f1f5f9; color: #0f172a; border-radius: 12px; }\n.login-form label { display: flex; flex-direction: column; gap: 4px; font-size: 14px; }\n.login-form input { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.login-form input:focus { outline: none; border-color: #0284c7; }\n.submit-btn { background: #0284c7; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.submit-btn:hover { background: #0369a1; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #46\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "ログインフォームをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ログインフォーム（シャドウ立体型 #46）",
        "tags":  [
                     "form",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".login-form { padding: 16px; background: #f1f5f9; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #47\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  47,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ログインフォームのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".login-form { display: flex; flex-direction: column; gap: 10px; padding: 16px; background: #f1f5f9; color: #0f172a; border-radius: 4px; }\n.login-form label { display: flex; flex-direction: column; gap: 4px; font-size: 14px; }\n.login-form input { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.login-form input:focus { outline: none; border-color: #0284c7; }\n.submit-btn { background: #0284c7; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.submit-btn:hover { background: #0369a1; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #47\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "ログインフォームを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ログインフォーム（高コントラスト型 #47）",
        "tags":  [
                     "form",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".login-form { padding: 20px; background: #f1f5f9; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #48\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  48,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ログインフォームのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".login-form { display: flex; flex-direction: column; gap: 14px; padding: 20px; background: #f1f5f9; color: #0f172a; border-radius: 8px; }\n.login-form label { display: flex; flex-direction: column; gap: 4px; font-size: 14px; }\n.login-form input { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.login-form input:focus { outline: none; border-color: #0284c7; }\n.submit-btn { background: #0284c7; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.submit-btn:hover { background: #0369a1; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #48\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "ログインフォームをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ログインフォーム（モダンフラット型 #48）",
        "tags":  [
                     "form",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".login-form { padding: 16px; background: #f1f5f9; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #49\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  49,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ログインフォームのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".login-form { display: flex; flex-direction: column; gap: 12px; padding: 16px; background: #f1f5f9; color: #0f172a; border-radius: 10px; }\n.login-form label { display: flex; flex-direction: column; gap: 4px; font-size: 14px; }\n.login-form input { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.login-form input:focus { outline: none; border-color: #0284c7; }\n.submit-btn { background: #0284c7; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.submit-btn:hover { background: #0369a1; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #49\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "ログインフォームをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ログインフォーム（レスポンシブ対応型 #49）",
        "tags":  [
                     "form",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".login-form { padding: 20px; background: #f1f5f9; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #50\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  50,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ログインフォームのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".login-form { display: flex; flex-direction: column; gap: 16px; padding: 20px; background: #f1f5f9; color: #0f172a; border-radius: 14px; }\n.login-form label { display: flex; flex-direction: column; gap: 4px; font-size: 14px; }\n.login-form input { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.login-form input:focus { outline: none; border-color: #0284c7; }\n.submit-btn { background: #0284c7; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.submit-btn:hover { background: #0369a1; }",
                     "html":  "\u003cform class=\"login-form\"\u003e\u003ch2 class=\"form-title\"\u003eログイン #50\u003c/h2\u003e\u003clabel\u003eメール\u003cinput type=\"email\" placeholder=\"you@example.com\" /\u003e\u003c/label\u003e\u003clabel\u003eパスワード\u003cinput type=\"password\" placeholder=\"8文字以上\" /\u003e\u003c/label\u003e\u003cp class=\"form-note\"\u003eパスワードは暗号化されます。\u003c/p\u003e\u003cbutton type=\"submit\" class=\"submit-btn\"\u003eログイン\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "ログインフォームをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ログインフォーム（インタラクティブ強化型 #50）",
        "tags":  [
                     "form",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".contact-form { padding: 16px; background: #f0fdfa; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #51\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  51,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "お問い合わせフォームのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".contact-form { display: flex; flex-direction: column; gap: 12px; padding: 16px; background: #f0fdfa; color: #134e4a; border-radius: 8px; }\n.contact-form input, .contact-form textarea { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.contact-form input:focus, .contact-form textarea:focus { outline: none; border-color: #0d9488; }\n.send-btn { background: #0d9488; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.send-btn:hover { background: #0f766e; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #51\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "お問い合わせフォームを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "お問い合わせフォーム（基本レイアウト #51）",
        "tags":  [
                     "contact",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".contact-form { padding: 12px; background: #f0fdfa; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #52\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  52,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "お問い合わせフォームのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".contact-form { display: flex; flex-direction: column; gap: 8px; padding: 12px; background: #f0fdfa; color: #134e4a; border-radius: 6px; }\n.contact-form input, .contact-form textarea { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.contact-form input:focus, .contact-form textarea:focus { outline: none; border-color: #0d9488; }\n.send-btn { background: #0d9488; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.send-btn:hover { background: #0f766e; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #52\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "お問い合わせフォームをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "お問い合わせフォーム（コンパクト設計 #52）",
        "tags":  [
                     "contact",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".contact-form { padding: 24px; background: #f0fdfa; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #53\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  53,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "お問い合わせフォームのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".contact-form { display: flex; flex-direction: column; gap: 16px; padding: 24px; background: #f0fdfa; color: #134e4a; border-radius: 12px; }\n.contact-form input, .contact-form textarea { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.contact-form input:focus, .contact-form textarea:focus { outline: none; border-color: #0d9488; }\n.send-btn { background: #0d9488; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.send-btn:hover { background: #0f766e; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #53\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "お問い合わせフォームをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "お問い合わせフォーム（ゆったり余白 #53）",
        "tags":  [
                     "contact",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".contact-form { padding: 18px; background: #f0fdfa; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #54\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  54,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "お問い合わせフォームのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".contact-form { display: flex; flex-direction: column; gap: 14px; padding: 18px; background: #f0fdfa; color: #134e4a; border-radius: 16px; }\n.contact-form input, .contact-form textarea { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.contact-form input:focus, .contact-form textarea:focus { outline: none; border-color: #0d9488; }\n.send-btn { background: #0d9488; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.send-btn:hover { background: #0f766e; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #54\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "お問い合わせフォームを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "お問い合わせフォーム（角丸ピルスタイル #54）",
        "tags":  [
                     "contact",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".contact-form { padding: 20px; background: #f0fdfa; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #55\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  55,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "お問い合わせフォームのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".contact-form { display: flex; flex-direction: column; gap: 12px; padding: 20px; background: #f0fdfa; color: #134e4a; border-radius: 10px; }\n.contact-form input, .contact-form textarea { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.contact-form input:focus, .contact-form textarea:focus { outline: none; border-color: #0d9488; }\n.send-btn { background: #0d9488; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.send-btn:hover { background: #0f766e; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #55\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "お問い合わせフォームをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "お問い合わせフォーム（ボーダー強調型 #55）",
        "tags":  [
                     "contact",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".contact-form { padding: 22px; background: #f0fdfa; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #56\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  56,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "お問い合わせフォームのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".contact-form { display: flex; flex-direction: column; gap: 16px; padding: 22px; background: #f0fdfa; color: #134e4a; border-radius: 12px; }\n.contact-form input, .contact-form textarea { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.contact-form input:focus, .contact-form textarea:focus { outline: none; border-color: #0d9488; }\n.send-btn { background: #0d9488; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.send-btn:hover { background: #0f766e; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #56\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "お問い合わせフォームをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "お問い合わせフォーム（シャドウ立体型 #56）",
        "tags":  [
                     "contact",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".contact-form { padding: 16px; background: #f0fdfa; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #57\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  57,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "お問い合わせフォームのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".contact-form { display: flex; flex-direction: column; gap: 10px; padding: 16px; background: #f0fdfa; color: #134e4a; border-radius: 4px; }\n.contact-form input, .contact-form textarea { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.contact-form input:focus, .contact-form textarea:focus { outline: none; border-color: #0d9488; }\n.send-btn { background: #0d9488; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.send-btn:hover { background: #0f766e; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #57\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "お問い合わせフォームを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "お問い合わせフォーム（高コントラスト型 #57）",
        "tags":  [
                     "contact",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".contact-form { padding: 20px; background: #f0fdfa; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #58\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  58,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "お問い合わせフォームのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".contact-form { display: flex; flex-direction: column; gap: 14px; padding: 20px; background: #f0fdfa; color: #134e4a; border-radius: 8px; }\n.contact-form input, .contact-form textarea { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.contact-form input:focus, .contact-form textarea:focus { outline: none; border-color: #0d9488; }\n.send-btn { background: #0d9488; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.send-btn:hover { background: #0f766e; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #58\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "お問い合わせフォームをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "お問い合わせフォーム（モダンフラット型 #58）",
        "tags":  [
                     "contact",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".contact-form { padding: 16px; background: #f0fdfa; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #59\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  59,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "お問い合わせフォームのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".contact-form { display: flex; flex-direction: column; gap: 12px; padding: 16px; background: #f0fdfa; color: #134e4a; border-radius: 10px; }\n.contact-form input, .contact-form textarea { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.contact-form input:focus, .contact-form textarea:focus { outline: none; border-color: #0d9488; }\n.send-btn { background: #0d9488; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.send-btn:hover { background: #0f766e; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #59\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "お問い合わせフォームをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "お問い合わせフォーム（レスポンシブ対応型 #59）",
        "tags":  [
                     "contact",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".contact-form { padding: 20px; background: #f0fdfa; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #60\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "id":  60,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "お問い合わせフォームのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".contact-form { display: flex; flex-direction: column; gap: 16px; padding: 20px; background: #f0fdfa; color: #134e4a; border-radius: 14px; }\n.contact-form input, .contact-form textarea { padding: 8px 10px; border: 1px solid #cbd5e1; border-radius: 6px; }\n.contact-form input:focus, .contact-form textarea:focus { outline: none; border-color: #0d9488; }\n.send-btn { background: #0d9488; color: #fff; border: none; padding: 10px; border-radius: 6px; cursor: pointer; }\n.send-btn:hover { background: #0f766e; }",
                     "html":  "\u003cform class=\"contact-form\"\u003e\u003ch2 class=\"contact-title\"\u003eお問い合わせ #60\u003c/h2\u003e\u003cinput type=\"text\" placeholder=\"お名前\" /\u003e\u003cinput type=\"email\" placeholder=\"メールアドレス\" /\u003e\u003ctextarea rows=\"3\" placeholder=\"お問い合わせ内容\"\u003e\u003c/textarea\u003e\u003cbutton type=\"submit\" class=\"send-btn\"\u003e送信する\u003c/button\u003e\u003c/form\u003e"
                 },
        "explanation":  "お問い合わせフォームをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "お問い合わせフォーム（インタラクティブ強化型 #60）",
        "tags":  [
                     "contact",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-61\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-61\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "id":  61,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "集計データテーブルのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; background: #ffffff; color: #1e293b; border-radius: 8px; overflow: hidden; }\n.data-table th, .data-table td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }\n.data-table tbody tr:hover { background: #f8fafc; }\n.status-ok { color: #15803d; font-weight: 700; }\n.status-wait { color: #4f46e5; font-weight: 700; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-61\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-61\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "explanation":  "集計データテーブルを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "集計データテーブル（基本レイアウト #61）",
        "tags":  [
                     "table",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-62\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-62\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "id":  62,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "集計データテーブルのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; background: #ffffff; color: #1e293b; border-radius: 6px; overflow: hidden; }\n.data-table th, .data-table td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }\n.data-table tbody tr:hover { background: #f8fafc; }\n.status-ok { color: #15803d; font-weight: 700; }\n.status-wait { color: #4f46e5; font-weight: 700; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-62\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-62\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "explanation":  "集計データテーブルをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "集計データテーブル（コンパクト設計 #62）",
        "tags":  [
                     "table",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-63\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-63\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "id":  63,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "集計データテーブルのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; background: #ffffff; color: #1e293b; border-radius: 12px; overflow: hidden; }\n.data-table th, .data-table td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }\n.data-table tbody tr:hover { background: #f8fafc; }\n.status-ok { color: #15803d; font-weight: 700; }\n.status-wait { color: #4f46e5; font-weight: 700; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-63\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-63\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "explanation":  "集計データテーブルをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "集計データテーブル（ゆったり余白 #63）",
        "tags":  [
                     "table",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-64\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-64\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "id":  64,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "集計データテーブルのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; background: #ffffff; color: #1e293b; border-radius: 16px; overflow: hidden; }\n.data-table th, .data-table td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }\n.data-table tbody tr:hover { background: #f8fafc; }\n.status-ok { color: #15803d; font-weight: 700; }\n.status-wait { color: #4f46e5; font-weight: 700; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-64\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-64\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "explanation":  "集計データテーブルを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "集計データテーブル（角丸ピルスタイル #64）",
        "tags":  [
                     "table",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-65\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-65\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "id":  65,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "集計データテーブルのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; background: #ffffff; color: #1e293b; border-radius: 10px; overflow: hidden; }\n.data-table th, .data-table td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }\n.data-table tbody tr:hover { background: #f8fafc; }\n.status-ok { color: #15803d; font-weight: 700; }\n.status-wait { color: #4f46e5; font-weight: 700; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-65\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-65\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "explanation":  "集計データテーブルをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "集計データテーブル（ボーダー強調型 #65）",
        "tags":  [
                     "table",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-66\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-66\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "id":  66,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "集計データテーブルのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; background: #ffffff; color: #1e293b; border-radius: 12px; overflow: hidden; }\n.data-table th, .data-table td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }\n.data-table tbody tr:hover { background: #f8fafc; }\n.status-ok { color: #15803d; font-weight: 700; }\n.status-wait { color: #4f46e5; font-weight: 700; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-66\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-66\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "explanation":  "集計データテーブルをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "集計データテーブル（シャドウ立体型 #66）",
        "tags":  [
                     "table",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-67\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-67\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "id":  67,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "集計データテーブルのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; background: #ffffff; color: #1e293b; border-radius: 4px; overflow: hidden; }\n.data-table th, .data-table td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }\n.data-table tbody tr:hover { background: #f8fafc; }\n.status-ok { color: #15803d; font-weight: 700; }\n.status-wait { color: #4f46e5; font-weight: 700; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-67\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-67\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "explanation":  "集計データテーブルを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "集計データテーブル（高コントラスト型 #67）",
        "tags":  [
                     "table",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-68\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-68\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "id":  68,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "集計データテーブルのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; background: #ffffff; color: #1e293b; border-radius: 8px; overflow: hidden; }\n.data-table th, .data-table td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }\n.data-table tbody tr:hover { background: #f8fafc; }\n.status-ok { color: #15803d; font-weight: 700; }\n.status-wait { color: #4f46e5; font-weight: 700; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-68\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-68\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "explanation":  "集計データテーブルをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "集計データテーブル（モダンフラット型 #68）",
        "tags":  [
                     "table",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-69\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-69\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "id":  69,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "集計データテーブルのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; background: #ffffff; color: #1e293b; border-radius: 10px; overflow: hidden; }\n.data-table th, .data-table td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }\n.data-table tbody tr:hover { background: #f8fafc; }\n.status-ok { color: #15803d; font-weight: 700; }\n.status-wait { color: #4f46e5; font-weight: 700; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-69\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-69\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "explanation":  "集計データテーブルをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "集計データテーブル（レスポンシブ対応型 #69）",
        "tags":  [
                     "table",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-70\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-70\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "id":  70,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "集計データテーブルのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".data-table { width: 100%; border-collapse: collapse; background: #ffffff; color: #1e293b; border-radius: 14px; overflow: hidden; }\n.data-table th, .data-table td { padding: 10px 12px; border-bottom: 1px solid #e2e8f0; text-align: left; }\n.data-table tbody tr:hover { background: #f8fafc; }\n.status-ok { color: #15803d; font-weight: 700; }\n.status-wait { color: #4f46e5; font-weight: 700; }",
                     "html":  "\u003ctable class=\"data-table\"\u003e\u003cthead\u003e\u003ctr\u003e\u003cth\u003e項目\u003c/th\u003e\u003cth\u003e件数\u003c/th\u003e\u003cth\u003e状態\u003c/th\u003e\u003c/tr\u003e\u003c/thead\u003e\u003ctbody\u003e\u003ctr\u003e\u003ctd\u003eタスクA-70\u003c/td\u003e\u003ctd\u003e12\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-ok\"\u003e完了\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003ctr\u003e\u003ctd\u003eタスクB-70\u003c/td\u003e\u003ctd\u003e5\u003c/td\u003e\u003ctd\u003e\u003cspan class=\"status-wait\"\u003e進行中\u003c/span\u003e\u003c/td\u003e\u003c/tr\u003e\u003c/tbody\u003e\u003c/table\u003e"
                 },
        "explanation":  "集計データテーブルをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "集計データテーブル（インタラクティブ強化型 #70）",
        "tags":  [
                     "table",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".profile-card { padding: 16px; background: #fdf2f8; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU71\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  71,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "プロフィールカードのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".profile-card { padding: 16px; background: #fdf2f8; color: #1f2937; border-radius: 8px; text-align: center; }\n.avatar { width: 48px; height: 48px; line-height: 48px; margin: 0 auto 8px; background: #db2777; color: #fff; border-radius: 999px; font-weight: 700; }\n.stats { display: flex; justify-content: center; gap: 12px; margin: 12px 0; font-size: 13px; }\n.follow-btn { background: #db2777; color: #fff; border: none; padding: 8px 18px; border-radius: 6px; cursor: pointer; }\n.follow-btn:hover { background: #be185d; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU71\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "プロフィールカードを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "プロフィールカード（基本レイアウト #71）",
        "tags":  [
                     "profile",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".profile-card { padding: 12px; background: #fdf2f8; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU72\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  72,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "プロフィールカードのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".profile-card { padding: 12px; background: #fdf2f8; color: #1f2937; border-radius: 6px; text-align: center; }\n.avatar { width: 48px; height: 48px; line-height: 48px; margin: 0 auto 8px; background: #db2777; color: #fff; border-radius: 999px; font-weight: 700; }\n.stats { display: flex; justify-content: center; gap: 8px; margin: 12px 0; font-size: 13px; }\n.follow-btn { background: #db2777; color: #fff; border: none; padding: 8px 18px; border-radius: 6px; cursor: pointer; }\n.follow-btn:hover { background: #be185d; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU72\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "プロフィールカードをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "プロフィールカード（コンパクト設計 #72）",
        "tags":  [
                     "profile",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".profile-card { padding: 24px; background: #fdf2f8; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU73\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  73,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "プロフィールカードのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".profile-card { padding: 24px; background: #fdf2f8; color: #1f2937; border-radius: 12px; text-align: center; }\n.avatar { width: 48px; height: 48px; line-height: 48px; margin: 0 auto 8px; background: #db2777; color: #fff; border-radius: 999px; font-weight: 700; }\n.stats { display: flex; justify-content: center; gap: 16px; margin: 12px 0; font-size: 13px; }\n.follow-btn { background: #db2777; color: #fff; border: none; padding: 8px 18px; border-radius: 6px; cursor: pointer; }\n.follow-btn:hover { background: #be185d; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU73\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "プロフィールカードをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "プロフィールカード（ゆったり余白 #73）",
        "tags":  [
                     "profile",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".profile-card { padding: 18px; background: #fdf2f8; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU74\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  74,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "プロフィールカードのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".profile-card { padding: 18px; background: #fdf2f8; color: #1f2937; border-radius: 16px; text-align: center; }\n.avatar { width: 48px; height: 48px; line-height: 48px; margin: 0 auto 8px; background: #db2777; color: #fff; border-radius: 999px; font-weight: 700; }\n.stats { display: flex; justify-content: center; gap: 14px; margin: 12px 0; font-size: 13px; }\n.follow-btn { background: #db2777; color: #fff; border: none; padding: 8px 18px; border-radius: 6px; cursor: pointer; }\n.follow-btn:hover { background: #be185d; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU74\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "プロフィールカードを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "プロフィールカード（角丸ピルスタイル #74）",
        "tags":  [
                     "profile",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".profile-card { padding: 20px; background: #fdf2f8; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU75\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  75,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "プロフィールカードのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".profile-card { padding: 20px; background: #fdf2f8; color: #1f2937; border-radius: 10px; text-align: center; }\n.avatar { width: 48px; height: 48px; line-height: 48px; margin: 0 auto 8px; background: #db2777; color: #fff; border-radius: 999px; font-weight: 700; }\n.stats { display: flex; justify-content: center; gap: 12px; margin: 12px 0; font-size: 13px; }\n.follow-btn { background: #db2777; color: #fff; border: none; padding: 8px 18px; border-radius: 6px; cursor: pointer; }\n.follow-btn:hover { background: #be185d; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU75\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "プロフィールカードをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "プロフィールカード（ボーダー強調型 #75）",
        "tags":  [
                     "profile",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".profile-card { padding: 22px; background: #fdf2f8; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU76\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  76,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "プロフィールカードのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".profile-card { padding: 22px; background: #fdf2f8; color: #1f2937; border-radius: 12px; text-align: center; }\n.avatar { width: 48px; height: 48px; line-height: 48px; margin: 0 auto 8px; background: #db2777; color: #fff; border-radius: 999px; font-weight: 700; }\n.stats { display: flex; justify-content: center; gap: 16px; margin: 12px 0; font-size: 13px; }\n.follow-btn { background: #db2777; color: #fff; border: none; padding: 8px 18px; border-radius: 6px; cursor: pointer; }\n.follow-btn:hover { background: #be185d; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU76\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "プロフィールカードをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "プロフィールカード（シャドウ立体型 #76）",
        "tags":  [
                     "profile",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".profile-card { padding: 16px; background: #fdf2f8; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU77\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  77,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "プロフィールカードのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".profile-card { padding: 16px; background: #fdf2f8; color: #1f2937; border-radius: 4px; text-align: center; }\n.avatar { width: 48px; height: 48px; line-height: 48px; margin: 0 auto 8px; background: #db2777; color: #fff; border-radius: 999px; font-weight: 700; }\n.stats { display: flex; justify-content: center; gap: 10px; margin: 12px 0; font-size: 13px; }\n.follow-btn { background: #db2777; color: #fff; border: none; padding: 8px 18px; border-radius: 6px; cursor: pointer; }\n.follow-btn:hover { background: #be185d; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU77\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "プロフィールカードを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "プロフィールカード（高コントラスト型 #77）",
        "tags":  [
                     "profile",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".profile-card { padding: 20px; background: #fdf2f8; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU78\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  78,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "プロフィールカードのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".profile-card { padding: 20px; background: #fdf2f8; color: #1f2937; border-radius: 8px; text-align: center; }\n.avatar { width: 48px; height: 48px; line-height: 48px; margin: 0 auto 8px; background: #db2777; color: #fff; border-radius: 999px; font-weight: 700; }\n.stats { display: flex; justify-content: center; gap: 14px; margin: 12px 0; font-size: 13px; }\n.follow-btn { background: #db2777; color: #fff; border: none; padding: 8px 18px; border-radius: 6px; cursor: pointer; }\n.follow-btn:hover { background: #be185d; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU78\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "プロフィールカードをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "プロフィールカード（モダンフラット型 #78）",
        "tags":  [
                     "profile",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".profile-card { padding: 16px; background: #fdf2f8; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU79\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  79,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "プロフィールカードのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".profile-card { padding: 16px; background: #fdf2f8; color: #1f2937; border-radius: 10px; text-align: center; }\n.avatar { width: 48px; height: 48px; line-height: 48px; margin: 0 auto 8px; background: #db2777; color: #fff; border-radius: 999px; font-weight: 700; }\n.stats { display: flex; justify-content: center; gap: 12px; margin: 12px 0; font-size: 13px; }\n.follow-btn { background: #db2777; color: #fff; border: none; padding: 8px 18px; border-radius: 6px; cursor: pointer; }\n.follow-btn:hover { background: #be185d; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU79\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "プロフィールカードをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "プロフィールカード（レスポンシブ対応型 #79）",
        "tags":  [
                     "profile",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".profile-card { padding: 20px; background: #fdf2f8; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU80\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  80,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "プロフィールカードのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".profile-card { padding: 20px; background: #fdf2f8; color: #1f2937; border-radius: 14px; text-align: center; }\n.avatar { width: 48px; height: 48px; line-height: 48px; margin: 0 auto 8px; background: #db2777; color: #fff; border-radius: 999px; font-weight: 700; }\n.stats { display: flex; justify-content: center; gap: 16px; margin: 12px 0; font-size: 13px; }\n.follow-btn { background: #db2777; color: #fff; border: none; padding: 8px 18px; border-radius: 6px; cursor: pointer; }\n.follow-btn:hover { background: #be185d; }",
                     "html":  "\u003cdiv class=\"profile-card\"\u003e\u003cdiv class=\"avatar\"\u003eU80\u003c/div\u003e\u003ch3 class=\"user-name\"\u003e山田 太郎\u003c/h3\u003e\u003cp class=\"user-role\"\u003eフロントエンド開発者\u003c/p\u003e\u003cdiv class=\"stats\"\u003e\u003cspan\u003e投稿 24\u003c/span\u003e\u003cspan\u003eフォロワー 180\u003c/span\u003e\u003c/div\u003e\u003cbutton class=\"follow-btn\"\u003eフォロー\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "プロフィールカードをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "プロフィールカード（インタラクティブ強化型 #80）",
        "tags":  [
                     "profile",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".alert-banner { padding: 16px; background: #fef3c7; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #81\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  81,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "アラートバナーのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".alert-banner { display: flex; align-items: center; gap: 12px; padding: 16px; background: #fef3c7; color: #78350f; border-left: 4px solid #d97706; border-radius: 8px; }\n.alert-icon { width: 24px; height: 24px; line-height: 24px; text-align: center; background: #d97706; color: #fff; border-radius: 999px; font-weight: 700; }\n.alert-body { flex: 1; }\n.alert-btn { background: #d97706; color: #fff; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; }\n.alert-btn:hover { background: #b45309; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #81\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "アラートバナーを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "アラートバナー（基本レイアウト #81）",
        "tags":  [
                     "alert",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".alert-banner { padding: 12px; background: #fef3c7; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #82\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  82,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "アラートバナーのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".alert-banner { display: flex; align-items: center; gap: 8px; padding: 12px; background: #fef3c7; color: #78350f; border-left: 4px solid #d97706; border-radius: 6px; }\n.alert-icon { width: 24px; height: 24px; line-height: 24px; text-align: center; background: #d97706; color: #fff; border-radius: 999px; font-weight: 700; }\n.alert-body { flex: 1; }\n.alert-btn { background: #d97706; color: #fff; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; }\n.alert-btn:hover { background: #b45309; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #82\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "アラートバナーをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "アラートバナー（コンパクト設計 #82）",
        "tags":  [
                     "alert",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".alert-banner { padding: 24px; background: #fef3c7; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #83\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  83,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "アラートバナーのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".alert-banner { display: flex; align-items: center; gap: 16px; padding: 24px; background: #fef3c7; color: #78350f; border-left: 4px solid #d97706; border-radius: 12px; }\n.alert-icon { width: 24px; height: 24px; line-height: 24px; text-align: center; background: #d97706; color: #fff; border-radius: 999px; font-weight: 700; }\n.alert-body { flex: 1; }\n.alert-btn { background: #d97706; color: #fff; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; }\n.alert-btn:hover { background: #b45309; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #83\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "アラートバナーをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "アラートバナー（ゆったり余白 #83）",
        "tags":  [
                     "alert",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".alert-banner { padding: 18px; background: #fef3c7; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #84\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  84,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "アラートバナーのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".alert-banner { display: flex; align-items: center; gap: 14px; padding: 18px; background: #fef3c7; color: #78350f; border-left: 4px solid #d97706; border-radius: 16px; }\n.alert-icon { width: 24px; height: 24px; line-height: 24px; text-align: center; background: #d97706; color: #fff; border-radius: 999px; font-weight: 700; }\n.alert-body { flex: 1; }\n.alert-btn { background: #d97706; color: #fff; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; }\n.alert-btn:hover { background: #b45309; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #84\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "アラートバナーを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "アラートバナー（角丸ピルスタイル #84）",
        "tags":  [
                     "alert",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".alert-banner { padding: 20px; background: #fef3c7; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #85\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  85,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "アラートバナーのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".alert-banner { display: flex; align-items: center; gap: 12px; padding: 20px; background: #fef3c7; color: #78350f; border-left: 4px solid #d97706; border-radius: 10px; }\n.alert-icon { width: 24px; height: 24px; line-height: 24px; text-align: center; background: #d97706; color: #fff; border-radius: 999px; font-weight: 700; }\n.alert-body { flex: 1; }\n.alert-btn { background: #d97706; color: #fff; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; }\n.alert-btn:hover { background: #b45309; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #85\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "アラートバナーをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "アラートバナー（ボーダー強調型 #85）",
        "tags":  [
                     "alert",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".alert-banner { padding: 22px; background: #fef3c7; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #86\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  86,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "アラートバナーのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".alert-banner { display: flex; align-items: center; gap: 16px; padding: 22px; background: #fef3c7; color: #78350f; border-left: 4px solid #d97706; border-radius: 12px; }\n.alert-icon { width: 24px; height: 24px; line-height: 24px; text-align: center; background: #d97706; color: #fff; border-radius: 999px; font-weight: 700; }\n.alert-body { flex: 1; }\n.alert-btn { background: #d97706; color: #fff; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; }\n.alert-btn:hover { background: #b45309; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #86\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "アラートバナーをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "アラートバナー（シャドウ立体型 #86）",
        "tags":  [
                     "alert",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".alert-banner { padding: 16px; background: #fef3c7; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #87\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  87,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "アラートバナーのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".alert-banner { display: flex; align-items: center; gap: 10px; padding: 16px; background: #fef3c7; color: #78350f; border-left: 4px solid #d97706; border-radius: 4px; }\n.alert-icon { width: 24px; height: 24px; line-height: 24px; text-align: center; background: #d97706; color: #fff; border-radius: 999px; font-weight: 700; }\n.alert-body { flex: 1; }\n.alert-btn { background: #d97706; color: #fff; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; }\n.alert-btn:hover { background: #b45309; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #87\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "アラートバナーを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "アラートバナー（高コントラスト型 #87）",
        "tags":  [
                     "alert",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".alert-banner { padding: 20px; background: #fef3c7; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #88\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  88,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "アラートバナーのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".alert-banner { display: flex; align-items: center; gap: 14px; padding: 20px; background: #fef3c7; color: #78350f; border-left: 4px solid #d97706; border-radius: 8px; }\n.alert-icon { width: 24px; height: 24px; line-height: 24px; text-align: center; background: #d97706; color: #fff; border-radius: 999px; font-weight: 700; }\n.alert-body { flex: 1; }\n.alert-btn { background: #d97706; color: #fff; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; }\n.alert-btn:hover { background: #b45309; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #88\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "アラートバナーをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "アラートバナー（モダンフラット型 #88）",
        "tags":  [
                     "alert",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".alert-banner { padding: 16px; background: #fef3c7; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #89\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  89,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "アラートバナーのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".alert-banner { display: flex; align-items: center; gap: 12px; padding: 16px; background: #fef3c7; color: #78350f; border-left: 4px solid #d97706; border-radius: 10px; }\n.alert-icon { width: 24px; height: 24px; line-height: 24px; text-align: center; background: #d97706; color: #fff; border-radius: 999px; font-weight: 700; }\n.alert-body { flex: 1; }\n.alert-btn { background: #d97706; color: #fff; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; }\n.alert-btn:hover { background: #b45309; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #89\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "アラートバナーをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "アラートバナー（レスポンシブ対応型 #89）",
        "tags":  [
                     "alert",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".alert-banner { padding: 20px; background: #fef3c7; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #90\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  90,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "アラートバナーのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".alert-banner { display: flex; align-items: center; gap: 16px; padding: 20px; background: #fef3c7; color: #78350f; border-left: 4px solid #d97706; border-radius: 14px; }\n.alert-icon { width: 24px; height: 24px; line-height: 24px; text-align: center; background: #d97706; color: #fff; border-radius: 999px; font-weight: 700; }\n.alert-body { flex: 1; }\n.alert-btn { background: #d97706; color: #fff; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; }\n.alert-btn:hover { background: #b45309; }",
                     "html":  "\u003cdiv class=\"alert-banner\"\u003e\u003cspan class=\"alert-icon\"\u003e!\u003c/span\u003e\u003cdiv class=\"alert-body\"\u003e\u003cstrong\u003eお知らせ #90\u003c/strong\u003e\u003cp\u003eシステムメンテナンスを予定しています。\u003c/p\u003e\u003c/div\u003e\u003cbutton class=\"alert-btn\"\u003e詳細\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "アラートバナーをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "アラートバナー（インタラクティブ強化型 #90）",
        "tags":  [
                     "alert",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".breadcrumb { padding: 16px; background: #f8fafc; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #91\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "id":  91,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "パンくずリストのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".breadcrumb { padding: 16px; background: #f8fafc; border-radius: 8px; }\n.breadcrumb ol { display: flex; list-style: none; gap: 8px; margin: 0; padding: 0; }\n.breadcrumb a { color: #2563eb; text-decoration: none; }\n.breadcrumb a:hover { text-decoration: underline; }\n.breadcrumb .current { color: #334155; font-weight: 600; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #91\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "explanation":  "パンくずリストを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "パンくずリスト（基本レイアウト #91）",
        "tags":  [
                     "breadcrumb",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".breadcrumb { padding: 12px; background: #f8fafc; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #92\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "id":  92,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "パンくずリストのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".breadcrumb { padding: 12px; background: #f8fafc; border-radius: 6px; }\n.breadcrumb ol { display: flex; list-style: none; gap: 8px; margin: 0; padding: 0; }\n.breadcrumb a { color: #2563eb; text-decoration: none; }\n.breadcrumb a:hover { text-decoration: underline; }\n.breadcrumb .current { color: #334155; font-weight: 600; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #92\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "explanation":  "パンくずリストをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "パンくずリスト（コンパクト設計 #92）",
        "tags":  [
                     "breadcrumb",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".breadcrumb { padding: 24px; background: #f8fafc; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #93\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "id":  93,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "パンくずリストのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".breadcrumb { padding: 24px; background: #f8fafc; border-radius: 12px; }\n.breadcrumb ol { display: flex; list-style: none; gap: 8px; margin: 0; padding: 0; }\n.breadcrumb a { color: #2563eb; text-decoration: none; }\n.breadcrumb a:hover { text-decoration: underline; }\n.breadcrumb .current { color: #334155; font-weight: 600; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #93\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "explanation":  "パンくずリストをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "パンくずリスト（ゆったり余白 #93）",
        "tags":  [
                     "breadcrumb",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".breadcrumb { padding: 18px; background: #f8fafc; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #94\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "id":  94,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "パンくずリストのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".breadcrumb { padding: 18px; background: #f8fafc; border-radius: 16px; }\n.breadcrumb ol { display: flex; list-style: none; gap: 8px; margin: 0; padding: 0; }\n.breadcrumb a { color: #2563eb; text-decoration: none; }\n.breadcrumb a:hover { text-decoration: underline; }\n.breadcrumb .current { color: #334155; font-weight: 600; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #94\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "explanation":  "パンくずリストを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "パンくずリスト（角丸ピルスタイル #94）",
        "tags":  [
                     "breadcrumb",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".breadcrumb { padding: 20px; background: #f8fafc; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #95\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "id":  95,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "パンくずリストのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".breadcrumb { padding: 20px; background: #f8fafc; border-radius: 10px; }\n.breadcrumb ol { display: flex; list-style: none; gap: 8px; margin: 0; padding: 0; }\n.breadcrumb a { color: #2563eb; text-decoration: none; }\n.breadcrumb a:hover { text-decoration: underline; }\n.breadcrumb .current { color: #334155; font-weight: 600; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #95\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "explanation":  "パンくずリストをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "パンくずリスト（ボーダー強調型 #95）",
        "tags":  [
                     "breadcrumb",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".breadcrumb { padding: 22px; background: #f8fafc; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #96\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "id":  96,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "パンくずリストのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".breadcrumb { padding: 22px; background: #f8fafc; border-radius: 12px; }\n.breadcrumb ol { display: flex; list-style: none; gap: 8px; margin: 0; padding: 0; }\n.breadcrumb a { color: #2563eb; text-decoration: none; }\n.breadcrumb a:hover { text-decoration: underline; }\n.breadcrumb .current { color: #334155; font-weight: 600; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #96\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "explanation":  "パンくずリストをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "パンくずリスト（シャドウ立体型 #96）",
        "tags":  [
                     "breadcrumb",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".breadcrumb { padding: 16px; background: #f8fafc; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #97\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "id":  97,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "パンくずリストのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".breadcrumb { padding: 16px; background: #f8fafc; border-radius: 4px; }\n.breadcrumb ol { display: flex; list-style: none; gap: 8px; margin: 0; padding: 0; }\n.breadcrumb a { color: #2563eb; text-decoration: none; }\n.breadcrumb a:hover { text-decoration: underline; }\n.breadcrumb .current { color: #334155; font-weight: 600; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #97\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "explanation":  "パンくずリストを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "パンくずリスト（高コントラスト型 #97）",
        "tags":  [
                     "breadcrumb",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".breadcrumb { padding: 20px; background: #f8fafc; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #98\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "id":  98,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "パンくずリストのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".breadcrumb { padding: 20px; background: #f8fafc; border-radius: 8px; }\n.breadcrumb ol { display: flex; list-style: none; gap: 8px; margin: 0; padding: 0; }\n.breadcrumb a { color: #2563eb; text-decoration: none; }\n.breadcrumb a:hover { text-decoration: underline; }\n.breadcrumb .current { color: #334155; font-weight: 600; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #98\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "explanation":  "パンくずリストをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "パンくずリスト（モダンフラット型 #98）",
        "tags":  [
                     "breadcrumb",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".breadcrumb { padding: 16px; background: #f8fafc; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #99\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "id":  99,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "パンくずリストのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".breadcrumb { padding: 16px; background: #f8fafc; border-radius: 10px; }\n.breadcrumb ol { display: flex; list-style: none; gap: 8px; margin: 0; padding: 0; }\n.breadcrumb a { color: #2563eb; text-decoration: none; }\n.breadcrumb a:hover { text-decoration: underline; }\n.breadcrumb .current { color: #334155; font-weight: 600; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #99\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "explanation":  "パンくずリストをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "パンくずリスト（レスポンシブ対応型 #99）",
        "tags":  [
                     "breadcrumb",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".breadcrumb { padding: 20px; background: #f8fafc; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #100\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "id":  100,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "パンくずリストのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".breadcrumb { padding: 20px; background: #f8fafc; border-radius: 14px; }\n.breadcrumb ol { display: flex; list-style: none; gap: 8px; margin: 0; padding: 0; }\n.breadcrumb a { color: #2563eb; text-decoration: none; }\n.breadcrumb a:hover { text-decoration: underline; }\n.breadcrumb .current { color: #334155; font-weight: 600; }",
                     "html":  "\u003cnav class=\"breadcrumb\"\u003e\u003col\u003e\u003cli\u003e\u003ca href=\"#top\"\u003eトップ\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#cat\"\u003eカテゴリ\u003c/a\u003e\u003c/li\u003e\u003cli class=\"current\"\u003e詳細 #100\u003c/li\u003e\u003c/ol\u003e\u003c/nav\u003e"
                 },
        "explanation":  "パンくずリストをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "パンくずリスト（インタラクティブ強化型 #100）",
        "tags":  [
                     "breadcrumb",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".tabs-box { padding: 16px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #101\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  101,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "タブメニューUIのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".tabs-box { padding: 16px; background: #ffffff; color: #1e293b; border-radius: 8px; }\n.tab-list { display: flex; gap: 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; }\n.tab { background: transparent; border: none; padding: 6px 12px; cursor: pointer; border-radius: 6px; }\n.tab:hover { background: #f1f5f9; }\n.tab.active { background: #6366f1; color: #fff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #101\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "タブメニューUIを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "タブメニューUI（基本レイアウト #101）",
        "tags":  [
                     "tabs",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".tabs-box { padding: 12px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #102\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  102,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "タブメニューUIのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".tabs-box { padding: 12px; background: #ffffff; color: #1e293b; border-radius: 6px; }\n.tab-list { display: flex; gap: 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; }\n.tab { background: transparent; border: none; padding: 6px 12px; cursor: pointer; border-radius: 6px; }\n.tab:hover { background: #f1f5f9; }\n.tab.active { background: #6366f1; color: #fff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #102\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "タブメニューUIをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "タブメニューUI（コンパクト設計 #102）",
        "tags":  [
                     "tabs",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".tabs-box { padding: 24px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #103\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  103,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "タブメニューUIのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".tabs-box { padding: 24px; background: #ffffff; color: #1e293b; border-radius: 12px; }\n.tab-list { display: flex; gap: 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; }\n.tab { background: transparent; border: none; padding: 6px 12px; cursor: pointer; border-radius: 6px; }\n.tab:hover { background: #f1f5f9; }\n.tab.active { background: #6366f1; color: #fff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #103\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "タブメニューUIをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "タブメニューUI（ゆったり余白 #103）",
        "tags":  [
                     "tabs",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".tabs-box { padding: 18px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #104\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  104,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "タブメニューUIのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".tabs-box { padding: 18px; background: #ffffff; color: #1e293b; border-radius: 16px; }\n.tab-list { display: flex; gap: 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; }\n.tab { background: transparent; border: none; padding: 6px 12px; cursor: pointer; border-radius: 6px; }\n.tab:hover { background: #f1f5f9; }\n.tab.active { background: #6366f1; color: #fff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #104\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "タブメニューUIを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "タブメニューUI（角丸ピルスタイル #104）",
        "tags":  [
                     "tabs",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".tabs-box { padding: 20px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #105\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  105,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "タブメニューUIのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".tabs-box { padding: 20px; background: #ffffff; color: #1e293b; border-radius: 10px; }\n.tab-list { display: flex; gap: 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; }\n.tab { background: transparent; border: none; padding: 6px 12px; cursor: pointer; border-radius: 6px; }\n.tab:hover { background: #f1f5f9; }\n.tab.active { background: #6366f1; color: #fff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #105\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "タブメニューUIをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "タブメニューUI（ボーダー強調型 #105）",
        "tags":  [
                     "tabs",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".tabs-box { padding: 22px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #106\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  106,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "タブメニューUIのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".tabs-box { padding: 22px; background: #ffffff; color: #1e293b; border-radius: 12px; }\n.tab-list { display: flex; gap: 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; }\n.tab { background: transparent; border: none; padding: 6px 12px; cursor: pointer; border-radius: 6px; }\n.tab:hover { background: #f1f5f9; }\n.tab.active { background: #6366f1; color: #fff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #106\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "タブメニューUIをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "タブメニューUI（シャドウ立体型 #106）",
        "tags":  [
                     "tabs",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".tabs-box { padding: 16px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #107\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  107,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "タブメニューUIのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".tabs-box { padding: 16px; background: #ffffff; color: #1e293b; border-radius: 4px; }\n.tab-list { display: flex; gap: 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; }\n.tab { background: transparent; border: none; padding: 6px 12px; cursor: pointer; border-radius: 6px; }\n.tab:hover { background: #f1f5f9; }\n.tab.active { background: #6366f1; color: #fff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #107\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "タブメニューUIを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "タブメニューUI（高コントラスト型 #107）",
        "tags":  [
                     "tabs",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".tabs-box { padding: 20px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #108\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  108,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "タブメニューUIのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".tabs-box { padding: 20px; background: #ffffff; color: #1e293b; border-radius: 8px; }\n.tab-list { display: flex; gap: 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; }\n.tab { background: transparent; border: none; padding: 6px 12px; cursor: pointer; border-radius: 6px; }\n.tab:hover { background: #f1f5f9; }\n.tab.active { background: #6366f1; color: #fff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #108\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "タブメニューUIをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "タブメニューUI（モダンフラット型 #108）",
        "tags":  [
                     "tabs",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".tabs-box { padding: 16px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #109\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  109,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "タブメニューUIのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".tabs-box { padding: 16px; background: #ffffff; color: #1e293b; border-radius: 10px; }\n.tab-list { display: flex; gap: 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; }\n.tab { background: transparent; border: none; padding: 6px 12px; cursor: pointer; border-radius: 6px; }\n.tab:hover { background: #f1f5f9; }\n.tab.active { background: #6366f1; color: #fff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #109\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "タブメニューUIをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "タブメニューUI（レスポンシブ対応型 #109）",
        "tags":  [
                     "tabs",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".tabs-box { padding: 20px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #110\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  110,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "タブメニューUIのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".tabs-box { padding: 20px; background: #ffffff; color: #1e293b; border-radius: 14px; }\n.tab-list { display: flex; gap: 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px; }\n.tab { background: transparent; border: none; padding: 6px 12px; cursor: pointer; border-radius: 6px; }\n.tab:hover { background: #f1f5f9; }\n.tab.active { background: #6366f1; color: #fff; }",
                     "html":  "\u003cdiv class=\"tabs-box\"\u003e\u003cdiv class=\"tab-list\"\u003e\u003cbutton class=\"tab active\"\u003e概要 #110\u003c/button\u003e\u003cbutton class=\"tab\"\u003e仕様\u003c/button\u003e\u003cbutton class=\"tab\"\u003eレビュー\u003c/button\u003e\u003c/div\u003e\u003cdiv class=\"tab-panel\"\u003e\u003cp\u003e選択中のタブ内容を表示します。\u003c/p\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "タブメニューUIをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "タブメニューUI（インタラクティブ強化型 #110）",
        "tags":  [
                     "tabs",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pagination { padding: 16px; background: #ffffff; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "id":  111,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ページネーションのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pagination { display: flex; gap: 6px; padding: 16px; background: #ffffff; border-radius: 8px; }\n.page-link { padding: 6px 12px; border: 1px solid #cbd5e1; border-radius: 6px; text-decoration: none; color: #0f172a; }\n.page-link:hover { border-color: #0891b2; color: #0891b2; }\n.page-link.active { background: #0891b2; color: #fff; border-color: #0891b2; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "explanation":  "ページネーションを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ページネーション（基本レイアウト #111）",
        "tags":  [
                     "pagination",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pagination { padding: 12px; background: #ffffff; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "id":  112,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ページネーションのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pagination { display: flex; gap: 6px; padding: 12px; background: #ffffff; border-radius: 6px; }\n.page-link { padding: 6px 12px; border: 1px solid #cbd5e1; border-radius: 6px; text-decoration: none; color: #0f172a; }\n.page-link:hover { border-color: #0891b2; color: #0891b2; }\n.page-link.active { background: #0891b2; color: #fff; border-color: #0891b2; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "explanation":  "ページネーションをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ページネーション（コンパクト設計 #112）",
        "tags":  [
                     "pagination",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pagination { padding: 24px; background: #ffffff; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "id":  113,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ページネーションのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pagination { display: flex; gap: 6px; padding: 24px; background: #ffffff; border-radius: 12px; }\n.page-link { padding: 6px 12px; border: 1px solid #cbd5e1; border-radius: 6px; text-decoration: none; color: #0f172a; }\n.page-link:hover { border-color: #0891b2; color: #0891b2; }\n.page-link.active { background: #0891b2; color: #fff; border-color: #0891b2; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "explanation":  "ページネーションをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ページネーション（ゆったり余白 #113）",
        "tags":  [
                     "pagination",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pagination { padding: 18px; background: #ffffff; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "id":  114,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ページネーションのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pagination { display: flex; gap: 6px; padding: 18px; background: #ffffff; border-radius: 16px; }\n.page-link { padding: 6px 12px; border: 1px solid #cbd5e1; border-radius: 6px; text-decoration: none; color: #0f172a; }\n.page-link:hover { border-color: #0891b2; color: #0891b2; }\n.page-link.active { background: #0891b2; color: #fff; border-color: #0891b2; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "explanation":  "ページネーションを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ページネーション（角丸ピルスタイル #114）",
        "tags":  [
                     "pagination",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pagination { padding: 20px; background: #ffffff; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "id":  115,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ページネーションのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pagination { display: flex; gap: 6px; padding: 20px; background: #ffffff; border-radius: 10px; }\n.page-link { padding: 6px 12px; border: 1px solid #cbd5e1; border-radius: 6px; text-decoration: none; color: #0f172a; }\n.page-link:hover { border-color: #0891b2; color: #0891b2; }\n.page-link.active { background: #0891b2; color: #fff; border-color: #0891b2; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "explanation":  "ページネーションをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ページネーション（ボーダー強調型 #115）",
        "tags":  [
                     "pagination",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pagination { padding: 22px; background: #ffffff; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "id":  116,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ページネーションのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pagination { display: flex; gap: 6px; padding: 22px; background: #ffffff; border-radius: 12px; }\n.page-link { padding: 6px 12px; border: 1px solid #cbd5e1; border-radius: 6px; text-decoration: none; color: #0f172a; }\n.page-link:hover { border-color: #0891b2; color: #0891b2; }\n.page-link.active { background: #0891b2; color: #fff; border-color: #0891b2; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "explanation":  "ページネーションをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ページネーション（シャドウ立体型 #116）",
        "tags":  [
                     "pagination",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pagination { padding: 16px; background: #ffffff; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "id":  117,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ページネーションのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pagination { display: flex; gap: 6px; padding: 16px; background: #ffffff; border-radius: 4px; }\n.page-link { padding: 6px 12px; border: 1px solid #cbd5e1; border-radius: 6px; text-decoration: none; color: #0f172a; }\n.page-link:hover { border-color: #0891b2; color: #0891b2; }\n.page-link.active { background: #0891b2; color: #fff; border-color: #0891b2; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "explanation":  "ページネーションを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ページネーション（高コントラスト型 #117）",
        "tags":  [
                     "pagination",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pagination { padding: 20px; background: #ffffff; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "id":  118,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ページネーションのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pagination { display: flex; gap: 6px; padding: 20px; background: #ffffff; border-radius: 8px; }\n.page-link { padding: 6px 12px; border: 1px solid #cbd5e1; border-radius: 6px; text-decoration: none; color: #0f172a; }\n.page-link:hover { border-color: #0891b2; color: #0891b2; }\n.page-link.active { background: #0891b2; color: #fff; border-color: #0891b2; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "explanation":  "ページネーションをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ページネーション（モダンフラット型 #118）",
        "tags":  [
                     "pagination",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pagination { padding: 16px; background: #ffffff; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "id":  119,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ページネーションのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pagination { display: flex; gap: 6px; padding: 16px; background: #ffffff; border-radius: 10px; }\n.page-link { padding: 6px 12px; border: 1px solid #cbd5e1; border-radius: 6px; text-decoration: none; color: #0f172a; }\n.page-link:hover { border-color: #0891b2; color: #0891b2; }\n.page-link.active { background: #0891b2; color: #fff; border-color: #0891b2; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "explanation":  "ページネーションをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ページネーション（レスポンシブ対応型 #119）",
        "tags":  [
                     "pagination",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".pagination { padding: 20px; background: #ffffff; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "id":  120,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ページネーションのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".pagination { display: flex; gap: 6px; padding: 20px; background: #ffffff; border-radius: 14px; }\n.page-link { padding: 6px 12px; border: 1px solid #cbd5e1; border-radius: 6px; text-decoration: none; color: #0f172a; }\n.page-link:hover { border-color: #0891b2; color: #0891b2; }\n.page-link.active { background: #0891b2; color: #fff; border-color: #0891b2; }",
                     "html":  "\u003cnav class=\"pagination\"\u003e\u003ca href=\"#prev\" class=\"page-link\"\u003e前へ\u003c/a\u003e\u003ca href=\"#1\" class=\"page-link active\"\u003e1\u003c/a\u003e\u003ca href=\"#2\" class=\"page-link\"\u003e2\u003c/a\u003e\u003ca href=\"#3\" class=\"page-link\"\u003e3\u003c/a\u003e\u003ca href=\"#next\" class=\"page-link\"\u003e次へ\u003c/a\u003e\u003c/nav\u003e"
                 },
        "explanation":  "ページネーションをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ページネーション（インタラクティブ強化型 #120）",
        "tags":  [
                     "pagination",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".product-card { padding: 16px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #121\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  121,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "商品カードのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".product-card { padding: 16px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 8px; }\n.product-thumb { height: 80px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.product-cat { font-size: 12px; color: #e11d48; font-weight: 600; }\n.cart-btn { width: 100%; background: #e11d48; color: #fff; border: none; padding: 8px; border-radius: 6px; cursor: pointer; }\n.cart-btn:hover { background: #be123c; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #121\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "商品カードを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "商品カード（基本レイアウト #121）",
        "tags":  [
                     "product",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".product-card { padding: 12px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #122\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  122,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "商品カードのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".product-card { padding: 12px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 6px; }\n.product-thumb { height: 80px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.product-cat { font-size: 12px; color: #e11d48; font-weight: 600; }\n.cart-btn { width: 100%; background: #e11d48; color: #fff; border: none; padding: 8px; border-radius: 6px; cursor: pointer; }\n.cart-btn:hover { background: #be123c; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #122\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "商品カードをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "商品カード（コンパクト設計 #122）",
        "tags":  [
                     "product",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".product-card { padding: 24px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #123\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  123,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "商品カードのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".product-card { padding: 24px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 12px; }\n.product-thumb { height: 80px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.product-cat { font-size: 12px; color: #e11d48; font-weight: 600; }\n.cart-btn { width: 100%; background: #e11d48; color: #fff; border: none; padding: 8px; border-radius: 6px; cursor: pointer; }\n.cart-btn:hover { background: #be123c; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #123\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "商品カードをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "商品カード（ゆったり余白 #123）",
        "tags":  [
                     "product",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".product-card { padding: 18px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #124\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  124,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "商品カードのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".product-card { padding: 18px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 16px; }\n.product-thumb { height: 80px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.product-cat { font-size: 12px; color: #e11d48; font-weight: 600; }\n.cart-btn { width: 100%; background: #e11d48; color: #fff; border: none; padding: 8px; border-radius: 6px; cursor: pointer; }\n.cart-btn:hover { background: #be123c; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #124\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "商品カードを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "商品カード（角丸ピルスタイル #124）",
        "tags":  [
                     "product",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".product-card { padding: 20px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #125\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  125,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "商品カードのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".product-card { padding: 20px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 10px; }\n.product-thumb { height: 80px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.product-cat { font-size: 12px; color: #e11d48; font-weight: 600; }\n.cart-btn { width: 100%; background: #e11d48; color: #fff; border: none; padding: 8px; border-radius: 6px; cursor: pointer; }\n.cart-btn:hover { background: #be123c; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #125\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "商品カードをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "商品カード（ボーダー強調型 #125）",
        "tags":  [
                     "product",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".product-card { padding: 22px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #126\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  126,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "商品カードのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".product-card { padding: 22px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 12px; }\n.product-thumb { height: 80px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.product-cat { font-size: 12px; color: #e11d48; font-weight: 600; }\n.cart-btn { width: 100%; background: #e11d48; color: #fff; border: none; padding: 8px; border-radius: 6px; cursor: pointer; }\n.cart-btn:hover { background: #be123c; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #126\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "商品カードをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "商品カード（シャドウ立体型 #126）",
        "tags":  [
                     "product",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".product-card { padding: 16px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #127\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  127,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "商品カードのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".product-card { padding: 16px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 4px; }\n.product-thumb { height: 80px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.product-cat { font-size: 12px; color: #e11d48; font-weight: 600; }\n.cart-btn { width: 100%; background: #e11d48; color: #fff; border: none; padding: 8px; border-radius: 6px; cursor: pointer; }\n.cart-btn:hover { background: #be123c; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #127\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "商品カードを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "商品カード（高コントラスト型 #127）",
        "tags":  [
                     "product",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".product-card { padding: 20px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #128\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  128,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "商品カードのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".product-card { padding: 20px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 8px; }\n.product-thumb { height: 80px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.product-cat { font-size: 12px; color: #e11d48; font-weight: 600; }\n.cart-btn { width: 100%; background: #e11d48; color: #fff; border: none; padding: 8px; border-radius: 6px; cursor: pointer; }\n.cart-btn:hover { background: #be123c; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #128\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "商品カードをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "商品カード（モダンフラット型 #128）",
        "tags":  [
                     "product",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".product-card { padding: 16px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #129\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  129,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "商品カードのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".product-card { padding: 16px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 10px; }\n.product-thumb { height: 80px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.product-cat { font-size: 12px; color: #e11d48; font-weight: 600; }\n.cart-btn { width: 100%; background: #e11d48; color: #fff; border: none; padding: 8px; border-radius: 6px; cursor: pointer; }\n.cart-btn:hover { background: #be123c; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #129\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "商品カードをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "商品カード（レスポンシブ対応型 #129）",
        "tags":  [
                     "product",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".product-card { padding: 20px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #130\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "id":  130,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "商品カードのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".product-card { padding: 20px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 14px; }\n.product-thumb { height: 80px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.product-cat { font-size: 12px; color: #e11d48; font-weight: 600; }\n.cart-btn { width: 100%; background: #e11d48; color: #fff; border: none; padding: 8px; border-radius: 6px; cursor: pointer; }\n.cart-btn:hover { background: #be123c; }",
                     "html":  "\u003cdiv class=\"product-card\"\u003e\u003cdiv class=\"product-thumb\"\u003eIMG #130\u003c/div\u003e\u003cspan class=\"product-cat\"\u003eガジェット\u003c/span\u003e\u003ch3 class=\"product-title\"\u003eスマートライト\u003c/h3\u003e\u003cp class=\"product-price\"\u003e¥4,800\u003c/p\u003e\u003cbutton class=\"cart-btn\"\u003eカートに追加\u003c/button\u003e\u003c/div\u003e"
                 },
        "explanation":  "商品カードをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "商品カード（インタラクティブ強化型 #130）",
        "tags":  [
                     "product",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".review-card { padding: 16px; background: #fefce8; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#131)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  131,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "レビューカードのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".review-card { padding: 16px; background: #fefce8; color: #1f2937; border-radius: 8px; border: 1px solid #fde047; }\n.review-head { display: flex; justify-content: space-between; margin-bottom: 8px; }\n.review-head span { color: #ca8a04; }\n.like-btn { background: transparent; border: 1px solid #ca8a04; color: #ca8a04; padding: 4px 10px; border-radius: 6px; cursor: pointer; }\n.like-btn:hover { background: #ca8a04; color: #fff; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#131)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "レビューカードを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "レビューカード（基本レイアウト #131）",
        "tags":  [
                     "review",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".review-card { padding: 12px; background: #fefce8; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#132)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  132,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "レビューカードのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".review-card { padding: 12px; background: #fefce8; color: #1f2937; border-radius: 6px; border: 1px solid #fde047; }\n.review-head { display: flex; justify-content: space-between; margin-bottom: 8px; }\n.review-head span { color: #ca8a04; }\n.like-btn { background: transparent; border: 1px solid #ca8a04; color: #ca8a04; padding: 4px 10px; border-radius: 6px; cursor: pointer; }\n.like-btn:hover { background: #ca8a04; color: #fff; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#132)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "レビューカードをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "レビューカード（コンパクト設計 #132）",
        "tags":  [
                     "review",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".review-card { padding: 24px; background: #fefce8; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#133)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  133,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "レビューカードのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".review-card { padding: 24px; background: #fefce8; color: #1f2937; border-radius: 12px; border: 1px solid #fde047; }\n.review-head { display: flex; justify-content: space-between; margin-bottom: 8px; }\n.review-head span { color: #ca8a04; }\n.like-btn { background: transparent; border: 1px solid #ca8a04; color: #ca8a04; padding: 4px 10px; border-radius: 6px; cursor: pointer; }\n.like-btn:hover { background: #ca8a04; color: #fff; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#133)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "レビューカードをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "レビューカード（ゆったり余白 #133）",
        "tags":  [
                     "review",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".review-card { padding: 18px; background: #fefce8; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#134)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  134,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "レビューカードのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".review-card { padding: 18px; background: #fefce8; color: #1f2937; border-radius: 16px; border: 1px solid #fde047; }\n.review-head { display: flex; justify-content: space-between; margin-bottom: 8px; }\n.review-head span { color: #ca8a04; }\n.like-btn { background: transparent; border: 1px solid #ca8a04; color: #ca8a04; padding: 4px 10px; border-radius: 6px; cursor: pointer; }\n.like-btn:hover { background: #ca8a04; color: #fff; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#134)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "レビューカードを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "レビューカード（角丸ピルスタイル #134）",
        "tags":  [
                     "review",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".review-card { padding: 20px; background: #fefce8; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#135)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  135,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "レビューカードのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".review-card { padding: 20px; background: #fefce8; color: #1f2937; border-radius: 10px; border: 1px solid #fde047; }\n.review-head { display: flex; justify-content: space-between; margin-bottom: 8px; }\n.review-head span { color: #ca8a04; }\n.like-btn { background: transparent; border: 1px solid #ca8a04; color: #ca8a04; padding: 4px 10px; border-radius: 6px; cursor: pointer; }\n.like-btn:hover { background: #ca8a04; color: #fff; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#135)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "レビューカードをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "レビューカード（ボーダー強調型 #135）",
        "tags":  [
                     "review",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".review-card { padding: 22px; background: #fefce8; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#136)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  136,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "レビューカードのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".review-card { padding: 22px; background: #fefce8; color: #1f2937; border-radius: 12px; border: 1px solid #fde047; }\n.review-head { display: flex; justify-content: space-between; margin-bottom: 8px; }\n.review-head span { color: #ca8a04; }\n.like-btn { background: transparent; border: 1px solid #ca8a04; color: #ca8a04; padding: 4px 10px; border-radius: 6px; cursor: pointer; }\n.like-btn:hover { background: #ca8a04; color: #fff; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#136)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "レビューカードをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "レビューカード（シャドウ立体型 #136）",
        "tags":  [
                     "review",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".review-card { padding: 16px; background: #fefce8; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#137)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  137,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "レビューカードのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".review-card { padding: 16px; background: #fefce8; color: #1f2937; border-radius: 4px; border: 1px solid #fde047; }\n.review-head { display: flex; justify-content: space-between; margin-bottom: 8px; }\n.review-head span { color: #ca8a04; }\n.like-btn { background: transparent; border: 1px solid #ca8a04; color: #ca8a04; padding: 4px 10px; border-radius: 6px; cursor: pointer; }\n.like-btn:hover { background: #ca8a04; color: #fff; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#137)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "レビューカードを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "レビューカード（高コントラスト型 #137）",
        "tags":  [
                     "review",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".review-card { padding: 20px; background: #fefce8; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#138)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  138,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "レビューカードのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".review-card { padding: 20px; background: #fefce8; color: #1f2937; border-radius: 8px; border: 1px solid #fde047; }\n.review-head { display: flex; justify-content: space-between; margin-bottom: 8px; }\n.review-head span { color: #ca8a04; }\n.like-btn { background: transparent; border: 1px solid #ca8a04; color: #ca8a04; padding: 4px 10px; border-radius: 6px; cursor: pointer; }\n.like-btn:hover { background: #ca8a04; color: #fff; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#138)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "レビューカードをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "レビューカード（モダンフラット型 #138）",
        "tags":  [
                     "review",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".review-card { padding: 16px; background: #fefce8; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#139)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  139,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "レビューカードのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".review-card { padding: 16px; background: #fefce8; color: #1f2937; border-radius: 10px; border: 1px solid #fde047; }\n.review-head { display: flex; justify-content: space-between; margin-bottom: 8px; }\n.review-head span { color: #ca8a04; }\n.like-btn { background: transparent; border: 1px solid #ca8a04; color: #ca8a04; padding: 4px 10px; border-radius: 6px; cursor: pointer; }\n.like-btn:hover { background: #ca8a04; color: #fff; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#139)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "レビューカードをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "レビューカード（レスポンシブ対応型 #139）",
        "tags":  [
                     "review",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".review-card { padding: 20px; background: #fefce8; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#140)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  140,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "レビューカードのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".review-card { padding: 20px; background: #fefce8; color: #1f2937; border-radius: 14px; border: 1px solid #fde047; }\n.review-head { display: flex; justify-content: space-between; margin-bottom: 8px; }\n.review-head span { color: #ca8a04; }\n.like-btn { background: transparent; border: 1px solid #ca8a04; color: #ca8a04; padding: 4px 10px; border-radius: 6px; cursor: pointer; }\n.like-btn:hover { background: #ca8a04; color: #fff; }",
                     "html":  "\u003carticle class=\"review-card\"\u003e\u003cdiv class=\"review-head\"\u003e\u003cstrong\u003e佐藤 花子\u003c/strong\u003e\u003cspan\u003e★★★★★\u003c/span\u003e\u003c/div\u003e\u003cp class=\"review-body\"\u003eとても使いやすく満足しています。(#140)\u003c/p\u003e\u003cfooter class=\"review-foot\"\u003e\u003cbutton class=\"like-btn\"\u003e参考になった (12)\u003c/button\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "レビューカードをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "レビューカード（インタラクティブ強化型 #140）",
        "tags":  [
                     "review",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".sidebar { padding: 16px; background: #0f172a; color: #f8fafc; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #141\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "id":  141,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "サイドバーメニューのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".sidebar { padding: 16px; background: #0f172a; color: #f8fafc; border-radius: 8px; }\n.side-brand { font-weight: 700; font-size: 18px; margin-bottom: 12px; }\n.side-nav ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }\n.side-nav a { display: block; padding: 8px 10px; color: #f8fafc; text-decoration: none; border-radius: 6px; }\n.side-nav a:hover { background: #3b82f6; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #141\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "explanation":  "サイドバーメニューを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "サイドバーメニュー（基本レイアウト #141）",
        "tags":  [
                     "sidebar",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".sidebar { padding: 12px; background: #0f172a; color: #f8fafc; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #142\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "id":  142,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "サイドバーメニューのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".sidebar { padding: 12px; background: #0f172a; color: #f8fafc; border-radius: 6px; }\n.side-brand { font-weight: 700; font-size: 18px; margin-bottom: 12px; }\n.side-nav ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }\n.side-nav a { display: block; padding: 8px 10px; color: #f8fafc; text-decoration: none; border-radius: 6px; }\n.side-nav a:hover { background: #3b82f6; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #142\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "explanation":  "サイドバーメニューをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "サイドバーメニュー（コンパクト設計 #142）",
        "tags":  [
                     "sidebar",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".sidebar { padding: 24px; background: #0f172a; color: #f8fafc; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #143\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "id":  143,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "サイドバーメニューのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".sidebar { padding: 24px; background: #0f172a; color: #f8fafc; border-radius: 12px; }\n.side-brand { font-weight: 700; font-size: 18px; margin-bottom: 12px; }\n.side-nav ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }\n.side-nav a { display: block; padding: 8px 10px; color: #f8fafc; text-decoration: none; border-radius: 6px; }\n.side-nav a:hover { background: #3b82f6; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #143\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "explanation":  "サイドバーメニューをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "サイドバーメニュー（ゆったり余白 #143）",
        "tags":  [
                     "sidebar",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".sidebar { padding: 18px; background: #0f172a; color: #f8fafc; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #144\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "id":  144,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "サイドバーメニューのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".sidebar { padding: 18px; background: #0f172a; color: #f8fafc; border-radius: 16px; }\n.side-brand { font-weight: 700; font-size: 18px; margin-bottom: 12px; }\n.side-nav ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }\n.side-nav a { display: block; padding: 8px 10px; color: #f8fafc; text-decoration: none; border-radius: 6px; }\n.side-nav a:hover { background: #3b82f6; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #144\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "explanation":  "サイドバーメニューを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "サイドバーメニュー（角丸ピルスタイル #144）",
        "tags":  [
                     "sidebar",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".sidebar { padding: 20px; background: #0f172a; color: #f8fafc; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #145\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "id":  145,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "サイドバーメニューのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".sidebar { padding: 20px; background: #0f172a; color: #f8fafc; border-radius: 10px; }\n.side-brand { font-weight: 700; font-size: 18px; margin-bottom: 12px; }\n.side-nav ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }\n.side-nav a { display: block; padding: 8px 10px; color: #f8fafc; text-decoration: none; border-radius: 6px; }\n.side-nav a:hover { background: #3b82f6; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #145\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "explanation":  "サイドバーメニューをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "サイドバーメニュー（ボーダー強調型 #145）",
        "tags":  [
                     "sidebar",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".sidebar { padding: 22px; background: #0f172a; color: #f8fafc; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #146\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "id":  146,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "サイドバーメニューのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".sidebar { padding: 22px; background: #0f172a; color: #f8fafc; border-radius: 12px; }\n.side-brand { font-weight: 700; font-size: 18px; margin-bottom: 12px; }\n.side-nav ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }\n.side-nav a { display: block; padding: 8px 10px; color: #f8fafc; text-decoration: none; border-radius: 6px; }\n.side-nav a:hover { background: #3b82f6; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #146\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "explanation":  "サイドバーメニューをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "サイドバーメニュー（シャドウ立体型 #146）",
        "tags":  [
                     "sidebar",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".sidebar { padding: 16px; background: #0f172a; color: #f8fafc; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #147\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "id":  147,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "サイドバーメニューのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".sidebar { padding: 16px; background: #0f172a; color: #f8fafc; border-radius: 4px; }\n.side-brand { font-weight: 700; font-size: 18px; margin-bottom: 12px; }\n.side-nav ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }\n.side-nav a { display: block; padding: 8px 10px; color: #f8fafc; text-decoration: none; border-radius: 6px; }\n.side-nav a:hover { background: #3b82f6; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #147\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "explanation":  "サイドバーメニューを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "サイドバーメニュー（高コントラスト型 #147）",
        "tags":  [
                     "sidebar",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".sidebar { padding: 20px; background: #0f172a; color: #f8fafc; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #148\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "id":  148,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "サイドバーメニューのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".sidebar { padding: 20px; background: #0f172a; color: #f8fafc; border-radius: 8px; }\n.side-brand { font-weight: 700; font-size: 18px; margin-bottom: 12px; }\n.side-nav ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }\n.side-nav a { display: block; padding: 8px 10px; color: #f8fafc; text-decoration: none; border-radius: 6px; }\n.side-nav a:hover { background: #3b82f6; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #148\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "explanation":  "サイドバーメニューをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "サイドバーメニュー（モダンフラット型 #148）",
        "tags":  [
                     "sidebar",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".sidebar { padding: 16px; background: #0f172a; color: #f8fafc; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #149\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "id":  149,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "サイドバーメニューのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".sidebar { padding: 16px; background: #0f172a; color: #f8fafc; border-radius: 10px; }\n.side-brand { font-weight: 700; font-size: 18px; margin-bottom: 12px; }\n.side-nav ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }\n.side-nav a { display: block; padding: 8px 10px; color: #f8fafc; text-decoration: none; border-radius: 6px; }\n.side-nav a:hover { background: #3b82f6; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #149\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "explanation":  "サイドバーメニューをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "サイドバーメニュー（レスポンシブ対応型 #149）",
        "tags":  [
                     "sidebar",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".sidebar { padding: 20px; background: #0f172a; color: #f8fafc; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #150\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "id":  150,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "サイドバーメニューのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".sidebar { padding: 20px; background: #0f172a; color: #f8fafc; border-radius: 14px; }\n.side-brand { font-weight: 700; font-size: 18px; margin-bottom: 12px; }\n.side-nav ul { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 6px; }\n.side-nav a { display: block; padding: 8px 10px; color: #f8fafc; text-decoration: none; border-radius: 6px; }\n.side-nav a:hover { background: #3b82f6; }",
                     "html":  "\u003caside class=\"sidebar\"\u003e\u003cdiv class=\"side-brand\"\u003eAdmin #150\u003c/div\u003e\u003cp class=\"side-label\"\u003eメニュー\u003c/p\u003e\u003cnav class=\"side-nav\"\u003e\u003cul\u003e\u003cli\u003e\u003ca href=\"#dash\"\u003eダッシュボード\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#users\"\u003eユーザー\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#settings\"\u003e設定\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003c/nav\u003e\u003c/aside\u003e"
                 },
        "explanation":  "サイドバーメニューをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "サイドバーメニュー（インタラクティブ強化型 #150）",
        "tags":  [
                     "sidebar",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-footer { padding: 16px; background: #1e293b; color: #f1f5f9; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #151\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "id":  151,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "フッターレイアウトのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-footer { padding: 16px; background: #1e293b; color: #f1f5f9; border-radius: 8px; text-align: center; }\n.footer-links { display: flex; justify-content: center; list-style: none; gap: 12px; padding: 0; margin: 12px 0; }\n.footer-links a { color: #f1f5f9; text-decoration: none; }\n.footer-links a:hover { color: #10b981; }\n.copyright { font-size: 12px; opacity: 0.8; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #151\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "explanation":  "フッターレイアウトを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "フッターレイアウト（基本レイアウト #151）",
        "tags":  [
                     "footer",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-footer { padding: 12px; background: #1e293b; color: #f1f5f9; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #152\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "id":  152,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "フッターレイアウトのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-footer { padding: 12px; background: #1e293b; color: #f1f5f9; border-radius: 6px; text-align: center; }\n.footer-links { display: flex; justify-content: center; list-style: none; gap: 8px; padding: 0; margin: 12px 0; }\n.footer-links a { color: #f1f5f9; text-decoration: none; }\n.footer-links a:hover { color: #10b981; }\n.copyright { font-size: 12px; opacity: 0.8; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #152\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "explanation":  "フッターレイアウトをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "フッターレイアウト（コンパクト設計 #152）",
        "tags":  [
                     "footer",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-footer { padding: 24px; background: #1e293b; color: #f1f5f9; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #153\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "id":  153,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "フッターレイアウトのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-footer { padding: 24px; background: #1e293b; color: #f1f5f9; border-radius: 12px; text-align: center; }\n.footer-links { display: flex; justify-content: center; list-style: none; gap: 16px; padding: 0; margin: 12px 0; }\n.footer-links a { color: #f1f5f9; text-decoration: none; }\n.footer-links a:hover { color: #10b981; }\n.copyright { font-size: 12px; opacity: 0.8; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #153\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "explanation":  "フッターレイアウトをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "フッターレイアウト（ゆったり余白 #153）",
        "tags":  [
                     "footer",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-footer { padding: 18px; background: #1e293b; color: #f1f5f9; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #154\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "id":  154,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "フッターレイアウトのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-footer { padding: 18px; background: #1e293b; color: #f1f5f9; border-radius: 16px; text-align: center; }\n.footer-links { display: flex; justify-content: center; list-style: none; gap: 14px; padding: 0; margin: 12px 0; }\n.footer-links a { color: #f1f5f9; text-decoration: none; }\n.footer-links a:hover { color: #10b981; }\n.copyright { font-size: 12px; opacity: 0.8; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #154\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "explanation":  "フッターレイアウトを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "フッターレイアウト（角丸ピルスタイル #154）",
        "tags":  [
                     "footer",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-footer { padding: 20px; background: #1e293b; color: #f1f5f9; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #155\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "id":  155,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "フッターレイアウトのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-footer { padding: 20px; background: #1e293b; color: #f1f5f9; border-radius: 10px; text-align: center; }\n.footer-links { display: flex; justify-content: center; list-style: none; gap: 12px; padding: 0; margin: 12px 0; }\n.footer-links a { color: #f1f5f9; text-decoration: none; }\n.footer-links a:hover { color: #10b981; }\n.copyright { font-size: 12px; opacity: 0.8; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #155\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "explanation":  "フッターレイアウトをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "フッターレイアウト（ボーダー強調型 #155）",
        "tags":  [
                     "footer",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-footer { padding: 22px; background: #1e293b; color: #f1f5f9; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #156\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "id":  156,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "フッターレイアウトのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-footer { padding: 22px; background: #1e293b; color: #f1f5f9; border-radius: 12px; text-align: center; }\n.footer-links { display: flex; justify-content: center; list-style: none; gap: 16px; padding: 0; margin: 12px 0; }\n.footer-links a { color: #f1f5f9; text-decoration: none; }\n.footer-links a:hover { color: #10b981; }\n.copyright { font-size: 12px; opacity: 0.8; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #156\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "explanation":  "フッターレイアウトをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "フッターレイアウト（シャドウ立体型 #156）",
        "tags":  [
                     "footer",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-footer { padding: 16px; background: #1e293b; color: #f1f5f9; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #157\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "id":  157,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "フッターレイアウトのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-footer { padding: 16px; background: #1e293b; color: #f1f5f9; border-radius: 4px; text-align: center; }\n.footer-links { display: flex; justify-content: center; list-style: none; gap: 10px; padding: 0; margin: 12px 0; }\n.footer-links a { color: #f1f5f9; text-decoration: none; }\n.footer-links a:hover { color: #10b981; }\n.copyright { font-size: 12px; opacity: 0.8; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #157\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "explanation":  "フッターレイアウトを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "フッターレイアウト（高コントラスト型 #157）",
        "tags":  [
                     "footer",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-footer { padding: 20px; background: #1e293b; color: #f1f5f9; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #158\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "id":  158,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "フッターレイアウトのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-footer { padding: 20px; background: #1e293b; color: #f1f5f9; border-radius: 8px; text-align: center; }\n.footer-links { display: flex; justify-content: center; list-style: none; gap: 14px; padding: 0; margin: 12px 0; }\n.footer-links a { color: #f1f5f9; text-decoration: none; }\n.footer-links a:hover { color: #10b981; }\n.copyright { font-size: 12px; opacity: 0.8; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #158\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "explanation":  "フッターレイアウトをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "フッターレイアウト（モダンフラット型 #158）",
        "tags":  [
                     "footer",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-footer { padding: 16px; background: #1e293b; color: #f1f5f9; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #159\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "id":  159,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "フッターレイアウトのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-footer { padding: 16px; background: #1e293b; color: #f1f5f9; border-radius: 10px; text-align: center; }\n.footer-links { display: flex; justify-content: center; list-style: none; gap: 12px; padding: 0; margin: 12px 0; }\n.footer-links a { color: #f1f5f9; text-decoration: none; }\n.footer-links a:hover { color: #10b981; }\n.copyright { font-size: 12px; opacity: 0.8; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #159\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "explanation":  "フッターレイアウトをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "フッターレイアウト（レスポンシブ対応型 #159）",
        "tags":  [
                     "footer",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".site-footer { padding: 20px; background: #1e293b; color: #f1f5f9; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #160\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "id":  160,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "フッターレイアウトのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".site-footer { padding: 20px; background: #1e293b; color: #f1f5f9; border-radius: 14px; text-align: center; }\n.footer-links { display: flex; justify-content: center; list-style: none; gap: 16px; padding: 0; margin: 12px 0; }\n.footer-links a { color: #f1f5f9; text-decoration: none; }\n.footer-links a:hover { color: #10b981; }\n.copyright { font-size: 12px; opacity: 0.8; }",
                     "html":  "\u003cfooter class=\"site-footer\"\u003e\u003cdiv class=\"footer-brand\"\u003eStudio #160\u003c/div\u003e\u003cul class=\"footer-links\"\u003e\u003cli\u003e\u003ca href=\"#about\"\u003e概要\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#terms\"\u003e利用規約\u003c/a\u003e\u003c/li\u003e\u003cli\u003e\u003ca href=\"#privacy\"\u003eプライバシー\u003c/a\u003e\u003c/li\u003e\u003c/ul\u003e\u003cp class=\"copyright\"\u003e© 2026 Studio\u003c/p\u003e\u003c/footer\u003e"
                 },
        "explanation":  "フッターレイアウトをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "フッターレイアウト（インタラクティブ強化型 #160）",
        "tags":  [
                     "footer",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".stepper { padding: 16px; background: #ffffff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #161\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "id":  161,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ステップバーのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".stepper { display: flex; justify-content: space-between; list-style: none; padding: 16px; background: #ffffff; color: #1e293b; border-radius: 8px; margin: 0; }\n.step { display: flex; align-items: center; gap: 6px; }\n.step span { width: 24px; height: 24px; line-height: 24px; text-align: center; border-radius: 999px; background: #e2e8f0; }\n.step.active span, .step.done span { background: #8b5cf6; color: #fff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #161\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "explanation":  "ステップバーを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ステップバー（基本レイアウト #161）",
        "tags":  [
                     "stepper",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".stepper { padding: 12px; background: #ffffff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #162\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "id":  162,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ステップバーのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".stepper { display: flex; justify-content: space-between; list-style: none; padding: 12px; background: #ffffff; color: #1e293b; border-radius: 6px; margin: 0; }\n.step { display: flex; align-items: center; gap: 6px; }\n.step span { width: 24px; height: 24px; line-height: 24px; text-align: center; border-radius: 999px; background: #e2e8f0; }\n.step.active span, .step.done span { background: #8b5cf6; color: #fff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #162\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "explanation":  "ステップバーをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ステップバー（コンパクト設計 #162）",
        "tags":  [
                     "stepper",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".stepper { padding: 24px; background: #ffffff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #163\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "id":  163,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ステップバーのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".stepper { display: flex; justify-content: space-between; list-style: none; padding: 24px; background: #ffffff; color: #1e293b; border-radius: 12px; margin: 0; }\n.step { display: flex; align-items: center; gap: 6px; }\n.step span { width: 24px; height: 24px; line-height: 24px; text-align: center; border-radius: 999px; background: #e2e8f0; }\n.step.active span, .step.done span { background: #8b5cf6; color: #fff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #163\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "explanation":  "ステップバーをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ステップバー（ゆったり余白 #163）",
        "tags":  [
                     "stepper",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".stepper { padding: 18px; background: #ffffff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #164\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "id":  164,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ステップバーのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".stepper { display: flex; justify-content: space-between; list-style: none; padding: 18px; background: #ffffff; color: #1e293b; border-radius: 16px; margin: 0; }\n.step { display: flex; align-items: center; gap: 6px; }\n.step span { width: 24px; height: 24px; line-height: 24px; text-align: center; border-radius: 999px; background: #e2e8f0; }\n.step.active span, .step.done span { background: #8b5cf6; color: #fff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #164\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "explanation":  "ステップバーを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ステップバー（角丸ピルスタイル #164）",
        "tags":  [
                     "stepper",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".stepper { padding: 20px; background: #ffffff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #165\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "id":  165,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ステップバーのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".stepper { display: flex; justify-content: space-between; list-style: none; padding: 20px; background: #ffffff; color: #1e293b; border-radius: 10px; margin: 0; }\n.step { display: flex; align-items: center; gap: 6px; }\n.step span { width: 24px; height: 24px; line-height: 24px; text-align: center; border-radius: 999px; background: #e2e8f0; }\n.step.active span, .step.done span { background: #8b5cf6; color: #fff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #165\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "explanation":  "ステップバーをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ステップバー（ボーダー強調型 #165）",
        "tags":  [
                     "stepper",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".stepper { padding: 22px; background: #ffffff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #166\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "id":  166,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ステップバーのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".stepper { display: flex; justify-content: space-between; list-style: none; padding: 22px; background: #ffffff; color: #1e293b; border-radius: 12px; margin: 0; }\n.step { display: flex; align-items: center; gap: 6px; }\n.step span { width: 24px; height: 24px; line-height: 24px; text-align: center; border-radius: 999px; background: #e2e8f0; }\n.step.active span, .step.done span { background: #8b5cf6; color: #fff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #166\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "explanation":  "ステップバーをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ステップバー（シャドウ立体型 #166）",
        "tags":  [
                     "stepper",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".stepper { padding: 16px; background: #ffffff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #167\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "id":  167,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ステップバーのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".stepper { display: flex; justify-content: space-between; list-style: none; padding: 16px; background: #ffffff; color: #1e293b; border-radius: 4px; margin: 0; }\n.step { display: flex; align-items: center; gap: 6px; }\n.step span { width: 24px; height: 24px; line-height: 24px; text-align: center; border-radius: 999px; background: #e2e8f0; }\n.step.active span, .step.done span { background: #8b5cf6; color: #fff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #167\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "explanation":  "ステップバーを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ステップバー（高コントラスト型 #167）",
        "tags":  [
                     "stepper",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".stepper { padding: 20px; background: #ffffff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #168\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "id":  168,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ステップバーのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".stepper { display: flex; justify-content: space-between; list-style: none; padding: 20px; background: #ffffff; color: #1e293b; border-radius: 8px; margin: 0; }\n.step { display: flex; align-items: center; gap: 6px; }\n.step span { width: 24px; height: 24px; line-height: 24px; text-align: center; border-radius: 999px; background: #e2e8f0; }\n.step.active span, .step.done span { background: #8b5cf6; color: #fff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #168\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "explanation":  "ステップバーをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ステップバー（モダンフラット型 #168）",
        "tags":  [
                     "stepper",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".stepper { padding: 16px; background: #ffffff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #169\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "id":  169,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ステップバーのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".stepper { display: flex; justify-content: space-between; list-style: none; padding: 16px; background: #ffffff; color: #1e293b; border-radius: 10px; margin: 0; }\n.step { display: flex; align-items: center; gap: 6px; }\n.step span { width: 24px; height: 24px; line-height: 24px; text-align: center; border-radius: 999px; background: #e2e8f0; }\n.step.active span, .step.done span { background: #8b5cf6; color: #fff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #169\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "explanation":  "ステップバーをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ステップバー（レスポンシブ対応型 #169）",
        "tags":  [
                     "stepper",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".stepper { padding: 20px; background: #ffffff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #170\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "id":  170,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ステップバーのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".stepper { display: flex; justify-content: space-between; list-style: none; padding: 20px; background: #ffffff; color: #1e293b; border-radius: 14px; margin: 0; }\n.step { display: flex; align-items: center; gap: 6px; }\n.step span { width: 24px; height: 24px; line-height: 24px; text-align: center; border-radius: 999px; background: #e2e8f0; }\n.step.active span, .step.done span { background: #8b5cf6; color: #fff; }",
                     "html":  "\u003col class=\"stepper\"\u003e\u003cli class=\"step done\"\u003e\u003cspan\u003e1\u003c/span\u003e入力\u003c/li\u003e\u003cli class=\"step active\"\u003e\u003cspan\u003e2\u003c/span\u003e確認 #170\u003c/li\u003e\u003cli class=\"step\"\u003e\u003cspan\u003e3\u003c/span\u003e完了\u003c/li\u003e\u003c/ol\u003e"
                 },
        "explanation":  "ステップバーをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ステップバー（インタラクティブ強化型 #170）",
        "tags":  [
                     "stepper",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".modal-card { padding: 16px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #171\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  171,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "モーダルカードのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".modal-card { padding: 16px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 8px; }\n.modal-head { display: flex; justify-content: space-between; align-items: center; }\n.close-btn { background: transparent; border: none; font-size: 18px; cursor: pointer; }\n.modal-foot { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; }\n.danger-btn { background: #ef4444; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; }\n.danger-btn:hover { background: #dc2626; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #171\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "モーダルカードを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "モーダルカード（基本レイアウト #171）",
        "tags":  [
                     "modal",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".modal-card { padding: 12px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #172\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  172,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "モーダルカードのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".modal-card { padding: 12px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 6px; }\n.modal-head { display: flex; justify-content: space-between; align-items: center; }\n.close-btn { background: transparent; border: none; font-size: 18px; cursor: pointer; }\n.modal-foot { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; }\n.danger-btn { background: #ef4444; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; }\n.danger-btn:hover { background: #dc2626; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #172\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "モーダルカードをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "モーダルカード（コンパクト設計 #172）",
        "tags":  [
                     "modal",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".modal-card { padding: 24px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #173\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  173,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "モーダルカードのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".modal-card { padding: 24px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 12px; }\n.modal-head { display: flex; justify-content: space-between; align-items: center; }\n.close-btn { background: transparent; border: none; font-size: 18px; cursor: pointer; }\n.modal-foot { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; }\n.danger-btn { background: #ef4444; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; }\n.danger-btn:hover { background: #dc2626; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #173\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "モーダルカードをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "モーダルカード（ゆったり余白 #173）",
        "tags":  [
                     "modal",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".modal-card { padding: 18px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #174\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  174,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "モーダルカードのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".modal-card { padding: 18px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 16px; }\n.modal-head { display: flex; justify-content: space-between; align-items: center; }\n.close-btn { background: transparent; border: none; font-size: 18px; cursor: pointer; }\n.modal-foot { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; }\n.danger-btn { background: #ef4444; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; }\n.danger-btn:hover { background: #dc2626; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #174\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "モーダルカードを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "モーダルカード（角丸ピルスタイル #174）",
        "tags":  [
                     "modal",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".modal-card { padding: 20px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #175\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  175,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "モーダルカードのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".modal-card { padding: 20px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 10px; }\n.modal-head { display: flex; justify-content: space-between; align-items: center; }\n.close-btn { background: transparent; border: none; font-size: 18px; cursor: pointer; }\n.modal-foot { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; }\n.danger-btn { background: #ef4444; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; }\n.danger-btn:hover { background: #dc2626; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #175\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "モーダルカードをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "モーダルカード（ボーダー強調型 #175）",
        "tags":  [
                     "modal",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".modal-card { padding: 22px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #176\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  176,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "モーダルカードのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".modal-card { padding: 22px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 12px; }\n.modal-head { display: flex; justify-content: space-between; align-items: center; }\n.close-btn { background: transparent; border: none; font-size: 18px; cursor: pointer; }\n.modal-foot { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; }\n.danger-btn { background: #ef4444; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; }\n.danger-btn:hover { background: #dc2626; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #176\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "モーダルカードをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "モーダルカード（シャドウ立体型 #176）",
        "tags":  [
                     "modal",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".modal-card { padding: 16px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #177\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  177,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "モーダルカードのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".modal-card { padding: 16px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 4px; }\n.modal-head { display: flex; justify-content: space-between; align-items: center; }\n.close-btn { background: transparent; border: none; font-size: 18px; cursor: pointer; }\n.modal-foot { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; }\n.danger-btn { background: #ef4444; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; }\n.danger-btn:hover { background: #dc2626; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #177\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "モーダルカードを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "モーダルカード（高コントラスト型 #177）",
        "tags":  [
                     "modal",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".modal-card { padding: 20px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #178\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  178,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "モーダルカードのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".modal-card { padding: 20px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 8px; }\n.modal-head { display: flex; justify-content: space-between; align-items: center; }\n.close-btn { background: transparent; border: none; font-size: 18px; cursor: pointer; }\n.modal-foot { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; }\n.danger-btn { background: #ef4444; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; }\n.danger-btn:hover { background: #dc2626; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #178\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "モーダルカードをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "モーダルカード（モダンフラット型 #178）",
        "tags":  [
                     "modal",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".modal-card { padding: 16px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #179\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  179,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "モーダルカードのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".modal-card { padding: 16px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 10px; }\n.modal-head { display: flex; justify-content: space-between; align-items: center; }\n.close-btn { background: transparent; border: none; font-size: 18px; cursor: pointer; }\n.modal-foot { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; }\n.danger-btn { background: #ef4444; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; }\n.danger-btn:hover { background: #dc2626; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #179\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "モーダルカードをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "モーダルカード（レスポンシブ対応型 #179）",
        "tags":  [
                     "modal",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".modal-card { padding: 20px; background: #ffffff; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #180\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "id":  180,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "モーダルカードのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".modal-card { padding: 20px; background: #ffffff; color: #111827; border: 1px solid #e2e8f0; border-radius: 14px; }\n.modal-head { display: flex; justify-content: space-between; align-items: center; }\n.close-btn { background: transparent; border: none; font-size: 18px; cursor: pointer; }\n.modal-foot { display: flex; justify-content: flex-end; gap: 8px; margin-top: 14px; }\n.danger-btn { background: #ef4444; color: #fff; border: none; padding: 8px 14px; border-radius: 6px; cursor: pointer; }\n.danger-btn:hover { background: #dc2626; }",
                     "html":  "\u003cdiv class=\"modal-card\"\u003e\u003cdiv class=\"modal-head\"\u003e\u003ch3\u003e削除の確認 #180\u003c/h3\u003e\u003cbutton class=\"close-btn\"\u003e×\u003c/button\u003e\u003c/div\u003e\u003cp class=\"modal-body\"\u003eこの操作は取り消せません。\u003c/p\u003e\u003cdiv class=\"modal-foot\"\u003e\u003cbutton class=\"cancel-btn\"\u003eキャンセル\u003c/button\u003e\u003cbutton class=\"danger-btn\"\u003e削除する\u003c/button\u003e\u003c/div\u003e\u003c/div\u003e"
                 },
        "explanation":  "モーダルカードをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "モーダルカード（インタラクティブ強化型 #180）",
        "tags":  [
                     "modal",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".kpi-card { padding: 16px; background: #f0f9ff; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #181\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "id":  181,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "KPIダッシュボードカードのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".kpi-card { display: flex; flex-direction: column; gap: 6px; padding: 16px; background: #f0f9ff; color: #0c4a6e; border-radius: 8px; }\n.kpi-value { font-size: 24px; font-weight: 700; }\n.kpi-diff { color: #16a34a; font-weight: 600; font-size: 13px; }\n.kpi-link { color: #0284c7; text-decoration: none; font-size: 13px; }\n.kpi-link:hover { text-decoration: underline; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #181\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "explanation":  "KPIダッシュボードカードを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "KPIダッシュボードカード（基本レイアウト #181）",
        "tags":  [
                     "kpi",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".kpi-card { padding: 12px; background: #f0f9ff; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #182\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "id":  182,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "KPIダッシュボードカードのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".kpi-card { display: flex; flex-direction: column; gap: 6px; padding: 12px; background: #f0f9ff; color: #0c4a6e; border-radius: 6px; }\n.kpi-value { font-size: 24px; font-weight: 700; }\n.kpi-diff { color: #16a34a; font-weight: 600; font-size: 13px; }\n.kpi-link { color: #0284c7; text-decoration: none; font-size: 13px; }\n.kpi-link:hover { text-decoration: underline; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #182\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "explanation":  "KPIダッシュボードカードをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "KPIダッシュボードカード（コンパクト設計 #182）",
        "tags":  [
                     "kpi",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".kpi-card { padding: 24px; background: #f0f9ff; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #183\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "id":  183,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "KPIダッシュボードカードのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".kpi-card { display: flex; flex-direction: column; gap: 6px; padding: 24px; background: #f0f9ff; color: #0c4a6e; border-radius: 12px; }\n.kpi-value { font-size: 24px; font-weight: 700; }\n.kpi-diff { color: #16a34a; font-weight: 600; font-size: 13px; }\n.kpi-link { color: #0284c7; text-decoration: none; font-size: 13px; }\n.kpi-link:hover { text-decoration: underline; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #183\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "explanation":  "KPIダッシュボードカードをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "KPIダッシュボードカード（ゆったり余白 #183）",
        "tags":  [
                     "kpi",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".kpi-card { padding: 18px; background: #f0f9ff; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #184\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "id":  184,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "KPIダッシュボードカードのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".kpi-card { display: flex; flex-direction: column; gap: 6px; padding: 18px; background: #f0f9ff; color: #0c4a6e; border-radius: 16px; }\n.kpi-value { font-size: 24px; font-weight: 700; }\n.kpi-diff { color: #16a34a; font-weight: 600; font-size: 13px; }\n.kpi-link { color: #0284c7; text-decoration: none; font-size: 13px; }\n.kpi-link:hover { text-decoration: underline; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #184\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "explanation":  "KPIダッシュボードカードを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "KPIダッシュボードカード（角丸ピルスタイル #184）",
        "tags":  [
                     "kpi",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".kpi-card { padding: 20px; background: #f0f9ff; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #185\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "id":  185,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "KPIダッシュボードカードのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".kpi-card { display: flex; flex-direction: column; gap: 6px; padding: 20px; background: #f0f9ff; color: #0c4a6e; border-radius: 10px; }\n.kpi-value { font-size: 24px; font-weight: 700; }\n.kpi-diff { color: #16a34a; font-weight: 600; font-size: 13px; }\n.kpi-link { color: #0284c7; text-decoration: none; font-size: 13px; }\n.kpi-link:hover { text-decoration: underline; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #185\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "explanation":  "KPIダッシュボードカードをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "KPIダッシュボードカード（ボーダー強調型 #185）",
        "tags":  [
                     "kpi",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".kpi-card { padding: 22px; background: #f0f9ff; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #186\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "id":  186,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "KPIダッシュボードカードのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".kpi-card { display: flex; flex-direction: column; gap: 6px; padding: 22px; background: #f0f9ff; color: #0c4a6e; border-radius: 12px; }\n.kpi-value { font-size: 24px; font-weight: 700; }\n.kpi-diff { color: #16a34a; font-weight: 600; font-size: 13px; }\n.kpi-link { color: #0284c7; text-decoration: none; font-size: 13px; }\n.kpi-link:hover { text-decoration: underline; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #186\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "explanation":  "KPIダッシュボードカードをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "KPIダッシュボードカード（シャドウ立体型 #186）",
        "tags":  [
                     "kpi",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".kpi-card { padding: 16px; background: #f0f9ff; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #187\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "id":  187,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "KPIダッシュボードカードのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".kpi-card { display: flex; flex-direction: column; gap: 6px; padding: 16px; background: #f0f9ff; color: #0c4a6e; border-radius: 4px; }\n.kpi-value { font-size: 24px; font-weight: 700; }\n.kpi-diff { color: #16a34a; font-weight: 600; font-size: 13px; }\n.kpi-link { color: #0284c7; text-decoration: none; font-size: 13px; }\n.kpi-link:hover { text-decoration: underline; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #187\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "explanation":  "KPIダッシュボードカードを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "KPIダッシュボードカード（高コントラスト型 #187）",
        "tags":  [
                     "kpi",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".kpi-card { padding: 20px; background: #f0f9ff; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #188\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "id":  188,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "KPIダッシュボードカードのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".kpi-card { display: flex; flex-direction: column; gap: 6px; padding: 20px; background: #f0f9ff; color: #0c4a6e; border-radius: 8px; }\n.kpi-value { font-size: 24px; font-weight: 700; }\n.kpi-diff { color: #16a34a; font-weight: 600; font-size: 13px; }\n.kpi-link { color: #0284c7; text-decoration: none; font-size: 13px; }\n.kpi-link:hover { text-decoration: underline; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #188\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "explanation":  "KPIダッシュボードカードをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "KPIダッシュボードカード（モダンフラット型 #188）",
        "tags":  [
                     "kpi",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".kpi-card { padding: 16px; background: #f0f9ff; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #189\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "id":  189,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "KPIダッシュボードカードのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".kpi-card { display: flex; flex-direction: column; gap: 6px; padding: 16px; background: #f0f9ff; color: #0c4a6e; border-radius: 10px; }\n.kpi-value { font-size: 24px; font-weight: 700; }\n.kpi-diff { color: #16a34a; font-weight: 600; font-size: 13px; }\n.kpi-link { color: #0284c7; text-decoration: none; font-size: 13px; }\n.kpi-link:hover { text-decoration: underline; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #189\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "explanation":  "KPIダッシュボードカードをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "KPIダッシュボードカード（レスポンシブ対応型 #189）",
        "tags":  [
                     "kpi",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".kpi-card { padding: 20px; background: #f0f9ff; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #190\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "id":  190,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "KPIダッシュボードカードのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".kpi-card { display: flex; flex-direction: column; gap: 6px; padding: 20px; background: #f0f9ff; color: #0c4a6e; border-radius: 14px; }\n.kpi-value { font-size: 24px; font-weight: 700; }\n.kpi-diff { color: #16a34a; font-weight: 600; font-size: 13px; }\n.kpi-link { color: #0284c7; text-decoration: none; font-size: 13px; }\n.kpi-link:hover { text-decoration: underline; }",
                     "html":  "\u003cdiv class=\"kpi-card\"\u003e\u003cspan class=\"kpi-label\"\u003e月間売上 #190\u003c/span\u003e\u003cstrong class=\"kpi-value\"\u003e¥1,240,000\u003c/strong\u003e\u003cspan class=\"kpi-diff\"\u003e+12.5%\u003c/span\u003e\u003ca href=\"#report\" class=\"kpi-link\"\u003eレポートを見る\u003c/a\u003e\u003c/div\u003e"
                 },
        "explanation":  "KPIダッシュボードカードをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "KPIダッシュボードカード（インタラクティブ強化型 #190）",
        "tags":  [
                     "kpi",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".article-card { padding: 16px; background: #ffffff; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #191\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  191,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ブログ記事カードのHTML構造に合わせて、基本レイアウトのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".article-card { padding: 16px; background: #ffffff; color: #1f2937; border: 1px solid #e2e8f0; border-radius: 8px; }\n.thumb { height: 70px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.tag { color: #16a34a; font-size: 12px; font-weight: 700; }\n.article-meta { display: flex; justify-content: space-between; font-size: 12px; margin-top: 12px; }\n.article-meta a { color: #16a34a; text-decoration: none; }\n.article-meta a:hover { text-decoration: underline; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #191\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "ブログ記事カードを基本レイアウトで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ブログ記事カード（基本レイアウト #191）",
        "tags":  [
                     "article",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".article-card { padding: 12px; background: #ffffff; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #192\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  192,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ブログ記事カードのHTML構造に合わせて、コンパクト設計のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".article-card { padding: 12px; background: #ffffff; color: #1f2937; border: 1px solid #e2e8f0; border-radius: 6px; }\n.thumb { height: 70px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.tag { color: #16a34a; font-size: 12px; font-weight: 700; }\n.article-meta { display: flex; justify-content: space-between; font-size: 12px; margin-top: 12px; }\n.article-meta a { color: #16a34a; text-decoration: none; }\n.article-meta a:hover { text-decoration: underline; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #192\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "ブログ記事カードをコンパクト設計で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ブログ記事カード（コンパクト設計 #192）",
        "tags":  [
                     "article",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".article-card { padding: 24px; background: #ffffff; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #193\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  193,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ブログ記事カードのHTML構造に合わせて、ゆったり余白のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".article-card { padding: 24px; background: #ffffff; color: #1f2937; border: 1px solid #e2e8f0; border-radius: 12px; }\n.thumb { height: 70px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.tag { color: #16a34a; font-size: 12px; font-weight: 700; }\n.article-meta { display: flex; justify-content: space-between; font-size: 12px; margin-top: 12px; }\n.article-meta a { color: #16a34a; text-decoration: none; }\n.article-meta a:hover { text-decoration: underline; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #193\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "ブログ記事カードをゆったり余白で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ブログ記事カード（ゆったり余白 #193）",
        "tags":  [
                     "article",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".article-card { padding: 18px; background: #ffffff; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #194\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  194,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ブログ記事カードのHTML構造に合わせて、角丸ピルスタイルのスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".article-card { padding: 18px; background: #ffffff; color: #1f2937; border: 1px solid #e2e8f0; border-radius: 16px; }\n.thumb { height: 70px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.tag { color: #16a34a; font-size: 12px; font-weight: 700; }\n.article-meta { display: flex; justify-content: space-between; font-size: 12px; margin-top: 12px; }\n.article-meta a { color: #16a34a; text-decoration: none; }\n.article-meta a:hover { text-decoration: underline; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #194\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "ブログ記事カードを角丸ピルスタイルで実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ブログ記事カード（角丸ピルスタイル #194）",
        "tags":  [
                     "article",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".article-card { padding: 20px; background: #ffffff; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #195\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  195,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ブログ記事カードのHTML構造に合わせて、ボーダー強調型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".article-card { padding: 20px; background: #ffffff; color: #1f2937; border: 1px solid #e2e8f0; border-radius: 10px; }\n.thumb { height: 70px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.tag { color: #16a34a; font-size: 12px; font-weight: 700; }\n.article-meta { display: flex; justify-content: space-between; font-size: 12px; margin-top: 12px; }\n.article-meta a { color: #16a34a; text-decoration: none; }\n.article-meta a:hover { text-decoration: underline; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #195\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "ブログ記事カードをボーダー強調型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ブログ記事カード（ボーダー強調型 #195）",
        "tags":  [
                     "article",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".article-card { padding: 22px; background: #ffffff; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #196\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  196,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ブログ記事カードのHTML構造に合わせて、シャドウ立体型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".article-card { padding: 22px; background: #ffffff; color: #1f2937; border: 1px solid #e2e8f0; border-radius: 12px; }\n.thumb { height: 70px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.tag { color: #16a34a; font-size: 12px; font-weight: 700; }\n.article-meta { display: flex; justify-content: space-between; font-size: 12px; margin-top: 12px; }\n.article-meta a { color: #16a34a; text-decoration: none; }\n.article-meta a:hover { text-decoration: underline; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #196\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "ブログ記事カードをシャドウ立体型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ブログ記事カード（シャドウ立体型 #196）",
        "tags":  [
                     "article",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".article-card { padding: 16px; background: #ffffff; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #197\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  197,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ブログ記事カードのHTML構造に合わせて、高コントラスト型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".article-card { padding: 16px; background: #ffffff; color: #1f2937; border: 1px solid #e2e8f0; border-radius: 4px; }\n.thumb { height: 70px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.tag { color: #16a34a; font-size: 12px; font-weight: 700; }\n.article-meta { display: flex; justify-content: space-between; font-size: 12px; margin-top: 12px; }\n.article-meta a { color: #16a34a; text-decoration: none; }\n.article-meta a:hover { text-decoration: underline; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #197\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "ブログ記事カードを高コントラスト型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ブログ記事カード（高コントラスト型 #197）",
        "tags":  [
                     "article",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".article-card { padding: 20px; background: #ffffff; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #198\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  198,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ブログ記事カードのHTML構造に合わせて、モダンフラット型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".article-card { padding: 20px; background: #ffffff; color: #1f2937; border: 1px solid #e2e8f0; border-radius: 8px; }\n.thumb { height: 70px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.tag { color: #16a34a; font-size: 12px; font-weight: 700; }\n.article-meta { display: flex; justify-content: space-between; font-size: 12px; margin-top: 12px; }\n.article-meta a { color: #16a34a; text-decoration: none; }\n.article-meta a:hover { text-decoration: underline; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #198\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "ブログ記事カードをモダンフラット型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ブログ記事カード（モダンフラット型 #198）",
        "tags":  [
                     "article",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".article-card { padding: 16px; background: #ffffff; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #199\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  199,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ブログ記事カードのHTML構造に合わせて、レスポンシブ対応型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".article-card { padding: 16px; background: #ffffff; color: #1f2937; border: 1px solid #e2e8f0; border-radius: 10px; }\n.thumb { height: 70px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.tag { color: #16a34a; font-size: 12px; font-weight: 700; }\n.article-meta { display: flex; justify-content: space-between; font-size: 12px; margin-top: 12px; }\n.article-meta a { color: #16a34a; text-decoration: none; }\n.article-meta a:hover { text-decoration: underline; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #199\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "ブログ記事カードをレスポンシブ対応型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ブログ記事カード（レスポンシブ対応型 #199）",
        "tags":  [
                     "article",
                     "html-css",
                     "ui-component"
                 ]
    },
    {
        "init":  {
                     "css":  ".article-card { padding: 20px; background: #ffffff; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #200\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "id":  200,
        "html":  "",
        "category":  "HTML+CSS",
        "syntax":  "display / padding / border-radius / :hover / :focus",
        "tip":  "親要素のレイアウト（flex等）と子要素の余白・状態変化を順番に整えましょう。",
        "mission":  "ブログ記事カードのHTML構造に合わせて、インタラクティブ強化型のスタイルと状態変化（:hover / :focus）を完成させてください。",
        "goal":  {
                     "css":  ".article-card { padding: 20px; background: #ffffff; color: #1f2937; border: 1px solid #e2e8f0; border-radius: 14px; }\n.thumb { height: 70px; display: flex; align-items: center; justify-content: center; background: #f1f5f9; border-radius: 6px; margin-bottom: 10px; }\n.tag { color: #16a34a; font-size: 12px; font-weight: 700; }\n.article-meta { display: flex; justify-content: space-between; font-size: 12px; margin-top: 12px; }\n.article-meta a { color: #16a34a; text-decoration: none; }\n.article-meta a:hover { text-decoration: underline; }",
                     "html":  "\u003carticle class=\"article-card\"\u003e\u003cdiv class=\"thumb\"\u003eARTICLE #200\u003c/div\u003e\u003cspan class=\"tag\"\u003eCSS設計\u003c/span\u003e\u003ch3 class=\"article-title\"\u003e保守しやすいスタイル\u003c/h3\u003e\u003cp class=\"article-desc\"\u003eコンポーネント単位でCSSを整理するコツを解説します。\u003c/p\u003e\u003cfooter class=\"article-meta\"\u003e\u003cspan\u003e2026-12-01\u003c/span\u003e\u003ca href=\"#read\"\u003e読む\u003c/a\u003e\u003c/footer\u003e\u003c/article\u003e"
                 },
        "explanation":  "ブログ記事カードをインタラクティブ強化型で実装する複合問題です。複数のHTML要素を構造化し、状態変化（:hover や :focus）を含むCSSセレクタで仕上げます。",
        "modes":  [
                      "html",
                      "css"
                  ],
        "title":  "ブログ記事カード（インタラクティブ強化型 #200）",
        "tags":  [
                     "article",
                     "html-css",
                     "ui-component"
                 ]
    }
]);