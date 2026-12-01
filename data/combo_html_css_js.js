window.LESSONS_DATA = window.LESSONS_DATA || {};
window.LESSONS_DATA.combo = (window.LESSONS_DATA.combo || []).concat([
    {
        "id":  201,
        "category":  "HTML+CSS+JS",
        "title":  "タスク管理ボード（仕事）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タスク管理ボード（仕事） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "document.createElement(\u0027li\u0027) / classList.toggle(\u0027done\u0027) / list.children.length",
        "tip":  "空文字の追加を防ぐため trim() でチェックしましょう。",
        "mission":  "仕事 リストで項目を追加し、クリックで完了状態(.done)を切り替え、件数表示を更新するUIを完成させてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003e仕事 リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\n// 追加ボタンでliを生成し、クリックで.done切替と件数更新を実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003e仕事 リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\nfunction updateCount() { count.textContent = list.children.length + \u0027件\u0027; }\naddBtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const val = input.value.trim();\n  if (!val) return;\n  const li = document.createElement(\u0027li\u0027);\n  li.textContent = val;\n  li.addEventListener(\u0027click\u0027, () =\u003e li.classList.toggle(\u0027done\u0027));\n  list.appendChild(li);\n  input.value = \u0027\u0027;\n  updateCount();\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "todo",
                     "dom"
                 ]
    },
    {
        "id":  202,
        "category":  "HTML+CSS+JS",
        "title":  "タスク管理ボード（買い物）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タスク管理ボード（買い物） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "document.createElement(\u0027li\u0027) / classList.toggle(\u0027done\u0027) / list.children.length",
        "tip":  "空文字の追加を防ぐため trim() でチェックしましょう。",
        "mission":  "買い物 リストで項目を追加し、クリックで完了状態(.done)を切り替え、件数表示を更新するUIを完成させてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003e買い物 リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\n// 追加ボタンでliを生成し、クリックで.done切替と件数更新を実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003e買い物 リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\nfunction updateCount() { count.textContent = list.children.length + \u0027件\u0027; }\naddBtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const val = input.value.trim();\n  if (!val) return;\n  const li = document.createElement(\u0027li\u0027);\n  li.textContent = val;\n  li.addEventListener(\u0027click\u0027, () =\u003e li.classList.toggle(\u0027done\u0027));\n  list.appendChild(li);\n  input.value = \u0027\u0027;\n  updateCount();\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "todo",
                     "dom"
                 ]
    },
    {
        "id":  203,
        "category":  "HTML+CSS+JS",
        "title":  "タスク管理ボード（学習）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タスク管理ボード（学習） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "document.createElement(\u0027li\u0027) / classList.toggle(\u0027done\u0027) / list.children.length",
        "tip":  "空文字の追加を防ぐため trim() でチェックしましょう。",
        "mission":  "学習 リストで項目を追加し、クリックで完了状態(.done)を切り替え、件数表示を更新するUIを完成させてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003e学習 リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\n// 追加ボタンでliを生成し、クリックで.done切替と件数更新を実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003e学習 リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\nfunction updateCount() { count.textContent = list.children.length + \u0027件\u0027; }\naddBtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const val = input.value.trim();\n  if (!val) return;\n  const li = document.createElement(\u0027li\u0027);\n  li.textContent = val;\n  li.addEventListener(\u0027click\u0027, () =\u003e li.classList.toggle(\u0027done\u0027));\n  list.appendChild(li);\n  input.value = \u0027\u0027;\n  updateCount();\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "todo",
                     "dom"
                 ]
    },
    {
        "id":  204,
        "category":  "HTML+CSS+JS",
        "title":  "タスク管理ボード（家事）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タスク管理ボード（家事） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "document.createElement(\u0027li\u0027) / classList.toggle(\u0027done\u0027) / list.children.length",
        "tip":  "空文字の追加を防ぐため trim() でチェックしましょう。",
        "mission":  "家事 リストで項目を追加し、クリックで完了状態(.done)を切り替え、件数表示を更新するUIを完成させてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003e家事 リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\n// 追加ボタンでliを生成し、クリックで.done切替と件数更新を実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003e家事 リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\nfunction updateCount() { count.textContent = list.children.length + \u0027件\u0027; }\naddBtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const val = input.value.trim();\n  if (!val) return;\n  const li = document.createElement(\u0027li\u0027);\n  li.textContent = val;\n  li.addEventListener(\u0027click\u0027, () =\u003e li.classList.toggle(\u0027done\u0027));\n  list.appendChild(li);\n  input.value = \u0027\u0027;\n  updateCount();\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "todo",
                     "dom"
                 ]
    },
    {
        "id":  205,
        "category":  "HTML+CSS+JS",
        "title":  "タスク管理ボード（旅行）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タスク管理ボード（旅行） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "document.createElement(\u0027li\u0027) / classList.toggle(\u0027done\u0027) / list.children.length",
        "tip":  "空文字の追加を防ぐため trim() でチェックしましょう。",
        "mission":  "旅行 リストで項目を追加し、クリックで完了状態(.done)を切り替え、件数表示を更新するUIを完成させてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003e旅行 リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\n// 追加ボタンでliを生成し、クリックで.done切替と件数更新を実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003e旅行 リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\nfunction updateCount() { count.textContent = list.children.length + \u0027件\u0027; }\naddBtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const val = input.value.trim();\n  if (!val) return;\n  const li = document.createElement(\u0027li\u0027);\n  li.textContent = val;\n  li.addEventListener(\u0027click\u0027, () =\u003e li.classList.toggle(\u0027done\u0027));\n  list.appendChild(li);\n  input.value = \u0027\u0027;\n  updateCount();\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "todo",
                     "dom"
                 ]
    },
    {
        "id":  206,
        "category":  "HTML+CSS+JS",
        "title":  "タスク管理ボード（開発）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タスク管理ボード（開発） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "document.createElement(\u0027li\u0027) / classList.toggle(\u0027done\u0027) / list.children.length",
        "tip":  "空文字の追加を防ぐため trim() でチェックしましょう。",
        "mission":  "開発 リストで項目を追加し、クリックで完了状態(.done)を切り替え、件数表示を更新するUIを完成させてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003e開発 リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\n// 追加ボタンでliを生成し、クリックで.done切替と件数更新を実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003e開発 リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\nfunction updateCount() { count.textContent = list.children.length + \u0027件\u0027; }\naddBtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const val = input.value.trim();\n  if (!val) return;\n  const li = document.createElement(\u0027li\u0027);\n  li.textContent = val;\n  li.addEventListener(\u0027click\u0027, () =\u003e li.classList.toggle(\u0027done\u0027));\n  list.appendChild(li);\n  input.value = \u0027\u0027;\n  updateCount();\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "todo",
                     "dom"
                 ]
    },
    {
        "id":  207,
        "category":  "HTML+CSS+JS",
        "title":  "タスク管理ボード（読書）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タスク管理ボード（読書） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "document.createElement(\u0027li\u0027) / classList.toggle(\u0027done\u0027) / list.children.length",
        "tip":  "空文字の追加を防ぐため trim() でチェックしましょう。",
        "mission":  "読書 リストで項目を追加し、クリックで完了状態(.done)を切り替え、件数表示を更新するUIを完成させてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003e読書 リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\n// 追加ボタンでliを生成し、クリックで.done切替と件数更新を実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003e読書 リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\nfunction updateCount() { count.textContent = list.children.length + \u0027件\u0027; }\naddBtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const val = input.value.trim();\n  if (!val) return;\n  const li = document.createElement(\u0027li\u0027);\n  li.textContent = val;\n  li.addEventListener(\u0027click\u0027, () =\u003e li.classList.toggle(\u0027done\u0027));\n  list.appendChild(li);\n  input.value = \u0027\u0027;\n  updateCount();\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "todo",
                     "dom"
                 ]
    },
    {
        "id":  208,
        "category":  "HTML+CSS+JS",
        "title":  "タスク管理ボード（運動）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タスク管理ボード（運動） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "document.createElement(\u0027li\u0027) / classList.toggle(\u0027done\u0027) / list.children.length",
        "tip":  "空文字の追加を防ぐため trim() でチェックしましょう。",
        "mission":  "運動 リストで項目を追加し、クリックで完了状態(.done)を切り替え、件数表示を更新するUIを完成させてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003e運動 リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\n// 追加ボタンでliを生成し、クリックで.done切替と件数更新を実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003e運動 リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\nfunction updateCount() { count.textContent = list.children.length + \u0027件\u0027; }\naddBtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const val = input.value.trim();\n  if (!val) return;\n  const li = document.createElement(\u0027li\u0027);\n  li.textContent = val;\n  li.addEventListener(\u0027click\u0027, () =\u003e li.classList.toggle(\u0027done\u0027));\n  list.appendChild(li);\n  input.value = \u0027\u0027;\n  updateCount();\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "todo",
                     "dom"
                 ]
    },
    {
        "id":  209,
        "category":  "HTML+CSS+JS",
        "title":  "タスク管理ボード（料理）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タスク管理ボード（料理） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "document.createElement(\u0027li\u0027) / classList.toggle(\u0027done\u0027) / list.children.length",
        "tip":  "空文字の追加を防ぐため trim() でチェックしましょう。",
        "mission":  "料理 リストで項目を追加し、クリックで完了状態(.done)を切り替え、件数表示を更新するUIを完成させてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003e料理 リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\n// 追加ボタンでliを生成し、クリックで.done切替と件数更新を実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003e料理 リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\nfunction updateCount() { count.textContent = list.children.length + \u0027件\u0027; }\naddBtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const val = input.value.trim();\n  if (!val) return;\n  const li = document.createElement(\u0027li\u0027);\n  li.textContent = val;\n  li.addEventListener(\u0027click\u0027, () =\u003e li.classList.toggle(\u0027done\u0027));\n  list.appendChild(li);\n  input.value = \u0027\u0027;\n  updateCount();\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "todo",
                     "dom"
                 ]
    },
    {
        "id":  210,
        "category":  "HTML+CSS+JS",
        "title":  "タスク管理ボード（イベント）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タスク管理ボード（イベント） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "document.createElement(\u0027li\u0027) / classList.toggle(\u0027done\u0027) / list.children.length",
        "tip":  "空文字の追加を防ぐため trim() でチェックしましょう。",
        "mission":  "イベント リストで項目を追加し、クリックで完了状態(.done)を切り替え、件数表示を更新するUIを完成させてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003eイベント リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\n// 追加ボタンでliを生成し、クリックで.done切替と件数更新を実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"app\"\u003e\n  \u003cheader class=\"app-head\"\u003e\u003ch3\u003eイベント リスト\u003c/h3\u003e\u003cspan id=\"count\"\u003e0件\u003c/span\u003e\u003c/header\u003e\n  \u003cdiv class=\"controls\"\u003e\u003cinput id=\"itemInput\" placeholder=\"項目を入力\"\u003e\u003cbutton id=\"addBtn\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cul id=\"list\"\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".app { max-width: 340px; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.app-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; }\n.controls { display: flex; gap: 6px; margin-bottom: 10px; }\n.controls input { flex: 1; padding: 6px; }\n.done { text-decoration: line-through; color: #94a3b8; }",
                     "js":  "const input = document.getElementById(\u0027itemInput\u0027);\nconst addBtn = document.getElementById(\u0027addBtn\u0027);\nconst list = document.getElementById(\u0027list\u0027);\nconst count = document.getElementById(\u0027count\u0027);\nfunction updateCount() { count.textContent = list.children.length + \u0027件\u0027; }\naddBtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const val = input.value.trim();\n  if (!val) return;\n  const li = document.createElement(\u0027li\u0027);\n  li.textContent = val;\n  li.addEventListener(\u0027click\u0027, () =\u003e li.classList.toggle(\u0027done\u0027));\n  list.appendChild(li);\n  input.value = \u0027\u0027;\n  updateCount();\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "todo",
                     "dom"
                 ]
    },
    {
        "id":  211,
        "category":  "HTML+CSS+JS",
        "title":  "リアルタイム検索フィルター（社員名簿）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "リアルタイム検索フィルター（社員名簿） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "inputイベント / classList.toggle(\u0027hidden\u0027, !match)",
        "tip":  "toLowerCase() を使うと大文字・小文字を区別せず検索できます。",
        "mission":  "社員名簿 検索で入力文字に応じてリスト項目をリアルタイムに絞り込み、ヒット件数を表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003e社員名簿 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\n// inputイベントで一致しない項目に.hiddenを付け、件数を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003e社員名簿 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\nq.addEventListener(\u0027input\u0027, () =\u003e {\n  const kw = q.value.trim().toLowerCase();\n  let visible = 0;\n  items.forEach(li =\u003e {\n    const match = li.textContent.toLowerCase().includes(kw);\n    li.classList.toggle(\u0027hidden\u0027, !match);\n    if (match) visible++;\n  });\n  hitCount.textContent = visible + \u0027件\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "filter",
                     "search"
                 ]
    },
    {
        "id":  212,
        "category":  "HTML+CSS+JS",
        "title":  "リアルタイム検索フィルター（商品一覧）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "リアルタイム検索フィルター（商品一覧） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "inputイベント / classList.toggle(\u0027hidden\u0027, !match)",
        "tip":  "toLowerCase() を使うと大文字・小文字を区別せず検索できます。",
        "mission":  "商品一覧 検索で入力文字に応じてリスト項目をリアルタイムに絞り込み、ヒット件数を表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003e商品一覧 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\n// inputイベントで一致しない項目に.hiddenを付け、件数を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003e商品一覧 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\nq.addEventListener(\u0027input\u0027, () =\u003e {\n  const kw = q.value.trim().toLowerCase();\n  let visible = 0;\n  items.forEach(li =\u003e {\n    const match = li.textContent.toLowerCase().includes(kw);\n    li.classList.toggle(\u0027hidden\u0027, !match);\n    if (match) visible++;\n  });\n  hitCount.textContent = visible + \u0027件\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "filter",
                     "search"
                 ]
    },
    {
        "id":  213,
        "category":  "HTML+CSS+JS",
        "title":  "リアルタイム検索フィルター（書籍リスト）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "リアルタイム検索フィルター（書籍リスト） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "inputイベント / classList.toggle(\u0027hidden\u0027, !match)",
        "tip":  "toLowerCase() を使うと大文字・小文字を区別せず検索できます。",
        "mission":  "書籍リスト 検索で入力文字に応じてリスト項目をリアルタイムに絞り込み、ヒット件数を表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003e書籍リスト 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\n// inputイベントで一致しない項目に.hiddenを付け、件数を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003e書籍リスト 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\nq.addEventListener(\u0027input\u0027, () =\u003e {\n  const kw = q.value.trim().toLowerCase();\n  let visible = 0;\n  items.forEach(li =\u003e {\n    const match = li.textContent.toLowerCase().includes(kw);\n    li.classList.toggle(\u0027hidden\u0027, !match);\n    if (match) visible++;\n  });\n  hitCount.textContent = visible + \u0027件\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "filter",
                     "search"
                 ]
    },
    {
        "id":  214,
        "category":  "HTML+CSS+JS",
        "title":  "リアルタイム検索フィルター（映画DB）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "リアルタイム検索フィルター（映画DB） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "inputイベント / classList.toggle(\u0027hidden\u0027, !match)",
        "tip":  "toLowerCase() を使うと大文字・小文字を区別せず検索できます。",
        "mission":  "映画DB 検索で入力文字に応じてリスト項目をリアルタイムに絞り込み、ヒット件数を表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003e映画DB 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\n// inputイベントで一致しない項目に.hiddenを付け、件数を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003e映画DB 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\nq.addEventListener(\u0027input\u0027, () =\u003e {\n  const kw = q.value.trim().toLowerCase();\n  let visible = 0;\n  items.forEach(li =\u003e {\n    const match = li.textContent.toLowerCase().includes(kw);\n    li.classList.toggle(\u0027hidden\u0027, !match);\n    if (match) visible++;\n  });\n  hitCount.textContent = visible + \u0027件\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "filter",
                     "search"
                 ]
    },
    {
        "id":  215,
        "category":  "HTML+CSS+JS",
        "title":  "リアルタイム検索フィルター（レシピ集）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "リアルタイム検索フィルター（レシピ集） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "inputイベント / classList.toggle(\u0027hidden\u0027, !match)",
        "tip":  "toLowerCase() を使うと大文字・小文字を区別せず検索できます。",
        "mission":  "レシピ集 検索で入力文字に応じてリスト項目をリアルタイムに絞り込み、ヒット件数を表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003eレシピ集 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\n// inputイベントで一致しない項目に.hiddenを付け、件数を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003eレシピ集 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\nq.addEventListener(\u0027input\u0027, () =\u003e {\n  const kw = q.value.trim().toLowerCase();\n  let visible = 0;\n  items.forEach(li =\u003e {\n    const match = li.textContent.toLowerCase().includes(kw);\n    li.classList.toggle(\u0027hidden\u0027, !match);\n    if (match) visible++;\n  });\n  hitCount.textContent = visible + \u0027件\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "filter",
                     "search"
                 ]
    },
    {
        "id":  216,
        "category":  "HTML+CSS+JS",
        "title":  "リアルタイム検索フィルター（駅名検索）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "リアルタイム検索フィルター（駅名検索） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "inputイベント / classList.toggle(\u0027hidden\u0027, !match)",
        "tip":  "toLowerCase() を使うと大文字・小文字を区別せず検索できます。",
        "mission":  "駅名検索 検索で入力文字に応じてリスト項目をリアルタイムに絞り込み、ヒット件数を表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003e駅名検索 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\n// inputイベントで一致しない項目に.hiddenを付け、件数を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003e駅名検索 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\nq.addEventListener(\u0027input\u0027, () =\u003e {\n  const kw = q.value.trim().toLowerCase();\n  let visible = 0;\n  items.forEach(li =\u003e {\n    const match = li.textContent.toLowerCase().includes(kw);\n    li.classList.toggle(\u0027hidden\u0027, !match);\n    if (match) visible++;\n  });\n  hitCount.textContent = visible + \u0027件\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "filter",
                     "search"
                 ]
    },
    {
        "id":  217,
        "category":  "HTML+CSS+JS",
        "title":  "リアルタイム検索フィルター（単語帳）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "リアルタイム検索フィルター（単語帳） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "inputイベント / classList.toggle(\u0027hidden\u0027, !match)",
        "tip":  "toLowerCase() を使うと大文字・小文字を区別せず検索できます。",
        "mission":  "単語帳 検索で入力文字に応じてリスト項目をリアルタイムに絞り込み、ヒット件数を表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003e単語帳 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\n// inputイベントで一致しない項目に.hiddenを付け、件数を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003e単語帳 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\nq.addEventListener(\u0027input\u0027, () =\u003e {\n  const kw = q.value.trim().toLowerCase();\n  let visible = 0;\n  items.forEach(li =\u003e {\n    const match = li.textContent.toLowerCase().includes(kw);\n    li.classList.toggle(\u0027hidden\u0027, !match);\n    if (match) visible++;\n  });\n  hitCount.textContent = visible + \u0027件\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "filter",
                     "search"
                 ]
    },
    {
        "id":  218,
        "category":  "HTML+CSS+JS",
        "title":  "リアルタイム検索フィルター（音楽曲目）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "リアルタイム検索フィルター（音楽曲目） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "inputイベント / classList.toggle(\u0027hidden\u0027, !match)",
        "tip":  "toLowerCase() を使うと大文字・小文字を区別せず検索できます。",
        "mission":  "音楽曲目 検索で入力文字に応じてリスト項目をリアルタイムに絞り込み、ヒット件数を表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003e音楽曲目 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\n// inputイベントで一致しない項目に.hiddenを付け、件数を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003e音楽曲目 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\nq.addEventListener(\u0027input\u0027, () =\u003e {\n  const kw = q.value.trim().toLowerCase();\n  let visible = 0;\n  items.forEach(li =\u003e {\n    const match = li.textContent.toLowerCase().includes(kw);\n    li.classList.toggle(\u0027hidden\u0027, !match);\n    if (match) visible++;\n  });\n  hitCount.textContent = visible + \u0027件\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "filter",
                     "search"
                 ]
    },
    {
        "id":  219,
        "category":  "HTML+CSS+JS",
        "title":  "リアルタイム検索フィルター（店舗案内）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "リアルタイム検索フィルター（店舗案内） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "inputイベント / classList.toggle(\u0027hidden\u0027, !match)",
        "tip":  "toLowerCase() を使うと大文字・小文字を区別せず検索できます。",
        "mission":  "店舗案内 検索で入力文字に応じてリスト項目をリアルタイムに絞り込み、ヒット件数を表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003e店舗案内 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\n// inputイベントで一致しない項目に.hiddenを付け、件数を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003e店舗案内 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\nq.addEventListener(\u0027input\u0027, () =\u003e {\n  const kw = q.value.trim().toLowerCase();\n  let visible = 0;\n  items.forEach(li =\u003e {\n    const match = li.textContent.toLowerCase().includes(kw);\n    li.classList.toggle(\u0027hidden\u0027, !match);\n    if (match) visible++;\n  });\n  hitCount.textContent = visible + \u0027件\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "filter",
                     "search"
                 ]
    },
    {
        "id":  220,
        "category":  "HTML+CSS+JS",
        "title":  "リアルタイム検索フィルター（FAQ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "リアルタイム検索フィルター（FAQ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "inputイベント / classList.toggle(\u0027hidden\u0027, !match)",
        "tip":  "toLowerCase() を使うと大文字・小文字を区別せず検索できます。",
        "mission":  "FAQ 検索で入力文字に応じてリスト項目をリアルタイムに絞り込み、ヒット件数を表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003eFAQ 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\n// inputイベントで一致しない項目に.hiddenを付け、件数を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"search-box\"\u003e\n  \u003cheader class=\"bar\"\u003e\u003ch3\u003eFAQ 検索\u003c/h3\u003e\u003cspan id=\"hitCount\"\u003e3件\u003c/span\u003e\u003c/header\u003e\n  \u003cinput id=\"q\" type=\"search\" placeholder=\"キーワードで絞込\"\u003e\n  \u003cul id=\"items\"\u003e\u003cli\u003eAlpha\u003c/li\u003e\u003cli\u003eBeta\u003c/li\u003e\u003cli\u003eGamma\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".search-box { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.bar { display: flex; justify-content: space-between; margin-bottom: 8px; }\n#q { width: 100%; padding: 6px; margin-bottom: 8px; }\n.hidden { display: none; }",
                     "js":  "const q = document.getElementById(\u0027q\u0027);\nconst items = document.querySelectorAll(\u0027#items li\u0027);\nconst hitCount = document.getElementById(\u0027hitCount\u0027);\nq.addEventListener(\u0027input\u0027, () =\u003e {\n  const kw = q.value.trim().toLowerCase();\n  let visible = 0;\n  items.forEach(li =\u003e {\n    const match = li.textContent.toLowerCase().includes(kw);\n    li.classList.toggle(\u0027hidden\u0027, !match);\n    if (match) visible++;\n  });\n  hitCount.textContent = visible + \u0027件\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "filter",
                     "search"
                 ]
    },
    {
        "id":  221,
        "category":  "HTML+CSS+JS",
        "title":  "タブ切替パネル（製品詳細）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タブ切替パネル（製品詳細） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "dataset.target / classList.remove(\u0027active\u0027) / classList.add(\u0027active\u0027)",
        "tip":  "全タブ・全パネルから一度 active を外してから対象に付与すると簡潔です。",
        "mission":  "製品詳細 のタブボタンをクリックしたとき、選択中のタブと対応パネルに .active を切り替えて表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003e製品詳細 の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003e製品詳細 の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003e製品詳細 の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\n// タブクリックでactiveクラスを切り替え、対応するパネルを表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003e製品詳細 の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003e製品詳細 の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003e製品詳細 の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\ntabs.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    tabs.forEach(t =\u003e t.classList.remove(\u0027active\u0027));\n    panels.forEach(p =\u003e p.classList.remove(\u0027active\u0027));\n    btn.classList.add(\u0027active\u0027);\n    document.getElementById(btn.dataset.target).classList.add(\u0027active\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tabs",
                     "ui"
                 ]
    },
    {
        "id":  222,
        "category":  "HTML+CSS+JS",
        "title":  "タブ切替パネル（設定画面）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タブ切替パネル（設定画面） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "dataset.target / classList.remove(\u0027active\u0027) / classList.add(\u0027active\u0027)",
        "tip":  "全タブ・全パネルから一度 active を外してから対象に付与すると簡潔です。",
        "mission":  "設定画面 のタブボタンをクリックしたとき、選択中のタブと対応パネルに .active を切り替えて表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003e設定画面 の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003e設定画面 の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003e設定画面 の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\n// タブクリックでactiveクラスを切り替え、対応するパネルを表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003e設定画面 の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003e設定画面 の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003e設定画面 の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\ntabs.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    tabs.forEach(t =\u003e t.classList.remove(\u0027active\u0027));\n    panels.forEach(p =\u003e p.classList.remove(\u0027active\u0027));\n    btn.classList.add(\u0027active\u0027);\n    document.getElementById(btn.dataset.target).classList.add(\u0027active\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tabs",
                     "ui"
                 ]
    },
    {
        "id":  223,
        "category":  "HTML+CSS+JS",
        "title":  "タブ切替パネル（プロフィール）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タブ切替パネル（プロフィール） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "dataset.target / classList.remove(\u0027active\u0027) / classList.add(\u0027active\u0027)",
        "tip":  "全タブ・全パネルから一度 active を外してから対象に付与すると簡潔です。",
        "mission":  "プロフィール のタブボタンをクリックしたとき、選択中のタブと対応パネルに .active を切り替えて表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003eプロフィール の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003eプロフィール の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003eプロフィール の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\n// タブクリックでactiveクラスを切り替え、対応するパネルを表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003eプロフィール の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003eプロフィール の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003eプロフィール の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\ntabs.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    tabs.forEach(t =\u003e t.classList.remove(\u0027active\u0027));\n    panels.forEach(p =\u003e p.classList.remove(\u0027active\u0027));\n    btn.classList.add(\u0027active\u0027);\n    document.getElementById(btn.dataset.target).classList.add(\u0027active\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tabs",
                     "ui"
                 ]
    },
    {
        "id":  224,
        "category":  "HTML+CSS+JS",
        "title":  "タブ切替パネル（料金プラン）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タブ切替パネル（料金プラン） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "dataset.target / classList.remove(\u0027active\u0027) / classList.add(\u0027active\u0027)",
        "tip":  "全タブ・全パネルから一度 active を外してから対象に付与すると簡潔です。",
        "mission":  "料金プラン のタブボタンをクリックしたとき、選択中のタブと対応パネルに .active を切り替えて表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003e料金プラン の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003e料金プラン の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003e料金プラン の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\n// タブクリックでactiveクラスを切り替え、対応するパネルを表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003e料金プラン の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003e料金プラン の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003e料金プラン の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\ntabs.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    tabs.forEach(t =\u003e t.classList.remove(\u0027active\u0027));\n    panels.forEach(p =\u003e p.classList.remove(\u0027active\u0027));\n    btn.classList.add(\u0027active\u0027);\n    document.getElementById(btn.dataset.target).classList.add(\u0027active\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tabs",
                     "ui"
                 ]
    },
    {
        "id":  225,
        "category":  "HTML+CSS+JS",
        "title":  "タブ切替パネル（コース案内）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タブ切替パネル（コース案内） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "dataset.target / classList.remove(\u0027active\u0027) / classList.add(\u0027active\u0027)",
        "tip":  "全タブ・全パネルから一度 active を外してから対象に付与すると簡潔です。",
        "mission":  "コース案内 のタブボタンをクリックしたとき、選択中のタブと対応パネルに .active を切り替えて表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003eコース案内 の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003eコース案内 の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003eコース案内 の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\n// タブクリックでactiveクラスを切り替え、対応するパネルを表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003eコース案内 の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003eコース案内 の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003eコース案内 の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\ntabs.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    tabs.forEach(t =\u003e t.classList.remove(\u0027active\u0027));\n    panels.forEach(p =\u003e p.classList.remove(\u0027active\u0027));\n    btn.classList.add(\u0027active\u0027);\n    document.getElementById(btn.dataset.target).classList.add(\u0027active\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tabs",
                     "ui"
                 ]
    },
    {
        "id":  226,
        "category":  "HTML+CSS+JS",
        "title":  "タブ切替パネル（ヘルプ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タブ切替パネル（ヘルプ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "dataset.target / classList.remove(\u0027active\u0027) / classList.add(\u0027active\u0027)",
        "tip":  "全タブ・全パネルから一度 active を外してから対象に付与すると簡潔です。",
        "mission":  "ヘルプ のタブボタンをクリックしたとき、選択中のタブと対応パネルに .active を切り替えて表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003eヘルプ の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003eヘルプ の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003eヘルプ の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\n// タブクリックでactiveクラスを切り替え、対応するパネルを表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003eヘルプ の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003eヘルプ の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003eヘルプ の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\ntabs.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    tabs.forEach(t =\u003e t.classList.remove(\u0027active\u0027));\n    panels.forEach(p =\u003e p.classList.remove(\u0027active\u0027));\n    btn.classList.add(\u0027active\u0027);\n    document.getElementById(btn.dataset.target).classList.add(\u0027active\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tabs",
                     "ui"
                 ]
    },
    {
        "id":  227,
        "category":  "HTML+CSS+JS",
        "title":  "タブ切替パネル（ニュース）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タブ切替パネル（ニュース） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "dataset.target / classList.remove(\u0027active\u0027) / classList.add(\u0027active\u0027)",
        "tip":  "全タブ・全パネルから一度 active を外してから対象に付与すると簡潔です。",
        "mission":  "ニュース のタブボタンをクリックしたとき、選択中のタブと対応パネルに .active を切り替えて表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003eニュース の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003eニュース の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003eニュース の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\n// タブクリックでactiveクラスを切り替え、対応するパネルを表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003eニュース の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003eニュース の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003eニュース の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\ntabs.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    tabs.forEach(t =\u003e t.classList.remove(\u0027active\u0027));\n    panels.forEach(p =\u003e p.classList.remove(\u0027active\u0027));\n    btn.classList.add(\u0027active\u0027);\n    document.getElementById(btn.dataset.target).classList.add(\u0027active\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tabs",
                     "ui"
                 ]
    },
    {
        "id":  228,
        "category":  "HTML+CSS+JS",
        "title":  "タブ切替パネル（統計データ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タブ切替パネル（統計データ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "dataset.target / classList.remove(\u0027active\u0027) / classList.add(\u0027active\u0027)",
        "tip":  "全タブ・全パネルから一度 active を外してから対象に付与すると簡潔です。",
        "mission":  "統計データ のタブボタンをクリックしたとき、選択中のタブと対応パネルに .active を切り替えて表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003e統計データ の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003e統計データ の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003e統計データ の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\n// タブクリックでactiveクラスを切り替え、対応するパネルを表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003e統計データ の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003e統計データ の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003e統計データ の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\ntabs.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    tabs.forEach(t =\u003e t.classList.remove(\u0027active\u0027));\n    panels.forEach(p =\u003e p.classList.remove(\u0027active\u0027));\n    btn.classList.add(\u0027active\u0027);\n    document.getElementById(btn.dataset.target).classList.add(\u0027active\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tabs",
                     "ui"
                 ]
    },
    {
        "id":  229,
        "category":  "HTML+CSS+JS",
        "title":  "タブ切替パネル（ダッシュボード）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タブ切替パネル（ダッシュボード） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "dataset.target / classList.remove(\u0027active\u0027) / classList.add(\u0027active\u0027)",
        "tip":  "全タブ・全パネルから一度 active を外してから対象に付与すると簡潔です。",
        "mission":  "ダッシュボード のタブボタンをクリックしたとき、選択中のタブと対応パネルに .active を切り替えて表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003eダッシュボード の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003eダッシュボード の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003eダッシュボード の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\n// タブクリックでactiveクラスを切り替え、対応するパネルを表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003eダッシュボード の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003eダッシュボード の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003eダッシュボード の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\ntabs.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    tabs.forEach(t =\u003e t.classList.remove(\u0027active\u0027));\n    panels.forEach(p =\u003e p.classList.remove(\u0027active\u0027));\n    btn.classList.add(\u0027active\u0027);\n    document.getElementById(btn.dataset.target).classList.add(\u0027active\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tabs",
                     "ui"
                 ]
    },
    {
        "id":  230,
        "category":  "HTML+CSS+JS",
        "title":  "タブ切替パネル（ポートフォリオ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タブ切替パネル（ポートフォリオ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "dataset.target / classList.remove(\u0027active\u0027) / classList.add(\u0027active\u0027)",
        "tip":  "全タブ・全パネルから一度 active を外してから対象に付与すると簡潔です。",
        "mission":  "ポートフォリオ のタブボタンをクリックしたとき、選択中のタブと対応パネルに .active を切り替えて表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003eポートフォリオ の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003eポートフォリオ の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003eポートフォリオ の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\n// タブクリックでactiveクラスを切り替え、対応するパネルを表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"tabs-wrap\"\u003e\n  \u003cdiv class=\"tab-btns\"\u003e\n    \u003cbutton class=\"tab active\" data-target=\"p1\"\u003e概要\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p2\"\u003e詳細\u003c/button\u003e\n    \u003cbutton class=\"tab\" data-target=\"p3\"\u003e履歴\u003c/button\u003e\n  \u003c/div\u003e\n  \u003cdiv id=\"p1\" class=\"panel active\"\u003eポートフォリオ の概要\u003c/div\u003e\n  \u003cdiv id=\"p2\" class=\"panel\"\u003eポートフォリオ の詳細\u003c/div\u003e\n  \u003cdiv id=\"p3\" class=\"panel\"\u003eポートフォリオ の履歴\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".tab-btns { display: flex; gap: 6px; margin-bottom: 10px; }\n.tab { padding: 6px 12px; border: 1px solid #cbd5e1; background: #f8fafc; cursor: pointer; }\n.tab.active { background: #2563eb; color: #fff; }\n.panel { display: none; padding: 12px; border: 1px solid #e2e8f0; }\n.panel.active { display: block; }",
                     "js":  "const tabs = document.querySelectorAll(\u0027.tab\u0027);\nconst panels = document.querySelectorAll(\u0027.panel\u0027);\ntabs.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    tabs.forEach(t =\u003e t.classList.remove(\u0027active\u0027));\n    panels.forEach(p =\u003e p.classList.remove(\u0027active\u0027));\n    btn.classList.add(\u0027active\u0027);\n    document.getElementById(btn.dataset.target).classList.add(\u0027active\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tabs",
                     "ui"
                 ]
    },
    {
        "id":  231,
        "category":  "HTML+CSS+JS",
        "title":  "フォームバリデーション（会員登録）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "フォームバリデーション（会員登録） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.preventDefault() / classList.toggle(\u0027error\u0027, cond)",
        "tip":  "submit イベントで e.preventDefault() を呼ぶのがポイントです。",
        "mission":  "会員登録 フォームの送信時にページ遷移を止め、名前とメールの検証結果に応じて .error とステータスメッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003e会員登録 フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\n// submitを止め、入力検証して.errorやメッセージを更新"
                 },
        "goal":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003e会員登録 フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\nform.addEventListener(\u0027submit\u0027, e =\u003e {\n  e.preventDefault();\n  const okName = nameEl.value.trim().length \u003e= 2;\n  const okMail = emailEl.value.includes(\u0027@\u0027);\n  nameEl.classList.toggle(\u0027error\u0027, !okName);\n  emailEl.classList.toggle(\u0027error\u0027, !okMail);\n  if (okName \u0026\u0026 okMail) {\n    msg.textContent = \u0027送信しました\u0027;\n    msg.className = \u0027status ok\u0027;\n  } else {\n    msg.textContent = \u0027入力内容を確認してください\u0027;\n    msg.className = \u0027status ng\u0027;\n  }\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "form",
                     "validation"
                 ]
    },
    {
        "id":  232,
        "category":  "HTML+CSS+JS",
        "title":  "フォームバリデーション（お問い合わせ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "フォームバリデーション（お問い合わせ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.preventDefault() / classList.toggle(\u0027error\u0027, cond)",
        "tip":  "submit イベントで e.preventDefault() を呼ぶのがポイントです。",
        "mission":  "お問い合わせ フォームの送信時にページ遷移を止め、名前とメールの検証結果に応じて .error とステータスメッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003eお問い合わせ フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\n// submitを止め、入力検証して.errorやメッセージを更新"
                 },
        "goal":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003eお問い合わせ フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\nform.addEventListener(\u0027submit\u0027, e =\u003e {\n  e.preventDefault();\n  const okName = nameEl.value.trim().length \u003e= 2;\n  const okMail = emailEl.value.includes(\u0027@\u0027);\n  nameEl.classList.toggle(\u0027error\u0027, !okName);\n  emailEl.classList.toggle(\u0027error\u0027, !okMail);\n  if (okName \u0026\u0026 okMail) {\n    msg.textContent = \u0027送信しました\u0027;\n    msg.className = \u0027status ok\u0027;\n  } else {\n    msg.textContent = \u0027入力内容を確認してください\u0027;\n    msg.className = \u0027status ng\u0027;\n  }\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "form",
                     "validation"
                 ]
    },
    {
        "id":  233,
        "category":  "HTML+CSS+JS",
        "title":  "フォームバリデーション（ログイン）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "フォームバリデーション（ログイン） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.preventDefault() / classList.toggle(\u0027error\u0027, cond)",
        "tip":  "submit イベントで e.preventDefault() を呼ぶのがポイントです。",
        "mission":  "ログイン フォームの送信時にページ遷移を止め、名前とメールの検証結果に応じて .error とステータスメッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003eログイン フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\n// submitを止め、入力検証して.errorやメッセージを更新"
                 },
        "goal":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003eログイン フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\nform.addEventListener(\u0027submit\u0027, e =\u003e {\n  e.preventDefault();\n  const okName = nameEl.value.trim().length \u003e= 2;\n  const okMail = emailEl.value.includes(\u0027@\u0027);\n  nameEl.classList.toggle(\u0027error\u0027, !okName);\n  emailEl.classList.toggle(\u0027error\u0027, !okMail);\n  if (okName \u0026\u0026 okMail) {\n    msg.textContent = \u0027送信しました\u0027;\n    msg.className = \u0027status ok\u0027;\n  } else {\n    msg.textContent = \u0027入力内容を確認してください\u0027;\n    msg.className = \u0027status ng\u0027;\n  }\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "form",
                     "validation"
                 ]
    },
    {
        "id":  234,
        "category":  "HTML+CSS+JS",
        "title":  "フォームバリデーション（予約受付）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "フォームバリデーション（予約受付） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.preventDefault() / classList.toggle(\u0027error\u0027, cond)",
        "tip":  "submit イベントで e.preventDefault() を呼ぶのがポイントです。",
        "mission":  "予約受付 フォームの送信時にページ遷移を止め、名前とメールの検証結果に応じて .error とステータスメッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003e予約受付 フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\n// submitを止め、入力検証して.errorやメッセージを更新"
                 },
        "goal":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003e予約受付 フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\nform.addEventListener(\u0027submit\u0027, e =\u003e {\n  e.preventDefault();\n  const okName = nameEl.value.trim().length \u003e= 2;\n  const okMail = emailEl.value.includes(\u0027@\u0027);\n  nameEl.classList.toggle(\u0027error\u0027, !okName);\n  emailEl.classList.toggle(\u0027error\u0027, !okMail);\n  if (okName \u0026\u0026 okMail) {\n    msg.textContent = \u0027送信しました\u0027;\n    msg.className = \u0027status ok\u0027;\n  } else {\n    msg.textContent = \u0027入力内容を確認してください\u0027;\n    msg.className = \u0027status ng\u0027;\n  }\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "form",
                     "validation"
                 ]
    },
    {
        "id":  235,
        "category":  "HTML+CSS+JS",
        "title":  "フォームバリデーション（アンケート）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "フォームバリデーション（アンケート） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.preventDefault() / classList.toggle(\u0027error\u0027, cond)",
        "tip":  "submit イベントで e.preventDefault() を呼ぶのがポイントです。",
        "mission":  "アンケート フォームの送信時にページ遷移を止め、名前とメールの検証結果に応じて .error とステータスメッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003eアンケート フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\n// submitを止め、入力検証して.errorやメッセージを更新"
                 },
        "goal":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003eアンケート フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\nform.addEventListener(\u0027submit\u0027, e =\u003e {\n  e.preventDefault();\n  const okName = nameEl.value.trim().length \u003e= 2;\n  const okMail = emailEl.value.includes(\u0027@\u0027);\n  nameEl.classList.toggle(\u0027error\u0027, !okName);\n  emailEl.classList.toggle(\u0027error\u0027, !okMail);\n  if (okName \u0026\u0026 okMail) {\n    msg.textContent = \u0027送信しました\u0027;\n    msg.className = \u0027status ok\u0027;\n  } else {\n    msg.textContent = \u0027入力内容を確認してください\u0027;\n    msg.className = \u0027status ng\u0027;\n  }\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "form",
                     "validation"
                 ]
    },
    {
        "id":  236,
        "category":  "HTML+CSS+JS",
        "title":  "フォームバリデーション（配送先入力）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "フォームバリデーション（配送先入力） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.preventDefault() / classList.toggle(\u0027error\u0027, cond)",
        "tip":  "submit イベントで e.preventDefault() を呼ぶのがポイントです。",
        "mission":  "配送先入力 フォームの送信時にページ遷移を止め、名前とメールの検証結果に応じて .error とステータスメッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003e配送先入力 フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\n// submitを止め、入力検証して.errorやメッセージを更新"
                 },
        "goal":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003e配送先入力 フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\nform.addEventListener(\u0027submit\u0027, e =\u003e {\n  e.preventDefault();\n  const okName = nameEl.value.trim().length \u003e= 2;\n  const okMail = emailEl.value.includes(\u0027@\u0027);\n  nameEl.classList.toggle(\u0027error\u0027, !okName);\n  emailEl.classList.toggle(\u0027error\u0027, !okMail);\n  if (okName \u0026\u0026 okMail) {\n    msg.textContent = \u0027送信しました\u0027;\n    msg.className = \u0027status ok\u0027;\n  } else {\n    msg.textContent = \u0027入力内容を確認してください\u0027;\n    msg.className = \u0027status ng\u0027;\n  }\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "form",
                     "validation"
                 ]
    },
    {
        "id":  237,
        "category":  "HTML+CSS+JS",
        "title":  "フォームバリデーション（パスワード変更）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "フォームバリデーション（パスワード変更） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.preventDefault() / classList.toggle(\u0027error\u0027, cond)",
        "tip":  "submit イベントで e.preventDefault() を呼ぶのがポイントです。",
        "mission":  "パスワード変更 フォームの送信時にページ遷移を止め、名前とメールの検証結果に応じて .error とステータスメッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003eパスワード変更 フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\n// submitを止め、入力検証して.errorやメッセージを更新"
                 },
        "goal":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003eパスワード変更 フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\nform.addEventListener(\u0027submit\u0027, e =\u003e {\n  e.preventDefault();\n  const okName = nameEl.value.trim().length \u003e= 2;\n  const okMail = emailEl.value.includes(\u0027@\u0027);\n  nameEl.classList.toggle(\u0027error\u0027, !okName);\n  emailEl.classList.toggle(\u0027error\u0027, !okMail);\n  if (okName \u0026\u0026 okMail) {\n    msg.textContent = \u0027送信しました\u0027;\n    msg.className = \u0027status ok\u0027;\n  } else {\n    msg.textContent = \u0027入力内容を確認してください\u0027;\n    msg.className = \u0027status ng\u0027;\n  }\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "form",
                     "validation"
                 ]
    },
    {
        "id":  238,
        "category":  "HTML+CSS+JS",
        "title":  "フォームバリデーション（クーポン適用）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "フォームバリデーション（クーポン適用） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.preventDefault() / classList.toggle(\u0027error\u0027, cond)",
        "tip":  "submit イベントで e.preventDefault() を呼ぶのがポイントです。",
        "mission":  "クーポン適用 フォームの送信時にページ遷移を止め、名前とメールの検証結果に応じて .error とステータスメッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003eクーポン適用 フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\n// submitを止め、入力検証して.errorやメッセージを更新"
                 },
        "goal":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003eクーポン適用 フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\nform.addEventListener(\u0027submit\u0027, e =\u003e {\n  e.preventDefault();\n  const okName = nameEl.value.trim().length \u003e= 2;\n  const okMail = emailEl.value.includes(\u0027@\u0027);\n  nameEl.classList.toggle(\u0027error\u0027, !okName);\n  emailEl.classList.toggle(\u0027error\u0027, !okMail);\n  if (okName \u0026\u0026 okMail) {\n    msg.textContent = \u0027送信しました\u0027;\n    msg.className = \u0027status ok\u0027;\n  } else {\n    msg.textContent = \u0027入力内容を確認してください\u0027;\n    msg.className = \u0027status ng\u0027;\n  }\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "form",
                     "validation"
                 ]
    },
    {
        "id":  239,
        "category":  "HTML+CSS+JS",
        "title":  "フォームバリデーション（応募フォーム）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "フォームバリデーション（応募フォーム） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.preventDefault() / classList.toggle(\u0027error\u0027, cond)",
        "tip":  "submit イベントで e.preventDefault() を呼ぶのがポイントです。",
        "mission":  "応募フォーム フォームの送信時にページ遷移を止め、名前とメールの検証結果に応じて .error とステータスメッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003e応募フォーム フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\n// submitを止め、入力検証して.errorやメッセージを更新"
                 },
        "goal":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003e応募フォーム フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\nform.addEventListener(\u0027submit\u0027, e =\u003e {\n  e.preventDefault();\n  const okName = nameEl.value.trim().length \u003e= 2;\n  const okMail = emailEl.value.includes(\u0027@\u0027);\n  nameEl.classList.toggle(\u0027error\u0027, !okName);\n  emailEl.classList.toggle(\u0027error\u0027, !okMail);\n  if (okName \u0026\u0026 okMail) {\n    msg.textContent = \u0027送信しました\u0027;\n    msg.className = \u0027status ok\u0027;\n  } else {\n    msg.textContent = \u0027入力内容を確認してください\u0027;\n    msg.className = \u0027status ng\u0027;\n  }\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "form",
                     "validation"
                 ]
    },
    {
        "id":  240,
        "category":  "HTML+CSS+JS",
        "title":  "フォームバリデーション（フィードバック）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "フォームバリデーション（フィードバック） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.preventDefault() / classList.toggle(\u0027error\u0027, cond)",
        "tip":  "submit イベントで e.preventDefault() を呼ぶのがポイントです。",
        "mission":  "フィードバック フォームの送信時にページ遷移を止め、名前とメールの検証結果に応じて .error とステータスメッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003eフィードバック フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\n// submitを止め、入力検証して.errorやメッセージを更新"
                 },
        "goal":  {
                     "html":  "\u003cform id=\"f\" class=\"card\"\u003e\n  \u003ch3\u003eフィードバック フォーム\u003c/h3\u003e\n  \u003cinput id=\"name\" placeholder=\"名前 (2文字以上)\"\u003e\n  \u003cinput id=\"email\" placeholder=\"メール (@必須)\"\u003e\n  \u003cbutton type=\"submit\"\u003e送信\u003c/button\u003e\n  \u003cp id=\"msg\" class=\"status\"\u003e\u003c/p\u003e\n\u003c/form\u003e",
                     "css":  ".card { max-width: 320px; display: flex; flex-direction: column; gap: 8px; padding: 14px; border: 1px solid #cbd5e1; }\n.error { border-color: #ef4444; background: #fef2f2; }\n.status.ok { color: #16a34a; }\n.status.ng { color: #dc2626; }",
                     "js":  "const form = document.getElementById(\u0027f\u0027);\nconst nameEl = document.getElementById(\u0027name\u0027);\nconst emailEl = document.getElementById(\u0027email\u0027);\nconst msg = document.getElementById(\u0027msg\u0027);\nform.addEventListener(\u0027submit\u0027, e =\u003e {\n  e.preventDefault();\n  const okName = nameEl.value.trim().length \u003e= 2;\n  const okMail = emailEl.value.includes(\u0027@\u0027);\n  nameEl.classList.toggle(\u0027error\u0027, !okName);\n  emailEl.classList.toggle(\u0027error\u0027, !okMail);\n  if (okName \u0026\u0026 okMail) {\n    msg.textContent = \u0027送信しました\u0027;\n    msg.className = \u0027status ok\u0027;\n  } else {\n    msg.textContent = \u0027入力内容を確認してください\u0027;\n    msg.className = \u0027status ng\u0027;\n  }\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "form",
                     "validation"
                 ]
    },
    {
        "id":  241,
        "category":  "HTML+CSS+JS",
        "title":  "アコーディオンFAQ（よくある質問）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "アコーディオンFAQ（よくある質問） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "parentElement.classList.toggle(\u0027open\u0027)",
        "tip":  "CSS側で .acc-item.open .acc-body { display: block; } と連携させます。",
        "mission":  "よくある質問 のアコーディオンで、見出しクリック時に親要素の .open クラスを切り替えて本文を開閉してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003eよくある質問\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\n// クリックした項目の親(.acc-item)に.openをトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003eよくある質問\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\nheads.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    btn.parentElement.classList.toggle(\u0027open\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "accordion",
                     "toggle"
                 ]
    },
    {
        "id":  242,
        "category":  "HTML+CSS+JS",
        "title":  "アコーディオンFAQ（利用規約）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "アコーディオンFAQ（利用規約） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "parentElement.classList.toggle(\u0027open\u0027)",
        "tip":  "CSS側で .acc-item.open .acc-body { display: block; } と連携させます。",
        "mission":  "利用規約 のアコーディオンで、見出しクリック時に親要素の .open クラスを切り替えて本文を開閉してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003e利用規約\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\n// クリックした項目の親(.acc-item)に.openをトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003e利用規約\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\nheads.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    btn.parentElement.classList.toggle(\u0027open\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "accordion",
                     "toggle"
                 ]
    },
    {
        "id":  243,
        "category":  "HTML+CSS+JS",
        "title":  "アコーディオンFAQ（カリキュラム）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "アコーディオンFAQ（カリキュラム） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "parentElement.classList.toggle(\u0027open\u0027)",
        "tip":  "CSS側で .acc-item.open .acc-body { display: block; } と連携させます。",
        "mission":  "カリキュラム のアコーディオンで、見出しクリック時に親要素の .open クラスを切り替えて本文を開閉してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003eカリキュラム\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\n// クリックした項目の親(.acc-item)に.openをトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003eカリキュラム\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\nheads.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    btn.parentElement.classList.toggle(\u0027open\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "accordion",
                     "toggle"
                 ]
    },
    {
        "id":  244,
        "category":  "HTML+CSS+JS",
        "title":  "アコーディオンFAQ（サポート案内）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "アコーディオンFAQ（サポート案内） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "parentElement.classList.toggle(\u0027open\u0027)",
        "tip":  "CSS側で .acc-item.open .acc-body { display: block; } と連携させます。",
        "mission":  "サポート案内 のアコーディオンで、見出しクリック時に親要素の .open クラスを切り替えて本文を開閉してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003eサポート案内\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\n// クリックした項目の親(.acc-item)に.openをトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003eサポート案内\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\nheads.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    btn.parentElement.classList.toggle(\u0027open\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "accordion",
                     "toggle"
                 ]
    },
    {
        "id":  245,
        "category":  "HTML+CSS+JS",
        "title":  "アコーディオンFAQ（配送について）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "アコーディオンFAQ（配送について） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "parentElement.classList.toggle(\u0027open\u0027)",
        "tip":  "CSS側で .acc-item.open .acc-body { display: block; } と連携させます。",
        "mission":  "配送について のアコーディオンで、見出しクリック時に親要素の .open クラスを切り替えて本文を開閉してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003e配送について\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\n// クリックした項目の親(.acc-item)に.openをトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003e配送について\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\nheads.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    btn.parentElement.classList.toggle(\u0027open\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "accordion",
                     "toggle"
                 ]
    },
    {
        "id":  246,
        "category":  "HTML+CSS+JS",
        "title":  "アコーディオンFAQ（返品規定）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "アコーディオンFAQ（返品規定） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "parentElement.classList.toggle(\u0027open\u0027)",
        "tip":  "CSS側で .acc-item.open .acc-body { display: block; } と連携させます。",
        "mission":  "返品規定 のアコーディオンで、見出しクリック時に親要素の .open クラスを切り替えて本文を開閉してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003e返品規定\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\n// クリックした項目の親(.acc-item)に.openをトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003e返品規定\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\nheads.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    btn.parentElement.classList.toggle(\u0027open\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "accordion",
                     "toggle"
                 ]
    },
    {
        "id":  247,
        "category":  "HTML+CSS+JS",
        "title":  "アコーディオンFAQ（セキュリティ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "アコーディオンFAQ（セキュリティ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "parentElement.classList.toggle(\u0027open\u0027)",
        "tip":  "CSS側で .acc-item.open .acc-body { display: block; } と連携させます。",
        "mission":  "セキュリティ のアコーディオンで、見出しクリック時に親要素の .open クラスを切り替えて本文を開閉してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003eセキュリティ\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\n// クリックした項目の親(.acc-item)に.openをトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003eセキュリティ\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\nheads.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    btn.parentElement.classList.toggle(\u0027open\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "accordion",
                     "toggle"
                 ]
    },
    {
        "id":  248,
        "category":  "HTML+CSS+JS",
        "title":  "アコーディオンFAQ（機能一覧）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "アコーディオンFAQ（機能一覧） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "parentElement.classList.toggle(\u0027open\u0027)",
        "tip":  "CSS側で .acc-item.open .acc-body { display: block; } と連携させます。",
        "mission":  "機能一覧 のアコーディオンで、見出しクリック時に親要素の .open クラスを切り替えて本文を開閉してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003e機能一覧\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\n// クリックした項目の親(.acc-item)に.openをトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003e機能一覧\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\nheads.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    btn.parentElement.classList.toggle(\u0027open\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "accordion",
                     "toggle"
                 ]
    },
    {
        "id":  249,
        "category":  "HTML+CSS+JS",
        "title":  "アコーディオンFAQ（システム要件）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "アコーディオンFAQ（システム要件） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "parentElement.classList.toggle(\u0027open\u0027)",
        "tip":  "CSS側で .acc-item.open .acc-body { display: block; } と連携させます。",
        "mission":  "システム要件 のアコーディオンで、見出しクリック時に親要素の .open クラスを切り替えて本文を開閉してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003eシステム要件\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\n// クリックした項目の親(.acc-item)に.openをトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003eシステム要件\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\nheads.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    btn.parentElement.classList.toggle(\u0027open\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "accordion",
                     "toggle"
                 ]
    },
    {
        "id":  250,
        "category":  "HTML+CSS+JS",
        "title":  "アコーディオンFAQ（イベント詳細）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "アコーディオンFAQ（イベント詳細） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "parentElement.classList.toggle(\u0027open\u0027)",
        "tip":  "CSS側で .acc-item.open .acc-body { display: block; } と連携させます。",
        "mission":  "イベント詳細 のアコーディオンで、見出しクリック時に親要素の .open クラスを切り替えて本文を開閉してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003eイベント詳細\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\n// クリックした項目の親(.acc-item)に.openをトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"acc\"\u003e\n  \u003ch3\u003eイベント詳細\u003c/h3\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問1\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答1の内容\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acc-item\"\u003e\u003cbutton class=\"acc-head\"\u003e質問2\u003c/button\u003e\u003cdiv class=\"acc-body\"\u003e回答2の内容\u003c/div\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".acc { max-width: 340px; }\n.acc-head { width: 100%; text-align: left; padding: 10px; background: #f1f5f9; border: 1px solid #cbd5e1; cursor: pointer; }\n.acc-body { display: none; padding: 10px; border: 1px solid #e2e8f0; }\n.acc-item.open .acc-body { display: block; }",
                     "js":  "const heads = document.querySelectorAll(\u0027.acc-head\u0027);\nheads.forEach(btn =\u003e {\n  btn.addEventListener(\u0027click\u0027, () =\u003e {\n    btn.parentElement.classList.toggle(\u0027open\u0027);\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "accordion",
                     "toggle"
                 ]
    },
    {
        "id":  251,
        "category":  "HTML+CSS+JS",
        "title":  "モーダルダイアログ（削除確認）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "モーダルダイアログ（削除確認） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.target === modal / classList.add(\u0027hidden\u0027)",
        "tip":  "背景クリック判定は e.target === modal を使います。",
        "mission":  "削除確認 モーダルを開閉ボタンと背景クリックで表示・非表示(.hidden)にできるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003e削除確認 を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003e削除確認\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\n// 開く・閉じる・背景クリックで.hiddenを切り替え"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003e削除確認 を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003e削除確認\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\nopenBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.remove(\u0027hidden\u0027));\ncloseBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.add(\u0027hidden\u0027));\nmodal.addEventListener(\u0027click\u0027, e =\u003e { if (e.target === modal) modal.classList.add(\u0027hidden\u0027); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "modal",
                     "overlay"
                 ]
    },
    {
        "id":  252,
        "category":  "HTML+CSS+JS",
        "title":  "モーダルダイアログ（画像プレビュー）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "モーダルダイアログ（画像プレビュー） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.target === modal / classList.add(\u0027hidden\u0027)",
        "tip":  "背景クリック判定は e.target === modal を使います。",
        "mission":  "画像プレビュー モーダルを開閉ボタンと背景クリックで表示・非表示(.hidden)にできるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003e画像プレビュー を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003e画像プレビュー\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\n// 開く・閉じる・背景クリックで.hiddenを切り替え"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003e画像プレビュー を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003e画像プレビュー\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\nopenBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.remove(\u0027hidden\u0027));\ncloseBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.add(\u0027hidden\u0027));\nmodal.addEventListener(\u0027click\u0027, e =\u003e { if (e.target === modal) modal.classList.add(\u0027hidden\u0027); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "modal",
                     "overlay"
                 ]
    },
    {
        "id":  253,
        "category":  "HTML+CSS+JS",
        "title":  "モーダルダイアログ（新規作成）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "モーダルダイアログ（新規作成） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.target === modal / classList.add(\u0027hidden\u0027)",
        "tip":  "背景クリック判定は e.target === modal を使います。",
        "mission":  "新規作成 モーダルを開閉ボタンと背景クリックで表示・非表示(.hidden)にできるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003e新規作成 を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003e新規作成\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\n// 開く・閉じる・背景クリックで.hiddenを切り替え"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003e新規作成 を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003e新規作成\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\nopenBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.remove(\u0027hidden\u0027));\ncloseBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.add(\u0027hidden\u0027));\nmodal.addEventListener(\u0027click\u0027, e =\u003e { if (e.target === modal) modal.classList.add(\u0027hidden\u0027); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "modal",
                     "overlay"
                 ]
    },
    {
        "id":  254,
        "category":  "HTML+CSS+JS",
        "title":  "モーダルダイアログ（お知らせ詳細）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "モーダルダイアログ（お知らせ詳細） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.target === modal / classList.add(\u0027hidden\u0027)",
        "tip":  "背景クリック判定は e.target === modal を使います。",
        "mission":  "お知らせ詳細 モーダルを開閉ボタンと背景クリックで表示・非表示(.hidden)にできるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003eお知らせ詳細 を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003eお知らせ詳細\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\n// 開く・閉じる・背景クリックで.hiddenを切り替え"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003eお知らせ詳細 を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003eお知らせ詳細\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\nopenBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.remove(\u0027hidden\u0027));\ncloseBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.add(\u0027hidden\u0027));\nmodal.addEventListener(\u0027click\u0027, e =\u003e { if (e.target === modal) modal.classList.add(\u0027hidden\u0027); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "modal",
                     "overlay"
                 ]
    },
    {
        "id":  255,
        "category":  "HTML+CSS+JS",
        "title":  "モーダルダイアログ（ログアウト確認）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "モーダルダイアログ（ログアウト確認） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.target === modal / classList.add(\u0027hidden\u0027)",
        "tip":  "背景クリック判定は e.target === modal を使います。",
        "mission":  "ログアウト確認 モーダルを開閉ボタンと背景クリックで表示・非表示(.hidden)にできるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003eログアウト確認 を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003eログアウト確認\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\n// 開く・閉じる・背景クリックで.hiddenを切り替え"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003eログアウト確認 を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003eログアウト確認\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\nopenBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.remove(\u0027hidden\u0027));\ncloseBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.add(\u0027hidden\u0027));\nmodal.addEventListener(\u0027click\u0027, e =\u003e { if (e.target === modal) modal.classList.add(\u0027hidden\u0027); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "modal",
                     "overlay"
                 ]
    },
    {
        "id":  256,
        "category":  "HTML+CSS+JS",
        "title":  "モーダルダイアログ（利用規約同意）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "モーダルダイアログ（利用規約同意） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.target === modal / classList.add(\u0027hidden\u0027)",
        "tip":  "背景クリック判定は e.target === modal を使います。",
        "mission":  "利用規約同意 モーダルを開閉ボタンと背景クリックで表示・非表示(.hidden)にできるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003e利用規約同意 を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003e利用規約同意\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\n// 開く・閉じる・背景クリックで.hiddenを切り替え"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003e利用規約同意 を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003e利用規約同意\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\nopenBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.remove(\u0027hidden\u0027));\ncloseBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.add(\u0027hidden\u0027));\nmodal.addEventListener(\u0027click\u0027, e =\u003e { if (e.target === modal) modal.classList.add(\u0027hidden\u0027); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "modal",
                     "overlay"
                 ]
    },
    {
        "id":  257,
        "category":  "HTML+CSS+JS",
        "title":  "モーダルダイアログ（招待リンク）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "モーダルダイアログ（招待リンク） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.target === modal / classList.add(\u0027hidden\u0027)",
        "tip":  "背景クリック判定は e.target === modal を使います。",
        "mission":  "招待リンク モーダルを開閉ボタンと背景クリックで表示・非表示(.hidden)にできるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003e招待リンク を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003e招待リンク\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\n// 開く・閉じる・背景クリックで.hiddenを切り替え"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003e招待リンク を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003e招待リンク\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\nopenBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.remove(\u0027hidden\u0027));\ncloseBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.add(\u0027hidden\u0027));\nmodal.addEventListener(\u0027click\u0027, e =\u003e { if (e.target === modal) modal.classList.add(\u0027hidden\u0027); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "modal",
                     "overlay"
                 ]
    },
    {
        "id":  258,
        "category":  "HTML+CSS+JS",
        "title":  "モーダルダイアログ（エラー詳細）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "モーダルダイアログ（エラー詳細） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.target === modal / classList.add(\u0027hidden\u0027)",
        "tip":  "背景クリック判定は e.target === modal を使います。",
        "mission":  "エラー詳細 モーダルを開閉ボタンと背景クリックで表示・非表示(.hidden)にできるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003eエラー詳細 を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003eエラー詳細\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\n// 開く・閉じる・背景クリックで.hiddenを切り替え"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003eエラー詳細 を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003eエラー詳細\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\nopenBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.remove(\u0027hidden\u0027));\ncloseBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.add(\u0027hidden\u0027));\nmodal.addEventListener(\u0027click\u0027, e =\u003e { if (e.target === modal) modal.classList.add(\u0027hidden\u0027); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "modal",
                     "overlay"
                 ]
    },
    {
        "id":  259,
        "category":  "HTML+CSS+JS",
        "title":  "モーダルダイアログ（購入確認）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "モーダルダイアログ（購入確認） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.target === modal / classList.add(\u0027hidden\u0027)",
        "tip":  "背景クリック判定は e.target === modal を使います。",
        "mission":  "購入確認 モーダルを開閉ボタンと背景クリックで表示・非表示(.hidden)にできるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003e購入確認 を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003e購入確認\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\n// 開く・閉じる・背景クリックで.hiddenを切り替え"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003e購入確認 を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003e購入確認\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\nopenBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.remove(\u0027hidden\u0027));\ncloseBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.add(\u0027hidden\u0027));\nmodal.addEventListener(\u0027click\u0027, e =\u003e { if (e.target === modal) modal.classList.add(\u0027hidden\u0027); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "modal",
                     "overlay"
                 ]
    },
    {
        "id":  260,
        "category":  "HTML+CSS+JS",
        "title":  "モーダルダイアログ（設定保存）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "モーダルダイアログ（設定保存） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "e.target === modal / classList.add(\u0027hidden\u0027)",
        "tip":  "背景クリック判定は e.target === modal を使います。",
        "mission":  "設定保存 モーダルを開閉ボタンと背景クリックで表示・非表示(.hidden)にできるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003e設定保存 を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003e設定保存\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\n// 開く・閉じる・背景クリックで.hiddenを切り替え"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"page\"\u003e\n  \u003cbutton id=\"openBtn\"\u003e設定保存 を開く\u003c/button\u003e\n  \u003cdiv id=\"modal\" class=\"overlay hidden\"\u003e\n    \u003cdiv class=\"dialog\"\u003e\u003ch4\u003e設定保存\u003c/h4\u003e\u003cp\u003e内容を確認してください。\u003c/p\u003e\u003cbutton id=\"closeBtn\"\u003e閉じる\u003c/button\u003e\u003c/div\u003e\n  \u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; }\n.overlay.hidden { display: none; }\n.dialog { background: #fff; padding: 18px; border-radius: 10px; min-width: 240px; }",
                     "js":  "const modal = document.getElementById(\u0027modal\u0027);\nconst openBtn = document.getElementById(\u0027openBtn\u0027);\nconst closeBtn = document.getElementById(\u0027closeBtn\u0027);\nopenBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.remove(\u0027hidden\u0027));\ncloseBtn.addEventListener(\u0027click\u0027, () =\u003e modal.classList.add(\u0027hidden\u0027));\nmodal.addEventListener(\u0027click\u0027, e =\u003e { if (e.target === modal) modal.classList.add(\u0027hidden\u0027); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "modal",
                     "overlay"
                 ]
    },
    {
        "id":  261,
        "category":  "HTML+CSS+JS",
        "title":  "ショッピングカート計算（雑貨ストア）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ショッピングカート計算（雑貨ストア） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "状態変数 qty / render() 関数でDOM更新",
        "tip":  "マイナスボタンで数量が0未満にならないようガードを入れましょう。",
        "mission":  "雑貨ストア カートの増減ボタンで数量と合計金額をリアルタイムに再計算して表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003e雑貨ストア カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\n// +と-ボタンで数量(0以上)と合計金額を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003e雑貨ストア カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\nfunction render() { qtyEl.textContent = qty; totalEl.textContent = \u0027¥\u0027 + (qty * price); }\ndocument.getElementById(\u0027plus\u0027).addEventListener(\u0027click\u0027, () =\u003e { qty++; render(); });\ndocument.getElementById(\u0027minus\u0027).addEventListener(\u0027click\u0027, () =\u003e { if (qty \u003e 0) { qty--; render(); } });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "cart",
                     "calc"
                 ]
    },
    {
        "id":  262,
        "category":  "HTML+CSS+JS",
        "title":  "ショッピングカート計算（書店）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ショッピングカート計算（書店） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "状態変数 qty / render() 関数でDOM更新",
        "tip":  "マイナスボタンで数量が0未満にならないようガードを入れましょう。",
        "mission":  "書店 カートの増減ボタンで数量と合計金額をリアルタイムに再計算して表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003e書店 カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\n// +と-ボタンで数量(0以上)と合計金額を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003e書店 カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\nfunction render() { qtyEl.textContent = qty; totalEl.textContent = \u0027¥\u0027 + (qty * price); }\ndocument.getElementById(\u0027plus\u0027).addEventListener(\u0027click\u0027, () =\u003e { qty++; render(); });\ndocument.getElementById(\u0027minus\u0027).addEventListener(\u0027click\u0027, () =\u003e { if (qty \u003e 0) { qty--; render(); } });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "cart",
                     "calc"
                 ]
    },
    {
        "id":  263,
        "category":  "HTML+CSS+JS",
        "title":  "ショッピングカート計算（カフェ注文）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ショッピングカート計算（カフェ注文） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "状態変数 qty / render() 関数でDOM更新",
        "tip":  "マイナスボタンで数量が0未満にならないようガードを入れましょう。",
        "mission":  "カフェ注文 カートの増減ボタンで数量と合計金額をリアルタイムに再計算して表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003eカフェ注文 カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\n// +と-ボタンで数量(0以上)と合計金額を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003eカフェ注文 カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\nfunction render() { qtyEl.textContent = qty; totalEl.textContent = \u0027¥\u0027 + (qty * price); }\ndocument.getElementById(\u0027plus\u0027).addEventListener(\u0027click\u0027, () =\u003e { qty++; render(); });\ndocument.getElementById(\u0027minus\u0027).addEventListener(\u0027click\u0027, () =\u003e { if (qty \u003e 0) { qty--; render(); } });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "cart",
                     "calc"
                 ]
    },
    {
        "id":  264,
        "category":  "HTML+CSS+JS",
        "title":  "ショッピングカート計算（家電ショップ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ショッピングカート計算（家電ショップ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "状態変数 qty / render() 関数でDOM更新",
        "tip":  "マイナスボタンで数量が0未満にならないようガードを入れましょう。",
        "mission":  "家電ショップ カートの増減ボタンで数量と合計金額をリアルタイムに再計算して表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003e家電ショップ カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\n// +と-ボタンで数量(0以上)と合計金額を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003e家電ショップ カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\nfunction render() { qtyEl.textContent = qty; totalEl.textContent = \u0027¥\u0027 + (qty * price); }\ndocument.getElementById(\u0027plus\u0027).addEventListener(\u0027click\u0027, () =\u003e { qty++; render(); });\ndocument.getElementById(\u0027minus\u0027).addEventListener(\u0027click\u0027, () =\u003e { if (qty \u003e 0) { qty--; render(); } });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "cart",
                     "calc"
                 ]
    },
    {
        "id":  265,
        "category":  "HTML+CSS+JS",
        "title":  "ショッピングカート計算（アパレル）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ショッピングカート計算（アパレル） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "状態変数 qty / render() 関数でDOM更新",
        "tip":  "マイナスボタンで数量が0未満にならないようガードを入れましょう。",
        "mission":  "アパレル カートの増減ボタンで数量と合計金額をリアルタイムに再計算して表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003eアパレル カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\n// +と-ボタンで数量(0以上)と合計金額を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003eアパレル カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\nfunction render() { qtyEl.textContent = qty; totalEl.textContent = \u0027¥\u0027 + (qty * price); }\ndocument.getElementById(\u0027plus\u0027).addEventListener(\u0027click\u0027, () =\u003e { qty++; render(); });\ndocument.getElementById(\u0027minus\u0027).addEventListener(\u0027click\u0027, () =\u003e { if (qty \u003e 0) { qty--; render(); } });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "cart",
                     "calc"
                 ]
    },
    {
        "id":  266,
        "category":  "HTML+CSS+JS",
        "title":  "ショッピングカート計算（食材宅配）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ショッピングカート計算（食材宅配） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "状態変数 qty / render() 関数でDOM更新",
        "tip":  "マイナスボタンで数量が0未満にならないようガードを入れましょう。",
        "mission":  "食材宅配 カートの増減ボタンで数量と合計金額をリアルタイムに再計算して表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003e食材宅配 カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\n// +と-ボタンで数量(0以上)と合計金額を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003e食材宅配 カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\nfunction render() { qtyEl.textContent = qty; totalEl.textContent = \u0027¥\u0027 + (qty * price); }\ndocument.getElementById(\u0027plus\u0027).addEventListener(\u0027click\u0027, () =\u003e { qty++; render(); });\ndocument.getElementById(\u0027minus\u0027).addEventListener(\u0027click\u0027, () =\u003e { if (qty \u003e 0) { qty--; render(); } });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "cart",
                     "calc"
                 ]
    },
    {
        "id":  267,
        "category":  "HTML+CSS+JS",
        "title":  "ショッピングカート計算（チケット予約）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ショッピングカート計算（チケット予約） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "状態変数 qty / render() 関数でDOM更新",
        "tip":  "マイナスボタンで数量が0未満にならないようガードを入れましょう。",
        "mission":  "チケット予約 カートの増減ボタンで数量と合計金額をリアルタイムに再計算して表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003eチケット予約 カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\n// +と-ボタンで数量(0以上)と合計金額を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003eチケット予約 カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\nfunction render() { qtyEl.textContent = qty; totalEl.textContent = \u0027¥\u0027 + (qty * price); }\ndocument.getElementById(\u0027plus\u0027).addEventListener(\u0027click\u0027, () =\u003e { qty++; render(); });\ndocument.getElementById(\u0027minus\u0027).addEventListener(\u0027click\u0027, () =\u003e { if (qty \u003e 0) { qty--; render(); } });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "cart",
                     "calc"
                 ]
    },
    {
        "id":  268,
        "category":  "HTML+CSS+JS",
        "title":  "ショッピングカート計算（文具店）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ショッピングカート計算（文具店） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "状態変数 qty / render() 関数でDOM更新",
        "tip":  "マイナスボタンで数量が0未満にならないようガードを入れましょう。",
        "mission":  "文具店 カートの増減ボタンで数量と合計金額をリアルタイムに再計算して表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003e文具店 カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\n// +と-ボタンで数量(0以上)と合計金額を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003e文具店 カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\nfunction render() { qtyEl.textContent = qty; totalEl.textContent = \u0027¥\u0027 + (qty * price); }\ndocument.getElementById(\u0027plus\u0027).addEventListener(\u0027click\u0027, () =\u003e { qty++; render(); });\ndocument.getElementById(\u0027minus\u0027).addEventListener(\u0027click\u0027, () =\u003e { if (qty \u003e 0) { qty--; render(); } });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "cart",
                     "calc"
                 ]
    },
    {
        "id":  269,
        "category":  "HTML+CSS+JS",
        "title":  "ショッピングカート計算（ペット用品）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ショッピングカート計算（ペット用品） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "状態変数 qty / render() 関数でDOM更新",
        "tip":  "マイナスボタンで数量が0未満にならないようガードを入れましょう。",
        "mission":  "ペット用品 カートの増減ボタンで数量と合計金額をリアルタイムに再計算して表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003eペット用品 カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\n// +と-ボタンで数量(0以上)と合計金額を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003eペット用品 カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\nfunction render() { qtyEl.textContent = qty; totalEl.textContent = \u0027¥\u0027 + (qty * price); }\ndocument.getElementById(\u0027plus\u0027).addEventListener(\u0027click\u0027, () =\u003e { qty++; render(); });\ndocument.getElementById(\u0027minus\u0027).addEventListener(\u0027click\u0027, () =\u003e { if (qty \u003e 0) { qty--; render(); } });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "cart",
                     "calc"
                 ]
    },
    {
        "id":  270,
        "category":  "HTML+CSS+JS",
        "title":  "ショッピングカート計算（デジタル教材）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ショッピングカート計算（デジタル教材） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "状態変数 qty / render() 関数でDOM更新",
        "tip":  "マイナスボタンで数量が0未満にならないようガードを入れましょう。",
        "mission":  "デジタル教材 カートの増減ボタンで数量と合計金額をリアルタイムに再計算して表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003eデジタル教材 カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\n// +と-ボタンで数量(0以上)と合計金額を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"cart\"\u003e\n  \u003ch3\u003eデジタル教材 カート\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cspan\u003e商品A (¥500)\u003c/span\u003e\u003cbutton id=\"minus\"\u003e-\u003c/button\u003e\u003cspan id=\"qty\"\u003e1\u003c/span\u003e\u003cbutton id=\"plus\"\u003e+\u003c/button\u003e\u003c/div\u003e\n  \u003cp class=\"total\"\u003e合計: \u003cstrong id=\"total\"\u003e¥500\u003c/strong\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".cart { max-width: 320px; padding: 12px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.row { display: flex; align-items: center; gap: 8px; margin: 10px 0; }\n.total { font-size: 16px; color: #0f172a; }",
                     "js":  "let qty = 1; const price = 500;\nconst qtyEl = document.getElementById(\u0027qty\u0027);\nconst totalEl = document.getElementById(\u0027total\u0027);\nfunction render() { qtyEl.textContent = qty; totalEl.textContent = \u0027¥\u0027 + (qty * price); }\ndocument.getElementById(\u0027plus\u0027).addEventListener(\u0027click\u0027, () =\u003e { qty++; render(); });\ndocument.getElementById(\u0027minus\u0027).addEventListener(\u0027click\u0027, () =\u003e { if (qty \u003e 0) { qty--; render(); } });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "cart",
                     "calc"
                 ]
    },
    {
        "id":  271,
        "category":  "HTML+CSS+JS",
        "title":  "タイマー＆ストップウォッチ（ポモドーロ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タイマー＆ストップウォッチ（ポモドーロ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setInterval / clearInterval",
        "tip":  "二重起動を防ぐため if (id) return; を入れます。",
        "mission":  "ポモドーロ の開始・停止・リセットボタンで1秒ごとのカウントアップを制御してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003eポモドーロ\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\n// 開始・停止・リセットボタンを実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003eポモドーロ\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\ndocument.getElementById(\u0027start\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  if (id) return;\n  id = setInterval(() =\u003e { sec++; disp.textContent = sec; }, 1000);\n});\ndocument.getElementById(\u0027stop\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; });\ndocument.getElementById(\u0027reset\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; sec = 0; disp.textContent = 0; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "timer",
                     "interval"
                 ]
    },
    {
        "id":  272,
        "category":  "HTML+CSS+JS",
        "title":  "タイマー＆ストップウォッチ（料理タイマー）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タイマー＆ストップウォッチ（料理タイマー） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setInterval / clearInterval",
        "tip":  "二重起動を防ぐため if (id) return; を入れます。",
        "mission":  "料理タイマー の開始・停止・リセットボタンで1秒ごとのカウントアップを制御してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003e料理タイマー\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\n// 開始・停止・リセットボタンを実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003e料理タイマー\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\ndocument.getElementById(\u0027start\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  if (id) return;\n  id = setInterval(() =\u003e { sec++; disp.textContent = sec; }, 1000);\n});\ndocument.getElementById(\u0027stop\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; });\ndocument.getElementById(\u0027reset\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; sec = 0; disp.textContent = 0; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "timer",
                     "interval"
                 ]
    },
    {
        "id":  273,
        "category":  "HTML+CSS+JS",
        "title":  "タイマー＆ストップウォッチ（運動計測）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タイマー＆ストップウォッチ（運動計測） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setInterval / clearInterval",
        "tip":  "二重起動を防ぐため if (id) return; を入れます。",
        "mission":  "運動計測 の開始・停止・リセットボタンで1秒ごとのカウントアップを制御してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003e運動計測\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\n// 開始・停止・リセットボタンを実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003e運動計測\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\ndocument.getElementById(\u0027start\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  if (id) return;\n  id = setInterval(() =\u003e { sec++; disp.textContent = sec; }, 1000);\n});\ndocument.getElementById(\u0027stop\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; });\ndocument.getElementById(\u0027reset\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; sec = 0; disp.textContent = 0; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "timer",
                     "interval"
                 ]
    },
    {
        "id":  274,
        "category":  "HTML+CSS+JS",
        "title":  "タイマー＆ストップウォッチ（プレゼン計測）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タイマー＆ストップウォッチ（プレゼン計測） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setInterval / clearInterval",
        "tip":  "二重起動を防ぐため if (id) return; を入れます。",
        "mission":  "プレゼン計測 の開始・停止・リセットボタンで1秒ごとのカウントアップを制御してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003eプレゼン計測\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\n// 開始・停止・リセットボタンを実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003eプレゼン計測\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\ndocument.getElementById(\u0027start\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  if (id) return;\n  id = setInterval(() =\u003e { sec++; disp.textContent = sec; }, 1000);\n});\ndocument.getElementById(\u0027stop\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; });\ndocument.getElementById(\u0027reset\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; sec = 0; disp.textContent = 0; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "timer",
                     "interval"
                 ]
    },
    {
        "id":  275,
        "category":  "HTML+CSS+JS",
        "title":  "タイマー＆ストップウォッチ（学習時間）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タイマー＆ストップウォッチ（学習時間） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setInterval / clearInterval",
        "tip":  "二重起動を防ぐため if (id) return; を入れます。",
        "mission":  "学習時間 の開始・停止・リセットボタンで1秒ごとのカウントアップを制御してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003e学習時間\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\n// 開始・停止・リセットボタンを実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003e学習時間\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\ndocument.getElementById(\u0027start\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  if (id) return;\n  id = setInterval(() =\u003e { sec++; disp.textContent = sec; }, 1000);\n});\ndocument.getElementById(\u0027stop\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; });\ndocument.getElementById(\u0027reset\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; sec = 0; disp.textContent = 0; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "timer",
                     "interval"
                 ]
    },
    {
        "id":  276,
        "category":  "HTML+CSS+JS",
        "title":  "タイマー＆ストップウォッチ（瞑想タイマー）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タイマー＆ストップウォッチ（瞑想タイマー） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setInterval / clearInterval",
        "tip":  "二重起動を防ぐため if (id) return; を入れます。",
        "mission":  "瞑想タイマー の開始・停止・リセットボタンで1秒ごとのカウントアップを制御してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003e瞑想タイマー\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\n// 開始・停止・リセットボタンを実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003e瞑想タイマー\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\ndocument.getElementById(\u0027start\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  if (id) return;\n  id = setInterval(() =\u003e { sec++; disp.textContent = sec; }, 1000);\n});\ndocument.getElementById(\u0027stop\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; });\ndocument.getElementById(\u0027reset\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; sec = 0; disp.textContent = 0; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "timer",
                     "interval"
                 ]
    },
    {
        "id":  277,
        "category":  "HTML+CSS+JS",
        "title":  "タイマー＆ストップウォッチ（休憩リマインダ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タイマー＆ストップウォッチ（休憩リマインダ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setInterval / clearInterval",
        "tip":  "二重起動を防ぐため if (id) return; を入れます。",
        "mission":  "休憩リマインダ の開始・停止・リセットボタンで1秒ごとのカウントアップを制御してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003e休憩リマインダ\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\n// 開始・停止・リセットボタンを実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003e休憩リマインダ\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\ndocument.getElementById(\u0027start\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  if (id) return;\n  id = setInterval(() =\u003e { sec++; disp.textContent = sec; }, 1000);\n});\ndocument.getElementById(\u0027stop\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; });\ndocument.getElementById(\u0027reset\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; sec = 0; disp.textContent = 0; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "timer",
                     "interval"
                 ]
    },
    {
        "id":  278,
        "category":  "HTML+CSS+JS",
        "title":  "タイマー＆ストップウォッチ（ゲーム制限時間）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タイマー＆ストップウォッチ（ゲーム制限時間） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setInterval / clearInterval",
        "tip":  "二重起動を防ぐため if (id) return; を入れます。",
        "mission":  "ゲーム制限時間 の開始・停止・リセットボタンで1秒ごとのカウントアップを制御してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003eゲーム制限時間\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\n// 開始・停止・リセットボタンを実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003eゲーム制限時間\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\ndocument.getElementById(\u0027start\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  if (id) return;\n  id = setInterval(() =\u003e { sec++; disp.textContent = sec; }, 1000);\n});\ndocument.getElementById(\u0027stop\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; });\ndocument.getElementById(\u0027reset\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; sec = 0; disp.textContent = 0; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "timer",
                     "interval"
                 ]
    },
    {
        "id":  279,
        "category":  "HTML+CSS+JS",
        "title":  "タイマー＆ストップウォッチ（試験タイマー）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タイマー＆ストップウォッチ（試験タイマー） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setInterval / clearInterval",
        "tip":  "二重起動を防ぐため if (id) return; を入れます。",
        "mission":  "試験タイマー の開始・停止・リセットボタンで1秒ごとのカウントアップを制御してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003e試験タイマー\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\n// 開始・停止・リセットボタンを実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003e試験タイマー\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\ndocument.getElementById(\u0027start\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  if (id) return;\n  id = setInterval(() =\u003e { sec++; disp.textContent = sec; }, 1000);\n});\ndocument.getElementById(\u0027stop\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; });\ndocument.getElementById(\u0027reset\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; sec = 0; disp.textContent = 0; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "timer",
                     "interval"
                 ]
    },
    {
        "id":  280,
        "category":  "HTML+CSS+JS",
        "title":  "タイマー＆ストップウォッチ（作業ログ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タイマー＆ストップウォッチ（作業ログ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setInterval / clearInterval",
        "tip":  "二重起動を防ぐため if (id) return; を入れます。",
        "mission":  "作業ログ の開始・停止・リセットボタンで1秒ごとのカウントアップを制御してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003e作業ログ\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\n// 開始・停止・リセットボタンを実装"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"timer\"\u003e\n  \u003ch3\u003e作業ログ\u003c/h3\u003e\n  \u003cdiv id=\"sec\" class=\"display\"\u003e0\u003c/div\u003e\n  \u003cdiv class=\"btns\"\u003e\u003cbutton id=\"start\"\u003e開始\u003c/button\u003e\u003cbutton id=\"stop\"\u003e停止\u003c/button\u003e\u003cbutton id=\"reset\"\u003eリセット\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".timer { max-width: 280px; text-align: center; padding: 14px; border: 1px solid #cbd5e1; border-radius: 10px; }\n.display { font-size: 32px; font-weight: bold; margin: 10px 0; }\n.btns { display: flex; justify-content: center; gap: 8px; }",
                     "js":  "let sec = 0, id = null;\nconst disp = document.getElementById(\u0027sec\u0027);\ndocument.getElementById(\u0027start\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  if (id) return;\n  id = setInterval(() =\u003e { sec++; disp.textContent = sec; }, 1000);\n});\ndocument.getElementById(\u0027stop\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; });\ndocument.getElementById(\u0027reset\u0027).addEventListener(\u0027click\u0027, () =\u003e { clearInterval(id); id = null; sec = 0; disp.textContent = 0; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "timer",
                     "interval"
                 ]
    },
    {
        "id":  281,
        "category":  "HTML+CSS+JS",
        "title":  "文字数・単語カウンター（SNS投稿）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "文字数・単語カウンター（SNS投稿） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "txt.value.length / classList.toggle(\u0027over\u0027, len \u003e 50)",
        "tip":  "inputイベントを使うと貼り付けや削除にも即座に反応します。",
        "mission":  "SNS投稿 で入力文字数をリアルタイム表示し、50文字を超えたら .over クラスで赤字警告してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003eSNS投稿\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\n// 入力文字数を表示し、50文字超で.overを付与"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003eSNS投稿\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\ntxt.addEventListener(\u0027input\u0027, () =\u003e {\n  const len = txt.value.length;\n  cnt.textContent = len + \u0027 / 50\u0027;\n  cnt.classList.toggle(\u0027over\u0027, len \u003e 50);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "input",
                     "counter"
                 ]
    },
    {
        "id":  282,
        "category":  "HTML+CSS+JS",
        "title":  "文字数・単語カウンター（ブログ執筆）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "文字数・単語カウンター（ブログ執筆） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "txt.value.length / classList.toggle(\u0027over\u0027, len \u003e 50)",
        "tip":  "inputイベントを使うと貼り付けや削除にも即座に反応します。",
        "mission":  "ブログ執筆 で入力文字数をリアルタイム表示し、50文字を超えたら .over クラスで赤字警告してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003eブログ執筆\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\n// 入力文字数を表示し、50文字超で.overを付与"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003eブログ執筆\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\ntxt.addEventListener(\u0027input\u0027, () =\u003e {\n  const len = txt.value.length;\n  cnt.textContent = len + \u0027 / 50\u0027;\n  cnt.classList.toggle(\u0027over\u0027, len \u003e 50);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "input",
                     "counter"
                 ]
    },
    {
        "id":  283,
        "category":  "HTML+CSS+JS",
        "title":  "文字数・単語カウンター（メタ説明文）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "文字数・単語カウンター（メタ説明文） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "txt.value.length / classList.toggle(\u0027over\u0027, len \u003e 50)",
        "tip":  "inputイベントを使うと貼り付けや削除にも即座に反応します。",
        "mission":  "メタ説明文 で入力文字数をリアルタイム表示し、50文字を超えたら .over クラスで赤字警告してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003eメタ説明文\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\n// 入力文字数を表示し、50文字超で.overを付与"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003eメタ説明文\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\ntxt.addEventListener(\u0027input\u0027, () =\u003e {\n  const len = txt.value.length;\n  cnt.textContent = len + \u0027 / 50\u0027;\n  cnt.classList.toggle(\u0027over\u0027, len \u003e 50);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "input",
                     "counter"
                 ]
    },
    {
        "id":  284,
        "category":  "HTML+CSS+JS",
        "title":  "文字数・単語カウンター（志望動機）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "文字数・単語カウンター（志望動機） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "txt.value.length / classList.toggle(\u0027over\u0027, len \u003e 50)",
        "tip":  "inputイベントを使うと貼り付けや削除にも即座に反応します。",
        "mission":  "志望動機 で入力文字数をリアルタイム表示し、50文字を超えたら .over クラスで赤字警告してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003e志望動機\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\n// 入力文字数を表示し、50文字超で.overを付与"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003e志望動機\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\ntxt.addEventListener(\u0027input\u0027, () =\u003e {\n  const len = txt.value.length;\n  cnt.textContent = len + \u0027 / 50\u0027;\n  cnt.classList.toggle(\u0027over\u0027, len \u003e 50);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "input",
                     "counter"
                 ]
    },
    {
        "id":  285,
        "category":  "HTML+CSS+JS",
        "title":  "文字数・単語カウンター（レビュー投稿）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "文字数・単語カウンター（レビュー投稿） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "txt.value.length / classList.toggle(\u0027over\u0027, len \u003e 50)",
        "tip":  "inputイベントを使うと貼り付けや削除にも即座に反応します。",
        "mission":  "レビュー投稿 で入力文字数をリアルタイム表示し、50文字を超えたら .over クラスで赤字警告してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003eレビュー投稿\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\n// 入力文字数を表示し、50文字超で.overを付与"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003eレビュー投稿\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\ntxt.addEventListener(\u0027input\u0027, () =\u003e {\n  const len = txt.value.length;\n  cnt.textContent = len + \u0027 / 50\u0027;\n  cnt.classList.toggle(\u0027over\u0027, len \u003e 50);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "input",
                     "counter"
                 ]
    },
    {
        "id":  286,
        "category":  "HTML+CSS+JS",
        "title":  "文字数・単語カウンター（メモ帳）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "文字数・単語カウンター（メモ帳） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "txt.value.length / classList.toggle(\u0027over\u0027, len \u003e 50)",
        "tip":  "inputイベントを使うと貼り付けや削除にも即座に反応します。",
        "mission":  "メモ帳 で入力文字数をリアルタイム表示し、50文字を超えたら .over クラスで赤字警告してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003eメモ帳\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\n// 入力文字数を表示し、50文字超で.overを付与"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003eメモ帳\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\ntxt.addEventListener(\u0027input\u0027, () =\u003e {\n  const len = txt.value.length;\n  cnt.textContent = len + \u0027 / 50\u0027;\n  cnt.classList.toggle(\u0027over\u0027, len \u003e 50);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "input",
                     "counter"
                 ]
    },
    {
        "id":  287,
        "category":  "HTML+CSS+JS",
        "title":  "文字数・単語カウンター（翻訳チェック）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "文字数・単語カウンター（翻訳チェック） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "txt.value.length / classList.toggle(\u0027over\u0027, len \u003e 50)",
        "tip":  "inputイベントを使うと貼り付けや削除にも即座に反応します。",
        "mission":  "翻訳チェック で入力文字数をリアルタイム表示し、50文字を超えたら .over クラスで赤字警告してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003e翻訳チェック\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\n// 入力文字数を表示し、50文字超で.overを付与"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003e翻訳チェック\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\ntxt.addEventListener(\u0027input\u0027, () =\u003e {\n  const len = txt.value.length;\n  cnt.textContent = len + \u0027 / 50\u0027;\n  cnt.classList.toggle(\u0027over\u0027, len \u003e 50);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "input",
                     "counter"
                 ]
    },
    {
        "id":  288,
        "category":  "HTML+CSS+JS",
        "title":  "文字数・単語カウンター（メール作成）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "文字数・単語カウンター（メール作成） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "txt.value.length / classList.toggle(\u0027over\u0027, len \u003e 50)",
        "tip":  "inputイベントを使うと貼り付けや削除にも即座に反応します。",
        "mission":  "メール作成 で入力文字数をリアルタイム表示し、50文字を超えたら .over クラスで赤字警告してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003eメール作成\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\n// 入力文字数を表示し、50文字超で.overを付与"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003eメール作成\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\ntxt.addEventListener(\u0027input\u0027, () =\u003e {\n  const len = txt.value.length;\n  cnt.textContent = len + \u0027 / 50\u0027;\n  cnt.classList.toggle(\u0027over\u0027, len \u003e 50);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "input",
                     "counter"
                 ]
    },
    {
        "id":  289,
        "category":  "HTML+CSS+JS",
        "title":  "文字数・単語カウンター（チャット入力）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "文字数・単語カウンター（チャット入力） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "txt.value.length / classList.toggle(\u0027over\u0027, len \u003e 50)",
        "tip":  "inputイベントを使うと貼り付けや削除にも即座に反応します。",
        "mission":  "チャット入力 で入力文字数をリアルタイム表示し、50文字を超えたら .over クラスで赤字警告してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003eチャット入力\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\n// 入力文字数を表示し、50文字超で.overを付与"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003eチャット入力\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\ntxt.addEventListener(\u0027input\u0027, () =\u003e {\n  const len = txt.value.length;\n  cnt.textContent = len + \u0027 / 50\u0027;\n  cnt.classList.toggle(\u0027over\u0027, len \u003e 50);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "input",
                     "counter"
                 ]
    },
    {
        "id":  290,
        "category":  "HTML+CSS+JS",
        "title":  "文字数・単語カウンター（要約練習）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "文字数・単語カウンター（要約練習） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "txt.value.length / classList.toggle(\u0027over\u0027, len \u003e 50)",
        "tip":  "inputイベントを使うと貼り付けや削除にも即座に反応します。",
        "mission":  "要約練習 で入力文字数をリアルタイム表示し、50文字を超えたら .over クラスで赤字警告してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003e要約練習\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\n// 入力文字数を表示し、50文字超で.overを付与"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"editor\"\u003e\n  \u003ch3\u003e要約練習\u003c/h3\u003e\n  \u003ctextarea id=\"txt\" rows=\"3\" placeholder=\"50文字以内で入力\"\u003e\u003c/textarea\u003e\n  \u003cdiv class=\"meta\"\u003e\u003cspan id=\"cnt\"\u003e0 / 50\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".editor { max-width: 340px; display: flex; flex-direction: column; gap: 6px; }\n.meta { text-align: right; font-size: 13px; color: #475569; }\n.over { color: #dc2626; font-weight: bold; }",
                     "js":  "const txt = document.getElementById(\u0027txt\u0027);\nconst cnt = document.getElementById(\u0027cnt\u0027);\ntxt.addEventListener(\u0027input\u0027, () =\u003e {\n  const len = txt.value.length;\n  cnt.textContent = len + \u0027 / 50\u0027;\n  cnt.classList.toggle(\u0027over\u0027, len \u003e 50);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "input",
                     "counter"
                 ]
    },
    {
        "id":  291,
        "category":  "HTML+CSS+JS",
        "title":  "画像・カードカルーセル（商品ギャラリー）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "画像・カードカルーセル（商品ギャラリー） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "(cur + 1) % slides.length",
        "tip":  "剰余演算子 % を使うと先頭と末尾をループできます。",
        "mission":  "商品ギャラリー スライダーで前へ・次へボタンによりスライド内容とページ番号を循環切り替えしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003e商品ギャラリー\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\n// 前へ・次へボタンでスライドを循環表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003e商品ギャラリー\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\nfunction render() { box.textContent = slides[cur]; idx.textContent = (cur + 1) + \u0027 / \u0027 + slides.length; }\ndocument.getElementById(\u0027next\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur + 1) % slides.length; render(); });\ndocument.getElementById(\u0027prev\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur - 1 + slides.length) % slides.length; render(); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "carousel",
                     "slider"
                 ]
    },
    {
        "id":  292,
        "category":  "HTML+CSS+JS",
        "title":  "画像・カードカルーセル（旅行写真）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "画像・カードカルーセル（旅行写真） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "(cur + 1) % slides.length",
        "tip":  "剰余演算子 % を使うと先頭と末尾をループできます。",
        "mission":  "旅行写真 スライダーで前へ・次へボタンによりスライド内容とページ番号を循環切り替えしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003e旅行写真\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\n// 前へ・次へボタンでスライドを循環表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003e旅行写真\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\nfunction render() { box.textContent = slides[cur]; idx.textContent = (cur + 1) + \u0027 / \u0027 + slides.length; }\ndocument.getElementById(\u0027next\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur + 1) % slides.length; render(); });\ndocument.getElementById(\u0027prev\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur - 1 + slides.length) % slides.length; render(); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "carousel",
                     "slider"
                 ]
    },
    {
        "id":  293,
        "category":  "HTML+CSS+JS",
        "title":  "画像・カードカルーセル（お客様の声）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "画像・カードカルーセル（お客様の声） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "(cur + 1) % slides.length",
        "tip":  "剰余演算子 % を使うと先頭と末尾をループできます。",
        "mission":  "お客様の声 スライダーで前へ・次へボタンによりスライド内容とページ番号を循環切り替えしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003eお客様の声\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\n// 前へ・次へボタンでスライドを循環表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003eお客様の声\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\nfunction render() { box.textContent = slides[cur]; idx.textContent = (cur + 1) + \u0027 / \u0027 + slides.length; }\ndocument.getElementById(\u0027next\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur + 1) % slides.length; render(); });\ndocument.getElementById(\u0027prev\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur - 1 + slides.length) % slides.length; render(); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "carousel",
                     "slider"
                 ]
    },
    {
        "id":  294,
        "category":  "HTML+CSS+JS",
        "title":  "画像・カードカルーセル（新着記事）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "画像・カードカルーセル（新着記事） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "(cur + 1) % slides.length",
        "tip":  "剰余演算子 % を使うと先頭と末尾をループできます。",
        "mission":  "新着記事 スライダーで前へ・次へボタンによりスライド内容とページ番号を循環切り替えしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003e新着記事\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\n// 前へ・次へボタンでスライドを循環表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003e新着記事\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\nfunction render() { box.textContent = slides[cur]; idx.textContent = (cur + 1) + \u0027 / \u0027 + slides.length; }\ndocument.getElementById(\u0027next\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur + 1) % slides.length; render(); });\ndocument.getElementById(\u0027prev\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur - 1 + slides.length) % slides.length; render(); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "carousel",
                     "slider"
                 ]
    },
    {
        "id":  295,
        "category":  "HTML+CSS+JS",
        "title":  "画像・カードカルーセル（チーム紹介）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "画像・カードカルーセル（チーム紹介） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "(cur + 1) % slides.length",
        "tip":  "剰余演算子 % を使うと先頭と末尾をループできます。",
        "mission":  "チーム紹介 スライダーで前へ・次へボタンによりスライド内容とページ番号を循環切り替えしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003eチーム紹介\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\n// 前へ・次へボタンでスライドを循環表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003eチーム紹介\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\nfunction render() { box.textContent = slides[cur]; idx.textContent = (cur + 1) + \u0027 / \u0027 + slides.length; }\ndocument.getElementById(\u0027next\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur + 1) % slides.length; render(); });\ndocument.getElementById(\u0027prev\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur - 1 + slides.length) % slides.length; render(); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "carousel",
                     "slider"
                 ]
    },
    {
        "id":  296,
        "category":  "HTML+CSS+JS",
        "title":  "画像・カードカルーセル（実績スライダー）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "画像・カードカルーセル（実績スライダー） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "(cur + 1) % slides.length",
        "tip":  "剰余演算子 % を使うと先頭と末尾をループできます。",
        "mission":  "実績スライダー スライダーで前へ・次へボタンによりスライド内容とページ番号を循環切り替えしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003e実績スライダー\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\n// 前へ・次へボタンでスライドを循環表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003e実績スライダー\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\nfunction render() { box.textContent = slides[cur]; idx.textContent = (cur + 1) + \u0027 / \u0027 + slides.length; }\ndocument.getElementById(\u0027next\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur + 1) % slides.length; render(); });\ndocument.getElementById(\u0027prev\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur - 1 + slides.length) % slides.length; render(); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "carousel",
                     "slider"
                 ]
    },
    {
        "id":  297,
        "category":  "HTML+CSS+JS",
        "title":  "画像・カードカルーセル（メニュー紹介）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "画像・カードカルーセル（メニュー紹介） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "(cur + 1) % slides.length",
        "tip":  "剰余演算子 % を使うと先頭と末尾をループできます。",
        "mission":  "メニュー紹介 スライダーで前へ・次へボタンによりスライド内容とページ番号を循環切り替えしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003eメニュー紹介\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\n// 前へ・次へボタンでスライドを循環表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003eメニュー紹介\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\nfunction render() { box.textContent = slides[cur]; idx.textContent = (cur + 1) + \u0027 / \u0027 + slides.length; }\ndocument.getElementById(\u0027next\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur + 1) % slides.length; render(); });\ndocument.getElementById(\u0027prev\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur - 1 + slides.length) % slides.length; render(); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "carousel",
                     "slider"
                 ]
    },
    {
        "id":  298,
        "category":  "HTML+CSS+JS",
        "title":  "画像・カードカルーセル（イベント風景）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "画像・カードカルーセル（イベント風景） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "(cur + 1) % slides.length",
        "tip":  "剰余演算子 % を使うと先頭と末尾をループできます。",
        "mission":  "イベント風景 スライダーで前へ・次へボタンによりスライド内容とページ番号を循環切り替えしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003eイベント風景\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\n// 前へ・次へボタンでスライドを循環表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003eイベント風景\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\nfunction render() { box.textContent = slides[cur]; idx.textContent = (cur + 1) + \u0027 / \u0027 + slides.length; }\ndocument.getElementById(\u0027next\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur + 1) % slides.length; render(); });\ndocument.getElementById(\u0027prev\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur - 1 + slides.length) % slides.length; render(); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "carousel",
                     "slider"
                 ]
    },
    {
        "id":  299,
        "category":  "HTML+CSS+JS",
        "title":  "画像・カードカルーセル（ポートフォリオ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "画像・カードカルーセル（ポートフォリオ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "(cur + 1) % slides.length",
        "tip":  "剰余演算子 % を使うと先頭と末尾をループできます。",
        "mission":  "ポートフォリオ スライダーで前へ・次へボタンによりスライド内容とページ番号を循環切り替えしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003eポートフォリオ\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\n// 前へ・次へボタンでスライドを循環表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003eポートフォリオ\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\nfunction render() { box.textContent = slides[cur]; idx.textContent = (cur + 1) + \u0027 / \u0027 + slides.length; }\ndocument.getElementById(\u0027next\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur + 1) % slides.length; render(); });\ndocument.getElementById(\u0027prev\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur - 1 + slides.length) % slides.length; render(); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "carousel",
                     "slider"
                 ]
    },
    {
        "id":  300,
        "category":  "HTML+CSS+JS",
        "title":  "画像・カードカルーセル（チュートリアル）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "画像・カードカルーセル（チュートリアル） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "(cur + 1) % slides.length",
        "tip":  "剰余演算子 % を使うと先頭と末尾をループできます。",
        "mission":  "チュートリアル スライダーで前へ・次へボタンによりスライド内容とページ番号を循環切り替えしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003eチュートリアル\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\n// 前へ・次へボタンでスライドを循環表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"slider\"\u003e\n  \u003ch3\u003eチュートリアル\u003c/h3\u003e\n  \u003cdiv id=\"slide\" class=\"slide-box\"\u003e1枚目\u003c/div\u003e\n  \u003cdiv class=\"nav\"\u003e\u003cbutton id=\"prev\"\u003e前へ\u003c/button\u003e\u003cspan id=\"idx\"\u003e1 / 3\u003c/span\u003e\u003cbutton id=\"next\"\u003e次へ\u003c/button\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".slider { max-width: 320px; text-align: center; }\n.slide-box { padding: 28px; background: #e0f2fe; border-radius: 8px; margin-bottom: 8px; font-weight: bold; }\n.nav { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const slides = [\u00271枚目\u0027, \u00272枚目\u0027, \u00273枚目\u0027]; let cur = 0;\nconst box = document.getElementById(\u0027slide\u0027);\nconst idx = document.getElementById(\u0027idx\u0027);\nfunction render() { box.textContent = slides[cur]; idx.textContent = (cur + 1) + \u0027 / \u0027 + slides.length; }\ndocument.getElementById(\u0027next\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur + 1) % slides.length; render(); });\ndocument.getElementById(\u0027prev\u0027).addEventListener(\u0027click\u0027, () =\u003e { cur = (cur - 1 + slides.length) % slides.length; render(); });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "carousel",
                     "slider"
                 ]
    },
    {
        "id":  301,
        "category":  "HTML+CSS+JS",
        "title":  "スター評価＆レビュー（映画レビュー）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "スター評価＆レビュー（映画レビュー） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(s.dataset.v) / classList.toggle(\u0027on\u0027, ...)",
        "tip":  "data-v 属性を数値化して比較します。",
        "mission":  "映画レビュー で星をクリックしたとき、その星以下を .on でハイライトし評価スコアを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003e映画レビュー\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\n// 星クリックで選択値以下の星に.onを付け評価を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003e映画レビュー\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\nstars.forEach(s =\u003e {\n  s.addEventListener(\u0027click\u0027, () =\u003e {\n    const val = Number(s.dataset.v);\n    stars.forEach(st =\u003e st.classList.toggle(\u0027on\u0027, Number(st.dataset.v) \u003c= val));\n    score.textContent = \u0027評価: \u0027 + val + \u0027 / 5\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "rating",
                     "review"
                 ]
    },
    {
        "id":  302,
        "category":  "HTML+CSS+JS",
        "title":  "スター評価＆レビュー（レストラン評価）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "スター評価＆レビュー（レストラン評価） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(s.dataset.v) / classList.toggle(\u0027on\u0027, ...)",
        "tip":  "data-v 属性を数値化して比較します。",
        "mission":  "レストラン評価 で星をクリックしたとき、その星以下を .on でハイライトし評価スコアを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003eレストラン評価\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\n// 星クリックで選択値以下の星に.onを付け評価を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003eレストラン評価\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\nstars.forEach(s =\u003e {\n  s.addEventListener(\u0027click\u0027, () =\u003e {\n    const val = Number(s.dataset.v);\n    stars.forEach(st =\u003e st.classList.toggle(\u0027on\u0027, Number(st.dataset.v) \u003c= val));\n    score.textContent = \u0027評価: \u0027 + val + \u0027 / 5\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "rating",
                     "review"
                 ]
    },
    {
        "id":  303,
        "category":  "HTML+CSS+JS",
        "title":  "スター評価＆レビュー（アプリ評価）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "スター評価＆レビュー（アプリ評価） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(s.dataset.v) / classList.toggle(\u0027on\u0027, ...)",
        "tip":  "data-v 属性を数値化して比較します。",
        "mission":  "アプリ評価 で星をクリックしたとき、その星以下を .on でハイライトし評価スコアを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003eアプリ評価\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\n// 星クリックで選択値以下の星に.onを付け評価を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003eアプリ評価\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\nstars.forEach(s =\u003e {\n  s.addEventListener(\u0027click\u0027, () =\u003e {\n    const val = Number(s.dataset.v);\n    stars.forEach(st =\u003e st.classList.toggle(\u0027on\u0027, Number(st.dataset.v) \u003c= val));\n    score.textContent = \u0027評価: \u0027 + val + \u0027 / 5\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "rating",
                     "review"
                 ]
    },
    {
        "id":  304,
        "category":  "HTML+CSS+JS",
        "title":  "スター評価＆レビュー（講座満足度）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "スター評価＆レビュー（講座満足度） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(s.dataset.v) / classList.toggle(\u0027on\u0027, ...)",
        "tip":  "data-v 属性を数値化して比較します。",
        "mission":  "講座満足度 で星をクリックしたとき、その星以下を .on でハイライトし評価スコアを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003e講座満足度\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\n// 星クリックで選択値以下の星に.onを付け評価を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003e講座満足度\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\nstars.forEach(s =\u003e {\n  s.addEventListener(\u0027click\u0027, () =\u003e {\n    const val = Number(s.dataset.v);\n    stars.forEach(st =\u003e st.classList.toggle(\u0027on\u0027, Number(st.dataset.v) \u003c= val));\n    score.textContent = \u0027評価: \u0027 + val + \u0027 / 5\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "rating",
                     "review"
                 ]
    },
    {
        "id":  305,
        "category":  "HTML+CSS+JS",
        "title":  "スター評価＆レビュー（ホテル評価）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "スター評価＆レビュー（ホテル評価） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(s.dataset.v) / classList.toggle(\u0027on\u0027, ...)",
        "tip":  "data-v 属性を数値化して比較します。",
        "mission":  "ホテル評価 で星をクリックしたとき、その星以下を .on でハイライトし評価スコアを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003eホテル評価\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\n// 星クリックで選択値以下の星に.onを付け評価を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003eホテル評価\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\nstars.forEach(s =\u003e {\n  s.addEventListener(\u0027click\u0027, () =\u003e {\n    const val = Number(s.dataset.v);\n    stars.forEach(st =\u003e st.classList.toggle(\u0027on\u0027, Number(st.dataset.v) \u003c= val));\n    score.textContent = \u0027評価: \u0027 + val + \u0027 / 5\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "rating",
                     "review"
                 ]
    },
    {
        "id":  306,
        "category":  "HTML+CSS+JS",
        "title":  "スター評価＆レビュー（書籍感想）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "スター評価＆レビュー（書籍感想） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(s.dataset.v) / classList.toggle(\u0027on\u0027, ...)",
        "tip":  "data-v 属性を数値化して比較します。",
        "mission":  "書籍感想 で星をクリックしたとき、その星以下を .on でハイライトし評価スコアを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003e書籍感想\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\n// 星クリックで選択値以下の星に.onを付け評価を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003e書籍感想\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\nstars.forEach(s =\u003e {\n  s.addEventListener(\u0027click\u0027, () =\u003e {\n    const val = Number(s.dataset.v);\n    stars.forEach(st =\u003e st.classList.toggle(\u0027on\u0027, Number(st.dataset.v) \u003c= val));\n    score.textContent = \u0027評価: \u0027 + val + \u0027 / 5\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "rating",
                     "review"
                 ]
    },
    {
        "id":  307,
        "category":  "HTML+CSS+JS",
        "title":  "スター評価＆レビュー（商品レビュー）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "スター評価＆レビュー（商品レビュー） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(s.dataset.v) / classList.toggle(\u0027on\u0027, ...)",
        "tip":  "data-v 属性を数値化して比較します。",
        "mission":  "商品レビュー で星をクリックしたとき、その星以下を .on でハイライトし評価スコアを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003e商品レビュー\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\n// 星クリックで選択値以下の星に.onを付け評価を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003e商品レビュー\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\nstars.forEach(s =\u003e {\n  s.addEventListener(\u0027click\u0027, () =\u003e {\n    const val = Number(s.dataset.v);\n    stars.forEach(st =\u003e st.classList.toggle(\u0027on\u0027, Number(st.dataset.v) \u003c= val));\n    score.textContent = \u0027評価: \u0027 + val + \u0027 / 5\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "rating",
                     "review"
                 ]
    },
    {
        "id":  308,
        "category":  "HTML+CSS+JS",
        "title":  "スター評価＆レビュー（サポート評価）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "スター評価＆レビュー（サポート評価） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(s.dataset.v) / classList.toggle(\u0027on\u0027, ...)",
        "tip":  "data-v 属性を数値化して比較します。",
        "mission":  "サポート評価 で星をクリックしたとき、その星以下を .on でハイライトし評価スコアを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003eサポート評価\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\n// 星クリックで選択値以下の星に.onを付け評価を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003eサポート評価\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\nstars.forEach(s =\u003e {\n  s.addEventListener(\u0027click\u0027, () =\u003e {\n    const val = Number(s.dataset.v);\n    stars.forEach(st =\u003e st.classList.toggle(\u0027on\u0027, Number(st.dataset.v) \u003c= val));\n    score.textContent = \u0027評価: \u0027 + val + \u0027 / 5\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "rating",
                     "review"
                 ]
    },
    {
        "id":  309,
        "category":  "HTML+CSS+JS",
        "title":  "スター評価＆レビュー（イベント感想）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "スター評価＆レビュー（イベント感想） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(s.dataset.v) / classList.toggle(\u0027on\u0027, ...)",
        "tip":  "data-v 属性を数値化して比較します。",
        "mission":  "イベント感想 で星をクリックしたとき、その星以下を .on でハイライトし評価スコアを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003eイベント感想\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\n// 星クリックで選択値以下の星に.onを付け評価を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003eイベント感想\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\nstars.forEach(s =\u003e {\n  s.addEventListener(\u0027click\u0027, () =\u003e {\n    const val = Number(s.dataset.v);\n    stars.forEach(st =\u003e st.classList.toggle(\u0027on\u0027, Number(st.dataset.v) \u003c= val));\n    score.textContent = \u0027評価: \u0027 + val + \u0027 / 5\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "rating",
                     "review"
                 ]
    },
    {
        "id":  310,
        "category":  "HTML+CSS+JS",
        "title":  "スター評価＆レビュー（ゲーム評価）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "スター評価＆レビュー（ゲーム評価） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(s.dataset.v) / classList.toggle(\u0027on\u0027, ...)",
        "tip":  "data-v 属性を数値化して比較します。",
        "mission":  "ゲーム評価 で星をクリックしたとき、その星以下を .on でハイライトし評価スコアを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003eゲーム評価\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\n// 星クリックで選択値以下の星に.onを付け評価を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"rate-box\"\u003e\n  \u003ch3\u003eゲーム評価\u003c/h3\u003e\n  \u003cdiv id=\"stars\" class=\"stars\"\u003e\u003cspan data-v=\"1\"\u003e★\u003c/span\u003e\u003cspan data-v=\"2\"\u003e★\u003c/span\u003e\u003cspan data-v=\"3\"\u003e★\u003c/span\u003e\u003cspan data-v=\"4\"\u003e★\u003c/span\u003e\u003cspan data-v=\"5\"\u003e★\u003c/span\u003e\u003c/div\u003e\n  \u003cp id=\"score\"\u003e評価: 0 / 5\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".stars { font-size: 26px; color: #cbd5e1; cursor: pointer; }\n.stars .on { color: #f59e0b; }",
                     "js":  "const stars = document.querySelectorAll(\u0027#stars span\u0027);\nconst score = document.getElementById(\u0027score\u0027);\nstars.forEach(s =\u003e {\n  s.addEventListener(\u0027click\u0027, () =\u003e {\n    const val = Number(s.dataset.v);\n    stars.forEach(st =\u003e st.classList.toggle(\u0027on\u0027, Number(st.dataset.v) \u003c= val));\n    score.textContent = \u0027評価: \u0027 + val + \u0027 / 5\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "rating",
                     "review"
                 ]
    },
    {
        "id":  311,
        "category":  "HTML+CSS+JS",
        "title":  "テーマ＆フォント設定（リーダー画面）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "テーマ＆フォント設定（リーダー画面） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "classList.toggle(\u0027dark\u0027) / classList.toggle(\u0027large\u0027)",
        "tip":  "複数の状態クラスを組み合わせることで設定UIが作れます。",
        "mission":  "リーダー画面 でダークモード(.dark)と文字サイズ拡大(.large)をボタンで独立して切り替えられるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003eリーダー画面\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\n// ダーク切替(.dark)と文字大(.large)をそれぞれトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003eリーダー画面\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\ndocument.getElementById(\u0027darkBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027dark\u0027));\ndocument.getElementById(\u0027bigBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027large\u0027));"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "theme",
                     "settings"
                 ]
    },
    {
        "id":  312,
        "category":  "HTML+CSS+JS",
        "title":  "テーマ＆フォント設定（エディタ設定）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "テーマ＆フォント設定（エディタ設定） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "classList.toggle(\u0027dark\u0027) / classList.toggle(\u0027large\u0027)",
        "tip":  "複数の状態クラスを組み合わせることで設定UIが作れます。",
        "mission":  "エディタ設定 でダークモード(.dark)と文字サイズ拡大(.large)をボタンで独立して切り替えられるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003eエディタ設定\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\n// ダーク切替(.dark)と文字大(.large)をそれぞれトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003eエディタ設定\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\ndocument.getElementById(\u0027darkBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027dark\u0027));\ndocument.getElementById(\u0027bigBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027large\u0027));"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "theme",
                     "settings"
                 ]
    },
    {
        "id":  313,
        "category":  "HTML+CSS+JS",
        "title":  "テーマ＆フォント設定（ダッシュボード）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "テーマ＆フォント設定（ダッシュボード） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "classList.toggle(\u0027dark\u0027) / classList.toggle(\u0027large\u0027)",
        "tip":  "複数の状態クラスを組み合わせることで設定UIが作れます。",
        "mission":  "ダッシュボード でダークモード(.dark)と文字サイズ拡大(.large)をボタンで独立して切り替えられるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003eダッシュボード\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\n// ダーク切替(.dark)と文字大(.large)をそれぞれトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003eダッシュボード\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\ndocument.getElementById(\u0027darkBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027dark\u0027));\ndocument.getElementById(\u0027bigBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027large\u0027));"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "theme",
                     "settings"
                 ]
    },
    {
        "id":  314,
        "category":  "HTML+CSS+JS",
        "title":  "テーマ＆フォント設定（ブログ閲覧）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "テーマ＆フォント設定（ブログ閲覧） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "classList.toggle(\u0027dark\u0027) / classList.toggle(\u0027large\u0027)",
        "tip":  "複数の状態クラスを組み合わせることで設定UIが作れます。",
        "mission":  "ブログ閲覧 でダークモード(.dark)と文字サイズ拡大(.large)をボタンで独立して切り替えられるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003eブログ閲覧\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\n// ダーク切替(.dark)と文字大(.large)をそれぞれトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003eブログ閲覧\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\ndocument.getElementById(\u0027darkBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027dark\u0027));\ndocument.getElementById(\u0027bigBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027large\u0027));"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "theme",
                     "settings"
                 ]
    },
    {
        "id":  315,
        "category":  "HTML+CSS+JS",
        "title":  "テーマ＆フォント設定（学習画面）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "テーマ＆フォント設定（学習画面） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "classList.toggle(\u0027dark\u0027) / classList.toggle(\u0027large\u0027)",
        "tip":  "複数の状態クラスを組み合わせることで設定UIが作れます。",
        "mission":  "学習画面 でダークモード(.dark)と文字サイズ拡大(.large)をボタンで独立して切り替えられるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003e学習画面\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\n// ダーク切替(.dark)と文字大(.large)をそれぞれトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003e学習画面\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\ndocument.getElementById(\u0027darkBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027dark\u0027));\ndocument.getElementById(\u0027bigBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027large\u0027));"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "theme",
                     "settings"
                 ]
    },
    {
        "id":  316,
        "category":  "HTML+CSS+JS",
        "title":  "テーマ＆フォント設定（チャットUI）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "テーマ＆フォント設定（チャットUI） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "classList.toggle(\u0027dark\u0027) / classList.toggle(\u0027large\u0027)",
        "tip":  "複数の状態クラスを組み合わせることで設定UIが作れます。",
        "mission":  "チャットUI でダークモード(.dark)と文字サイズ拡大(.large)をボタンで独立して切り替えられるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003eチャットUI\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\n// ダーク切替(.dark)と文字大(.large)をそれぞれトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003eチャットUI\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\ndocument.getElementById(\u0027darkBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027dark\u0027));\ndocument.getElementById(\u0027bigBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027large\u0027));"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "theme",
                     "settings"
                 ]
    },
    {
        "id":  317,
        "category":  "HTML+CSS+JS",
        "title":  "テーマ＆フォント設定（ドキュメント）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "テーマ＆フォント設定（ドキュメント） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "classList.toggle(\u0027dark\u0027) / classList.toggle(\u0027large\u0027)",
        "tip":  "複数の状態クラスを組み合わせることで設定UIが作れます。",
        "mission":  "ドキュメント でダークモード(.dark)と文字サイズ拡大(.large)をボタンで独立して切り替えられるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003eドキュメント\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\n// ダーク切替(.dark)と文字大(.large)をそれぞれトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003eドキュメント\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\ndocument.getElementById(\u0027darkBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027dark\u0027));\ndocument.getElementById(\u0027bigBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027large\u0027));"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "theme",
                     "settings"
                 ]
    },
    {
        "id":  318,
        "category":  "HTML+CSS+JS",
        "title":  "テーマ＆フォント設定（カレンダー）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "テーマ＆フォント設定（カレンダー） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "classList.toggle(\u0027dark\u0027) / classList.toggle(\u0027large\u0027)",
        "tip":  "複数の状態クラスを組み合わせることで設定UIが作れます。",
        "mission":  "カレンダー でダークモード(.dark)と文字サイズ拡大(.large)をボタンで独立して切り替えられるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003eカレンダー\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\n// ダーク切替(.dark)と文字大(.large)をそれぞれトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003eカレンダー\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\ndocument.getElementById(\u0027darkBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027dark\u0027));\ndocument.getElementById(\u0027bigBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027large\u0027));"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "theme",
                     "settings"
                 ]
    },
    {
        "id":  319,
        "category":  "HTML+CSS+JS",
        "title":  "テーマ＆フォント設定（ニュース閲覧）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "テーマ＆フォント設定（ニュース閲覧） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "classList.toggle(\u0027dark\u0027) / classList.toggle(\u0027large\u0027)",
        "tip":  "複数の状態クラスを組み合わせることで設定UIが作れます。",
        "mission":  "ニュース閲覧 でダークモード(.dark)と文字サイズ拡大(.large)をボタンで独立して切り替えられるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003eニュース閲覧\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\n// ダーク切替(.dark)と文字大(.large)をそれぞれトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003eニュース閲覧\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\ndocument.getElementById(\u0027darkBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027dark\u0027));\ndocument.getElementById(\u0027bigBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027large\u0027));"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "theme",
                     "settings"
                 ]
    },
    {
        "id":  320,
        "category":  "HTML+CSS+JS",
        "title":  "テーマ＆フォント設定（プロフィール）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "テーマ＆フォント設定（プロフィール） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "classList.toggle(\u0027dark\u0027) / classList.toggle(\u0027large\u0027)",
        "tip":  "複数の状態クラスを組み合わせることで設定UIが作れます。",
        "mission":  "プロフィール でダークモード(.dark)と文字サイズ拡大(.large)をボタンで独立して切り替えられるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003eプロフィール\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\n// ダーク切替(.dark)と文字大(.large)をそれぞれトグル"
                 },
        "goal":  {
                     "html":  "\u003cdiv id=\"panel\" class=\"panel\"\u003e\n  \u003ch3\u003eプロフィール\u003c/h3\u003e\n  \u003cp\u003eプレビューテキスト\u003c/p\u003e\n  \u003cbutton id=\"darkBtn\"\u003eダーク切替\u003c/button\u003e\n  \u003cbutton id=\"bigBtn\"\u003e文字大\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".panel { padding: 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.panel.dark { background: #0f172a; color: #f8fafc; }\n.panel.large { font-size: 20px; }",
                     "js":  "const panel = document.getElementById(\u0027panel\u0027);\ndocument.getElementById(\u0027darkBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027dark\u0027));\ndocument.getElementById(\u0027bigBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e panel.classList.toggle(\u0027large\u0027));"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "theme",
                     "settings"
                 ]
    },
    {
        "id":  321,
        "category":  "HTML+CSS+JS",
        "title":  "クイズ＆スコア判定（HTML基礎）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "クイズ＆スコア判定（HTML基礎） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "b.dataset.ok === \u0027true\u0027 / classList.add(...)",
        "tip":  "dataset の値は文字列として取得される点に注意しましょう。",
        "mission":  "HTML基礎 クイズで選択肢をクリックしたときに正誤判定し、背景色クラスと結果メッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003eHTML基礎\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\n// 選択肢クリックで正誤判定しクラスと結果文を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003eHTML基礎\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\nopts.forEach(b =\u003e {\n  b.addEventListener(\u0027click\u0027, () =\u003e {\n    const ok = b.dataset.ok === \u0027true\u0027;\n    b.classList.add(ok ? \u0027correct\u0027 : \u0027wrong\u0027);\n    res.textContent = ok ? \u0027正解！\u0027 : \u0027不正解\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "quiz",
                     "score"
                 ]
    },
    {
        "id":  322,
        "category":  "HTML+CSS+JS",
        "title":  "クイズ＆スコア判定（CSS知識）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "クイズ＆スコア判定（CSS知識） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "b.dataset.ok === \u0027true\u0027 / classList.add(...)",
        "tip":  "dataset の値は文字列として取得される点に注意しましょう。",
        "mission":  "CSS知識 クイズで選択肢をクリックしたときに正誤判定し、背景色クラスと結果メッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003eCSS知識\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\n// 選択肢クリックで正誤判定しクラスと結果文を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003eCSS知識\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\nopts.forEach(b =\u003e {\n  b.addEventListener(\u0027click\u0027, () =\u003e {\n    const ok = b.dataset.ok === \u0027true\u0027;\n    b.classList.add(ok ? \u0027correct\u0027 : \u0027wrong\u0027);\n    res.textContent = ok ? \u0027正解！\u0027 : \u0027不正解\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "quiz",
                     "score"
                 ]
    },
    {
        "id":  323,
        "category":  "HTML+CSS+JS",
        "title":  "クイズ＆スコア判定（JS文法）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "クイズ＆スコア判定（JS文法） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "b.dataset.ok === \u0027true\u0027 / classList.add(...)",
        "tip":  "dataset の値は文字列として取得される点に注意しましょう。",
        "mission":  "JS文法 クイズで選択肢をクリックしたときに正誤判定し、背景色クラスと結果メッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003eJS文法\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\n// 選択肢クリックで正誤判定しクラスと結果文を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003eJS文法\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\nopts.forEach(b =\u003e {\n  b.addEventListener(\u0027click\u0027, () =\u003e {\n    const ok = b.dataset.ok === \u0027true\u0027;\n    b.classList.add(ok ? \u0027correct\u0027 : \u0027wrong\u0027);\n    res.textContent = ok ? \u0027正解！\u0027 : \u0027不正解\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "quiz",
                     "score"
                 ]
    },
    {
        "id":  324,
        "category":  "HTML+CSS+JS",
        "title":  "クイズ＆スコア判定（英単語）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "クイズ＆スコア判定（英単語） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "b.dataset.ok === \u0027true\u0027 / classList.add(...)",
        "tip":  "dataset の値は文字列として取得される点に注意しましょう。",
        "mission":  "英単語 クイズで選択肢をクリックしたときに正誤判定し、背景色クラスと結果メッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003e英単語\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\n// 選択肢クリックで正誤判定しクラスと結果文を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003e英単語\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\nopts.forEach(b =\u003e {\n  b.addEventListener(\u0027click\u0027, () =\u003e {\n    const ok = b.dataset.ok === \u0027true\u0027;\n    b.classList.add(ok ? \u0027correct\u0027 : \u0027wrong\u0027);\n    res.textContent = ok ? \u0027正解！\u0027 : \u0027不正解\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "quiz",
                     "score"
                 ]
    },
    {
        "id":  325,
        "category":  "HTML+CSS+JS",
        "title":  "クイズ＆スコア判定（歴史クイズ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "クイズ＆スコア判定（歴史クイズ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "b.dataset.ok === \u0027true\u0027 / classList.add(...)",
        "tip":  "dataset の値は文字列として取得される点に注意しましょう。",
        "mission":  "歴史クイズ クイズで選択肢をクリックしたときに正誤判定し、背景色クラスと結果メッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003e歴史クイズ\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\n// 選択肢クリックで正誤判定しクラスと結果文を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003e歴史クイズ\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\nopts.forEach(b =\u003e {\n  b.addEventListener(\u0027click\u0027, () =\u003e {\n    const ok = b.dataset.ok === \u0027true\u0027;\n    b.classList.add(ok ? \u0027correct\u0027 : \u0027wrong\u0027);\n    res.textContent = ok ? \u0027正解！\u0027 : \u0027不正解\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "quiz",
                     "score"
                 ]
    },
    {
        "id":  326,
        "category":  "HTML+CSS+JS",
        "title":  "クイズ＆スコア判定（地理クイズ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "クイズ＆スコア判定（地理クイズ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "b.dataset.ok === \u0027true\u0027 / classList.add(...)",
        "tip":  "dataset の値は文字列として取得される点に注意しましょう。",
        "mission":  "地理クイズ クイズで選択肢をクリックしたときに正誤判定し、背景色クラスと結果メッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003e地理クイズ\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\n// 選択肢クリックで正誤判定しクラスと結果文を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003e地理クイズ\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\nopts.forEach(b =\u003e {\n  b.addEventListener(\u0027click\u0027, () =\u003e {\n    const ok = b.dataset.ok === \u0027true\u0027;\n    b.classList.add(ok ? \u0027correct\u0027 : \u0027wrong\u0027);\n    res.textContent = ok ? \u0027正解！\u0027 : \u0027不正解\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "quiz",
                     "score"
                 ]
    },
    {
        "id":  327,
        "category":  "HTML+CSS+JS",
        "title":  "クイズ＆スコア判定（IT用語）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "クイズ＆スコア判定（IT用語） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "b.dataset.ok === \u0027true\u0027 / classList.add(...)",
        "tip":  "dataset の値は文字列として取得される点に注意しましょう。",
        "mission":  "IT用語 クイズで選択肢をクリックしたときに正誤判定し、背景色クラスと結果メッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003eIT用語\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\n// 選択肢クリックで正誤判定しクラスと結果文を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003eIT用語\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\nopts.forEach(b =\u003e {\n  b.addEventListener(\u0027click\u0027, () =\u003e {\n    const ok = b.dataset.ok === \u0027true\u0027;\n    b.classList.add(ok ? \u0027correct\u0027 : \u0027wrong\u0027);\n    res.textContent = ok ? \u0027正解！\u0027 : \u0027不正解\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "quiz",
                     "score"
                 ]
    },
    {
        "id":  328,
        "category":  "HTML+CSS+JS",
        "title":  "クイズ＆スコア判定（マナー検定）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "クイズ＆スコア判定（マナー検定） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "b.dataset.ok === \u0027true\u0027 / classList.add(...)",
        "tip":  "dataset の値は文字列として取得される点に注意しましょう。",
        "mission":  "マナー検定 クイズで選択肢をクリックしたときに正誤判定し、背景色クラスと結果メッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003eマナー検定\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\n// 選択肢クリックで正誤判定しクラスと結果文を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003eマナー検定\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\nopts.forEach(b =\u003e {\n  b.addEventListener(\u0027click\u0027, () =\u003e {\n    const ok = b.dataset.ok === \u0027true\u0027;\n    b.classList.add(ok ? \u0027correct\u0027 : \u0027wrong\u0027);\n    res.textContent = ok ? \u0027正解！\u0027 : \u0027不正解\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "quiz",
                     "score"
                 ]
    },
    {
        "id":  329,
        "category":  "HTML+CSS+JS",
        "title":  "クイズ＆スコア判定（計算ドリル）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "クイズ＆スコア判定（計算ドリル） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "b.dataset.ok === \u0027true\u0027 / classList.add(...)",
        "tip":  "dataset の値は文字列として取得される点に注意しましょう。",
        "mission":  "計算ドリル クイズで選択肢をクリックしたときに正誤判定し、背景色クラスと結果メッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003e計算ドリル\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\n// 選択肢クリックで正誤判定しクラスと結果文を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003e計算ドリル\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\nopts.forEach(b =\u003e {\n  b.addEventListener(\u0027click\u0027, () =\u003e {\n    const ok = b.dataset.ok === \u0027true\u0027;\n    b.classList.add(ok ? \u0027correct\u0027 : \u0027wrong\u0027);\n    res.textContent = ok ? \u0027正解！\u0027 : \u0027不正解\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "quiz",
                     "score"
                 ]
    },
    {
        "id":  330,
        "category":  "HTML+CSS+JS",
        "title":  "クイズ＆スコア判定（雑学クイズ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "クイズ＆スコア判定（雑学クイズ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "b.dataset.ok === \u0027true\u0027 / classList.add(...)",
        "tip":  "dataset の値は文字列として取得される点に注意しましょう。",
        "mission":  "雑学クイズ クイズで選択肢をクリックしたときに正誤判定し、背景色クラスと結果メッセージを表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003e雑学クイズ\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\n// 選択肢クリックで正誤判定しクラスと結果文を更新"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"quiz\"\u003e\n  \u003ch3\u003e雑学クイズ\u003c/h3\u003e\n  \u003cp\u003eHTMLの段落タグは？\u003c/p\u003e\n  \u003cdiv class=\"opts\"\u003e\u003cbutton class=\"opt\" data-ok=\"false\"\u003e\u0026lt;div\u0026gt;\u003c/button\u003e\u003cbutton class=\"opt\" data-ok=\"true\"\u003e\u0026lt;p\u0026gt;\u003c/button\u003e\u003c/div\u003e\n  \u003cp id=\"res\"\u003e\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".opts { display: flex; gap: 8px; margin: 8px 0; }\n.opt { padding: 6px 12px; cursor: pointer; }\n.correct { background: #bbf7d0; }\n.wrong { background: #fecaca; }",
                     "js":  "const opts = document.querySelectorAll(\u0027.opt\u0027);\nconst res = document.getElementById(\u0027res\u0027);\nopts.forEach(b =\u003e {\n  b.addEventListener(\u0027click\u0027, () =\u003e {\n    const ok = b.dataset.ok === \u0027true\u0027;\n    b.classList.add(ok ? \u0027correct\u0027 : \u0027wrong\u0027);\n    res.textContent = ok ? \u0027正解！\u0027 : \u0027不正解\u0027;\n  });\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "quiz",
                     "score"
                 ]
    },
    {
        "id":  331,
        "category":  "HTML+CSS+JS",
        "title":  "通知トースト管理（保存通知）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通知トースト管理（保存通知） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setTimeout(() =\u003e ..., 2000)",
        "tip":  "一定時間後に1回だけ実行するには setTimeout を使います。",
        "mission":  "保存通知 トーストを表示し、2秒後に自動で非表示(.hidden)になるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003e保存通知 を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003e保存通知: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\n// ボタンで表示し、2秒後に自動で.hiddenに戻す"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003e保存通知 を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003e保存通知: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  toast.classList.remove(\u0027hidden\u0027);\n  setTimeout(() =\u003e toast.classList.add(\u0027hidden\u0027), 2000);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "toast",
                     "notification"
                 ]
    },
    {
        "id":  332,
        "category":  "HTML+CSS+JS",
        "title":  "通知トースト管理（エラー通知）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通知トースト管理（エラー通知） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setTimeout(() =\u003e ..., 2000)",
        "tip":  "一定時間後に1回だけ実行するには setTimeout を使います。",
        "mission":  "エラー通知 トーストを表示し、2秒後に自動で非表示(.hidden)になるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003eエラー通知 を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003eエラー通知: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\n// ボタンで表示し、2秒後に自動で.hiddenに戻す"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003eエラー通知 を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003eエラー通知: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  toast.classList.remove(\u0027hidden\u0027);\n  setTimeout(() =\u003e toast.classList.add(\u0027hidden\u0027), 2000);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "toast",
                     "notification"
                 ]
    },
    {
        "id":  333,
        "category":  "HTML+CSS+JS",
        "title":  "通知トースト管理（受信アラート）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通知トースト管理（受信アラート） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setTimeout(() =\u003e ..., 2000)",
        "tip":  "一定時間後に1回だけ実行するには setTimeout を使います。",
        "mission":  "受信アラート トーストを表示し、2秒後に自動で非表示(.hidden)になるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003e受信アラート を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003e受信アラート: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\n// ボタンで表示し、2秒後に自動で.hiddenに戻す"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003e受信アラート を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003e受信アラート: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  toast.classList.remove(\u0027hidden\u0027);\n  setTimeout(() =\u003e toast.classList.add(\u0027hidden\u0027), 2000);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "toast",
                     "notification"
                 ]
    },
    {
        "id":  334,
        "category":  "HTML+CSS+JS",
        "title":  "通知トースト管理（アップロード）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通知トースト管理（アップロード） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setTimeout(() =\u003e ..., 2000)",
        "tip":  "一定時間後に1回だけ実行するには setTimeout を使います。",
        "mission":  "アップロード トーストを表示し、2秒後に自動で非表示(.hidden)になるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003eアップロード を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003eアップロード: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\n// ボタンで表示し、2秒後に自動で.hiddenに戻す"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003eアップロード を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003eアップロード: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  toast.classList.remove(\u0027hidden\u0027);\n  setTimeout(() =\u003e toast.classList.add(\u0027hidden\u0027), 2000);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "toast",
                     "notification"
                 ]
    },
    {
        "id":  335,
        "category":  "HTML+CSS+JS",
        "title":  "通知トースト管理（接続状態）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通知トースト管理（接続状態） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setTimeout(() =\u003e ..., 2000)",
        "tip":  "一定時間後に1回だけ実行するには setTimeout を使います。",
        "mission":  "接続状態 トーストを表示し、2秒後に自動で非表示(.hidden)になるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003e接続状態 を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003e接続状態: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\n// ボタンで表示し、2秒後に自動で.hiddenに戻す"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003e接続状態 を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003e接続状態: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  toast.classList.remove(\u0027hidden\u0027);\n  setTimeout(() =\u003e toast.classList.add(\u0027hidden\u0027), 2000);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "toast",
                     "notification"
                 ]
    },
    {
        "id":  336,
        "category":  "HTML+CSS+JS",
        "title":  "通知トースト管理（更新案内）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通知トースト管理（更新案内） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setTimeout(() =\u003e ..., 2000)",
        "tip":  "一定時間後に1回だけ実行するには setTimeout を使います。",
        "mission":  "更新案内 トーストを表示し、2秒後に自動で非表示(.hidden)になるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003e更新案内 を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003e更新案内: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\n// ボタンで表示し、2秒後に自動で.hiddenに戻す"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003e更新案内 を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003e更新案内: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  toast.classList.remove(\u0027hidden\u0027);\n  setTimeout(() =\u003e toast.classList.add(\u0027hidden\u0027), 2000);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "toast",
                     "notification"
                 ]
    },
    {
        "id":  337,
        "category":  "HTML+CSS+JS",
        "title":  "通知トースト管理（リマインダー）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通知トースト管理（リマインダー） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setTimeout(() =\u003e ..., 2000)",
        "tip":  "一定時間後に1回だけ実行するには setTimeout を使います。",
        "mission":  "リマインダー トーストを表示し、2秒後に自動で非表示(.hidden)になるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003eリマインダー を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003eリマインダー: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\n// ボタンで表示し、2秒後に自動で.hiddenに戻す"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003eリマインダー を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003eリマインダー: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  toast.classList.remove(\u0027hidden\u0027);\n  setTimeout(() =\u003e toast.classList.add(\u0027hidden\u0027), 2000);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "toast",
                     "notification"
                 ]
    },
    {
        "id":  338,
        "category":  "HTML+CSS+JS",
        "title":  "通知トースト管理（完了メッセージ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通知トースト管理（完了メッセージ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setTimeout(() =\u003e ..., 2000)",
        "tip":  "一定時間後に1回だけ実行するには setTimeout を使います。",
        "mission":  "完了メッセージ トーストを表示し、2秒後に自動で非表示(.hidden)になるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003e完了メッセージ を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003e完了メッセージ: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\n// ボタンで表示し、2秒後に自動で.hiddenに戻す"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003e完了メッセージ を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003e完了メッセージ: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  toast.classList.remove(\u0027hidden\u0027);\n  setTimeout(() =\u003e toast.classList.add(\u0027hidden\u0027), 2000);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "toast",
                     "notification"
                 ]
    },
    {
        "id":  339,
        "category":  "HTML+CSS+JS",
        "title":  "通知トースト管理（警告表示）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通知トースト管理（警告表示） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setTimeout(() =\u003e ..., 2000)",
        "tip":  "一定時間後に1回だけ実行するには setTimeout を使います。",
        "mission":  "警告表示 トーストを表示し、2秒後に自動で非表示(.hidden)になるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003e警告表示 を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003e警告表示: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\n// ボタンで表示し、2秒後に自動で.hiddenに戻す"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003e警告表示 を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003e警告表示: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  toast.classList.remove(\u0027hidden\u0027);\n  setTimeout(() =\u003e toast.classList.add(\u0027hidden\u0027), 2000);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "toast",
                     "notification"
                 ]
    },
    {
        "id":  340,
        "category":  "HTML+CSS+JS",
        "title":  "通知トースト管理（システム通知）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通知トースト管理（システム通知） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "setTimeout(() =\u003e ..., 2000)",
        "tip":  "一定時間後に1回だけ実行するには setTimeout を使います。",
        "mission":  "システム通知 トーストを表示し、2秒後に自動で非表示(.hidden)になるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003eシステム通知 を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003eシステム通知: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\n// ボタンで表示し、2秒後に自動で.hiddenに戻す"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"wrap\"\u003e\n  \u003cbutton id=\"notifyBtn\"\u003eシステム通知 を表示\u003c/button\u003e\n  \u003cdiv id=\"toast\" class=\"toast hidden\"\u003eシステム通知: 処理が完了しました\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".toast { margin-top: 10px; padding: 10px 14px; background: #1e293b; color: #fff; border-radius: 6px; }\n.toast.hidden { display: none; }",
                     "js":  "const btn = document.getElementById(\u0027notifyBtn\u0027);\nconst toast = document.getElementById(\u0027toast\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  toast.classList.remove(\u0027hidden\u0027);\n  setTimeout(() =\u003e toast.classList.add(\u0027hidden\u0027), 2000);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "toast",
                     "notification"
                 ]
    },
    {
        "id":  341,
        "category":  "HTML+CSS+JS",
        "title":  "ソート＆並び替えリスト（スコア順）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ソート＆並び替えリスト（スコア順） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Array.from(ul.children).sort(...)",
        "tip":  "既存のDOM要素を appendChild すると移動して並び替わります。",
        "mission":  "スコア順 リストの項目をボタンクリックで数値の降順に並び替えて再配置してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003eスコア順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\n// クリックでliを数値の降順に並び替えて再描画"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003eスコア順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const items = Array.from(ul.children);\n  items.sort((a, b) =\u003e Number(b.textContent) - Number(a.textContent));\n  items.forEach(li =\u003e ul.appendChild(li));\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "sort",
                     "array"
                 ]
    },
    {
        "id":  342,
        "category":  "HTML+CSS+JS",
        "title":  "ソート＆並び替えリスト（価格順）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ソート＆並び替えリスト（価格順） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Array.from(ul.children).sort(...)",
        "tip":  "既存のDOM要素を appendChild すると移動して並び替わります。",
        "mission":  "価格順 リストの項目をボタンクリックで数値の降順に並び替えて再配置してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003e価格順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\n// クリックでliを数値の降順に並び替えて再描画"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003e価格順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const items = Array.from(ul.children);\n  items.sort((a, b) =\u003e Number(b.textContent) - Number(a.textContent));\n  items.forEach(li =\u003e ul.appendChild(li));\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "sort",
                     "array"
                 ]
    },
    {
        "id":  343,
        "category":  "HTML+CSS+JS",
        "title":  "ソート＆並び替えリスト（名前順）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ソート＆並び替えリスト（名前順） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Array.from(ul.children).sort(...)",
        "tip":  "既存のDOM要素を appendChild すると移動して並び替わります。",
        "mission":  "名前順 リストの項目をボタンクリックで数値の降順に並び替えて再配置してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003e名前順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\n// クリックでliを数値の降順に並び替えて再描画"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003e名前順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const items = Array.from(ul.children);\n  items.sort((a, b) =\u003e Number(b.textContent) - Number(a.textContent));\n  items.forEach(li =\u003e ul.appendChild(li));\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "sort",
                     "array"
                 ]
    },
    {
        "id":  344,
        "category":  "HTML+CSS+JS",
        "title":  "ソート＆並び替えリスト（日付順）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ソート＆並び替えリスト（日付順） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Array.from(ul.children).sort(...)",
        "tip":  "既存のDOM要素を appendChild すると移動して並び替わります。",
        "mission":  "日付順 リストの項目をボタンクリックで数値の降順に並び替えて再配置してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003e日付順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\n// クリックでliを数値の降順に並び替えて再描画"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003e日付順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const items = Array.from(ul.children);\n  items.sort((a, b) =\u003e Number(b.textContent) - Number(a.textContent));\n  items.forEach(li =\u003e ul.appendChild(li));\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "sort",
                     "array"
                 ]
    },
    {
        "id":  345,
        "category":  "HTML+CSS+JS",
        "title":  "ソート＆並び替えリスト（人気順）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ソート＆並び替えリスト（人気順） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Array.from(ul.children).sort(...)",
        "tip":  "既存のDOM要素を appendChild すると移動して並び替わります。",
        "mission":  "人気順 リストの項目をボタンクリックで数値の降順に並び替えて再配置してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003e人気順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\n// クリックでliを数値の降順に並び替えて再描画"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003e人気順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const items = Array.from(ul.children);\n  items.sort((a, b) =\u003e Number(b.textContent) - Number(a.textContent));\n  items.forEach(li =\u003e ul.appendChild(li));\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "sort",
                     "array"
                 ]
    },
    {
        "id":  346,
        "category":  "HTML+CSS+JS",
        "title":  "ソート＆並び替えリスト（優先度順）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ソート＆並び替えリスト（優先度順） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Array.from(ul.children).sort(...)",
        "tip":  "既存のDOM要素を appendChild すると移動して並び替わります。",
        "mission":  "優先度順 リストの項目をボタンクリックで数値の降順に並び替えて再配置してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003e優先度順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\n// クリックでliを数値の降順に並び替えて再描画"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003e優先度順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const items = Array.from(ul.children);\n  items.sort((a, b) =\u003e Number(b.textContent) - Number(a.textContent));\n  items.forEach(li =\u003e ul.appendChild(li));\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "sort",
                     "array"
                 ]
    },
    {
        "id":  347,
        "category":  "HTML+CSS+JS",
        "title":  "ソート＆並び替えリスト（在庫数順）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ソート＆並び替えリスト（在庫数順） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Array.from(ul.children).sort(...)",
        "tip":  "既存のDOM要素を appendChild すると移動して並び替わります。",
        "mission":  "在庫数順 リストの項目をボタンクリックで数値の降順に並び替えて再配置してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003e在庫数順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\n// クリックでliを数値の降順に並び替えて再描画"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003e在庫数順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const items = Array.from(ul.children);\n  items.sort((a, b) =\u003e Number(b.textContent) - Number(a.textContent));\n  items.forEach(li =\u003e ul.appendChild(li));\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "sort",
                     "array"
                 ]
    },
    {
        "id":  348,
        "category":  "HTML+CSS+JS",
        "title":  "ソート＆並び替えリスト（評価順）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ソート＆並び替えリスト（評価順） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Array.from(ul.children).sort(...)",
        "tip":  "既存のDOM要素を appendChild すると移動して並び替わります。",
        "mission":  "評価順 リストの項目をボタンクリックで数値の降順に並び替えて再配置してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003e評価順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\n// クリックでliを数値の降順に並び替えて再描画"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003e評価順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const items = Array.from(ul.children);\n  items.sort((a, b) =\u003e Number(b.textContent) - Number(a.textContent));\n  items.forEach(li =\u003e ul.appendChild(li));\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "sort",
                     "array"
                 ]
    },
    {
        "id":  349,
        "category":  "HTML+CSS+JS",
        "title":  "ソート＆並び替えリスト（距離順）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ソート＆並び替えリスト（距離順） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Array.from(ul.children).sort(...)",
        "tip":  "既存のDOM要素を appendChild すると移動して並び替わります。",
        "mission":  "距離順 リストの項目をボタンクリックで数値の降順に並び替えて再配置してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003e距離順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\n// クリックでliを数値の降順に並び替えて再描画"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003e距離順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const items = Array.from(ul.children);\n  items.sort((a, b) =\u003e Number(b.textContent) - Number(a.textContent));\n  items.forEach(li =\u003e ul.appendChild(li));\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "sort",
                     "array"
                 ]
    },
    {
        "id":  350,
        "category":  "HTML+CSS+JS",
        "title":  "ソート＆並び替えリスト（再生回数順）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "ソート＆並び替えリスト（再生回数順） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Array.from(ul.children).sort(...)",
        "tip":  "既存のDOM要素を appendChild すると移動して並び替わります。",
        "mission":  "再生回数順 リストの項目をボタンクリックで数値の降順に並び替えて再配置してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003e再生回数順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\n// クリックでliを数値の降順に並び替えて再描画"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"sort-box\"\u003e\n  \u003cheader class=\"head\"\u003e\u003ch3\u003e再生回数順\u003c/h3\u003e\u003cbutton id=\"sortBtn\"\u003e降順ソート\u003c/button\u003e\u003c/header\u003e\n  \u003cul id=\"numList\"\u003e\u003cli\u003e30\u003c/li\u003e\u003cli\u003e10\u003c/li\u003e\u003cli\u003e50\u003c/li\u003e\u003cli\u003e20\u003c/li\u003e\u003c/ul\u003e\n\u003c/div\u003e",
                     "css":  ".sort-box { max-width: 280px; padding: 12px; border: 1px solid #cbd5e1; }\n.head { display: flex; justify-content: space-between; align-items: center; }",
                     "js":  "const btn = document.getElementById(\u0027sortBtn\u0027);\nconst ul = document.getElementById(\u0027numList\u0027);\nbtn.addEventListener(\u0027click\u0027, () =\u003e {\n  const items = Array.from(ul.children);\n  items.sort((a, b) =\u003e Number(b.textContent) - Number(a.textContent));\n  items.forEach(li =\u003e ul.appendChild(li));\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "sort",
                     "array"
                 ]
    },
    {
        "id":  351,
        "category":  "HTML+CSS+JS",
        "title":  "進捗バー＆ステップ管理（注文手続き）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "進捗バー＆ステップ管理（注文手続き） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Math.min(100, p + 25) / bar.style.width",
        "tip":  "Math.min を使うと100%を超えないよう簡単に制限できます。",
        "mission":  "注文手続き の進捗バーをボタンクリックで25%ずつ進め、最大100%で止まるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003e注文手続き\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\n// ボタンで25%ずつ増加（最大100%）"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003e注文手続き\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\ndocument.getElementById(\u0027stepBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  p = Math.min(100, p + 25);\n  bar.style.width = p + \u0027%\u0027;\n  pct.textContent = p + \u0027%\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "progress",
                     "steps"
                 ]
    },
    {
        "id":  352,
        "category":  "HTML+CSS+JS",
        "title":  "進捗バー＆ステップ管理（オンボーディング）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "進捗バー＆ステップ管理（オンボーディング） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Math.min(100, p + 25) / bar.style.width",
        "tip":  "Math.min を使うと100%を超えないよう簡単に制限できます。",
        "mission":  "オンボーディング の進捗バーをボタンクリックで25%ずつ進め、最大100%で止まるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003eオンボーディング\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\n// ボタンで25%ずつ増加（最大100%）"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003eオンボーディング\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\ndocument.getElementById(\u0027stepBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  p = Math.min(100, p + 25);\n  bar.style.width = p + \u0027%\u0027;\n  pct.textContent = p + \u0027%\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "progress",
                     "steps"
                 ]
    },
    {
        "id":  353,
        "category":  "HTML+CSS+JS",
        "title":  "進捗バー＆ステップ管理（ファイル送信）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "進捗バー＆ステップ管理（ファイル送信） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Math.min(100, p + 25) / bar.style.width",
        "tip":  "Math.min を使うと100%を超えないよう簡単に制限できます。",
        "mission":  "ファイル送信 の進捗バーをボタンクリックで25%ずつ進め、最大100%で止まるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003eファイル送信\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\n// ボタンで25%ずつ増加（最大100%）"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003eファイル送信\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\ndocument.getElementById(\u0027stepBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  p = Math.min(100, p + 25);\n  bar.style.width = p + \u0027%\u0027;\n  pct.textContent = p + \u0027%\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "progress",
                     "steps"
                 ]
    },
    {
        "id":  354,
        "category":  "HTML+CSS+JS",
        "title":  "進捗バー＆ステップ管理（学習進捗）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "進捗バー＆ステップ管理（学習進捗） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Math.min(100, p + 25) / bar.style.width",
        "tip":  "Math.min を使うと100%を超えないよう簡単に制限できます。",
        "mission":  "学習進捗 の進捗バーをボタンクリックで25%ずつ進め、最大100%で止まるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003e学習進捗\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\n// ボタンで25%ずつ増加（最大100%）"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003e学習進捗\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\ndocument.getElementById(\u0027stepBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  p = Math.min(100, p + 25);\n  bar.style.width = p + \u0027%\u0027;\n  pct.textContent = p + \u0027%\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "progress",
                     "steps"
                 ]
    },
    {
        "id":  355,
        "category":  "HTML+CSS+JS",
        "title":  "進捗バー＆ステップ管理（アンケート）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "進捗バー＆ステップ管理（アンケート） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Math.min(100, p + 25) / bar.style.width",
        "tip":  "Math.min を使うと100%を超えないよう簡単に制限できます。",
        "mission":  "アンケート の進捗バーをボタンクリックで25%ずつ進め、最大100%で止まるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003eアンケート\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\n// ボタンで25%ずつ増加（最大100%）"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003eアンケート\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\ndocument.getElementById(\u0027stepBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  p = Math.min(100, p + 25);\n  bar.style.width = p + \u0027%\u0027;\n  pct.textContent = p + \u0027%\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "progress",
                     "steps"
                 ]
    },
    {
        "id":  356,
        "category":  "HTML+CSS+JS",
        "title":  "進捗バー＆ステップ管理（セットアップ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "進捗バー＆ステップ管理（セットアップ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Math.min(100, p + 25) / bar.style.width",
        "tip":  "Math.min を使うと100%を超えないよう簡単に制限できます。",
        "mission":  "セットアップ の進捗バーをボタンクリックで25%ずつ進め、最大100%で止まるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003eセットアップ\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\n// ボタンで25%ずつ増加（最大100%）"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003eセットアップ\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\ndocument.getElementById(\u0027stepBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  p = Math.min(100, p + 25);\n  bar.style.width = p + \u0027%\u0027;\n  pct.textContent = p + \u0027%\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "progress",
                     "steps"
                 ]
    },
    {
        "id":  357,
        "category":  "HTML+CSS+JS",
        "title":  "進捗バー＆ステップ管理（プロジェクト）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "進捗バー＆ステップ管理（プロジェクト） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Math.min(100, p + 25) / bar.style.width",
        "tip":  "Math.min を使うと100%を超えないよう簡単に制限できます。",
        "mission":  "プロジェクト の進捗バーをボタンクリックで25%ずつ進め、最大100%で止まるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003eプロジェクト\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\n// ボタンで25%ずつ増加（最大100%）"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003eプロジェクト\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\ndocument.getElementById(\u0027stepBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  p = Math.min(100, p + 25);\n  bar.style.width = p + \u0027%\u0027;\n  pct.textContent = p + \u0027%\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "progress",
                     "steps"
                 ]
    },
    {
        "id":  358,
        "category":  "HTML+CSS+JS",
        "title":  "進捗バー＆ステップ管理（目標達成）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "進捗バー＆ステップ管理（目標達成） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Math.min(100, p + 25) / bar.style.width",
        "tip":  "Math.min を使うと100%を超えないよう簡単に制限できます。",
        "mission":  "目標達成 の進捗バーをボタンクリックで25%ずつ進め、最大100%で止まるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003e目標達成\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\n// ボタンで25%ずつ増加（最大100%）"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003e目標達成\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\ndocument.getElementById(\u0027stepBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  p = Math.min(100, p + 25);\n  bar.style.width = p + \u0027%\u0027;\n  pct.textContent = p + \u0027%\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "progress",
                     "steps"
                 ]
    },
    {
        "id":  359,
        "category":  "HTML+CSS+JS",
        "title":  "進捗バー＆ステップ管理（予約フロー）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "進捗バー＆ステップ管理（予約フロー） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Math.min(100, p + 25) / bar.style.width",
        "tip":  "Math.min を使うと100%を超えないよう簡単に制限できます。",
        "mission":  "予約フロー の進捗バーをボタンクリックで25%ずつ進め、最大100%で止まるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003e予約フロー\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\n// ボタンで25%ずつ増加（最大100%）"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003e予約フロー\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\ndocument.getElementById(\u0027stepBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  p = Math.min(100, p + 25);\n  bar.style.width = p + \u0027%\u0027;\n  pct.textContent = p + \u0027%\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "progress",
                     "steps"
                 ]
    },
    {
        "id":  360,
        "category":  "HTML+CSS+JS",
        "title":  "進捗バー＆ステップ管理（登録ウィザード）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "進捗バー＆ステップ管理（登録ウィザード） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Math.min(100, p + 25) / bar.style.width",
        "tip":  "Math.min を使うと100%を超えないよう簡単に制限できます。",
        "mission":  "登録ウィザード の進捗バーをボタンクリックで25%ずつ進め、最大100%で止まるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003e登録ウィザード\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\n// ボタンで25%ずつ増加（最大100%）"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"prog-box\"\u003e\n  \u003ch3\u003e登録ウィザード\u003c/h3\u003e\n  \u003cdiv class=\"track\"\u003e\u003cdiv id=\"bar\" class=\"fill\" style=\"width: 0%\"\u003e\u003c/div\u003e\u003c/div\u003e\n  \u003cdiv class=\"acts\"\u003e\u003cbutton id=\"stepBtn\"\u003e次へ (+25%)\u003c/button\u003e\u003cspan id=\"pct\"\u003e0%\u003c/span\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".track { width: 100%; height: 14px; background: #e2e8f0; border-radius: 999px; overflow: hidden; margin: 10px 0; }\n.fill { height: 100%; background: #2563eb; transition: width 0.2s; }\n.acts { display: flex; justify-content: space-between; }",
                     "js":  "let p = 0;\nconst bar = document.getElementById(\u0027bar\u0027);\nconst pct = document.getElementById(\u0027pct\u0027);\ndocument.getElementById(\u0027stepBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  p = Math.min(100, p + 25);\n  bar.style.width = p + \u0027%\u0027;\n  pct.textContent = p + \u0027%\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "progress",
                     "steps"
                 ]
    },
    {
        "id":  361,
        "category":  "HTML+CSS+JS",
        "title":  "タグ追加・削除チップ（スキル登録）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タグ追加・削除チップ（スキル登録） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "span.remove() / createElement(\u0027span\u0027)",
        "tip":  "要素自身の remove() メソッドで簡単に削除できます。",
        "mission":  "スキル登録 タグを追加し、生成されたチップをクリックすると削除されるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003eスキル登録 タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\n// タグを追加し、タグクリックで削除できるようにする"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003eスキル登録 タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\ndocument.getElementById(\u0027addTag\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const v = inp.value.trim();\n  if (!v) return;\n  const span = document.createElement(\u0027span\u0027);\n  span.className = \u0027chip\u0027;\n  span.textContent = v + \u0027 ×\u0027;\n  span.addEventListener(\u0027click\u0027, () =\u003e span.remove());\n  box.appendChild(span);\n  inp.value = \u0027\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tags",
                     "chips"
                 ]
    },
    {
        "id":  362,
        "category":  "HTML+CSS+JS",
        "title":  "タグ追加・削除チップ（記事タグ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タグ追加・削除チップ（記事タグ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "span.remove() / createElement(\u0027span\u0027)",
        "tip":  "要素自身の remove() メソッドで簡単に削除できます。",
        "mission":  "記事タグ タグを追加し、生成されたチップをクリックすると削除されるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003e記事タグ タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\n// タグを追加し、タグクリックで削除できるようにする"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003e記事タグ タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\ndocument.getElementById(\u0027addTag\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const v = inp.value.trim();\n  if (!v) return;\n  const span = document.createElement(\u0027span\u0027);\n  span.className = \u0027chip\u0027;\n  span.textContent = v + \u0027 ×\u0027;\n  span.addEventListener(\u0027click\u0027, () =\u003e span.remove());\n  box.appendChild(span);\n  inp.value = \u0027\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tags",
                     "chips"
                 ]
    },
    {
        "id":  363,
        "category":  "HTML+CSS+JS",
        "title":  "タグ追加・削除チップ（興味分野）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タグ追加・削除チップ（興味分野） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "span.remove() / createElement(\u0027span\u0027)",
        "tip":  "要素自身の remove() メソッドで簡単に削除できます。",
        "mission":  "興味分野 タグを追加し、生成されたチップをクリックすると削除されるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003e興味分野 タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\n// タグを追加し、タグクリックで削除できるようにする"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003e興味分野 タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\ndocument.getElementById(\u0027addTag\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const v = inp.value.trim();\n  if (!v) return;\n  const span = document.createElement(\u0027span\u0027);\n  span.className = \u0027chip\u0027;\n  span.textContent = v + \u0027 ×\u0027;\n  span.addEventListener(\u0027click\u0027, () =\u003e span.remove());\n  box.appendChild(span);\n  inp.value = \u0027\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tags",
                     "chips"
                 ]
    },
    {
        "id":  364,
        "category":  "HTML+CSS+JS",
        "title":  "タグ追加・削除チップ（宛先追加）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タグ追加・削除チップ（宛先追加） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "span.remove() / createElement(\u0027span\u0027)",
        "tip":  "要素自身の remove() メソッドで簡単に削除できます。",
        "mission":  "宛先追加 タグを追加し、生成されたチップをクリックすると削除されるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003e宛先追加 タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\n// タグを追加し、タグクリックで削除できるようにする"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003e宛先追加 タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\ndocument.getElementById(\u0027addTag\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const v = inp.value.trim();\n  if (!v) return;\n  const span = document.createElement(\u0027span\u0027);\n  span.className = \u0027chip\u0027;\n  span.textContent = v + \u0027 ×\u0027;\n  span.addEventListener(\u0027click\u0027, () =\u003e span.remove());\n  box.appendChild(span);\n  inp.value = \u0027\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tags",
                     "chips"
                 ]
    },
    {
        "id":  365,
        "category":  "HTML+CSS+JS",
        "title":  "タグ追加・削除チップ（検索条件）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タグ追加・削除チップ（検索条件） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "span.remove() / createElement(\u0027span\u0027)",
        "tip":  "要素自身の remove() メソッドで簡単に削除できます。",
        "mission":  "検索条件 タグを追加し、生成されたチップをクリックすると削除されるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003e検索条件 タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\n// タグを追加し、タグクリックで削除できるようにする"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003e検索条件 タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\ndocument.getElementById(\u0027addTag\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const v = inp.value.trim();\n  if (!v) return;\n  const span = document.createElement(\u0027span\u0027);\n  span.className = \u0027chip\u0027;\n  span.textContent = v + \u0027 ×\u0027;\n  span.addEventListener(\u0027click\u0027, () =\u003e span.remove());\n  box.appendChild(span);\n  inp.value = \u0027\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tags",
                     "chips"
                 ]
    },
    {
        "id":  366,
        "category":  "HTML+CSS+JS",
        "title":  "タグ追加・削除チップ（食材メモ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タグ追加・削除チップ（食材メモ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "span.remove() / createElement(\u0027span\u0027)",
        "tip":  "要素自身の remove() メソッドで簡単に削除できます。",
        "mission":  "食材メモ タグを追加し、生成されたチップをクリックすると削除されるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003e食材メモ タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\n// タグを追加し、タグクリックで削除できるようにする"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003e食材メモ タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\ndocument.getElementById(\u0027addTag\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const v = inp.value.trim();\n  if (!v) return;\n  const span = document.createElement(\u0027span\u0027);\n  span.className = \u0027chip\u0027;\n  span.textContent = v + \u0027 ×\u0027;\n  span.addEventListener(\u0027click\u0027, () =\u003e span.remove());\n  box.appendChild(span);\n  inp.value = \u0027\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tags",
                     "chips"
                 ]
    },
    {
        "id":  367,
        "category":  "HTML+CSS+JS",
        "title":  "タグ追加・削除チップ（持ち物タグ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タグ追加・削除チップ（持ち物タグ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "span.remove() / createElement(\u0027span\u0027)",
        "tip":  "要素自身の remove() メソッドで簡単に削除できます。",
        "mission":  "持ち物タグ タグを追加し、生成されたチップをクリックすると削除されるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003e持ち物タグ タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\n// タグを追加し、タグクリックで削除できるようにする"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003e持ち物タグ タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\ndocument.getElementById(\u0027addTag\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const v = inp.value.trim();\n  if (!v) return;\n  const span = document.createElement(\u0027span\u0027);\n  span.className = \u0027chip\u0027;\n  span.textContent = v + \u0027 ×\u0027;\n  span.addEventListener(\u0027click\u0027, () =\u003e span.remove());\n  box.appendChild(span);\n  inp.value = \u0027\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tags",
                     "chips"
                 ]
    },
    {
        "id":  368,
        "category":  "HTML+CSS+JS",
        "title":  "タグ追加・削除チップ（プロジェクト）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タグ追加・削除チップ（プロジェクト） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "span.remove() / createElement(\u0027span\u0027)",
        "tip":  "要素自身の remove() メソッドで簡単に削除できます。",
        "mission":  "プロジェクト タグを追加し、生成されたチップをクリックすると削除されるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003eプロジェクト タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\n// タグを追加し、タグクリックで削除できるようにする"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003eプロジェクト タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\ndocument.getElementById(\u0027addTag\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const v = inp.value.trim();\n  if (!v) return;\n  const span = document.createElement(\u0027span\u0027);\n  span.className = \u0027chip\u0027;\n  span.textContent = v + \u0027 ×\u0027;\n  span.addEventListener(\u0027click\u0027, () =\u003e span.remove());\n  box.appendChild(span);\n  inp.value = \u0027\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tags",
                     "chips"
                 ]
    },
    {
        "id":  369,
        "category":  "HTML+CSS+JS",
        "title":  "タグ追加・削除チップ（お気に入り）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タグ追加・削除チップ（お気に入り） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "span.remove() / createElement(\u0027span\u0027)",
        "tip":  "要素自身の remove() メソッドで簡単に削除できます。",
        "mission":  "お気に入り タグを追加し、生成されたチップをクリックすると削除されるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003eお気に入り タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\n// タグを追加し、タグクリックで削除できるようにする"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003eお気に入り タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\ndocument.getElementById(\u0027addTag\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const v = inp.value.trim();\n  if (!v) return;\n  const span = document.createElement(\u0027span\u0027);\n  span.className = \u0027chip\u0027;\n  span.textContent = v + \u0027 ×\u0027;\n  span.addEventListener(\u0027click\u0027, () =\u003e span.remove());\n  box.appendChild(span);\n  inp.value = \u0027\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tags",
                     "chips"
                 ]
    },
    {
        "id":  370,
        "category":  "HTML+CSS+JS",
        "title":  "タグ追加・削除チップ（カテゴリ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "タグ追加・削除チップ（カテゴリ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "span.remove() / createElement(\u0027span\u0027)",
        "tip":  "要素自身の remove() メソッドで簡単に削除できます。",
        "mission":  "カテゴリ タグを追加し、生成されたチップをクリックすると削除されるようにしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003eカテゴリ タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\n// タグを追加し、タグクリックで削除できるようにする"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"chips-app\"\u003e\n  \u003ch3\u003eカテゴリ タグ\u003c/h3\u003e\n  \u003cdiv class=\"row\"\u003e\u003cinput id=\"tagIn\" placeholder=\"タグ名\"\u003e\u003cbutton id=\"addTag\"\u003e追加\u003c/button\u003e\u003c/div\u003e\n  \u003cdiv id=\"tags\" class=\"tags\"\u003e\u003c/div\u003e\n\u003c/div\u003e",
                     "css":  ".row { display: flex; gap: 6px; margin-bottom: 8px; }\n.tags { display: flex; flex-wrap: wrap; gap: 6px; }\n.chip { padding: 4px 10px; background: #e0f2fe; border-radius: 999px; cursor: pointer; font-size: 13px; }",
                     "js":  "const inp = document.getElementById(\u0027tagIn\u0027);\nconst box = document.getElementById(\u0027tags\u0027);\ndocument.getElementById(\u0027addTag\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const v = inp.value.trim();\n  if (!v) return;\n  const span = document.createElement(\u0027span\u0027);\n  span.className = \u0027chip\u0027;\n  span.textContent = v + \u0027 ×\u0027;\n  span.addEventListener(\u0027click\u0027, () =\u003e span.remove());\n  box.appendChild(span);\n  inp.value = \u0027\u0027;\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "tags",
                     "chips"
                 ]
    },
    {
        "id":  371,
        "category":  "HTML+CSS+JS",
        "title":  "通貨・単位換算ツール（温度換算）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通貨・単位換算ツール（温度換算） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(val.value) / Number.isNaN(n)",
        "tip":  "空文字を Number(\u0027\u0027) すると 0 になるため、空文字チェックも入れましょう。",
        "mission":  "温度換算 で数値を入力して変換ボタンを押し、計算結果を出力欄に表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003e温度換算\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\n// 入力値を2倍（換算例）して結果を表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003e温度換算\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\ndocument.getElementById(\u0027convBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const n = Number(val.value);\n  if (val.value === \u0027\u0027 || Number.isNaN(n)) { out.textContent = \u0027数値を入力してください\u0027; return; }\n  out.textContent = \u0027結果: \u0027 + (n * 2);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "converter",
                     "calc"
                 ]
    },
    {
        "id":  372,
        "category":  "HTML+CSS+JS",
        "title":  "通貨・単位換算ツール（長さ換算）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通貨・単位換算ツール（長さ換算） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(val.value) / Number.isNaN(n)",
        "tip":  "空文字を Number(\u0027\u0027) すると 0 になるため、空文字チェックも入れましょう。",
        "mission":  "長さ換算 で数値を入力して変換ボタンを押し、計算結果を出力欄に表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003e長さ換算\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\n// 入力値を2倍（換算例）して結果を表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003e長さ換算\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\ndocument.getElementById(\u0027convBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const n = Number(val.value);\n  if (val.value === \u0027\u0027 || Number.isNaN(n)) { out.textContent = \u0027数値を入力してください\u0027; return; }\n  out.textContent = \u0027結果: \u0027 + (n * 2);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "converter",
                     "calc"
                 ]
    },
    {
        "id":  373,
        "category":  "HTML+CSS+JS",
        "title":  "通貨・単位換算ツール（重さ換算）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通貨・単位換算ツール（重さ換算） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(val.value) / Number.isNaN(n)",
        "tip":  "空文字を Number(\u0027\u0027) すると 0 になるため、空文字チェックも入れましょう。",
        "mission":  "重さ換算 で数値を入力して変換ボタンを押し、計算結果を出力欄に表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003e重さ換算\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\n// 入力値を2倍（換算例）して結果を表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003e重さ換算\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\ndocument.getElementById(\u0027convBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const n = Number(val.value);\n  if (val.value === \u0027\u0027 || Number.isNaN(n)) { out.textContent = \u0027数値を入力してください\u0027; return; }\n  out.textContent = \u0027結果: \u0027 + (n * 2);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "converter",
                     "calc"
                 ]
    },
    {
        "id":  374,
        "category":  "HTML+CSS+JS",
        "title":  "通貨・単位換算ツール（通貨換算）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通貨・単位換算ツール（通貨換算） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(val.value) / Number.isNaN(n)",
        "tip":  "空文字を Number(\u0027\u0027) すると 0 になるため、空文字チェックも入れましょう。",
        "mission":  "通貨換算 で数値を入力して変換ボタンを押し、計算結果を出力欄に表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003e通貨換算\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\n// 入力値を2倍（換算例）して結果を表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003e通貨換算\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\ndocument.getElementById(\u0027convBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const n = Number(val.value);\n  if (val.value === \u0027\u0027 || Number.isNaN(n)) { out.textContent = \u0027数値を入力してください\u0027; return; }\n  out.textContent = \u0027結果: \u0027 + (n * 2);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "converter",
                     "calc"
                 ]
    },
    {
        "id":  375,
        "category":  "HTML+CSS+JS",
        "title":  "通貨・単位換算ツール（時間換算）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通貨・単位換算ツール（時間換算） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(val.value) / Number.isNaN(n)",
        "tip":  "空文字を Number(\u0027\u0027) すると 0 になるため、空文字チェックも入れましょう。",
        "mission":  "時間換算 で数値を入力して変換ボタンを押し、計算結果を出力欄に表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003e時間換算\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\n// 入力値を2倍（換算例）して結果を表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003e時間換算\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\ndocument.getElementById(\u0027convBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const n = Number(val.value);\n  if (val.value === \u0027\u0027 || Number.isNaN(n)) { out.textContent = \u0027数値を入力してください\u0027; return; }\n  out.textContent = \u0027結果: \u0027 + (n * 2);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "converter",
                     "calc"
                 ]
    },
    {
        "id":  376,
        "category":  "HTML+CSS+JS",
        "title":  "通貨・単位換算ツール（データ容量）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通貨・単位換算ツール（データ容量） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(val.value) / Number.isNaN(n)",
        "tip":  "空文字を Number(\u0027\u0027) すると 0 になるため、空文字チェックも入れましょう。",
        "mission":  "データ容量 で数値を入力して変換ボタンを押し、計算結果を出力欄に表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003eデータ容量\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\n// 入力値を2倍（換算例）して結果を表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003eデータ容量\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\ndocument.getElementById(\u0027convBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const n = Number(val.value);\n  if (val.value === \u0027\u0027 || Number.isNaN(n)) { out.textContent = \u0027数値を入力してください\u0027; return; }\n  out.textContent = \u0027結果: \u0027 + (n * 2);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "converter",
                     "calc"
                 ]
    },
    {
        "id":  377,
        "category":  "HTML+CSS+JS",
        "title":  "通貨・単位換算ツール（速度換算）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通貨・単位換算ツール（速度換算） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(val.value) / Number.isNaN(n)",
        "tip":  "空文字を Number(\u0027\u0027) すると 0 になるため、空文字チェックも入れましょう。",
        "mission":  "速度換算 で数値を入力して変換ボタンを押し、計算結果を出力欄に表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003e速度換算\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\n// 入力値を2倍（換算例）して結果を表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003e速度換算\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\ndocument.getElementById(\u0027convBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const n = Number(val.value);\n  if (val.value === \u0027\u0027 || Number.isNaN(n)) { out.textContent = \u0027数値を入力してください\u0027; return; }\n  out.textContent = \u0027結果: \u0027 + (n * 2);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "converter",
                     "calc"
                 ]
    },
    {
        "id":  378,
        "category":  "HTML+CSS+JS",
        "title":  "通貨・単位換算ツール（面積換算）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通貨・単位換算ツール（面積換算） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(val.value) / Number.isNaN(n)",
        "tip":  "空文字を Number(\u0027\u0027) すると 0 になるため、空文字チェックも入れましょう。",
        "mission":  "面積換算 で数値を入力して変換ボタンを押し、計算結果を出力欄に表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003e面積換算\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\n// 入力値を2倍（換算例）して結果を表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003e面積換算\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\ndocument.getElementById(\u0027convBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const n = Number(val.value);\n  if (val.value === \u0027\u0027 || Number.isNaN(n)) { out.textContent = \u0027数値を入力してください\u0027; return; }\n  out.textContent = \u0027結果: \u0027 + (n * 2);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "converter",
                     "calc"
                 ]
    },
    {
        "id":  379,
        "category":  "HTML+CSS+JS",
        "title":  "通貨・単位換算ツール（体積換算）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通貨・単位換算ツール（体積換算） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(val.value) / Number.isNaN(n)",
        "tip":  "空文字を Number(\u0027\u0027) すると 0 になるため、空文字チェックも入れましょう。",
        "mission":  "体積換算 で数値を入力して変換ボタンを押し、計算結果を出力欄に表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003e体積換算\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\n// 入力値を2倍（換算例）して結果を表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003e体積換算\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\ndocument.getElementById(\u0027convBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const n = Number(val.value);\n  if (val.value === \u0027\u0027 || Number.isNaN(n)) { out.textContent = \u0027数値を入力してください\u0027; return; }\n  out.textContent = \u0027結果: \u0027 + (n * 2);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "converter",
                     "calc"
                 ]
    },
    {
        "id":  380,
        "category":  "HTML+CSS+JS",
        "title":  "通貨・単位換算ツール（割引計算）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "通貨・単位換算ツール（割引計算） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "Number(val.value) / Number.isNaN(n)",
        "tip":  "空文字を Number(\u0027\u0027) すると 0 になるため、空文字チェックも入れましょう。",
        "mission":  "割引計算 で数値を入力して変換ボタンを押し、計算結果を出力欄に表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003e割引計算\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\n// 入力値を2倍（換算例）して結果を表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"conv\"\u003e\n  \u003ch3\u003e割引計算\u003c/h3\u003e\n  \u003cinput id=\"val\" type=\"number\" placeholder=\"数値を入力\"\u003e\n  \u003cbutton id=\"convBtn\"\u003e変換\u003c/button\u003e\n  \u003cp id=\"out\"\u003e結果: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".conv { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "const val = document.getElementById(\u0027val\u0027);\nconst out = document.getElementById(\u0027out\u0027);\ndocument.getElementById(\u0027convBtn\u0027).addEventListener(\u0027click\u0027, () =\u003e {\n  const n = Number(val.value);\n  if (val.value === \u0027\u0027 || Number.isNaN(n)) { out.textContent = \u0027数値を入力してください\u0027; return; }\n  out.textContent = \u0027結果: \u0027 + (n * 2);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "converter",
                     "calc"
                 ]
    },
    {
        "id":  381,
        "category":  "HTML+CSS+JS",
        "title":  "パスワード強度チェッカー（新規登録）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "パスワード強度チェッカー（新規登録） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "pw.value.length \u003e= 8 / st.className",
        "tip":  "inputイベントで1文字打つたびに強度を再評価します。",
        "mission":  "新規登録 でパスワード入力時に8文字以上なら強い(.strong)、未満なら弱い(.weak)と判定表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003e新規登録\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\n// 8文字以上でstrong、未満でweakと表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003e新規登録\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\npw.addEventListener(\u0027input\u0027, () =\u003e {\n  const ok = pw.value.length \u003e= 8;\n  st.textContent = ok ? \u0027強度: 強い\u0027 : \u0027強度: 弱い\u0027;\n  st.className = \u0027str \u0027 + (ok ? \u0027strong\u0027 : \u0027weak\u0027);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "password",
                     "security"
                 ]
    },
    {
        "id":  382,
        "category":  "HTML+CSS+JS",
        "title":  "パスワード強度チェッカー（管理画面）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "パスワード強度チェッカー（管理画面） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "pw.value.length \u003e= 8 / st.className",
        "tip":  "inputイベントで1文字打つたびに強度を再評価します。",
        "mission":  "管理画面 でパスワード入力時に8文字以上なら強い(.strong)、未満なら弱い(.weak)と判定表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003e管理画面\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\n// 8文字以上でstrong、未満でweakと表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003e管理画面\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\npw.addEventListener(\u0027input\u0027, () =\u003e {\n  const ok = pw.value.length \u003e= 8;\n  st.textContent = ok ? \u0027強度: 強い\u0027 : \u0027強度: 弱い\u0027;\n  st.className = \u0027str \u0027 + (ok ? \u0027strong\u0027 : \u0027weak\u0027);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "password",
                     "security"
                 ]
    },
    {
        "id":  383,
        "category":  "HTML+CSS+JS",
        "title":  "パスワード強度チェッカー（銀行アプリ）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "パスワード強度チェッカー（銀行アプリ） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "pw.value.length \u003e= 8 / st.className",
        "tip":  "inputイベントで1文字打つたびに強度を再評価します。",
        "mission":  "銀行アプリ でパスワード入力時に8文字以上なら強い(.strong)、未満なら弱い(.weak)と判定表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003e銀行アプリ\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\n// 8文字以上でstrong、未満でweakと表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003e銀行アプリ\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\npw.addEventListener(\u0027input\u0027, () =\u003e {\n  const ok = pw.value.length \u003e= 8;\n  st.textContent = ok ? \u0027強度: 強い\u0027 : \u0027強度: 弱い\u0027;\n  st.className = \u0027str \u0027 + (ok ? \u0027strong\u0027 : \u0027weak\u0027);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "password",
                     "security"
                 ]
    },
    {
        "id":  384,
        "category":  "HTML+CSS+JS",
        "title":  "パスワード強度チェッカー（Wi-Fi設定）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "パスワード強度チェッカー（Wi-Fi設定） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "pw.value.length \u003e= 8 / st.className",
        "tip":  "inputイベントで1文字打つたびに強度を再評価します。",
        "mission":  "Wi-Fi設定 でパスワード入力時に8文字以上なら強い(.strong)、未満なら弱い(.weak)と判定表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003eWi-Fi設定\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\n// 8文字以上でstrong、未満でweakと表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003eWi-Fi設定\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\npw.addEventListener(\u0027input\u0027, () =\u003e {\n  const ok = pw.value.length \u003e= 8;\n  st.textContent = ok ? \u0027強度: 強い\u0027 : \u0027強度: 弱い\u0027;\n  st.className = \u0027str \u0027 + (ok ? \u0027strong\u0027 : \u0027weak\u0027);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "password",
                     "security"
                 ]
    },
    {
        "id":  385,
        "category":  "HTML+CSS+JS",
        "title":  "パスワード強度チェッカー（暗号化キー）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "パスワード強度チェッカー（暗号化キー） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "pw.value.length \u003e= 8 / st.className",
        "tip":  "inputイベントで1文字打つたびに強度を再評価します。",
        "mission":  "暗号化キー でパスワード入力時に8文字以上なら強い(.strong)、未満なら弱い(.weak)と判定表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003e暗号化キー\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\n// 8文字以上でstrong、未満でweakと表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003e暗号化キー\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\npw.addEventListener(\u0027input\u0027, () =\u003e {\n  const ok = pw.value.length \u003e= 8;\n  st.textContent = ok ? \u0027強度: 強い\u0027 : \u0027強度: 弱い\u0027;\n  st.className = \u0027str \u0027 + (ok ? \u0027strong\u0027 : \u0027weak\u0027);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "password",
                     "security"
                 ]
    },
    {
        "id":  386,
        "category":  "HTML+CSS+JS",
        "title":  "パスワード強度チェッカー（PIN設定）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "パスワード強度チェッカー（PIN設定） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "pw.value.length \u003e= 8 / st.className",
        "tip":  "inputイベントで1文字打つたびに強度を再評価します。",
        "mission":  "PIN設定 でパスワード入力時に8文字以上なら強い(.strong)、未満なら弱い(.weak)と判定表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003ePIN設定\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\n// 8文字以上でstrong、未満でweakと表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003ePIN設定\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\npw.addEventListener(\u0027input\u0027, () =\u003e {\n  const ok = pw.value.length \u003e= 8;\n  st.textContent = ok ? \u0027強度: 強い\u0027 : \u0027強度: 弱い\u0027;\n  st.className = \u0027str \u0027 + (ok ? \u0027strong\u0027 : \u0027weak\u0027);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "password",
                     "security"
                 ]
    },
    {
        "id":  387,
        "category":  "HTML+CSS+JS",
        "title":  "パスワード強度チェッカー（アカウント更新）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "パスワード強度チェッカー（アカウント更新） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "pw.value.length \u003e= 8 / st.className",
        "tip":  "inputイベントで1文字打つたびに強度を再評価します。",
        "mission":  "アカウント更新 でパスワード入力時に8文字以上なら強い(.strong)、未満なら弱い(.weak)と判定表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003eアカウント更新\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\n// 8文字以上でstrong、未満でweakと表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003eアカウント更新\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\npw.addEventListener(\u0027input\u0027, () =\u003e {\n  const ok = pw.value.length \u003e= 8;\n  st.textContent = ok ? \u0027強度: 強い\u0027 : \u0027強度: 弱い\u0027;\n  st.className = \u0027str \u0027 + (ok ? \u0027strong\u0027 : \u0027weak\u0027);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "password",
                     "security"
                 ]
    },
    {
        "id":  388,
        "category":  "HTML+CSS+JS",
        "title":  "パスワード強度チェッカー（社内システム）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "パスワード強度チェッカー（社内システム） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "pw.value.length \u003e= 8 / st.className",
        "tip":  "inputイベントで1文字打つたびに強度を再評価します。",
        "mission":  "社内システム でパスワード入力時に8文字以上なら強い(.strong)、未満なら弱い(.weak)と判定表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003e社内システム\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\n// 8文字以上でstrong、未満でweakと表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003e社内システム\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\npw.addEventListener(\u0027input\u0027, () =\u003e {\n  const ok = pw.value.length \u003e= 8;\n  st.textContent = ok ? \u0027強度: 強い\u0027 : \u0027強度: 弱い\u0027;\n  st.className = \u0027str \u0027 + (ok ? \u0027strong\u0027 : \u0027weak\u0027);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "password",
                     "security"
                 ]
    },
    {
        "id":  389,
        "category":  "HTML+CSS+JS",
        "title":  "パスワード強度チェッカー（クラウド設定）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "パスワード強度チェッカー（クラウド設定） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "pw.value.length \u003e= 8 / st.className",
        "tip":  "inputイベントで1文字打つたびに強度を再評価します。",
        "mission":  "クラウド設定 でパスワード入力時に8文字以上なら強い(.strong)、未満なら弱い(.weak)と判定表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003eクラウド設定\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\n// 8文字以上でstrong、未満でweakと表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003eクラウド設定\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\npw.addEventListener(\u0027input\u0027, () =\u003e {\n  const ok = pw.value.length \u003e= 8;\n  st.textContent = ok ? \u0027強度: 強い\u0027 : \u0027強度: 弱い\u0027;\n  st.className = \u0027str \u0027 + (ok ? \u0027strong\u0027 : \u0027weak\u0027);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "password",
                     "security"
                 ]
    },
    {
        "id":  390,
        "category":  "HTML+CSS+JS",
        "title":  "パスワード強度チェッカー（APIキー）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "パスワード強度チェッカー（APIキー） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "pw.value.length \u003e= 8 / st.className",
        "tip":  "inputイベントで1文字打つたびに強度を再評価します。",
        "mission":  "APIキー でパスワード入力時に8文字以上なら強い(.strong)、未満なら弱い(.weak)と判定表示してください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003eAPIキー\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\n// 8文字以上でstrong、未満でweakと表示"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"pw-box\"\u003e\n  \u003ch3\u003eAPIキー\u003c/h3\u003e\n  \u003cinput id=\"pw\" type=\"password\" placeholder=\"パスワード\"\u003e\n  \u003cp id=\"strength\" class=\"str\"\u003e強度: -\u003c/p\u003e\n\u003c/div\u003e",
                     "css":  ".pw-box { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; }\n.str.weak { color: #dc2626; }\n.str.strong { color: #16a34a; }",
                     "js":  "const pw = document.getElementById(\u0027pw\u0027);\nconst st = document.getElementById(\u0027strength\u0027);\npw.addEventListener(\u0027input\u0027, () =\u003e {\n  const ok = pw.value.length \u003e= 8;\n  st.textContent = ok ? \u0027強度: 強い\u0027 : \u0027強度: 弱い\u0027;\n  st.className = \u0027str \u0027 + (ok ? \u0027strong\u0027 : \u0027weak\u0027);\n});"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "password",
                     "security"
                 ]
    },
    {
        "id":  391,
        "category":  "HTML+CSS+JS",
        "title":  "投票・アンケート集計（ランチ投票）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "投票・アンケート集計（ランチ投票） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "独立した状態変数 a, b の更新",
        "tip":  "ボタンごとにリスナーを登録して対応する表示要素を更新します。",
        "mission":  "ランチ投票 で案A・案Bの投票ボタンをクリックするたびにそれぞれの票数をカウントアップしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003eランチ投票\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\n// 各ボタンで票数をカウントアップ"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003eランチ投票\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\ndocument.getElementById(\u0027voteA\u0027).addEventListener(\u0027click\u0027, () =\u003e { a++; cntA.textContent = a; });\ndocument.getElementById(\u0027voteB\u0027).addEventListener(\u0027click\u0027, () =\u003e { b++; cntB.textContent = b; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "poll",
                     "chart"
                 ]
    },
    {
        "id":  392,
        "category":  "HTML+CSS+JS",
        "title":  "投票・アンケート集計（機能要望）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "投票・アンケート集計（機能要望） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "独立した状態変数 a, b の更新",
        "tip":  "ボタンごとにリスナーを登録して対応する表示要素を更新します。",
        "mission":  "機能要望 で案A・案Bの投票ボタンをクリックするたびにそれぞれの票数をカウントアップしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003e機能要望\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\n// 各ボタンで票数をカウントアップ"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003e機能要望\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\ndocument.getElementById(\u0027voteA\u0027).addEventListener(\u0027click\u0027, () =\u003e { a++; cntA.textContent = a; });\ndocument.getElementById(\u0027voteB\u0027).addEventListener(\u0027click\u0027, () =\u003e { b++; cntB.textContent = b; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "poll",
                     "chart"
                 ]
    },
    {
        "id":  393,
        "category":  "HTML+CSS+JS",
        "title":  "投票・アンケート集計（日程調整）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "投票・アンケート集計（日程調整） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "独立した状態変数 a, b の更新",
        "tip":  "ボタンごとにリスナーを登録して対応する表示要素を更新します。",
        "mission":  "日程調整 で案A・案Bの投票ボタンをクリックするたびにそれぞれの票数をカウントアップしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003e日程調整\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\n// 各ボタンで票数をカウントアップ"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003e日程調整\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\ndocument.getElementById(\u0027voteA\u0027).addEventListener(\u0027click\u0027, () =\u003e { a++; cntA.textContent = a; });\ndocument.getElementById(\u0027voteB\u0027).addEventListener(\u0027click\u0027, () =\u003e { b++; cntB.textContent = b; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "poll",
                     "chart"
                 ]
    },
    {
        "id":  394,
        "category":  "HTML+CSS+JS",
        "title":  "投票・アンケート集計（人気投票）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "投票・アンケート集計（人気投票） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "独立した状態変数 a, b の更新",
        "tip":  "ボタンごとにリスナーを登録して対応する表示要素を更新します。",
        "mission":  "人気投票 で案A・案Bの投票ボタンをクリックするたびにそれぞれの票数をカウントアップしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003e人気投票\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\n// 各ボタンで票数をカウントアップ"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003e人気投票\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\ndocument.getElementById(\u0027voteA\u0027).addEventListener(\u0027click\u0027, () =\u003e { a++; cntA.textContent = a; });\ndocument.getElementById(\u0027voteB\u0027).addEventListener(\u0027click\u0027, () =\u003e { b++; cntB.textContent = b; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "poll",
                     "chart"
                 ]
    },
    {
        "id":  395,
        "category":  "HTML+CSS+JS",
        "title":  "投票・アンケート集計（満足度調査）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "投票・アンケート集計（満足度調査） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "独立した状態変数 a, b の更新",
        "tip":  "ボタンごとにリスナーを登録して対応する表示要素を更新します。",
        "mission":  "満足度調査 で案A・案Bの投票ボタンをクリックするたびにそれぞれの票数をカウントアップしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003e満足度調査\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\n// 各ボタンで票数をカウントアップ"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003e満足度調査\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\ndocument.getElementById(\u0027voteA\u0027).addEventListener(\u0027click\u0027, () =\u003e { a++; cntA.textContent = a; });\ndocument.getElementById(\u0027voteB\u0027).addEventListener(\u0027click\u0027, () =\u003e { b++; cntB.textContent = b; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "poll",
                     "chart"
                 ]
    },
    {
        "id":  396,
        "category":  "HTML+CSS+JS",
        "title":  "投票・アンケート集計（言語人気）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "投票・アンケート集計（言語人気） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "独立した状態変数 a, b の更新",
        "tip":  "ボタンごとにリスナーを登録して対応する表示要素を更新します。",
        "mission":  "言語人気 で案A・案Bの投票ボタンをクリックするたびにそれぞれの票数をカウントアップしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003e言語人気\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\n// 各ボタンで票数をカウントアップ"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003e言語人気\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\ndocument.getElementById(\u0027voteA\u0027).addEventListener(\u0027click\u0027, () =\u003e { a++; cntA.textContent = a; });\ndocument.getElementById(\u0027voteB\u0027).addEventListener(\u0027click\u0027, () =\u003e { b++; cntB.textContent = b; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "poll",
                     "chart"
                 ]
    },
    {
        "id":  397,
        "category":  "HTML+CSS+JS",
        "title":  "投票・アンケート集計（デザイン案）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "投票・アンケート集計（デザイン案） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "独立した状態変数 a, b の更新",
        "tip":  "ボタンごとにリスナーを登録して対応する表示要素を更新します。",
        "mission":  "デザイン案 で案A・案Bの投票ボタンをクリックするたびにそれぞれの票数をカウントアップしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003eデザイン案\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\n// 各ボタンで票数をカウントアップ"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003eデザイン案\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\ndocument.getElementById(\u0027voteA\u0027).addEventListener(\u0027click\u0027, () =\u003e { a++; cntA.textContent = a; });\ndocument.getElementById(\u0027voteB\u0027).addEventListener(\u0027click\u0027, () =\u003e { b++; cntB.textContent = b; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "poll",
                     "chart"
                 ]
    },
    {
        "id":  398,
        "category":  "HTML+CSS+JS",
        "title":  "投票・アンケート集計（イベント企画）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "投票・アンケート集計（イベント企画） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "独立した状態変数 a, b の更新",
        "tip":  "ボタンごとにリスナーを登録して対応する表示要素を更新します。",
        "mission":  "イベント企画 で案A・案Bの投票ボタンをクリックするたびにそれぞれの票数をカウントアップしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003eイベント企画\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\n// 各ボタンで票数をカウントアップ"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003eイベント企画\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\ndocument.getElementById(\u0027voteA\u0027).addEventListener(\u0027click\u0027, () =\u003e { a++; cntA.textContent = a; });\ndocument.getElementById(\u0027voteB\u0027).addEventListener(\u0027click\u0027, () =\u003e { b++; cntB.textContent = b; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "poll",
                     "chart"
                 ]
    },
    {
        "id":  399,
        "category":  "HTML+CSS+JS",
        "title":  "投票・アンケート集計（チーム方針）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "投票・アンケート集計（チーム方針） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "独立した状態変数 a, b の更新",
        "tip":  "ボタンごとにリスナーを登録して対応する表示要素を更新します。",
        "mission":  "チーム方針 で案A・案Bの投票ボタンをクリックするたびにそれぞれの票数をカウントアップしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003eチーム方針\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\n// 各ボタンで票数をカウントアップ"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003eチーム方針\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\ndocument.getElementById(\u0027voteA\u0027).addEventListener(\u0027click\u0027, () =\u003e { a++; cntA.textContent = a; });\ndocument.getElementById(\u0027voteB\u0027).addEventListener(\u0027click\u0027, () =\u003e { b++; cntB.textContent = b; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "poll",
                     "chart"
                 ]
    },
    {
        "id":  400,
        "category":  "HTML+CSS+JS",
        "title":  "投票・アンケート集計（改善案）",
        "modes":  [
                      "html",
                      "css",
                      "js"
                  ],
        "explanation":  "投票・アンケート集計（改善案） を題材に、複数要素のHTML構造・状態クラスを含むCSS・複数DOM操作を行うJavaScriptを連携させて実装します。",
        "syntax":  "独立した状態変数 a, b の更新",
        "tip":  "ボタンごとにリスナーを登録して対応する表示要素を更新します。",
        "mission":  "改善案 で案A・案Bの投票ボタンをクリックするたびにそれぞれの票数をカウントアップしてください。",
        "html":  "",
        "init":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003e改善案\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\n// 各ボタンで票数をカウントアップ"
                 },
        "goal":  {
                     "html":  "\u003cdiv class=\"poll\"\u003e\n  \u003ch3\u003e改善案\u003c/h3\u003e\n  \u003cbutton id=\"voteA\"\u003e案A (\u003cspan id=\"cntA\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n  \u003cbutton id=\"voteB\"\u003e案B (\u003cspan id=\"cntB\"\u003e0\u003c/span\u003e)\u003c/button\u003e\n\u003c/div\u003e",
                     "css":  ".poll { max-width: 300px; padding: 12px; border: 1px solid #cbd5e1; display: flex; flex-direction: column; gap: 8px; }",
                     "js":  "let a = 0, b = 0;\nconst cntA = document.getElementById(\u0027cntA\u0027);\nconst cntB = document.getElementById(\u0027cntB\u0027);\ndocument.getElementById(\u0027voteA\u0027).addEventListener(\u0027click\u0027, () =\u003e { a++; cntA.textContent = a; });\ndocument.getElementById(\u0027voteB\u0027).addEventListener(\u0027click\u0027, () =\u003e { b++; cntB.textContent = b; });"
                 },
        "tags":  [
                     "html",
                     "css",
                     "js",
                     "poll",
                     "chart"
                 ]
    }
]);