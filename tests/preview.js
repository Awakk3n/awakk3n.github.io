/* The admin page's chapter preview (assets/js/preview.js) against the real builder (build_site_data.py, markdown-it).
   Every chapter Markdown file in the repository is rendered both ways and the two results are compared block by block:
   the same headings, paragraphs, lists (and numbering), tables, code, quotes and inline formatting, with the same text.
   Links, images and the table's alignment are compared without their addresses: the preview never links or loads anything.
   The real "Google APM Prep" chapter (topic 4, which the deploy build generates) is part of the corpus when it is in the repository.

   Needs Python with markdown-it-py (PYTHON=… to choose) and Playwright.   Run: node preview.js [http://localhost:8080]
   (with no address it serves the repository itself). Exits 1 on any difference. */
const fs = require('fs'), path = require('path'), cp = require('child_process'), os = require('os');
const { launch, context } = require('./lib');
const root = path.resolve(__dirname, '..');

function findPython() {
  for (const p of process.env.PYTHON ? [process.env.PYTHON] : ['python', 'python3', 'py']) if (cp.spawnSync(p, ['-c', 'import markdown_it']).status === 0) return p;
  return null;
}
const python = findPython();
if (!python) { console.log('SKIP: no Python with markdown-it-py found (pip install markdown-it-py==4.3.0, or set PYTHON).'); process.exit(0); }

// the builder's own renderer, one call per file
const PY = `
import sys, json, pathlib
root = pathlib.Path(sys.argv[1]); sys.path.insert(0, str(root / 'scripts'))
import build_site_data as b
labels = b.extract_glossary_labels((root / 'resources' / '04_glossary.md').read_text(encoding='utf-8-sig'))
files = json.loads(pathlib.Path(sys.argv[2]).read_text(encoding='utf-8'))
out = {}
for f in files:
    out[f] = b.render_markdown((root / f).read_text(encoding='utf-8-sig'), labels)
pathlib.Path(sys.argv[3]).write_text(json.dumps({'labels': labels, 'html': out}), encoding='utf-8')
`;

const books = JSON.parse(fs.readFileSync(path.join(root, 'books.json'), 'utf8'));
const files = [];
books.forEach(b => (b.chapters || []).forEach(c => { if (c.kind !== 'full-book' && c.file && fs.existsSync(path.join(root, c.file))) files.push(c.file); }));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'preview-'));
fs.writeFileSync(path.join(tmp, 'files.json'), JSON.stringify(files)); fs.writeFileSync(path.join(tmp, 'run.py'), PY);
const r = cp.spawnSync(python, [path.join(tmp, 'run.py'), root, path.join(tmp, 'files.json'), path.join(tmp, 'out.json')], { encoding: 'utf8', maxBuffer: 1 << 28 });
if (r.status !== 0) { console.log('the builder failed:\n' + r.stdout + r.stderr); process.exit(1); }
const built = JSON.parse(fs.readFileSync(path.join(tmp, 'out.json'), 'utf8'));

// small hand-made cases for every construct (the corpus may not have them all)
const CASES = {
  'emphasis and code': 'A *one* and **two** and ***three***, `code`, ``co`de``, _under_, __dunder__, ~~gone~~, snake_case_word, 2*3*4, **bold *nested* bold**.\n',
  'links and images': 'See [a link](https://example.com/x "t"), [ref][r], [r], <https://auto.link>, ![alt text](pic.png), ![](x.png) and [[some-term]] and [[unknown-term]].\n\n[r]: https://example.com/ref\n',
  'escapes and entities': 'Price \\*not bold\\*, &amp; &lt;div&gt; &copy; &#169; \\# no heading, 1\\. not a list.\n\n<div>raw html</div>\n\nA <b>tag</b> inline.\n',
  'headings': '# One\n\n## Two ##\n\n### Three\n\nSetext one\n===\n\nSetext two\n---\n\n####### seven hashes\n\n#nospace\n',
  'lists': '- a\n- b\n  - nested\n  - nested two\n\n    para in nested\n- c\n\n1. one\n2. two\n3. three\n\n5. five\n6. six\n\n* x\n\n* loose\n\n+ plus\n',
  'ordered with paragraphs': '1. First\n\n   More of first.\n\n2. Second\n   - a\n   - b\n3. Third\n',
  'list lazy and breaks': '- item one\ncontinues lazily\n- item two\n\ntext after\n\n- a\n\n\n- b\n',
  'quote': '> quoted *text*\n> second line\n>\n> - list in quote\n> - two\n\n> a\n\n> b\nlazy\n',
  'code blocks': '```js\nlet a = 1 < 2;\n```\n\n~~~\ntilde\n~~~\n\n    indented code\n    second\n\n```\nunclosed fence\n',
  'tables': '| A | B | C |\n|---|:-:|--:|\n| 1 | **two** | `x|y` |\n| 3 | 4 | 5 |\n\nA | B\n--|--\nx | y\n\n| only header |\n|---|\n',
  'hard breaks': 'line one  \nline two\\\nline three\nline four\n',
  'rule': 'above\n\n---\n\n***\n\n___\n\nbelow\n'
};
const caseMd = Object.keys(CASES).map(k => CASES[k]);
fs.writeFileSync(path.join(tmp, 'cases.json'), JSON.stringify(Object.keys(CASES)));
const caseFiles = Object.keys(CASES).map((k, i) => { const f = path.join(tmp, 'case' + i + '.md'); fs.writeFileSync(f, CASES[k]); return f; });
// render the cases with the builder (absolute paths work because pathlib joins them as-is)
fs.writeFileSync(path.join(tmp, 'cfiles.json'), JSON.stringify(caseFiles));
const rc = cp.spawnSync(python, [path.join(tmp, 'run.py'), root, path.join(tmp, 'cfiles.json'), path.join(tmp, 'cout.json')], { encoding: 'utf8', maxBuffer: 1 << 28 });
if (rc.status !== 0) { console.log('the builder failed on the cases:\n' + rc.stderr); process.exit(1); }
const caseBuilt = JSON.parse(fs.readFileSync(path.join(tmp, 'cout.json'), 'utf8')).html;

// In the browser: the same signature for both DOMs (tags, text and list numbering; no addresses).
const COMPARE = () => {
  function sig(rootNode) {
    let s = '';
    (function walk(n) {
      if (n.nodeType === 3) { s += n.nodeValue.replace(/\s+/g, ' '); return; }
      if (n.nodeType !== 1) return;
      const tag = n.tagName.toLowerCase();
      if (tag === 'img') { s += '[image' + (n.getAttribute('alt') ? ': ' + n.getAttribute('alt') : '') + ']'; return; }
      if (tag === 'span' && n.classList.contains('preview-image')) { s += n.textContent; return; }
      if (tag === 'span' && /^term-|^$/.test(n.id || '') && !n.childNodes.length) return;      // anchors the builder adds
      s += '<' + tag + (tag === 'ol' && n.getAttribute('start') && n.getAttribute('start') !== '1' ? ' start=' + n.getAttribute('start') : '') + '>';
      n.childNodes.forEach(walk);
      s += '</' + tag + '>';
    })(rootNode);
    return s.replace(/\s*(<\/?[a-z0-9]+(?: start=\d+)?>)\s*/g, '$1').replace(/<\/?(thead|tbody)>/g, '').trim();
  }
  return window.__compare = function (md, html, labels) {
    const want = document.createElement('div'); want.innerHTML = html;
    const got = document.createElement('div'); got.appendChild(window.FieldPreview.render(md, { labels, dropFirstH1: true }));
    const a = sig(want), b = sig(got);
    if (a === b) return { ok: true, blocks: got.children.length };
    let i = 0; while (i < a.length && a[i] === b[i]) i++;
    return { ok: false, at: i, want: a.slice(Math.max(0, i - 90), i + 120), got: b.slice(Math.max(0, i - 90), i + 120) };
  };
};

(async () => {
  let server = null, base = process.argv[2];
  if (!base) {
    const port = 8890 + Math.floor(Math.random() * 90);
    server = cp.spawn('node', [path.join(__dirname, 'serve.js'), root, String(port)], { stdio: 'ignore' });
    base = 'http://localhost:' + port; await new Promise(r => setTimeout(r, 1200));
  }
  const browser = await launch(), fails = [], t0 = Date.now();
  try {
    const ctx = await context(browser, {}); const page = await ctx.newPage();
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(base + '/privacy.html', { waitUntil: 'load' });
    await page.addScriptTag({ url: base + '/assets/js/preview.js' });
    await page.evaluate(COMPARE);
    let identical = 0, total = 0, real = null;
    for (const f of files) {
      const md = fs.readFileSync(path.join(root, f), 'utf8').replace(/^\ufeff/, '');
      const res = await page.evaluate(([m, h, l]) => window.__compare(m, h, l), [md, built.html[f], built.labels]);
      total++; if (res.ok) identical++; else { fails.push(f); console.log('DIFF ' + f + ' at ' + res.at + '\n   builder: ' + JSON.stringify(res.want) + '\n   preview: ' + JSON.stringify(res.got)); }
      if (/^chapters\/b4-/.test(f)) real = { f, ok: res.ok, blocks: res.blocks, words: md.split(/\s+/).length };
    }
    console.log((fails.length ? 'FAIL ' : 'PASS ') + identical + ' of ' + total + ' chapters in the repository render the same as the builder');
    if (real) console.log((real.ok ? 'PASS ' : 'FAIL ') + 'the real topic-4 chapter (' + real.f + ', ' + real.words.toLocaleString() + ' words) renders the same as the builder' + (real.ok ? ' (' + real.blocks + ' top-level blocks)' : ''));
    if (real) {
      const h = built.html[real.f], n = re => (h.match(re) || []).length;
      console.log('     it contains: ' + [['bulleted lists', /<ul>/g], ['numbered lists', /<ol[ >]/g], ['tables', /<table>/g], ['code blocks', /<pre>/g], ['inline code', /<code>/g], ['quotes', /<blockquote>/g], ['rules', /<hr>/g], ['links', /<a /g], ['bold', /<strong>/g]].map(([k, re]) => n(re) + ' ' + k).join(', '));
    }
    if (!real) console.log('NOTE no managed topic in this checkout, so only the original books were compared');
    for (let k = 0; k < caseMd.length; k++) {
      const name = Object.keys(CASES)[k], res = await page.evaluate(([m, h, l]) => window.__compare(m, h, l), [CASES[name], caseBuilt[caseFiles[k]], built.labels]);
      const ok = res.ok; console.log((ok ? 'PASS ' : 'FAIL ') + 'case: ' + name); if (!ok) { fails.push('case ' + name); console.log('   builder: ' + JSON.stringify(res.want) + '\n   preview: ' + JSON.stringify(res.got)); }
    }
    // it must never create anything live: no anchors with an href, no images, no scripts, no event handlers, whatever the text says
    const evil = await page.evaluate(() => {
      const md = '# T\n\n[x](javascript:alert(1)) ![i](https://evil.example/p.png) <img src=x onerror=alert(1)> <script>alert(1)</script> <a href="https://evil.example">y</a>\n\n<iframe src="https://evil.example"></iframe>\n\n[ref]: https://evil.example\n\n- [z](https://evil.example)\n';
      const d = document.createElement('div'); d.appendChild(window.FieldPreview.render(md, {}));
      return { hrefs: d.querySelectorAll('[href],[src],[srcdoc],[action]').length, live: d.querySelectorAll('img,script,iframe,object,embed,form,link,style,svg,video,audio').length, handlers: [...d.querySelectorAll('*')].filter(e => [...e.attributes].some(a => /^on/i.test(a.name))).length, text: d.textContent };
    });
    const safe = evil.hrefs === 0 && evil.live === 0 && evil.handlers === 0 && /<script>alert\(1\)<\/script>/.test(evil.text) && /<iframe src=/.test(evil.text);
    console.log((safe ? 'PASS ' : 'FAIL ') + 'hostile text is shown as text: no href/src, no images, scripts, frames or handlers ' + JSON.stringify(evil.text.slice(0, 60)));
    if (!safe) fails.push('safety');
    // a long chapter is shown in pieces (the admin page adds a "Show more" button)
    const chunks = await page.evaluate(() => {
      const md = '# Long\n\n' + Array.from({ length: 400 }, (_, i) => 'Paragraph ' + i + '.').join('\n\n') + '\n';
      const doc = window.FieldPreview.parse(md, {}), box = document.createElement('div');
      const a = window.FieldPreview.renderInto(box, doc, 0, 150), n1 = box.children.length, b = window.FieldPreview.renderInto(box, doc, a, a + 150), n2 = box.children.length;
      const c = window.FieldPreview.renderInto(box, doc, b, b + 150), n3 = box.children.length, d = window.FieldPreview.renderInto(box, doc, c, c + 150);
      return { n1, n2, n3, blocks: doc.blocks.length, last: box.lastChild.textContent, a, b, c, d };
    });
    const piecesOk = chunks.n1 === 149 && chunks.n2 === 299 && chunks.n3 === 400 && chunks.d === chunks.blocks && chunks.last === 'Paragraph 399.';
    console.log((piecesOk ? 'PASS ' : 'FAIL ') + 'a long chapter renders in pieces and ends with its last paragraph ' + JSON.stringify(chunks)); if (!piecesOk) fails.push('pieces');
    console.log((errors.length ? 'FAIL ' : 'PASS ') + 'no page errors' + (errors.length ? ': ' + errors.join(' | ') : '')); if (errors.length) fails.push('errors');
  } finally { await browser.close(); if (server) server.kill(); fs.rmSync(tmp, { recursive: true, force: true }); }
  console.log((Date.now() - t0) / 1000 + 's');
  console.log(fails.length ? '\n' + fails.length + ' FAILED' : '\nALL PASSED');
  process.exit(fails.length ? 1 : 0);
})();
