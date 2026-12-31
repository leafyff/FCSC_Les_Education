# Бібліотеки переглядача

Сторонній код для `js/viewer.js`. Файли взято з пакетів npm
(<https://registry.npmjs.org/>) без змін; контрольні суми архівів звірено.
Ліцензія кожної бібліотеки — у файлі `LICENSE` поруч.

| Тека | Пакет | Версія | Для чого | Ліцензія |
|---|---|---|---|---|
| `markdown-it/` | markdown-it | 15.3.0 | розбір Markdown | MIT |
| `markdown-it-footnote/` | markdown-it-footnote | 4.2.0 | виноски `[^1]` | MIT |
| `mathjax/` | mathjax | 3.2.2 | формули LaTeX | Apache 2.0 |
| `prism/` | prismjs | 1.30.0 | підсвічування коду | MIT |
| `mermaid/` | mermaid | 13.0.0 | діаграми | MIT |

- **MathJax** — збірка `es5/tex-chtml-full.js`, а також шрифти
  `output/chtml/fonts/woff-v2/` і пакети TeX `input/tex/extensions/`: їх
  MathJax довантажує сам, коли вони потрібні. Версія 3 — та сама, що в Obsidian.
- **Prism** — один файл, складений із `components/prism-*.min.js` у такому
  порядку: core, markup, css, clike, javascript, c, cpp, csharp, java, python,
  sql, bash, shell-session, powershell, json, yaml, docker, mongodb, turtle,
  sparql, matlab, wolfram, latex, r, diff, ini, csv, http, markdown. Нову мову
  дописують у кінець файла, після тих, від яких вона залежить.
- **Mermaid** і Prism завантажуються лише тоді, коли в документі є діаграма
  або код.

Щоб оновити бібліотеку, замініть її файли й версію в таблиці, а потім
перегляньте в обох темах документ із формулами, кодом і діаграмою.
