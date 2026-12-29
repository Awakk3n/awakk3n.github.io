/* End-to-end check of the import logic against the real build (the repository itself is never changed).
   Copies the site to a temp folder, applies imports as the admin page would commit them, runs build_site_data.py and
   tests/check-links.js after each one, and proves the three original books are byte-identical throughout.
   Needs Python with markdown-it-py (set PYTHON=path to choose one). Skips with a message if there is none.
   Run:  node tests/import-e2e.js */
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process'), crypto = require('crypto'), assert = require('assert');
const root = path.resolve(__dirname, '..');
const I = require(path.join(root, 'assets', 'js', 'import-core.js'));

function findPython() {
  const tries = process.env.PYTHON ? [process.env.PYTHON] : ['python', 'python3', 'py'];
  for (const p of tries) {
    const r = cp.spawnSync(p, ['-c', 'import markdown_it'], { encoding: 'utf8' });
    if (r.status === 0) return p;
  }
  return null;
}
const python = findPython();
if (!python) { console.log('SKIP: no Python with markdown-it-py found (pip install markdown-it-py==4.3.0, or set PYTHON).'); process.exit(0); }

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'field-e2e-'));
const site = path.join(tmp, 'site');
const SKIP = new Set(['.git', 'node_modules', '_site', 'EntireWebSite']);
fs.mkdirSync(site);
for (const n of fs.readdirSync(root)) if (!SKIP.has(n)) fs.cpSync(path.join(root, n), path.join(site, n), { recursive: true });

let failures = 0;
function step(name, fn) { try { fn(); console.log('PASS ' + name); } catch (e) { failures++; console.log('FAIL ' + name + '\n     ' + String(e.message).split('\n').slice(0, 12).join('\n     ')); } }
const abs = p => path.join(site, p);
const rd = p => fs.readFileSync(abs(p), 'utf8');
const exists = p => fs.existsSync(abs(p));
const sh = (cmd, args) => cp.spawnSync(cmd, args, { cwd: site, encoding: 'utf8' });
function build() { const r = sh(python, ['scripts/build_site_data.py']); assert.strictEqual(r.status, 0, 'build failed:\n' + r.stdout + r.stderr); return r.stdout; }
function links() { const r = sh('node', ['tests/check-links.js']); assert.strictEqual(r.status, 0, 'check-links failed:\n' + r.stdout + r.stderr); return r.stdout; }
function listChapters() { return fs.readdirSync(abs('chapters')).map(f => 'chapters/' + f); }
function state() {
  const books = JSON.parse(rd('books.json')), files = { 'assets/data/audio-links.js': rd('assets/data/audio-links.js'), 'resources/04_glossary.md': rd('resources/04_glossary.md'), 'assets/data/resource-data.js': rd('assets/data/resource-data.js') };
  books.forEach(b => b.managed && b.chapters.forEach(c => { if (c.kind !== 'full-book' && exists(c.file)) files[c.file] = rd(c.file); }));
  return { books, files, paths: listChapters() };
}
function commit(plan) {                       // what the admin page's single commit does
  assert(plan.ok, 'plan blocked: ' + plan.blocked.join(' | '));
  plan.ops.forEach(op => { if (op.delete) fs.rmSync(abs(op.path), { force: true }); else { fs.mkdirSync(path.dirname(abs(op.path)), { recursive: true }); fs.writeFileSync(abs(op.path), op.content); } });
}
function originalsFingerprint() {              // every file that belongs to books 1-3
  const h = crypto.createHash('sha256'), books = JSON.parse(rd('books.json')).filter(b => !b.managed);
  const files = ['books.json'].filter(() => false);
  books.forEach(b => b.chapters.forEach(c => { files.push(c.file, c.contentFile); (c.contentParts || []).forEach(p => files.push(p)); }));
  [...new Set(files)].sort().forEach(f => { h.update(f); h.update(rd(f)); });
  h.update(JSON.stringify(books));
  return h.digest('hex');
}
const known = Object.keys(I.glossarySlugs(rd('resources/04_glossary.md')))[0];
const DOC = ['# Field guide', '', 'Opening note.', '', '## Getting started', '', 'Use [[' + known + ']] and see [the docs][d].', '', '### Install', '', 'Steps.', '',
  '```sh', '# a comment, not a heading', '```', '', '## Going deeper', '', 'Deeper text with a table:', '', '| a | b |', '|---|---|', '| 1 | 2 |', '', '## Wrap up', '', 'Done.', '', '[d]: https://example.com/docs', ''].join('\n');

let before, topicId;
step('baseline: the copy builds and passes the link check', () => { build(); links(); before = originalsFingerprint(); });

step('create a topic and import a file: build and link check pass', () => {
  const st = state(), t = I.createTopic(st.books, { title: 'E2E topic', tagline: 'tag', description: 'desc' }); topicId = t.topic.id;
  const r = I.splitMarkdown(DOC, { level: 2, fileName: 'guide.md', glossary: I.glossarySlugs(st.files['resources/04_glossary.md']) });
  const first = I.planImport({ books: t.books, files: st.files, paths: st.paths }, { topicId, sources: [{ name: 'guide.md', level: 2, drafts: r.sections, unpublished: r.unpublished, warnings: r.warnings, audio: { s2: 'https://youtu.be/abcDEF12345' } }] });
  commit(first);
  build(); const out = links();
  const ch = JSON.parse(rd('books.json')).find(b => b.id === topicId).chapters;
  assert.strictEqual(ch.filter(c => c.kind !== 'full-book').length, 4);
  ch.forEach(c => { assert(exists(c.file), c.file); assert(exists(c.contentFile), c.contentFile); });
  assert(/book-4-full-book|book-\d+-full-book/.test(rd(ch[0].contentFile)), 'complete book content generated');
  assert(rd('assets/data/audio-links.js').includes('"' + ch[2].id + '"') || rd('assets/data/audio-links.js').includes('book-' + topicId + '-ch-02'), 'audio link written');
  assert(/E2E topic/.test(rd('assets/data/library-data.js')), 'topic is in the site data');
});

step('the complete book is composed from the sections, with an anchor per section and no repeated title', () => {
  const full = rd('chapters/b' + topicId + '-00-complete-book.md');
  assert(full.startsWith('# E2E topic\n'));
  for (let i = 1; i <= 4; i++) assert(full.includes('<a id="book-' + topicId + '-ch-0' + i + '"></a>'), 'anchor ' + i);
  const html = listChapters().filter(f => /b\d+-00-complete-book.*content\.js$/.test(f)).map(rd).join('');   // the book is cut into parts at each # heading
  assert(/id=\\"book-\d+-ch-02\\"/.test(html), 'anchor reaches the rendered page');
  const sec = rd('chapters/b' + topicId + '-02-getting-started.content.js');
  assert(!/<h1>/.test(sec), 'section title is the page hero, not repeated in the body');
  assert(/<h2>Install<\/h2>/.test(sec), 'the ### became a ## sub-heading');
  assert(/href=\\"https:\/\/example\.com\/docs\\"/.test(sec), 'the [d]: link definition survived the split');
});

step('re-upload an edited file: replace, add, remove; stale files are deleted; build and link check pass', () => {
  const st = state(), edited = DOC.replace('Done.', 'Done, edited.').replace('## Going deeper', '## Going further').replace('## Getting started', '## Getting started\n\nA new line.');
  const r = I.splitMarkdown(edited, { level: 2, fileName: 'guide.md', glossary: I.glossarySlugs(st.files['resources/04_glossary.md']) });
  const plan = I.planImport(st, { topicId, sources: [{ name: 'guide.md', level: 2, drafts: r.sections, unpublished: r.unpublished, warnings: r.warnings }] });
  assert.deepStrictEqual(plan.report.removed.map(x => x.title), ['Going deeper']);
  assert.deepStrictEqual(plan.report.added.map(x => x.id), ['book-' + topicId + '-ch-05']);
  const goneFiles = plan.ops.filter(o => o.delete).map(o => o.path);
  assert(goneFiles.some(f => /\.content\.js$/.test(f)) && goneFiles.some(f => /\.md$/.test(f)), 'both the source and its generated file are deleted');
  commit(plan); build(); links();
  goneFiles.forEach(f => assert(!exists(f), f + ' should be gone'));
  assert.strictEqual(JSON.parse(rd('books.json')).find(b => b.id === topicId).chapters.filter(c => c.kind !== 'full-book').length, 4);
});

step('headings with <tags> or a leading "(" keep every word through the real build', () => {
  const st = state(), text = '## Using <div> tags\n\nUse the div element.\n\n## (Optional) Setup\n\nSetup words.\n';
  const r = I.splitMarkdown(text, { level: 2, fileName: 'tags.md' });
  const plan = I.planImport({ books: st.books, files: st.files, paths: st.paths }, { topicId, sources: [{ name: 'tags.md', level: 2, drafts: r.sections, unpublished: r.unpublished, warnings: r.warnings }] });
  commit(plan); build(); links();
  const ch = JSON.parse(rd('books.json')).find(b => b.id === topicId).chapters.filter(c => c.sourceFile === 'tags.md');
  assert.deepStrictEqual(ch.map(c => c.title), ['Using <div> tags', '(Optional) Setup']);
  assert(rd('assets/data/library-data.js').includes('Using <div> tags'), 'the title with its <div> is in the site data (the pages escape titles when showing them)');
  assert(rd('assets/data/search-index.js').includes('Using <div> tags'), 'and in the search index');
  assert(!/<div>\s*tags/.test(rd(ch[0].contentFile)), 'the built chapter does not contain it as a real tag');
});

step('a whole file kept as one chapter (don\'t split) builds: title from the # heading, other headings inside', () => {
  const st = state(), text = '# Whole Guide\n\nIntro words.\n\n## Part A\n\nA text.\n\n### Deep\n\nDeep text.\n\n## Part B\n\nB text.\n';
  const r = I.splitMarkdown(text, { level: 0, fileName: 'whole.md' });
  assert.strictEqual(r.sections.length, 1);
  const plan = I.planImport({ books: st.books, files: st.files, paths: st.paths }, { topicId, sources: [{ name: 'whole.md', level: 0, drafts: r.sections, unpublished: r.unpublished, warnings: r.warnings }] });
  commit(plan); build(); links();
  const ch = JSON.parse(rd('books.json')).find(b => b.id === topicId).chapters.filter(c => c.sourceFile === 'whole.md');
  assert.deepStrictEqual(ch.map(c => c.title), ['Whole Guide']);
  const html = rd(ch[0].contentFile);
  assert(/<h2[^>]*>Part A/.test(html) && /<h3[^>]*>Deep/.test(html) && /<h2[^>]*>Part B/.test(html), 'the other headings are sub-headings in the built chapter');
});

step('rename and reorder published sections, then re-upload the file: both are kept, through the real build', () => {
  const sections = () => JSON.parse(rd('books.json')).find(b => b.id === topicId).chapters.filter(c => c.kind !== 'full-book' && c.sourceFile === 'guide.md');
  const first = sections(), a = first[0], z = first[first.length - 1];
  const plan = I.planImport(state(), { topicId, rename: { [a.id]: 'A better first title' }, reorder: first.map(c => c.id).reverse() });
  commit(plan); build(); links();
  const now = sections();
  assert.deepStrictEqual(now.map(c => c.id), first.map(c => c.id).reverse(), 'the order changed, the ids did not');
  assert.strictEqual(now.find(c => c.id === a.id).title, 'A better first title');
  assert(/^# A better first title\n/.test(rd(a.file)), 'the section file has the new heading');
  const rendered = rd(now.find(c => c.id === a.id).contentFile);
  assert(!/<h1>A better first title/.test(rendered), 'the title is shown by the page, not repeated in the body');
  const complete = rd('chapters/b' + topicId + '-00-complete-book.md');
  assert(complete.indexOf('A better first title') > -1 && complete.indexOf('A better first title') > complete.indexOf(z.title), 'the complete book follows the new order and title');
  // upload the file again (unchanged apart from its headings): the new title and the site order stay
  const st = state(), edited = DOC.replace('Done.', 'Done, edited.').replace('## Going deeper', '## Going further').replace('## Getting started', '## Getting started\n\nA new line.');
  const r = I.splitMarkdown(edited, { level: 2, fileName: 'guide.md', glossary: I.glossarySlugs(st.files['resources/04_glossary.md']) });
  const topic = st.books.find(b => b.id === topicId), kept = I.rememberedEdits(topic, 'guide.md', r);
  const plan2 = I.planImport(st, { topicId, sources: [{ name: 'guide.md', level: 2, drafts: kept.drafts, unpublished: r.unpublished, warnings: r.warnings }] });
  commit(plan2); build(); links();
  const again = sections();
  const kept2 = again.map(c => c.id).filter(id => now.some(c => c.id === id)), was2 = now.map(c => c.id).filter(id => again.some(c => c.id === id));
  assert(again.some(c => c.title === 'A better first title') && kept2.join() === was2.join() && kept2.length >= 2, 'the rename and the order of the sections that were already there survive the re-upload');
});

step('remove the file: the topic empties, build and link check still pass', () => {
  const plan = I.planImport(state(), { topicId, removeSources: ['guide.md', 'tags.md', 'whole.md'] });
  commit(plan); build(); links();
  assert(!listChapters().some(f => f.indexOf('b' + topicId + '-00-complete-book') >= 0), 'the complete book and its generated parts are gone');
  assert.strictEqual(JSON.parse(rd('books.json')).find(b => b.id === topicId).chapters.length, 0);
});

step('after all of that, books 1-3 are byte-identical (sources, generated pages, catalogue entries)', () => {
  assert.strictEqual(originalsFingerprint(), before);
});

fs.rmSync(tmp, { recursive: true, force: true });
console.log(failures ? '\n' + failures + ' FAILED' : '\nALL PASSED');
process.exit(failures ? 1 : 0);
