(function () {
  'use strict';

  const STORAGE_KEY = 'web_lang_learning_progress_v1';
  const LANG_META = {
    html:  { label: 'HTML', editorTitle: 'HTML エディタ' },
    css:   { label: 'CSS',  editorTitle: 'CSS エディタ' },
    js:    { label: 'JS',   editorTitle: 'JavaScript エディタ' },
    php:   { label: 'PHP',  editorTitle: 'PHP エディタ' },
    combo: { label: '複合', editorTitle: '複合エディタ' }
  };

  const COMBO_FILE_LABELS = {
    html: 'index.html',
    css:  'style.css',
    js:   'script.js',
    php:  'server.php'
  };

  let currentLang = 'html';
  let currentIndex = 0;
  let activeComboFile = 'html';
  let comboBuffers = { html: '', css: '', js: '', php: '' };

  const progress = {
    html:  new Set(),
    css:   new Set(),
    js:    new Set(),
    php:   new Set(),
    combo: new Set()
  };

  const defaultHTMLPreviewCSS = `<style>
    body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 14px; color: #1e293b; line-height: 1.5; font-size: 14px; }
    h1 { font-size: 1.45rem; margin-bottom: 8px; color: #0f172a; }
    h2 { font-size: 1.2rem; margin: 10px 0 6px; color: #1e293b; }
    h3 { font-size: 1.05rem; margin: 8px 0 4px; color: #334155; }
    p { margin-bottom: 8px; }
    ul, ol { padding-left: 20px; margin-bottom: 8px; }
    table { border-collapse: collapse; width: 100%; margin-bottom: 10px; font-size: 13px; }
    th, td { border: 1px solid #cbd5e1; padding: 6px 10px; text-align: left; }
    th { background: #f1f5f9; font-weight: 600; }
    blockquote { border-left: 4px solid #38bdf8; padding-left: 10px; color: #475569; margin: 8px 0; }
    code { background: #f1f5f9; padding: 2px 4px; border-radius: 3px; font-family: monospace; }
    pre { background: #f1f5f9; padding: 8px; border-radius: 4px; overflow-x: auto; font-family: monospace; }
    button { background: #0284c7; color: #fff; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; }
    input, select, textarea { padding: 5px 8px; border: 1px solid #cbd5e1; border-radius: 4px; font-size: 13px; }
  </style>`;

  function getLessons(lang) {
    return (window.LESSONS_DATA && window.LESSONS_DATA[lang]) || [];
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const saved = JSON.parse(raw);
      if (saved.cleared) {
        for (const lang of Object.keys(LANG_META)) {
          if (Array.isArray(saved.cleared[lang])) {
            progress[lang] = new Set(saved.cleared[lang]);
          }
        }
      }
      if (saved.currentLang && LANG_META[saved.currentLang]) {
        currentLang = saved.currentLang;
      }
      if (typeof saved.currentIndex === 'number') {
        currentIndex = saved.currentIndex;
      }
    } catch (_) {
      // Ignore corrupted localStorage
    }
  }

  function saveState() {
    try {
      const payload = {
        currentLang,
        currentIndex,
        cleared: {
          html:  Array.from(progress.html),
          css:   Array.from(progress.css),
          js:    Array.from(progress.js),
          php:   Array.from(progress.php),
          combo: Array.from(progress.combo)
        }
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function initLessonSelect() {
    const select = document.getElementById('lesson-select');
    const lessons = getLessons(currentLang);
    select.innerHTML = '';

    const groups = currentLang === 'combo'
      ? {
          'HTML+CSS（1〜200）': [],
          'HTML+CSS+JS（201〜400）': [],
          'PHP複合（401〜500）': []
        }
      : {
          '初級編（1〜60）': [],
          '中級編（61〜90）': [],
          '上級編（91〜100）': []
        };

    lessons.forEach((l, idx) => {
      if (currentLang === 'combo') {
        if (idx < 200) groups['HTML+CSS（1〜200）'].push({ l, idx });
        else if (idx < 400) groups['HTML+CSS+JS（201〜400）'].push({ l, idx });
        else groups['PHP複合（401〜500）'].push({ l, idx });
      } else {
        if (idx < 60) groups['初級編（1〜60）'].push({ l, idx });
        else if (idx < 90) groups['中級編（61〜90）'].push({ l, idx });
        else groups['上級編（91〜100）'].push({ l, idx });
      }
    });

    for (const [label, items] of Object.entries(groups)) {
      if (items.length === 0) continue;
      const optgroup = document.createElement('optgroup');
      optgroup.label = label;
      items.forEach(({ l, idx }) => {
        const opt = document.createElement('option');
        opt.value = idx;
        const done = progress[currentLang].has(idx) ? '✅ ' : '';
        opt.textContent = `${done}${l.id}. ${l.title}`;
        optgroup.appendChild(opt);
      });
      select.appendChild(optgroup);
    }
    select.value = String(currentIndex);
  }

  function switchLanguage(lang) {
    if (!LANG_META[lang]) return;
    currentLang = lang;
    currentIndex = 0;
    document.body.setAttribute('data-lang', lang);

    document.querySelectorAll('.lang-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    initLessonSelect();
    loadLesson(0);
    saveState();
  }

  function loadLesson(idx) {
    const lessons = getLessons(currentLang);
    if (idx < 0 || idx >= lessons.length) return;
    currentIndex = idx;
    const lesson = lessons[idx];

    document.getElementById('lesson-select').value = String(idx);
    document.getElementById('lang-badge').textContent = LANG_META[currentLang].label;
    document.getElementById('editor-title').textContent = LANG_META[currentLang].editorTitle;

    const cat = lesson.category || '初級';
    const badge = document.getElementById('level-badge');
    badge.textContent = currentLang === 'combo' ? cat : (cat + '編');
    badge.className = 'badge-level ' + (
      cat === '初級' || cat === 'HTML+CSS' ? 'badge-primary' :
      cat === '中級' || cat === 'HTML+CSS+JS' ? 'badge-warning' : 'badge-danger'
    );

    document.getElementById('lesson-cat-title').textContent = currentLang === 'combo'
      ? `${cat} / 全${lessons.length}問`
      : `${cat}編 / 全${lessons.length}問`;
    document.getElementById('lesson-title').textContent = lesson.title;
    document.getElementById('lesson-explanation').textContent = lesson.explanation || '';
    document.getElementById('lesson-syntax').textContent = lesson.syntax || '';
    document.getElementById('lesson-tip').textContent = lesson.tip || '';
    document.getElementById('lesson-mission').textContent = lesson.mission || '';

    const tagsEl = document.getElementById('target-tags');
    tagsEl.innerHTML = '';
    (lesson.tags || []).forEach(t => {
      const chip = document.createElement('span');
      chip.className = 'tag-chip';
      chip.textContent = currentLang === 'html' ? `<${t}>` : t;
      tagsEl.appendChild(chip);
    });

    // Toggle preview mode & run button
    const isCombo = currentLang === 'combo';
    const isPhp = currentLang === 'php' || (isCombo && (lesson.modes || []).includes('php'));
    document.getElementById('web-preview-grid').style.display = isPhp ? 'none' : 'grid';
    document.getElementById('php-preview-grid').style.display = isPhp ? 'grid' : 'none';
    document.getElementById('btn-run').style.display = (currentLang === 'js' || isPhp || (isCombo && (lesson.modes || []).includes('js'))) ? 'inline-flex' : 'none';

    const comboTabsEl = document.getElementById('combo-file-tabs');
    const editor = document.getElementById('code-editor');
    if (isCombo) {
      const modes = lesson.modes || ['html', 'css'];
      comboBuffers = {
        html: (lesson.init && lesson.init.html) || '',
        css:  (lesson.init && lesson.init.css)  || '',
        js:   (lesson.init && lesson.init.js)   || '',
        php:  (lesson.init && lesson.init.php)  || ''
      };
      activeComboFile = modes[0];
      comboTabsEl.style.display = 'flex';
      renderComboFileTabs(modes);
      editor.value = comboBuffers[activeComboFile];
    } else {
      comboTabsEl.style.display = 'none';
      editor.value = lesson.init || '';
    }

    const refBox = document.getElementById('ref-html-box');
    const showRef = (currentLang === 'css' || currentLang === 'js') && lesson.html && lesson.html.trim() !== '';
    if (showRef) {
      refBox.style.display = 'block';
      document.getElementById('ref-html-code').textContent = lesson.html;
      document.getElementById('ref-html-pre').style.display = 'block';
      document.getElementById('btn-ref-toggle').textContent = '折りたたむ';
    } else {
      refBox.style.display = 'none';
    }
    updateCharCount();

    renderGoalPreview(lesson);
    evaluateUserCode();
    updateProgressUI();
    saveState();
  }

  function renderComboFileTabs(modes) {
    const comboTabsEl = document.getElementById('combo-file-tabs');
    comboTabsEl.innerHTML = '';
    modes.forEach(m => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'combo-file-tab' + (m === activeComboFile ? ' active' : '');
      btn.textContent = COMBO_FILE_LABELS[m] || m;
      btn.onclick = () => switchComboFile(m);
      comboTabsEl.appendChild(btn);
    });
  }

  function switchComboFile(fileKey) {
    const lesson = getLessons('combo')[currentIndex];
    if (!lesson) return;
    comboBuffers[activeComboFile] = document.getElementById('code-editor').value;
    activeComboFile = fileKey;
    document.getElementById('code-editor').value = comboBuffers[fileKey] || '';
    renderComboFileTabs(lesson.modes || ['html', 'css']);
    updateCharCount();
  }

  function buildComboPreviewDocument(buf, baseHtml) {
    const html = buf.html || baseHtml || '';
    const css = buf.css || '';
    const js = buf.js || '';
    return `<!DOCTYPE html><html lang="ja"><head><meta charset="UTF-8"><style>${css}</style></head><body>
      ${html}
      ${js ? `<div id="console-out" style="margin-top:10px;background:#0f172a;color:#34d399;padding:8px 10px;border-radius:6px;font-family:monospace;font-size:12px;white-space:pre-wrap;"></div>
      <script>
        const _out = document.getElementById('console-out');
        const _origLog = console.log;
        console.log = function(...args) {
          if (_out) _out.textContent += args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') + '\\n';
          _origLog.apply(console, args);
        };
        try { ${js} } catch (e) { if (_out) _out.textContent += 'Error: ' + e.message + '\\n'; }
      <\/script>` : ''}
    </body></html>`;
  }

  function renderGoalPreview(lesson) {
    if (currentLang === 'combo') {
      const modes = lesson.modes || ['html', 'css'];
      if (modes.includes('php')) {
        document.getElementById('php-goal-stdout').textContent = lesson.html || '';
      } else {
        document.getElementById('goal-frame').srcdoc = buildComboPreviewDocument(lesson.goal || {}, lesson.html);
      }
      return;
    }
    if (currentLang === 'php') {
      document.getElementById('php-goal-stdout').textContent = lesson.html || '';
      return;
    }
    const goalFrame = document.getElementById('goal-frame');
    goalFrame.srcdoc = buildPreviewDocument(currentLang, lesson.goal, lesson.html);
  }

  function buildPreviewDocument(lang, code, baseHtml) {
    if (lang === 'html') {
      if (code.includes('</head>')) {
        return code.replace('</head>', defaultHTMLPreviewCSS + '</head>');
      }
      return defaultHTMLPreviewCSS + code;
    }
    if (lang === 'css') {
      return `<!DOCTYPE html><html lang="ja"><head><meta charset="UTF-8"><style>${code}</style></head><body>${baseHtml || ''}</body></html>`;
    }
    if (lang === 'js') {
      return `<!DOCTYPE html><html lang="ja"><head><meta charset="UTF-8"><style>
        body { font-family: sans-serif; padding: 12px; color: #1e293b; font-size: 14px; }
        #console-out { margin-top: 10px; background: #0f172a; color: #34d399; padding: 8px 10px; border-radius: 6px; font-family: monospace; font-size: 12px; white-space: pre-wrap; }
      </style></head><body>
        ${baseHtml || ''}
        <div id="console-out"></div>
        <script>
          const _out = document.getElementById('console-out');
          const _origLog = console.log;
          console.log = function(...args) {
            _out.textContent += args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' ') + '\\n';
            _origLog.apply(console, args);
          };
          try {
            ${code}
          } catch (e) {
            _out.textContent += 'Error: ' + e.message + '\\n';
          }
        <\/script>
      </body></html>`;
    }
    return '';
  }

  function simulatePhpExecution(code, goalOutput, isPassed, hasError) {
    const logs = ['[PHP 8.2] Request received. Parsing script...'];
    if (code.includes('PDO') || code.includes('new PDO')) logs.push('[PDO] Connected to MySQL database via UTF-8.');
    if (code.includes('prepare')) logs.push('[SQL] Prepared Statement registered.');
    if (code.includes('bindValue') || code.includes('execute')) logs.push('[SQL] Parameters securely bound & executed.');
    if (code.includes('header(')) logs.push('[HTTP] Response Header configured.');
    if (code.includes('json_encode')) logs.push('[JSON] Serialized dataset to JSON.');

    let output = '（正しくコードを入力すると実行結果が表示されます）';
    if (hasError) {
      output = '（構文エラーのため実行できません）';
    } else if (isPassed) {
      output = goalOutput || '';
      logs.push('[PHP] Status 200 OK. Process terminated cleanly.');
    }
    return { output, logs: logs.join('\n') };
  }

  function evaluateUserCode() {
    const lessons = getLessons(currentLang);
    const lesson = lessons[currentIndex];
    if (!lesson) return;

    const userCode = document.getElementById('code-editor').value;

    if (currentLang === 'combo') {
      comboBuffers[activeComboFile] = userCode;
      const modes = lesson.modes || ['html', 'css'];
      if (!modes.includes('php')) {
        document.getElementById('user-frame').srcdoc = buildComboPreviewDocument(comboBuffers, lesson.html);
      }

      const scoreBadge = document.getElementById('score-badge');
      const nextBtn = document.getElementById('btn-next-step');
      for (const m of modes) {
        const err = checkSyntax(m, comboBuffers[m] || '');
        if (err) {
          showSyntaxError(`[${COMBO_FILE_LABELS[m]}] ${err}`);
          scoreBadge.textContent = '構文エラー: 0%';
          scoreBadge.className = 'score-badge score-error';
          nextBtn.style.display = 'none';
          if (modes.includes('php')) {
            const sim = simulatePhpExecution(comboBuffers.php || '', lesson.html, false, true);
            document.getElementById('php-user-stdout').textContent = sim.output;
            document.getElementById('php-user-log').textContent = sim.logs;
          }
          return;
        }
      }
      hideSyntaxError();
      let totalScore = 0;
      modes.forEach(m => {
        totalScore += computeScore(m, comboBuffers[m] || '', (lesson.goal && lesson.goal[m]) || '', lesson.tags || []);
      });
      const score = Math.round(totalScore / modes.length);
      scoreBadge.textContent = `一致度: ${score}%`;
      scoreBadge.className = 'score-badge ' + (score < 50 ? 'score-low' : score < 90 ? 'score-mid' : 'score-high');
      if (modes.includes('php')) {
        const sim = simulatePhpExecution(comboBuffers.php || '', lesson.html, score >= 90, false);
        document.getElementById('php-user-stdout').textContent = sim.output;
        document.getElementById('php-user-log').textContent = sim.logs;
      }
      if (score >= 90) {
        const wasCleared = progress.combo.has(currentIndex);
        progress.combo.add(currentIndex);
        nextBtn.style.display = currentIndex < lessons.length - 1 ? 'inline-flex' : 'none';
        if (!wasCleared) { initLessonSelect(); saveState(); }
      } else {
        nextBtn.style.display = 'none';
      }
      updateProgressUI();
      return;
    }

    if (currentLang !== 'php') {
      document.getElementById('user-frame').srcdoc = buildPreviewDocument(currentLang, userCode, lesson.html);
    }

    const err = checkSyntax(currentLang, userCode);
    const scoreBadge = document.getElementById('score-badge');
    const nextBtn = document.getElementById('btn-next-step');

    if (err) {
      showSyntaxError(err);
      scoreBadge.textContent = '構文エラー: 0%';
      scoreBadge.className = 'score-badge score-error';
      nextBtn.style.display = 'none';
      if (currentLang === 'php') {
        const sim = simulatePhpExecution(userCode, lesson.html, false, true);
        document.getElementById('php-user-stdout').textContent = sim.output;
        document.getElementById('php-user-log').textContent = sim.logs;
      }
      return;
    }

    hideSyntaxError();
    const score = computeScore(currentLang, userCode, lesson.goal, lesson.tags || []);
    scoreBadge.textContent = `一致度: ${score}%`;
    scoreBadge.className = 'score-badge ' + (score < 50 ? 'score-low' : score < 90 ? 'score-mid' : 'score-high');

    if (currentLang === 'php') {
      const sim = simulatePhpExecution(userCode, lesson.html, score >= 90, false);
      document.getElementById('php-user-stdout').textContent = sim.output;
      document.getElementById('php-user-log').textContent = sim.logs;
    }

    if (score >= 90) {
      const wasCleared = progress[currentLang].has(currentIndex);
      progress[currentLang].add(currentIndex);
      nextBtn.style.display = currentIndex < lessons.length - 1 ? 'inline-flex' : 'none';
      if (!wasCleared) {
        initLessonSelect();
        saveState();
      }
    } else {
      nextBtn.style.display = 'none';
    }
    updateProgressUI();
  }

  function checkSyntax(lang, code) {
    if (!code.trim()) return null;
    if (lang === 'html') return checkHTMLSyntax(code);
    if (lang === 'css')  return checkCSSSyntax(code);
    if (lang === 'js')   return checkJSSyntax(code);
    if (lang === 'php')  return checkPHPSyntax(code);
    return null;
  }

  function checkHTMLSyntax(code) {
    let inSingle = false, inDouble = false, inTag = false;
    for (let i = 0; i < code.length; i++) {
      const c = code[i];
      if (c === '<') inTag = true;
      else if (c === '>') {
        if (inSingle || inDouble) return '属性値のクォートが閉じられないままタグ [ > ] が閉じられています。';
        inTag = false;
      } else if (inTag) {
        if (c === "'" && !inDouble) inSingle = !inSingle;
        else if (c === '"' && !inSingle) inDouble = !inDouble;
      }
    }
    if (inSingle) return "属性値のシングルクォート [ ' ] が閉じられていません。";
    if (inDouble) return '属性値のダブルクォート [ " ] が閉じられていません。';
    if (inTag) return 'タグの閉じ括弧 [ > ] が抜けています。';

    const voidTags = new Set(['meta', 'link', 'img', 'br', 'hr', 'input', 'col', 'source', 'area', 'base', 'wbr', '!doctype']);
    const tagRegex = /<(\/)?([a-zA-Z0-9\-]+)([^>]*)>/g;
    const stack = [];
    let match;
    while ((match = tagRegex.exec(code)) !== null) {
      const isClosing = !!match[1];
      const tagName = match[2].toLowerCase();
      const attrs = match[3];
      if (voidTags.has(tagName) || attrs.endsWith('/')) continue;
      if (!isClosing) stack.push(tagName);
      else {
        if (stack.length === 0) return `閉じタグ </${tagName}> に対する開きタグが見当たりません。`;
        const last = stack.pop();
        if (last !== tagName) return `タグの入れ子不一致: <${last}> の前に </${tagName}> が書かれています。`;
      }
    }
    if (stack.length > 0) return `タグ <${stack[stack.length - 1]}> の閉じタグが抜けています。`;
    return null;
  }

  function checkCSSSyntax(code) {
    const clean = code.replace(/\/\*[\s\S]*?\*\//g, '');
    let depth = 0;
    for (let i = 0; i < clean.length; i++) {
      if (clean[i] === '{') depth++;
      else if (clean[i] === '}') {
        depth--;
        if (depth < 0) return '波括弧 [ } ] が過剰です。';
      }
    }
    if (depth > 0) return '波括弧 [ { ] が閉じられていません。';
    return null;
  }

  function checkJSSyntax(code) {
    try {
      new Function(code);
    } catch (e) {
      return `構文エラー: ${e.message}`;
    }
    return null;
  }

  function checkPHPSyntax(code) {
    if (!code.includes('<?php')) return 'PHP開始タグ [ <?php ] が見当たりません。';
    let pDepth = 0, bDepth = 0, brDepth = 0;
    for (let i = 0; i < code.length; i++) {
      const c = code[i];
      if (c === '(') pDepth++;
      else if (c === ')') { pDepth--; if (pDepth < 0) return '丸括弧 [ ) ] が過剰です。'; }
      else if (c === '{') bDepth++;
      else if (c === '}') { bDepth--; if (bDepth < 0) return '波括弧 [ } ] が過剰です。'; }
      else if (c === '[') brDepth++;
      else if (c === ']') { brDepth--; if (brDepth < 0) return '角括弧 [ ] ] が過剰です。'; }
    }
    if (pDepth > 0) return '丸括弧 [ ( ] が閉じられていません。';
    if (bDepth > 0) return '波括弧 [ { ] が閉じられていません。';
    if (brDepth > 0) return '角括弧 [ [ ] が閉じられていません。';
    return null;
  }

  function cleanCode(lang, str) {
    let s = str.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
    if (lang === 'php') s = s.replace(/<\?php|\?>/g, '');
    return s.replace(/\s+/g, ' ').trim();
  }

  function computeScore(lang, userCode, goalCode, tags) {
    if (!userCode.trim()) return 0;
    const uClean = cleanCode(lang, userCode).replace(/'/g, '"');
    const gClean = cleanCode(lang, goalCode).replace(/'/g, '"');
    if (uClean === gClean) return 100;

    const codeTags = (tags || []).filter(t => !/[ぁ-んァ-ヶ一-龥]/.test(t) && gClean.toLowerCase().includes(t.toLowerCase()));
    let tagMatches = 0;
    codeTags.forEach(t => {
      if (uClean.toLowerCase().includes(t.toLowerCase())) tagMatches++;
    });
    const tagScore = codeTags.length > 0 ? (tagMatches / codeTags.length) * 60 : 60;

    const gWords = gClean.split(/[{};()\s,.$<>:"'=]+/).filter(w => w.length > 1);
    let wordMatches = 0;
    gWords.forEach(w => {
      if (uClean.includes(w)) wordMatches++;
    });
    const wordScore = gWords.length > 0 ? (wordMatches / gWords.length) * 40 : 40;

    return Math.min(100, Math.round(tagScore + wordScore));
  }

  function showSyntaxError(msg) {
    const box = document.getElementById('syntax-error-banner');
    box.textContent = `⚠️ 【構文エラー】${msg}`;
    box.style.display = 'block';
  }

  function hideSyntaxError() {
    document.getElementById('syntax-error-banner').style.display = 'none';
  }

  function updateProgressUI() {
    const lessons = getLessons(currentLang);
    const count = progress[currentLang].size;
    const total = lessons.length || 100;
    const pct = Math.round((count / total) * 100);

    document.getElementById('progress-lang-label').textContent = LANG_META[currentLang].label;
    document.getElementById('progress-bar-inner').style.width = pct + '%';
    document.getElementById('progress-text').textContent = `${count}/${total} (${pct}%)`;

    let totalCleared = 0;
    let totalAll = 0;
    for (const lang of Object.keys(LANG_META)) {
      const c = progress[lang].size;
      const len = getLessons(lang).length || (lang === 'combo' ? 500 : 100);
      totalCleared += c;
      totalAll += len;
      const tabEl = document.getElementById(`tab-count-${lang}`);
      if (tabEl) tabEl.textContent = `${c}/${len}`;
    }
    document.getElementById('total-progress-text').textContent = `合計 ${totalCleared}/${totalAll}`;
  }

  function updateCharCount() {
    const val = document.getElementById('code-editor').value;
    document.getElementById('char-count').textContent = `(${val.length} 文字)`;
  }

  // Global handlers for inline HTML events
  window.switchLanguage = switchLanguage;
  window.onSelectLesson = function (val) { loadLesson(parseInt(val, 10)); };
  window.prevLesson = function () { if (currentIndex > 0) loadLesson(currentIndex - 1); };
  window.nextLesson = function () {
    const lessons = getLessons(currentLang);
    if (currentIndex < lessons.length - 1) loadLesson(currentIndex + 1);
  };
  window.onEditorInput = function () { updateCharCount(); evaluateUserCode(); };
  window.runCurrentCode = function () { evaluateUserCode(); };
  window.resetCode = function () {
    const lesson = getLessons(currentLang)[currentIndex];
    if (lesson && confirm('現在のコードを初期状態にリセットしますか？')) {
      if (currentLang === 'combo') {
        const modes = lesson.modes || ['html', 'css'];
        modes.forEach(m => { comboBuffers[m] = (lesson.init && lesson.init[m]) || ''; });
        document.getElementById('code-editor').value = comboBuffers[activeComboFile] || '';
      } else {
        document.getElementById('code-editor').value = lesson.init || '';
      }
      updateCharCount();
      evaluateUserCode();
    }
  };
  window.openAnswerModal = function () {
    const lesson = getLessons(currentLang)[currentIndex];
    if (!lesson) return;
    document.getElementById('modal-title').textContent = `${lesson.title} の正解コード`;
    if (currentLang === 'combo') {
      const modes = lesson.modes || ['html', 'css'];
      document.getElementById('modal-code').textContent = modes
        .map(m => `/* === ${COMBO_FILE_LABELS[m]} === */\n${(lesson.goal && lesson.goal[m]) || ''}`)
        .join('\n\n');
    } else {
      document.getElementById('modal-code').textContent = lesson.goal || '';
    }
    document.getElementById('answer-modal').style.display = 'flex';
  };
  window.closeAnswerModal = function () {
    document.getElementById('answer-modal').style.display = 'none';
  };
  window.copyAnswerToEditor = function () {
    const lesson = getLessons(currentLang)[currentIndex];
    if (!lesson) return;
    if (currentLang === 'combo') {
      const modes = lesson.modes || ['html', 'css'];
      modes.forEach(m => { comboBuffers[m] = (lesson.goal && lesson.goal[m]) || ''; });
      document.getElementById('code-editor').value = comboBuffers[activeComboFile] || '';
    } else {
      document.getElementById('code-editor').value = lesson.goal || '';
    }
    updateCharCount();
    evaluateUserCode();
  };
  window.toggleRefHtml = function () {
    const pre = document.getElementById('ref-html-pre');
    const btn = document.getElementById('btn-ref-toggle');
    const hidden = pre.style.display === 'none';
    pre.style.display = hidden ? 'block' : 'none';
    btn.textContent = hidden ? '折りたたむ' : '展開する';
  };
  window.handleEditorKeydown = function (e) {
    if (e.key === 'Tab') {
      e.preventDefault();
      const el = e.target;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      el.value = el.value.substring(0, start) + '  ' + el.value.substring(end);
      el.selectionStart = el.selectionEnd = start + 2;
      onEditorInput();
    }
  };

  window.addEventListener('DOMContentLoaded', () => {
    loadState();
    document.body.setAttribute('data-lang', currentLang);
    document.querySelectorAll('.lang-tab').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === currentLang);
    });
    initLessonSelect();
    loadLesson(currentIndex);
  });
})();
