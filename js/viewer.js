/* Переглядач .md файлів, як у режимі читання Obsidian.

   Сторінка-оболонка — view.html у теці дисципліни, документ задає параметр f:
   view.html?f=materials/labs/lab-01.md

   Порядок роботи: завантажити .md → markdown-it перетворює його на HTML
   (правила Obsidian дописані нижче) → із заголовків складається зміст
   ліворуч → MathJax малює формули, Prism підсвічує код, Mermaid малює
   діаграми. Важкі бібліотеки з vendor/ підвантажуються лише тоді, коли в
   документі є для них робота, тож текст видно одразу.

   Що підтримується і як додати документ — у README, «Перегляд .md файлів». */
(function () {
  "use strict";

  const VENDOR = new URL("../vendor/", document.currentScript.src).href;

  const page  = document.documentElement;
  const doc   = document.getElementById("doc");
  const list  = document.getElementById("toc-body");
  const bar   = document.getElementById("bar");
  const wide  = window.matchMedia("(min-width: 901px)");   // межа та сама, що в shell.css

  /* тека в materials/ → сторінка розділу, на яку веде «назад» */
  const SECTIONS = {
    lectures:   ["lectures.html",   "Лекції"],
    practice:   ["practice.html",   "Практичні"],
    labs:       ["labs.html",       "Лабораторні"],
    literature: ["literature.html", "Література"],
    other:      ["other.html",      "Інше"]
  };

  /* Obsidian пише над текстом ім'я файла. На сайті імена короткі й латиницею,
     тому practice-03.md підписуємо «Практичне заняття 3». */
  const FILES = { lecture: "Лекція", practice: "Практичне заняття", lab: "Лабораторна робота", project: "Проєкт" };

  function nameOf(file) {
    const m = /^([a-z]+)(?:-0*(\d+))?$/.exec(file);
    if (m && Object.hasOwn(FILES, m[1])) return FILES[m[1]] + (m[2] ? " " + m[2] : "");
    return /[^\x00-\x7F]/.test(file) ? file : "";            // своє ім'я кирилицею лишаємо як є
  }

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }

  /* --- Правила Obsidian для markdown-it ----------------------------------- */

  /* Символ $ чи $$ перед яким непарна кількість «\» — екранований. */
  function escaped(src, pos) {
    let n = 0;
    while (src.charCodeAt(pos - 1 - n) === 92) n++;
    return n % 2 === 1;
  }

  function find(src, what, from, to) {
    for (let i = src.indexOf(what, from); i >= 0 && i + what.length <= to; i = src.indexOf(what, i + 1)) {
      if (!escaped(src, i)) return i;
    }
    return -1;
  }

  /* $$ … $$ окремим блоком, на один чи кілька рядків. Вміст markdown не чіпає:
     там трапляються «=», «-» та «_» на початку рядка. */
  function mathBlock(state, start, end, silent) {
    const src = state.src;
    let pos = state.bMarks[start] + state.tShift[start];
    if (state.sCount[start] - state.blkIndent >= 4 || !src.startsWith("$$", pos)) return false;

    const parts = [];
    let line = start, close;
    pos += 2;
    while ((close = find(src, "$$", pos, state.eMarks[line])) < 0) {
      parts.push(src.slice(pos, state.eMarks[line]));
      if (++line >= end) return false;                       // пари немає — звичайний текст
      pos = state.bMarks[line] + state.tShift[line];
    }
    parts.push(src.slice(pos, close));

    const rest = src.slice(close + 2, state.eMarks[line]);
    if (line === start && rest.trim()) return false;         // $$…$$ посеред абзацу
    if (silent) return true;

    if (rest.trim()) {                                       // текст після $$ — новий абзац
      const gap = rest.length - rest.trimStart().length;
      state.bMarks[line] = close + 2;
      state.tShift[line] = gap;
      state.sCount[line] = state.blkIndent;
      state.line = line;
    } else {
      state.line = line + 1;
    }
    const t = state.push("math_block", "div", 0);
    t.block = true;
    t.content = parts.join("\n").trim();
    t.map = [start, state.line];
    return true;
  }

  /* $…$ у рядку: після відкривального $ і перед закривальним не може бути
     пробілу, а після закривального — цифри. Тому «від $5 до $10» лишається
     текстом. $$…$$ усередині абзацу — виносна формула. */
  function mathInline(state, silent) {
    const src = state.src, from = state.pos, max = state.posMax;
    if (src.charCodeAt(from) !== 36) return false;

    const block = src.charCodeAt(from + 1) === 36;
    let to;
    if (block) {
      to = find(src, "$$", from + 2, max);
      if (to < 0 || !src.slice(from + 2, to).trim()) {
        if (!silent) state.pending += "$$";
        state.pos += 2;
        return true;
      }
    } else {
      to = find(src, "$", from + 1, max);
      if (to < 0 || /\s/.test(src[from + 1] + src[to - 1]) || /\d/.test(src[to + 1])) return false;
    }
    if (!silent) {
      const t = state.push("math_inline", "span", 0);
      t.content = src.slice(from + (block ? 2 : 1), to).trim();
      t.meta = { block: block };
    }
    state.pos = to + (block ? 2 : 1);
    return true;
  }

  /* %% коментар %% — у документі його не видно */
  function commentBlock(state, start, end, silent) {
    const pos = state.bMarks[start] + state.tShift[start];
    if (!state.src.startsWith("%%", pos)) return false;
    if (state.src.slice(pos + 2, state.eMarks[start]).includes("%%")) return false;   // однорядковий
    if (silent) return true;
    let line = start + 1;
    while (line < end && !state.src.slice(state.bMarks[line], state.eMarks[line]).includes("%%")) line++;
    state.line = Math.min(line + 1, end);
    return true;
  }

  function commentInline(state) {
    if (!state.src.startsWith("%%", state.pos)) return false;
    const to = state.src.indexOf("%%", state.pos + 2);
    if (to < 0 || to >= state.posMax) return false;
    state.pos = to + 2;
    return true;
  }

  /* ==виділення== */
  function highlight(state, silent) {
    const src = state.src, from = state.pos, max = state.posMax;
    if (!src.startsWith("==", from) || /[\s=]/.test(src[from + 2] || " ")) return false;
    let to = -1;
    state.pos = from + 2;
    while (state.pos < max) {
      if (src.startsWith("==", state.pos) && !/\s/.test(src[state.pos - 1])) { to = state.pos; break; }
      state.md.inline.skipToken(state);                      // код і формули всередині — цілими
    }
    if (to < 0) { state.pos = from; return false; }
    if (!silent) {
      state.push("mark_open", "mark", 1);
      state.pos = from + 2;
      state.posMax = to;
      state.md.inline.tokenize(state);
      state.push("mark_close", "mark", -1);
    }
    state.pos = to + 2;
    state.posMax = max;
    return true;
  }

  /* [[Нотатка#Розділ|текст]] і ![[картинка.png|500]] */
  const MEDIA = [
    ["img",    /\.(png|jpe?g|gif|svg|webp|avif|bmp)$/i],
    ["video",  /\.(mp4|webm|ogv|mov)$/i],
    ["audio",  /\.(mp3|wav|m4a|ogg|flac)$/i],
    ["iframe", /\.pdf$/i]
  ];

  function pathOf(s) { return encodeURI(s).replace(/\?/g, "%3F"); }

  function wikilink(state, silent) {
    const src = state.src, embed = src[state.pos] === "!";
    const from = state.pos + (embed ? 1 : 0);
    if (!src.startsWith("[[", from)) return false;
    const to = src.indexOf("]]", from + 2);
    if (to < 0 || to >= state.posMax) return false;
    const body = src.slice(from + 2, to);
    if (!body.trim() || /[\n\[]/.test(body)) return false;

    if (!silent) {
      const cut = body.indexOf("|");
      const target = (cut < 0 ? body : body.slice(0, cut)).trim();
      const label = cut < 0 ? "" : body.slice(cut + 1).trim();
      const hash = target.indexOf("#");
      const file = hash < 0 ? target : target.slice(0, hash);
      const media = embed && MEDIA.find(function (m) { return m[1].test(file); });
      const t = state.push(media ? "embed" : "wikilink", "", 0);
      if (media) {
        t.meta = { tag: media[0], src: pathOf(file), size: label };
      } else {
        const named = /\.[a-z0-9]{1,5}$/i.test(file) ? file : file && file + ".md";
        t.meta = { href: pathOf(named) + (hash < 0 ? "" : "#" + encodeURIComponent(target.slice(hash + 1))) };
        t.content = label || target.replace(/^#/, "").replace(/#/g, " > ");
      }
    }
    state.pos = to + 2;
    return true;
  }

  /* #тег: перед ним пробіл або початок, серед знаків є хоч одна не цифра */
  function tag(state, silent) {
    const src = state.src, from = state.pos;
    if (src[from] !== "#" || (from > 0 && !/\s/.test(src[from - 1]))) return false;
    const m = /^#[\p{L}\p{N}_/-]+/u.exec(src.slice(from, state.posMax));
    if (!m || /^#\d+$/.test(m[0])) return false;
    if (!silent) state.push("tag", "", 0).content = m[0];
    state.pos += m[0].length;
    return true;
  }

  /* Виноски > [!note] і пункти-завдання - [ ]. Обидва — після розбору на
     блоки, але до розбору рядків, щоб розмітка всередині лишилася робочою. */
  function calloutsAndTasks(state) {
    const T = state.Token, out = [], open = [];
    const tokens = state.tokens;
    for (let i = 0; i < tokens.length; i++) {
      const t = tokens[i], body = tokens[i + 2];

      if (t.type === "list_item_open" && body && body.type === "inline") {
        const m = /^\[(.)\][ \t]+/.exec(body.content);
        if (m) {
          body.content = body.content.slice(m[0].length);
          t.meta = { task: m[1] };
          t.attrJoin("class", "task" + (m[1] === " " ? "" : " is-done"));
        }
      }

      if (t.type === "blockquote_open") {
        const m = body && body.type === "inline"
          && /^\[!([^\]\n|]+)[^\]\n]*\]([+-]?)[ \t]*([^\n]*)(?:\n|$)/.exec(body.content);
        open.push(!!m);
        if (m) {
          const type = m[1].trim().toLowerCase();
          t.type = "callout_open";
          t.meta = { type: type, fold: m[2] };
          out.push(t);
          const title = new T("inline", "", 0);
          title.content = m[3].trim() || type.charAt(0).toUpperCase() + type.slice(1);
          title.children = [];
          title.level = t.level + 2;
          out.push(new T("callout_title_open", "", 1), title, new T("callout_title_close", "", -1));
          out[out.length - 3].meta = out[out.length - 1].meta = t.meta;
          body.content = body.content.slice(m[0].length);
          if (!body.content.trim()) i += 3;                  // у першому абзаці була лише назва
          continue;
        }
      } else if (t.type === "blockquote_close" && open.pop()) {
        t.type = "callout_close";
      }
      out.push(t);
    }
    /* закривальному тегу треба знати, чи виноска згортається */
    const stack = [];
    out.forEach(function (t) {
      if (t.type === "callout_open") stack.push(t.meta);
      if (t.type === "callout_close") t.meta = stack.pop();
    });
    state.tokens = out;
  }

  /* ^мітка-блока в кінці абзацу: ціль для [[#^мітка-блока]] */
  function blockIds(state) {
    state.tokens.forEach(function (t) {
      const last = t.type === "inline" && t.children[t.children.length - 1];
      const m = last && last.type === "text" && /(?:^|\s)\^([A-Za-z0-9-]+)$/.exec(last.content);
      if (!m) return;
      last.content = last.content.slice(0, m.index);
      const a = new state.Token("html_inline", "", 0);
      a.content = '<a id="^' + m[1] + '"></a>';
      t.children.push(a);
    });
  }

  /* Кольори — як в Obsidian; значки Lucide (ISC), ними ж користується Obsidian. */
  const PEN    = '<path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/>';
  const BOARD  = '<rect width="8" height="4" x="8" y="2" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M12 11h4M12 16h4M8 11h.01M8 16h.01"/>';
  const INFO   = '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>';
  const TODO   = '<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>';
  const FLAME  = '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>';
  const CHECK  = '<path d="M20 6 9 17l-5-5"/>';
  const HELP   = '<circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3M12 17h.01"/>';
  const ALERT  = '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3ZM12 9v4M12 17h.01"/>';
  const CROSS  = '<path d="M18 6 6 18M6 6l12 12"/>';
  const ZAP    = '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>';
  const BUG    = '<rect width="8" height="14" x="8" y="6" rx="4"/><path d="m19 7-3 2M5 7l3 2M19 19l-3-2M5 19l3-2M20 13h-4M4 13h4M10 4l1 2M14 4l-1 2"/>';
  const LIST   = '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>';
  const QUOTE  = '<path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1zM15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/>';
  const KINDS = {
    note: ["blue", PEN], abstract: ["cyan", BOARD], info: ["blue", INFO], todo: ["blue", TODO],
    tip: ["cyan", FLAME], success: ["green", CHECK], question: ["orange", HELP], warning: ["orange", ALERT],
    failure: ["red", CROSS], danger: ["red", ZAP], bug: ["red", BUG], example: ["purple", LIST], quote: ["gray", QUOTE]
  };
  const SAME = {
    summary: "abstract", tldr: "abstract", hint: "tip", important: "tip", check: "success", done: "success",
    help: "question", faq: "question", caution: "warning", attention: "warning", fail: "failure",
    missing: "failure", error: "danger", cite: "quote"
  };

  function icon(paths, cls) {
    return '<svg class="' + cls + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + paths + "</svg>";
  }

  /* «300» або «300x200» — розмір картинки в пікселях */
  function sizeOf(s) {
    const m = /^(\d+)(?:x(\d+))?$/.exec((s || "").trim());
    return m ? ' width="' + m[1] + '"' + (m[2] ? ' height="' + m[2] + '"' : "") : "";
  }

  function makeParser() {
    const md = window.markdownit({ html: true, linkify: true, breaks: true });   // breaks: новий рядок — це <br>
    const esc = md.utils.escapeHtml, rules = md.renderer.rules;
    const stops = { alt: ["paragraph", "reference", "blockquote", "list"] };

    md.linkify.set({ fuzzyLink: false, fuzzyEmail: false });                     // посилання — лише з http(s)://
    md.use(window.markdownitFootnote);
    md.block.ruler.before("fence", "math_block", mathBlock, stops);
    md.block.ruler.before("fence", "comment_block", commentBlock, stops);
    md.inline.ruler.before("escape", "math_inline", mathInline);
    md.inline.ruler.before("escape", "comment_inline", commentInline);
    md.inline.ruler.before("escape", "highlight", highlight);
    md.inline.ruler.before("link", "wikilink", wikilink);
    md.inline.ruler.before("escape", "tag", tag);
    md.core.ruler.after("block", "callouts_tasks", calloutsAndTasks);
    md.core.ruler.after("inline", "block_ids", blockIds);

    rules.math_block = function (t, i) { return '<div class="math is-block">' + esc(t[i].content) + "</div>\n"; };
    rules.math_inline = function (t, i) {
      return '<span class="math' + (t[i].meta.block ? " is-block" : "") + '">' + esc(t[i].content) + "</span>";
    };
    rules.tag = function (t, i) { return '<span class="md-tag">' + esc(t[i].content) + "</span>"; };
    rules.wikilink = function (t, i) { return '<a href="' + esc(t[i].meta.href) + '">' + esc(t[i].content) + "</a>"; };
    rules.embed = function (t, i) {
      const m = t[i].meta, src = ' src="' + esc(m.src) + '"';
      if (m.tag === "img") return '<img class="embed"' + src + sizeOf(m.size) + ' alt="' + esc(sizeOf(m.size) ? "" : m.size) + '">';
      if (m.tag === "iframe") return '<iframe class="pdf"' + src + ' title="' + esc(decodeURI(m.src)) + '"></iframe>';
      return "<" + m.tag + src + " controls></" + m.tag + ">";
    };
    rules.image = function (t, i, options, env, self) {
      const alt = self.renderInlineAsText(t[i].children, options, env);
      const cut = alt.lastIndexOf("|");
      const size = sizeOf(cut < 0 ? alt : alt.slice(cut + 1));                   // ![підпис|300](…) і ![300](…)
      const text = size ? alt.slice(0, Math.max(cut, 0)) : alt;
      return '<img src="' + esc(t[i].attrGet("src")) + '"' + size + ' alt="' + esc(text) + '">';
    };
    rules.list_item_open = function (t, i, options, env, self) {
      const task = t[i].meta && t[i].meta.task;
      return self.renderToken(t, i, options)
        + (task ? '<input type="checkbox" disabled' + (task === " " ? "" : " checked") + ">" : "");
    };
    rules.table_open  = function () { return '<div class="table" tabindex="0">\n<table>\n'; };
    rules.table_close = function () { return "</table>\n</div>\n"; };
    rules.fence = function (t, i) {
      const lang = (t[i].info.trim().split(/\s+/)[0] || "").toLowerCase();
      if (lang === "mermaid") return '<pre class="diagram">' + esc(t[i].content) + "</pre>\n";
      return '<div class="code"><pre tabindex="0"><code' + (lang ? ' class="language-' + esc(lang) + '"' : "") + ">"
        + esc(t[i].content) + "</code></pre></div>\n";
    };
    rules.callout_open = function (t, i) {
      const m = t[i].meta, kind = KINDS[SAME[m.type] || m.type] || KINDS.note;
      return "<" + (m.fold ? "details" : "div") + ' class="callout is-' + kind[0] + '"' + (m.fold === "+" ? " open" : "") + ">\n";
    };
    rules.callout_close = function (t, i) { return "</div>\n</" + (t[i].meta.fold ? "details" : "div") + ">\n"; };
    rules.callout_title_open = function (t, i) {
      const m = t[i].meta, kind = KINDS[SAME[m.type] || m.type] || KINDS.note;
      return "<" + (m.fold ? "summary" : "div") + ' class="callout-title">' + icon(kind[1], "callout-ico") + "<span>";
    };
    rules.callout_title_close = function (t, i) {
      return "</span></" + (t[i].meta.fold ? "summary" : "div") + '>\n<div class="callout-body">\n';
    };
    return md;
  }

  /* --- Адреси ------------------------------------------------------------- */

  /* Приймаємо лише .md з materials/ цієї ж дисципліни: посилання на переглядач
     не має показати студентові під виглядом сайту чужий текст. */
  function docUrl() {
    const raw = new URLSearchParams(location.search).get("f");
    if (!raw) return null;
    const base = new URL(".", location.href);
    const url = new URL(raw.split("/").map(encodeURIComponent).join("/"), base);
    const ours = url.origin === base.origin && url.pathname.startsWith(base.pathname + "materials/");
    return ours && /\.md$/i.test(url.pathname) ? url : null;
  }

  /* посилання з документа на інший .md відкриває його теж у переглядачі */
  function viewerLink(url) {
    const m = /^(.*\/)(materials\/.+)$/.exec(url.pathname);
    if (!m) return url.href;
    const f = decodeURIComponent(m[2]).split("/").map(encodeURIComponent).join("/");
    return m[1] + "view.html?f=" + f + url.hash;
  }

  function decode(s) {
    try { return decodeURIComponent(s); } catch (e) { return s; }
  }

  /* для порівняння заголовка з посиланням на нього: лише літери й цифри */
  function plain(s) { return s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ""); }

  function heading(name, root) {
    const id = decode(name);
    const exact = Array.from(root.querySelectorAll("[id]")).find(function (n) { return n.id === id; });
    if (exact) return exact;
    const want = plain(id.split("#").pop());                 // [[#Розділ#Підрозділ]] — остання частина
    return want && Array.from(root.querySelectorAll("h1, h2, h3, h4, h5, h6"))
      .find(function (h) { return plain(h.dataset.src || h.textContent) === want; }) || null;
  }

  /* --- Обробка готового HTML ---------------------------------------------- */

  /* Усе це робиться ще в <template>: там картинки не вантажаться, тож браузер
     не просить їх за неправильною адресою. */

  function nameHeadings(root) {
    /* розділ «print» не має отримати той самий id, що й кнопка друку */
    const used = new Set(Array.from(document.querySelectorAll("[id]"), function (n) { return n.id; }));
    root.querySelectorAll("h1, h2, h3, h4, h5, h6").forEach(function (h) {
      const slug = h.textContent.trim().toLowerCase()
        .replace(/[^\p{L}\p{N}\s_-]/gu, "").trim().replace(/\s+/g, "-") || "розділ";
      let id = slug;
      for (let n = 1; used.has(id); n++) id = slug + "-" + n;
      used.add(id);
      h.id = id;
      h.dataset.src = h.textContent;                         // формули ще у вигляді TeX, як у [[#…]]
    });
  }

  function fixLinks(root, base) {
    root.querySelectorAll("a[href]").forEach(function (a) {
      const raw = a.getAttribute("href");
      if (raw.startsWith("#")) {
        const h = heading(raw.slice(1), root);
        if (h) a.setAttribute("href", "#" + encodeURIComponent(h.id));
        return;
      }
      let url;
      try { url = new URL(raw, base); } catch (e) { return; }
      if (!/^https?:$/.test(url.protocol)) return;
      if (url.origin === location.origin && /\.md$/i.test(url.pathname)) {
        a.href = viewerLink(url);
      } else {
        a.href = url.href;
        a.target = "_blank";
        a.rel = "noopener";
      }
    });
  }

  /* Obsidian знаходить картинку за самим іменем, де б вона не лежала. На сайті
     шукаємо в теці extra/ біля документа й поряд із ним. Повертає обіцянку,
     що всі картинки вже завантажено: до того висота сторінки ще зміниться. */
  function fixMedia(root, base) {
    const waits = [];
    root.querySelectorAll("img[src], video[src], audio[src], iframe[src]").forEach(function (n) {
      const src = n.getAttribute("src");
      if (/^([a-z]+:|\/)/i.test(src)) return;
      const name = src.split("/").pop();
      const order = n.className === "embed" && name === src ? ["extra/" + name, name]
        : [src, "extra/" + src, name, "extra/" + name];
      const tries = Array.from(new Set(order.map(function (p) { return new URL(p, base).href; })));
      n.src = tries.shift();
      if (n.localName === "iframe") return;
      waits.push(new Promise(function (ok) {
        n.addEventListener(n.localName === "img" ? "load" : "loadedmetadata", ok);
        n.addEventListener("error", function () {
          if (tries.length) { n.src = tries.shift(); return; }
          n.replaceWith(el("span", "md-lost", "Немає файла " + decode(name)));
          ok();
        });
      }));
    });
    return Promise.all(waits);
  }

  function addCopyButtons(root) {
    if (!navigator.clipboard) return;
    root.querySelectorAll(".code").forEach(function (box) {
      const btn = el("button", "code-copy", "Копіювати");
      btn.type = "button";
      btn.addEventListener("click", function () {
        navigator.clipboard.writeText(box.querySelector("code").textContent).then(function () {
          btn.textContent = "Скопійовано";
          setTimeout(function () { btn.textContent = "Копіювати"; }, 1600);
        }, function () { btn.textContent = "Не вдалося"; });
      });
      box.append(btn);
    });
  }

  /* Спойлер, як у відгуках Steam: <span class="spoiler">відповідь</span>.
     Мишка показує текст, поки стоїть на ньому, а натискання (також палець,
     Enter і пробіл) лишає його відкритим. */
  function setSpoiler(s, open) {
    s.classList.toggle("is-open", open);
    s.setAttribute("aria-expanded", String(open));
    if (open) { s.removeAttribute("aria-label"); } else { s.setAttribute("aria-label", "Приховано, натисніть, щоб показати"); }
  }

  function addSpoilers(root) {
    root.querySelectorAll(".spoiler").forEach(function (s) {
      s.tabIndex = 0;
      s.setAttribute("role", "button");
      /* у клітинці закриваємо всю її ширину: довжина смужки підказувала б відповідь */
      const cell = s.closest("td");
      if (cell && cell.textContent.trim() === s.textContent.trim()) s.classList.add("is-cell");
      setSpoiler(s, false);
      s.addEventListener("pointerenter", function (e) { if (e.pointerType === "mouse") s.classList.add("is-near"); });
      s.addEventListener("pointerleave", function () { s.classList.remove("is-near"); });
      s.addEventListener("click", function (e) {
        const open = s.classList.contains("is-open");
        if (open && (e.target.closest("a, button") || !getSelection().isCollapsed)) return;   // посилання, "Копіювати" або виділення
        e.preventDefault();
        setSpoiler(s, !open);
      });
      s.addEventListener("keydown", function (e) {
        if (e.target !== s || (e.key !== "Enter" && e.key !== " ")) return;
        e.preventDefault();
        setSpoiler(s, !s.classList.contains("is-open"));
      });
    });
  }

  /* --- Зміст ліворуч ------------------------------------------------------ */

  let heads = [];                                            // { h, link, up } у порядку документа

  function buildToc() {
    const top = el("ul", "toc-list");
    const stack = [{ level: 0, box: top, item: null }];
    heads = Array.from(doc.querySelectorAll("h1, h2, h3, h4, h5, h6"))
      .filter(function (h) { return h.textContent.trim() && !h.closest(".callout, blockquote, .md-title"); })
      .map(function (h) {
        /* рівні можуть починатися з ### і перестрибувати — дивимося лише, хто глибший */
        const level = Number(h.localName[1]);
        while (stack[stack.length - 1].level >= level) stack.pop();
        const parent = stack[stack.length - 1];

        const li = el("li"), row = el("div", "toc-row"), a = el("a");
        a.href = "#" + encodeURIComponent(h.id);
        h.childNodes.forEach(function (n) { a.append(n.cloneNode(true)); });
        a.querySelectorAll(".footnote-ref, img").forEach(function (n) { n.remove(); });
        a.querySelectorAll("a").forEach(function (n) { n.replaceWith(...n.childNodes); });
        a.querySelectorAll("br").forEach(function (n) { n.replaceWith(" "); });
        row.append(a);
        li.append(row);
        if (!parent.box) {                                   // перший підрозділ — з'являється стрілка
          parent.box = el("ul");
          parent.item.append(parent.box);
          const fold = el("button", "toc-fold");
          fold.type = "button";
          parent.item.firstChild.prepend(fold);
          setFold(parent.item, true);
        }
        parent.box.append(li);
        stack.push({ level: level, box: null, item: li });
        return { h: h, link: a, up: parent.item };
      });

    list.replaceChildren(heads.length ? top : el("p", "toc-none", "У документі немає заголовків"));
    document.getElementById("toc-all").hidden = !list.querySelector(".toc-fold");
  }

  function setFold(li, open) {
    const btn = li.querySelector(".toc-fold");
    li.classList.toggle("is-shut", !open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", (open ? "Згорнути: " : "Розгорнути: ") + li.querySelector("a").textContent);
  }

  list.addEventListener("click", function (e) {
    const fold = e.target.closest(".toc-fold");
    if (fold) {
      const li = fold.closest("li");
      setFold(li, li.classList.contains("is-shut"));
      spy();
    } else if (e.target.closest("a") && !wide.matches) {
      showToc(false);
    }
  });

  document.getElementById("toc-all").addEventListener("click", function () {
    const shut = this.dataset.shut !== "1";
    list.querySelectorAll(".toc-fold").forEach(function (b) { setFold(b.closest("li"), !shut); });
    this.dataset.shut = shut ? "1" : "";
    this.textContent = shut ? "розгорнути все" : "згорнути все";
    spy();
  });

  /* Поточний розділ — останній заголовок, що вже дійшов до верхньої смуги.
     Після переходу за посиланням позначеним лишається саме обраний розділ, аж
     доки сторінку не прокрутять: останні розділи до верху не доїжджають. */
  let pinned = -1, pinnedAt = null, marked = null, reached = -1;

  function pin(h) {
    pinned = heads.findIndex(function (x) { return x.h === h; });
    pinnedAt = null;
  }

  document.addEventListener("click", function (e) {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    pin(document.getElementById(decode(a.hash.slice(1))));
    requestAnimationFrame(spy);
  });

  function spy() {
    if (!heads.length) return;
    let lo = 0, hi = heads.length;
    const edge = bar.offsetHeight + 28;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (heads[mid].h.getBoundingClientRect().top <= edge) { lo = mid + 1; } else { hi = mid; }
    }
    reached = pinned >= 0 ? pinned : lo - 1;
    let link = heads[Math.max(reached, 0)].link;
    for (let li = link.closest(".is-shut > ul"); li; li = link.closest(".is-shut > ul")) {
      link = li.parentNode.querySelector("a");               // гілку згорнуто — позначаємо її саму
    }
    if (link === marked) return;
    if (marked) marked.removeAttribute("aria-current");
    link.setAttribute("aria-current", "true");
    marked = link;

    const r = link.getBoundingClientRect(), box = list.getBoundingClientRect();
    if (r.top < box.top + 8) list.scrollTop -= box.top + 40 - r.top;
    if (r.bottom > box.bottom - 8) list.scrollTop += r.bottom - box.bottom + 40;
  }

  /* Адреса стежить за розділом, який читають: після оновлення сторінки (телефон
     сам вивантажує фонові вкладки) документ відкриється на ньому ж, а
     скопійоване посилання вестиме саме сюди. */
  function noteSection() {
    const hash = reached >= 0 ? heads[reached].link.hash : "";
    if (hash !== location.hash) history.replaceState(null, "", hash || location.pathname + location.search);
  }

  /* [[цей самий файл#Розділ]] або адреса, виправлена вручну: браузер шукає лише
     точний id, а в Obsidian розділ називають його заголовком */
  window.addEventListener("hashchange", function () {
    const name = location.hash.slice(1), h = name && heading(name, doc);
    if (h && h.id !== decode(name)) jump();
  });

  let waiting = false, quiet = 0;
  window.addEventListener("scroll", function () {
    clearTimeout(quiet);
    if (heads.length) quiet = setTimeout(noteSection, 300);  // коли гортання вщухло
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(function () {
      waiting = false;
      if (pinnedAt === null) pinnedAt = window.scrollY;      // це сам перехід
      if (Math.abs(window.scrollY - pinnedAt) > 4) pinned = -1;
      spy();
    });
  }, { passive: true });

  /* Широкий екран: панель стоїть поряд, вибір «сховати» запам'ятовується.
     Вузький: панель виїжджає поверх тексту й закривається після вибору. */
  const btn = document.getElementById("toc-btn");

  function showToc(on) {
    if (wide.matches) {
      page.classList.toggle("toc-off", !on);
      try { localStorage.setItem("fcsc-toc", on ? "" : "off"); } catch (e) { /* приватне вікно */ }
    } else {
      page.classList.toggle("toc-open", on);
      if (on) { list.querySelector("a[aria-current]")?.focus({ preventScroll: true }); } else { btn.focus({ preventScroll: true }); }
    }
    btn.setAttribute("aria-expanded", String(on));
    if (on) { marked = null; spy(); }
  }

  function tocShown() {
    return wide.matches ? !page.classList.contains("toc-off") : page.classList.contains("toc-open");
  }

  btn.addEventListener("click", function () { showToc(!tocShown()); });
  document.getElementById("toc-shade").addEventListener("click", function () { showToc(false); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !wide.matches && tocShown()) showToc(false);
  });
  wide.addEventListener("change", function () {
    page.classList.remove("toc-open");
    btn.setAttribute("aria-expanded", String(tocShown()));
  });
  try {
    if (localStorage.getItem("fcsc-toc") === "off") page.classList.add("toc-off");
  } catch (e) { /* приватне вікно */ }
  btn.setAttribute("aria-expanded", String(tocShown()));

  /* --- Формули, код, діаграми --------------------------------------------- */

  function script(path, id) {
    return new Promise(function (ok, fail) {
      const s = el("script");
      if (id) s.id = id;
      s.src = VENDOR + path;
      s.onload = ok;
      s.onerror = function () { fail(new Error("не завантажено " + path)); };
      document.head.append(s);
    });
  }

  /* дати браузеру вдихнути; setTimeout у фоновій вкладці чекав би по секунді */
  function pause() {
    return new Promise(function (ok) {
      const c = new MessageChannel();
      c.port1.onmessage = function () { c.port1.close(); ok(); };
      c.port2.postMessage(0);
    });
  }

  async function drawMath(nodes) {
    if (!nodes.length) return;
    window.MathJax = { startup: { typeset: false }, options: { enableMenu: false } };
    await script("mathjax/tex-chtml-full.js", "MathJax-script");
    await window.MathJax.startup.promise;
    const mj = window.MathJax, sheet = mj.startup.document;

    /* Однакові формули (а $x_{1}$ трапляється сотні разів) малюємо один раз.
       Визначення макросів змінюють зміст наступних формул — тоді все заново. */
    const done = new Map();
    async function draw(n) {
      const tex = n.textContent, display = n.classList.contains("is-block");
      const key = (display ? "D" : "I") + tex;
      let out = done.get(key);
      if (!out) {
        try {
          out = await mj.tex2chtmlPromise(tex, { display: display });
        } catch (e) {                                        // лишається запис TeX, решта малюється далі
          console.error(tex, e);
          n.classList.add("is-drawn");
          return;
        }
        if (/\\(re)?newcommand|\\(re)?newenvironment|\\def\b|\\let\b|\\require\b|\\DeclareMathOperator/.test(tex)) {
          done.clear();
        } else {
          done.set(key, out);
        }
      }
      n.replaceChildren(out.parentNode ? out.cloneNode(true) : out);
      n.classList.add("is-drawn");
    }

    /* Спершу те, що зараз на екрані, далі — з початку до кінця. */
    const hot = [];
    const eye = new IntersectionObserver(function (seen) {
      seen.forEach(function (s) { if (s.isIntersecting) hot.push(s.target); });
    }, { rootMargin: "60% 0px" });
    nodes.forEach(function (n) { eye.observe(n); });

    const line = document.getElementById("progress");
    let next = 0, count = 0, since = performance.now();
    while (count < nodes.length) {
      let n = hot.shift();
      while (n && n.classList.contains("is-drawn")) n = hot.shift();
      while (!n) { const c = nodes[next++]; if (!c.classList.contains("is-drawn")) n = c; }
      eye.unobserve(n);
      await draw(n);
      count++;
      if (performance.now() - since > 30 || count === nodes.length) {
        sheet.clear();
        sheet.updateDocument();                              // стилі нових символів
        line.style.transform = "scaleX(" + count / nodes.length + ")";
        await pause();
        since = performance.now();
      }
    }
    eye.disconnect();
    line.classList.add("is-done");
    fitWide();
    new ResizeObserver(fitWide).observe(doc);
  }

  /* Формула в рядку, що не вміщується в сторінку, прокручується сама, а не
     разом з усім текстом. У таблиці прокручується вся таблиця. */
  let room = 0;

  function fitWide() {
    if (doc.clientWidth === room) return;                    // змінилася лише висота
    room = doc.clientWidth;
    doc.querySelectorAll(".is-wide").forEach(function (n) { n.classList.remove("is-wide"); });
    const edge = doc.getBoundingClientRect().right + 1;
    Array.from(doc.querySelectorAll(".math:not(.is-block)"))
      .filter(function (n) { return n.getBoundingClientRect().right > edge && !n.closest(".table"); })
      .forEach(function (n) { n.classList.add("is-wide"); });
  }

  const LANGS = { postgresql: "sql", postgres: "sql", pgsql: "sql", psql: "sql", tsql: "sql", mongosh: "mongodb", mongo: "mongodb", console: "bash" };

  async function drawCode(nodes) {
    if (!nodes.length) return;
    window.Prism = { manual: true };
    await script("prism/prism.min.js");
    for (const code of nodes) {
      const lang = code.className.slice("language-".length);
      if (LANGS[lang]) code.className = "language-" + LANGS[lang];
      window.Prism.highlightElement(code);
      await pause();
    }
  }

  /* Клас у діаграм не mermaid: на такому бібліотека запускається сама, ще до
     того, як ми задамо тему. */
  async function drawDiagrams(nodes) {
    if (!nodes.length) return;
    await script("mermaid/mermaid.min.js");
    const dark = getComputedStyle(page).colorScheme.includes("dark");
    window.mermaid.initialize({ startOnLoad: false, securityLevel: "strict", theme: dark ? "dark" : "neutral" });
    await window.mermaid.run({ nodes: nodes, suppressErrors: true });
  }

  /* --- Відкрити документ --------------------------------------------------- */

  function status(title, text) {
    doc.replaceChildren(el("p", "md-status-title", title), el("p", "md-status", text));
    doc.removeAttribute("aria-busy");
    page.classList.add("is-empty", "toc-off");              // змісту немає — панель зайва
  }

  function jump() {
    const h = location.hash.length > 1 && heading(location.hash.slice(1), doc);
    if (!h) return;
    h.scrollIntoView();
    pin(h);
    pinnedAt = window.scrollY;
    spy();
  }

  async function start() {
    const url = docUrl();
    const folder = url && url.pathname.split("/materials/")[1].split("/")[0];
    const back = SECTIONS[folder];
    if (back) {
      const a = document.getElementById("back");
      a.href = back[0];
      a.textContent = back[1];
      a.parentNode.classList.add("has-back");
    }
    if (location.protocol === "file:") {
      status("Переглядач працює лише через сайт",
        "Браузер не дає сторінці, відкритій просто з диска, читати сусідні файли. Відкрийте документ на сайті або запустіть локальний сервер (див. README).");
      return;
    }
    if (!url) {
      status("Документ не вказано", "Поверніться до розділу й оберіть документ зі списку.");
      return;
    }

    let text;
    try {
      const r = await fetch(url, { cache: "no-cache" });      // після оновлення файла студент бачить новий
      if (!r.ok) throw new Error(String(r.status));
      text = (await r.text()).replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
    } catch (e) {
      const lost = e.message === "404";
      status(lost ? "Такого документа немає" : "Не вдалося завантажити документ",
        lost ? "Файла " + decode(url.pathname.split("/").pop()) + " на сайті немає. Можливо, його перейменували."
             : "Перевірте з’єднання й оновіть сторінку.");
      return;
    }

    /* властивості нотатки (YAML між ---) не показуємо, з них береться лише title */
    let named = "";
    const props = /^---\n([\s\S]*?)\n---[ \t]*(?:\n|$)/.exec(text);
    if (props) {
      text = text.slice(props[0].length);
      const t = /^title:[ \t]*(.+)$/m.exec(props[1]);
      named = t ? t[1].trim().replace(/^(["'])(.*)\1$/, "$2") : "";
    }

    const box = el("template");
    box.innerHTML = makeParser().render(text);
    nameHeadings(box.content);
    fixLinks(box.content, url);
    const pictures = fixMedia(box.content, url);
    addCopyButtons(box.content);
    addSpoilers(box.content);
    doc.replaceChildren(box.content);
    doc.removeAttribute("aria-busy");

    /* назва: title із властивостей → ім'я файла й тема (єдиний заголовок #) → перший # */
    const file = decode(url.pathname.split("/").pop()).replace(/\.md$/i, "");
    const tops = doc.querySelectorAll("h1"), topic = tops.length ? tops[0].textContent.trim() : "";
    let own = named ? "" : nameOf(file);
    if (plain(topic).startsWith(plain(own))) own = "";       // «# Лабораторна робота №5…» уже все каже
    const title = named || (own && tops.length === 1 ? own + ". " + topic : own) || topic || file;
    const over = own || (tops.length ? "" : named);          // те, чого немає в самому тексті
    if (over) doc.prepend(el("h1", "md-title", over));
    const name = document.getElementById("doc-title");
    name.textContent = name.title = title;                   // довгу назву обрізано, цілу видно в підказці
    document.title = title + document.title.slice(document.title.indexOf(" — "));

    buildToc();
    spy();
    jump();

    let touched = false;
    ["wheel", "touchmove", "keydown", "pointerdown"].forEach(function (type) {
      window.addEventListener(type, function () { touched = true; }, { passive: true, once: true });
    });

    const jobs = [
      drawMath(Array.from(document.querySelectorAll("#toc-body .math, #doc .math"))),
      drawCode(Array.from(doc.querySelectorAll("pre > code[class]"))),
      drawDiagrams(Array.from(doc.querySelectorAll("pre.diagram"))),
      pictures
    ];
    ready = Promise.allSettled(jobs).then(function (all) {
      all.forEach(function (r) { if (r.status === "rejected") console.error(r.reason); });
      if (!touched) jump();                                  // формули змінили висоту — повертаємося до розділу
      page.classList.add("is-ready");
    });
  }

  /* --- Друк ---------------------------------------------------------------- */

  let ready = Promise.resolve();

  /* друкуємо, коли намальовано всі формули */
  document.getElementById("print").addEventListener("click", function () {
    const label = this.querySelector("span"), was = label.textContent;
    label.textContent = "Зачекайте…";
    ready.then(function () {
      label.textContent = was;
      window.print();
    });
  });

  /* На папері нічого не розгорнеш і не прокрутиш: згорнуте розкриваємо, а
     формули й таблиці, ширші за аркуш, зменшуємо. На А4 вміщується стільки
     ж, скільки на широкому екрані, — 836 px (кегль для друку — у viewer.css). */
  const SHEET = 836;
  let undo = [];

  window.addEventListener("beforeprint", function () {
    doc.querySelectorAll("details:not([open])").forEach(function (d) {
      d.open = true;
      undo.push(function () { d.open = false; });
    });
    doc.querySelectorAll(".math.is-block, .math.is-wide, .table").forEach(function (n) {
      if (n.scrollWidth <= SHEET) return;
      n.style.fontSize = 100 * SHEET / n.scrollWidth + "%";
      undo.push(function () { n.style.fontSize = ""; });
    });
  });

  window.addEventListener("afterprint", function () {
    undo.forEach(function (back) { back(); });
    undo = [];
  });

  start().catch(function (e) {                               // наприклад, не завантажилася бібліотека
    console.error(e);
    status("Не вдалося показати документ", "Перевірте з’єднання й оновіть сторінку.");
  });
})();
