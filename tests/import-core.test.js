/* Tests for assets/js/import-core.js (no browser, no dependencies).
   Run:  node tests/import-core.test.js      (from the repository root or from tests/; exits 1 on any failure) */
const fs = require('fs'), path = require('path'), assert = require('assert');
const root = path.resolve(__dirname, '..');
const I = require(path.join(root, 'assets', 'js', 'import-core.js'));
const read = f => fs.readFileSync(path.join(root, f), 'utf8');

const allBooks = JSON.parse(read('books.json'));
const realBooks = allBooks.filter(b => !b.managed);        // the original books only: tests never depend on topics added later
const RESOURCES = read('assets/data/resource-data.js');
// Audio links of topics added later are dropped for the same reason: a new test topic reuses their section ids.
const originalIds = new Set(realBooks.map(b => b.id));
const AUDIO = read('assets/data/audio-links.js').replace(/^window\.FIELD_AUDIO_LINKS\["book-(\d+)-[^\n]*\n/gm, (line, id) => originalIds.has(Number(id)) ? line : '');
const GLOSSARY = read('resources/04_glossary.md');
const gloss = I.glossarySlugs(GLOSSARY);

let passed = 0; const failed = [];
function test(name, fn) { try { fn(); passed++; console.log('PASS ' + name); } catch (e) { failed.push(name); console.log('FAIL ' + name + '\n     ' + String(e.message).split('\n').join('\n     ')); } }

/* ---------- helpers ---------- */
function newTopic(books, title) { const r = I.createTopic(books || realBooks, { title: title || 'Test topic', tagline: 'A tagline', description: 'A description' }); assert(r.ok, 'topic created'); return r; }
function stateFor(books, files) { return { books, files: Object.assign({ 'assets/data/audio-links.js': AUDIO, 'resources/04_glossary.md': GLOSSARY, 'assets/data/resource-data.js': RESOURCES }, files || {}) }; }
function drafts(md, level, name) { return I.splitMarkdown(md, { level: level || 1, fileName: name || 'notes.md', glossary: gloss }); }
function src(res, name, extra) { return Object.assign({ name: name || 'notes.md', level: res.level, drafts: res.sections, unpublished: res.unpublished, warnings: res.warnings }, extra || {}); }
// run an import and return the next state (books + files), like a commit would
function run(st, req) {
  const plan = I.planImport(st, req);
  assert(plan.ok, 'plan should be ok, blocked: ' + plan.blocked.join(' | '));
  return { plan, state: { books: plan.books, files: I.applyOps(st.files, plan.ops) } };
}
const regularOf = (books, id) => books.find(b => b.id === id).chapters.filter(c => c.kind !== 'full-book');
const codes = w => w.map(x => x.code);

const DOC = [
  '# The Book', '', 'Opening words of the book.', '',
  '## Alpha', '', 'Alpha text with a [[' + Object.keys(gloss)[0] + ']] term.', '', '### Alpha detail', '', 'More alpha.', '',
  '## Beta', '', 'Beta text.', '', '```bash', '# not a heading', '## also not', '```', '',
  '## Gamma', '', 'Gamma text.', ''
].join('\n');

/* ================= reading structure ================= */
test('headings: code blocks, #hashtags, indented code and closing hashes are handled', () => {
  const lines = ['# A #', '#hashtag is text', '    # indented code', '```', '# in fence', '```', '~~~~', '## in tilde fence', '~~~~', '## B ##   ', '#', '####### seven'];
  const h = I.scan(lines).headings.map(x => x.level + ':' + x.text);
  assert.deepStrictEqual(h, ['1:A', '2:B', '1:']);
});

test('headings: a one-line paragraph underlined with === or --- is a heading; lists and tables are not', () => {
  const h = I.scan(['Title', '=====', '', 'Sub', '---', '', '- item', '---', '', '| a | b |', '|---|---|']).headings.map(x => x.level + ':' + x.text);
  assert.deepStrictEqual(h, ['1:Title', '2:Sub']);
});

/* ================= splitting ================= */
test('split at #: the file title is a section; split at ##: the title line is listed, not silently dropped', () => {
  const a = drafts(DOC, 1);
  assert.strictEqual(a.sections.length, 1);                              // only one "#" heading
  assert.strictEqual(a.sections[0].title, 'The Book');
  const b = drafts(DOC, 2);
  assert.deepStrictEqual(b.sections.map(s => s.title), ['The Book', 'Alpha', 'Beta', 'Gamma']);   // opening text keeps the title
  assert.strictEqual(b.unpublished.length, 0);
});

test('split at ##: "# Title" with no text of its own is listed under not-published and in a warning', () => {
  const r = drafts('# Only a title\n\n## One\n\nText one.\n\n## Two\n\nText two.\n', 2);
  assert.deepStrictEqual(r.sections.map(s => s.title), ['One', 'Two']);
  assert.strictEqual(r.unpublished.length, 1);
  assert.strictEqual(r.unpublished[0].kind, 'heading-only');
  assert(/Only a title/.test(r.unpublished[0].text));
  assert(codes(r.warnings).includes('skipped-heading'));
});

test('split at ##: sub-headings move up one level so every section looks like a normal chapter; text is unchanged', () => {
  const r = drafts(DOC, 2), alpha = r.sections.find(s => s.title === 'Alpha');
  assert(/^# Alpha\n/.test(alpha.md));
  assert(/\n## Alpha detail\n/.test(alpha.md), 'the ### became ##');
  assert(/More alpha\./.test(alpha.md));
});

test('a "#" inside a code block never starts a section', () => {
  const r = drafts(DOC, 2), beta = r.sections.find(s => s.title === 'Beta');
  assert(/# not a heading/.test(beta.md) && /## also not/.test(beta.md), 'code kept intact, headings inside code not shifted');
  assert.strictEqual(r.sections.length, 4);
});

test('text before the first heading becomes its own section; a file with no headings is one section named after the file', () => {
  const r = drafts('Some opening text.\n\n## First\n\nBody.\n', 2, '01_my-notes.md');
  assert.deepStrictEqual(r.sections.map(s => s.title), ['My notes', 'First']);
  const none = drafts('Just words here, no headings.\n', 1, 'plain_file.md');
  assert.strictEqual(none.sections.length, 1);
  assert.strictEqual(none.sections[0].title, 'Plain file');
  assert(codes(none.warnings).includes('no-headings'));
});

test('front matter is not published but is listed, and the word check still balances', () => {
  const r = drafts('---\ntitle: X\ntags: [a]\n---\n# Real\n\nBody text.\n', 1);
  assert.strictEqual(r.sections.length, 1);
  assert.strictEqual(r.unpublished[0].kind, 'front-matter');
  assert(!codes(r.warnings).includes('words-lost'));
});

test('a link written as [text][label] keeps its [label]: url line when the file is split', () => {
  const r = drafts('# Doc\n\n## One\n\nSee [the site][s].\n\n## Two\n\nNo links.\n\n[s]: https://example.com/\n', 2);
  const one = r.sections.find(s => s.title === 'One'), two = r.sections.find(s => s.title === 'Two');
  assert(/\[s\]: https:\/\/example\.com\//.test(one.md), 'definition copied into the section that uses it');
  assert(codes(r.warnings).includes('copied-links'));
  assert(!/example\.com/.test(two.md.replace(/\n\[s\]:.*$/m, '')) || two.md.indexOf('See') < 0);
});

test('setext headings (Title / =====) split like # headings', () => {
  const r = drafts('First\n=====\n\nText a.\n\nSecond\n======\n\nText b.\n', 1);
  assert.deepStrictEqual(r.sections.map(s => s.title), ['First', 'Second']);
});

test('NO TEXT IS LOST: all 85 real chapters, split at # and at ##, balance to the word', () => {
  let files = 0, sections = 0;
  realBooks.forEach(b => b.chapters.forEach(c => {
    if (c.kind === 'full-book') return;
    const text = read(c.file);
    [1, 2].forEach(level => {
      const r = I.splitMarkdown(text, { level, fileName: path.basename(c.file) });
      assert(!codes(r.warnings).includes('words-lost'), c.file + ' level ' + level + ': ' + (r.warnings.find(w => w.code === 'words-lost') || {}).message);
      assert.strictEqual(r.stats.accountedWords, r.stats.inputWords, c.file);
      assert(r.sections.length >= 1);
      files++; sections += r.sections.length;
    });
  }));
  console.log('     (' + files + ' splits, ' + sections + ' sections checked)');
});

test('merging keeps every word: the second title becomes a ## heading and its sub-headings move down', () => {
  const r = drafts(DOC, 2), a = r.sections[1], b = r.sections[2];
  const m = I.mergeDrafts([a, b]);
  assert(/\n## Beta\n/.test(m.md) && /Alpha text/.test(m.md) && /Beta text/.test(m.md));
  assert.strictEqual(m.words, a.words + b.words);
  assert.deepStrictEqual(m.sourceHeadings, ['Alpha', 'Beta']);
});

test('rename keeps the old heading for matching; merge/rename/exclude do not change the input', () => {
  const r = drafts(DOC, 2), a = r.sections[1], before = JSON.stringify(a);
  const n = I.renameDraft(a, 'Alpha, renamed');
  assert.strictEqual(n.title, 'Alpha, renamed'); assert(/^# Alpha, renamed\n/.test(n.md)); assert.deepStrictEqual(n.sourceHeadings, ['Alpha']);
  I.excludeDraft(a, true); assert.strictEqual(JSON.stringify(a), before);
});

/* ================= warnings ================= */
test('leftovers are reported with line numbers and never removed', () => {
  const md = '# T\n\n-e \\newpage\n\nchunk 3 of 5\n\nsay continue to get the rest\n\n```\n-e inside code is fine\n```\n';
  const r = drafts(md, 1);
  assert.deepStrictEqual(codes(r.warnings).filter(c => c !== 'words-lost').sort(), ['chunk', 'echo-e', 'newpage', 'say-continue'].sort());
  assert(r.sections[0].md.includes('-e \\newpage') && r.sections[0].md.includes('say continue'), 'text kept');
  const nl = drafts('# T\n\nA page break: \\newpage here\n', 1);
  assert(codes(nl.warnings).includes('newpage'));
});

test('[[terms]] missing from the glossary are reported (they would fail the link check); known ones and code spans are fine', () => {
  const known = Object.keys(gloss)[0];
  const r = drafts('# T\n\nGood [[' + known + ']] and bad [[no-such-term-xyz]] and code `[[also-bad]]`.\n', 1);
  const w = r.warnings.filter(x => x.code === 'unknown-term');
  assert.strictEqual(w.length, 1);
  assert.deepStrictEqual(w[0].terms, ['no-such-term-xyz']);
});

test('over 99 sections: warned, and the import is blocked', () => {
  const md = Array.from({ length: 100 }, (_, i) => '# S' + (i + 1) + '\n\ntext ' + (i + 1) + '\n').join('\n');
  const r = drafts(md, 1);
  assert(codes(r.warnings).includes('too-many-sections'));
  const t = newTopic();
  const plan = I.planImport(stateFor(t.books), { topicId: t.topic.id, sources: [src(r)] });
  assert(!plan.ok && plan.blocked.length);
});

/* ================= topics ================= */
test('a new topic gets the next id, the accent cycle, and is marked managed', () => {
  assert.deepStrictEqual(realBooks.map(b => b.id), [1, 2, 3], 'the three original books are the only unmanaged ones');
  const t4 = newTopic(), t5 = newTopic(t4.books, 'Fifth'), t6 = newTopic(t5.books, 'Sixth'), t7 = newTopic(t6.books, 'Seventh');
  assert.deepStrictEqual([t4, t5, t6, t7].map(t => t.topic.id), [4, 5, 6, 7]);
  assert.deepStrictEqual([t4, t5, t6, t7].map(t => t.topic.accent), ['mint', 'blue', 'amber', 'mint']);
  assert(t4.topic.managed === true && t4.topic.slug === 'book-4');
  assert(!I.createTopic(realBooks, { title: '  ' }).ok);
});

test('the original three books are refused; so is any topic not created by the admin page', () => {
  const md = drafts(DOC, 2);
  [1, 2, 3].forEach(id => {
    const plan = I.planImport(stateFor(realBooks), { topicId: id, sources: [src(md)] });
    assert(!plan.ok && plan.ops.length === 0 && /cannot be changed here/.test(plan.blocked[0]), 'topic ' + id);
  });
  assert(!I.planImport(stateFor(realBooks), { topicId: 99, sources: [] }).ok);
});

test('books.json writes back byte for byte in the builder\'s format', () => {
  assert.strictEqual(I.serializeBooks(allBooks), read('books.json').replace(/\r\n/g, '\n'));
});

/* ================= importing ================= */
test('first import: ids, numbers, words, files, source file, complete-book entry', () => {
  const t = newTopic(), res = drafts(DOC, 2);
  const { plan, state } = run(stateFor(t.books), { topicId: 4, sources: [src(res)] });
  const ch = regularOf(state.books, 4);
  assert.deepStrictEqual(ch.map(c => c.id), ['book-4-ch-01', 'book-4-ch-02', 'book-4-ch-03', 'book-4-ch-04']);
  assert.deepStrictEqual(ch.map(c => c.label), ['01', '02', '03', '04']);
  assert.deepStrictEqual(ch.map(c => c.num), [1, 2, 3, 4]);
  assert(ch.every(c => c.sourceFile === 'notes.md' && c.readUrl === 'read.html?chapter=' + c.id && /^chapters\/b4-0\d-[a-z0-9-]+\.md$/.test(c.file)));
  assert(ch.every(c => c.words === I.countWords(state.files[c.file])), 'words match the saved text');
  assert.strictEqual(plan.report.added.length, 4);
  const topic = state.books.find(b => b.id === 4), full = topic.chapters[0];
  assert.strictEqual(full.kind, 'full-book'); assert.strictEqual(full.id, 'book-4-full-book'); assert.strictEqual(full.file, 'chapters/b4-00-complete-book.md');
  assert.strictEqual(full.words, ch.reduce((s, c) => s + c.words, 0));
  assert.strictEqual(topic.nextSection, 5);
  assert.deepStrictEqual(topic.sources['notes.md'], { level: 2, excluded: [] });
});

test('re-uploading the same file changes nothing: same ids, nothing replaced', () => {
  const t = newTopic(), first = run(stateFor(t.books), { topicId: 4, sources: [src(drafts(DOC, 2))] });
  const second = run(first.state, { topicId: 4, sources: [src(drafts(DOC, 2))] });
  assert.strictEqual(second.plan.report.unchanged.length, 4);
  assert.strictEqual(second.plan.report.added.length + second.plan.report.replaced.length + second.plan.report.removed.length, 0);
  assert.deepStrictEqual(regularOf(second.state.books, 4).map(c => c.id), regularOf(first.state.books, 4).map(c => c.id));
  assert(!second.plan.ops.some(o => /\.md$/.test(o.path)), 'no section file is rewritten');
});

test('re-upload: edited text is "replaced" under the same id; a new heading gets a new id; a missing one is removed', () => {
  const t = newTopic(), first = run(stateFor(t.books), { topicId: 4, sources: [src(drafts(DOC, 2))] });
  const idOf = title => regularOf(first.state.books, 4).find(c => c.title === title).id;
  const edited = DOC.replace('Beta text.', 'Beta text, now edited.').replace('## Gamma', '## Delta').replace('Gamma text.', 'Delta text.');
  const { plan, state } = run(first.state, { topicId: 4, sources: [src(drafts(edited, 2))] });
  assert.deepStrictEqual(plan.report.replaced.map(r => r.title), ['Beta']);
  assert.strictEqual(plan.report.replaced[0].id, idOf('Beta'));
  assert.deepStrictEqual(plan.report.added.map(r => r.title), ['Delta']);
  assert.deepStrictEqual(plan.report.removed.map(r => r.title), ['Gamma']);
  assert.strictEqual(plan.report.added[0].id, 'book-4-ch-05', 'a new id, not the removed one');
  assert(plan.ops.some(o => o.delete && o.path === first.state.books.find(b => b.id === 4).chapters.find(c => c.title === 'Gamma').file), 'the removed section file is deleted');
  assert(!(state.files[first.state.books.find(b => b.id === 4).chapters.find(c => c.title === 'Gamma').file]));
});

test('ids are never reused: remove the last section, import a new one, it gets the next unused number', () => {
  const t = newTopic(), first = run(stateFor(t.books), { topicId: 4, sources: [src(drafts('# A\n\nx\n\n# B\n\ny\n', 1))] });
  const dropB = run(first.state, { topicId: 4, sources: [src(drafts('# A\n\nx\n', 1))] });
  assert.deepStrictEqual(dropB.plan.report.removed.map(r => r.id), ['book-4-ch-02']);
  const addC = run(dropB.state, { topicId: 4, sources: [src(drafts('# A\n\nx\n\n# C\n\nz\n', 1))] });
  assert.deepStrictEqual(addC.plan.report.added.map(r => r.id), ['book-4-ch-03']);
});

test('reordering the headings in the file ("Use the file\'s order") changes positions, not ids', () => {
  const t = newTopic(), first = run(stateFor(t.books), { topicId: 4, sources: [src(drafts('# A\n\na\n\n# B\n\nb\n\n# C\n\nc\n', 1))] });
  const { state, plan } = run(first.state, { topicId: 4, sources: [src(drafts('# C\n\nc\n\n# A\n\na\n\n# B\n\nb\n', 1), 'notes.md', { useFileOrder: true })] });
  const ch = regularOf(state.books, 4);
  assert.deepStrictEqual(ch.map(c => c.title), ['C', 'A', 'B']);
  assert.deepStrictEqual(ch.map(c => c.id), ['book-4-ch-03', 'book-4-ch-01', 'book-4-ch-02']);
  assert.deepStrictEqual(ch.map(c => c.label), ['01', '02', '03']);
  assert.strictEqual(plan.report.unchanged.length, 3);
});

test('a heading changed in the file is a different section unless you say it is the same one (override keeps the id)', () => {
  const t = newTopic(), first = run(stateFor(t.books), { topicId: 4, sources: [src(drafts('# Intro\n\nhello\n', 1))] });
  const renamed = drafts('# Introduction\n\nhello again\n', 1);
  const plain = I.planImport(first.state, { topicId: 4, sources: [src(renamed)] });
  assert.strictEqual(plain.report.added.length, 1); assert.strictEqual(plain.report.removed.length, 1);
  const kept = run(first.state, { topicId: 4, sources: [src(renamed, 'notes.md', { map: { s1: 'book-4-ch-01' } })] });
  assert.deepStrictEqual(kept.plan.report.replaced.map(r => r.id), ['book-4-ch-01']);
  assert.strictEqual(kept.plan.report.removed.length, 0);
  assert.strictEqual(regularOf(kept.state.books, 4)[0].title, 'Introduction');
  assert.deepStrictEqual(regularOf(kept.state.books, 4)[0].sourceHeadings, ['Introduction']);
});

test('headings match despite case, punctuation and "Chapter 3:" / "3." prefixes', () => {
  assert.strictEqual(I.headingKey('Chapter 3: The Plan!'), I.headingKey('the plan'));
  assert.strictEqual(I.headingKey('4. The Plan'), I.headingKey('The  PLAN'));
  assert.notStrictEqual(I.headingKey('The Plan'), I.headingKey('The Planet'));
  const t = newTopic(), first = run(stateFor(t.books), { topicId: 4, sources: [src(drafts('# 1. Setup\n\na\n\n# 2. Launch\n\nb\n', 1))] });
  const again = run(first.state, { topicId: 4, sources: [src(drafts('# Launch\n\nb\n\n# Setup\n\na\n', 1))] });
  assert.strictEqual(again.plan.report.added.length + again.plan.report.removed.length, 0);
});

test('two sections with the same heading are matched in order', () => {
  const t = newTopic(), first = run(stateFor(t.books), { topicId: 4, sources: [src(drafts('# Notes\n\nfirst\n\n# Notes\n\nsecond\n', 1))] });
  assert(codes(I.splitMarkdown('# Notes\n\nfirst\n\n# Notes\n\nsecond\n', { level: 1 }).warnings).includes('duplicate-title'));
  const again = run(first.state, { topicId: 4, sources: [src(drafts('# Notes\n\nfirst\n\n# Notes\n\nsecond CHANGED\n', 1))] });
  assert.deepStrictEqual(again.plan.report.replaced.map(r => r.id), ['book-4-ch-02']);
  assert.strictEqual(again.plan.report.unchanged.length, 1);
});

test('merged sections: the first id survives, the other is removed and never reused, no words lost', () => {
  const t = newTopic(), first = run(stateFor(t.books), { topicId: 4, sources: [src(drafts('# A\n\naaa words\n\n# B\n\nbbb words\n\n# C\n\nccc\n', 1))] });
  const r = drafts('# A\n\naaa words\n\n# B\n\nbbb words\n\n# C\n\nccc\n', 1);
  const merged = I.mergeDrafts([r.sections[0], r.sections[1]]);
  const out = run(first.state, { topicId: 4, sources: [Object.assign(src(r), { drafts: [merged, r.sections[2]] })] });
  assert.deepStrictEqual(regularOf(out.state.books, 4).map(c => c.id), ['book-4-ch-01', 'book-4-ch-03']);
  assert.deepStrictEqual(out.plan.report.removed.map(x => x.id), ['book-4-ch-02']);
  assert(/bbb words/.test(out.state.files[regularOf(out.state.books, 4)[0].file]));
  assert.strictEqual(out.state.books.find(b => b.id === 4).nextSection, 4);
});

test('excluded sections are not published but are reported, and remembered per file', () => {
  const t = newTopic(), r = drafts('# A\n\naaa\n\n# B\n\nbbb\n', 1);
  const { plan, state } = run(stateFor(t.books), { topicId: 4, sources: [Object.assign(src(r), { drafts: [r.sections[0], I.excludeDraft(r.sections[1])] })] });
  assert.deepStrictEqual(regularOf(state.books, 4).map(c => c.title), ['A']);
  assert.deepStrictEqual(plan.report.excluded.map(x => x.title), ['B']);
  assert.deepStrictEqual(state.books.find(b => b.id === 4).sources['notes.md'].excluded, ['B']);
});

test('not-published items (title only, front matter) travel into the report', () => {
  const t = newTopic(), r = drafts('---\na: b\n---\n# Title only\n\n## One\n\nx\n', 2);
  const { plan } = run(stateFor(t.books), { topicId: 4, sources: [src(r)] });
  assert.deepStrictEqual(plan.report.unpublished.map(u => u.kind).sort(), ['front-matter', 'heading-only']);
});

test('uploading under another name can replace a file\'s sections ("replaces"); removing a file removes its sections', () => {
  const t = newTopic(), first = run(stateFor(t.books), { topicId: 4, sources: [src(drafts('# A\n\na\n\n# B\n\nb\n', 1), 'old-name.md')] });
  const moved = run(first.state, { topicId: 4, sources: [src(drafts('# A\n\na\n\n# B\n\nb2\n', 1), 'new-name.md', { replaces: 'old-name.md' })] });
  assert.deepStrictEqual(moved.plan.report.replaced.map(r => r.id), ['book-4-ch-02']);
  assert(regularOf(moved.state.books, 4).every(c => c.sourceFile === 'new-name.md'));
  assert(moved.state.books.find(b => b.id === 4).sources['new-name.md'] && !moved.state.books.find(b => b.id === 4).sources['old-name.md']);
  const gone = run(moved.state, { topicId: 4, removeSources: ['new-name.md'] });
  assert.strictEqual(regularOf(gone.state.books, 4).length, 0);
  assert(!gone.state.books.find(b => b.id === 4).chapters.some(c => c.kind === 'full-book'), 'no sections: no complete book');
  assert.strictEqual(gone.state.books.find(b => b.id === 4).nextSection, 3);
});

test('two files in one topic: re-uploading one leaves the other untouched', () => {
  const t = newTopic(), a = run(stateFor(t.books), { topicId: 4, sources: [src(drafts('# A1\n\na\n\n# A2\n\nb\n', 1), 'a.md')] });
  const b = run(a.state, { topicId: 4, sources: [src(drafts('# B1\n\nc\n', 1), 'b.md')] });
  const a2 = run(b.state, { topicId: 4, sources: [src(drafts('# A1\n\na\n\n# A1b\n\nnew\n\n# A2\n\nb\n', 1), 'a.md')] });
  const ch = regularOf(a2.state.books, 4);
  assert.deepStrictEqual(ch.map(c => c.title), ['A1', 'A1b', 'A2', 'B1']);
  assert.strictEqual(ch.find(c => c.title === 'B1').id, 'book-4-ch-03');
  assert.deepStrictEqual(a2.plan.report.added.map(x => x.id), ['book-4-ch-04']);
  assert(!a2.plan.ops.some(o => o.path === ch.find(c => c.title === 'B1').file), 'B1 file not rewritten');
});

test('explicit order must list every section once; ids stay', () => {
  const t = newTopic(), first = run(stateFor(t.books), { topicId: 4, sources: [src(drafts('# A\n\na\n\n# B\n\nb\n', 1))] });
  const ok = run(first.state, { topicId: 4, order: ['book-4-ch-02', 'book-4-ch-01'] });
  assert.deepStrictEqual(regularOf(ok.state.books, 4).map(c => c.id + ':' + c.label), ['book-4-ch-02:01', 'book-4-ch-01:02']);
  assert(!I.planImport(first.state, { topicId: 4, order: ['book-4-ch-01'] }).ok);
});

test('the input state is never changed by planning', () => {
  const t = newTopic(), st = stateFor(t.books), before = JSON.stringify(st);
  I.planImport(st, { topicId: 4, sources: [src(drafts(DOC, 2))] });
  assert.strictEqual(JSON.stringify(st), before);
});

test('an import never touches the three original books: no operation names their files, and their entries are identical', () => {
  const t = newTopic(), { plan, state } = run(stateFor(t.books), { topicId: 4, sources: [src(drafts(DOC, 2))] });
  plan.ops.forEach(o => assert(o.path === 'books.json' || /^chapters\/b4-/.test(o.path) || o.path === 'assets/data/audio-links.js', 'unexpected path ' + o.path));
  [1, 2, 3].forEach(id => assert.strictEqual(JSON.stringify(state.books.find(b => b.id === id)), JSON.stringify(realBooks.find(b => b.id === id))));
});

/* ================= audio ================= */
test('audio: a filled box adds, a different link replaces, an empty box changes nothing', () => {
  const t = newTopic(), r = drafts('# A\n\na\n\n# B\n\nb\n', 1);
  const first = run(stateFor(t.books), { topicId: 4, sources: [src(r, 'notes.md', { audio: { s1: 'https://youtu.be/abcDEF12345', s2: '   ' } })] });
  const map1 = I.readAudio(first.state.files['assets/data/audio-links.js']);
  assert.strictEqual(map1['book-4-ch-01'], 'https://youtu.be/abcDEF12345');
  assert.strictEqual(map1['book-4-ch-02'], undefined);
  assert.deepStrictEqual(first.plan.report.audio.added.map(a => a.id), ['book-4-ch-01']);
  // same upload, empty box: keeps the link
  const keep = run(first.state, { topicId: 4, sources: [src(drafts('# A\n\na\n\n# B\n\nb\n', 1), 'notes.md', { audio: { s1: '' } })] });
  assert.strictEqual(I.readAudio(keep.state.files['assets/data/audio-links.js'])['book-4-ch-01'], 'https://youtu.be/abcDEF12345');
  assert(!keep.plan.ops.some(o => o.path === 'assets/data/audio-links.js'));
  // new link replaces
  const rep = run(first.state, { topicId: 4, audio: { 'book-4-ch-01': 'https://www.youtube.com/watch?v=ZZZZZZZZZZZ' } });
  assert.strictEqual(I.readAudio(rep.state.files['assets/data/audio-links.js'])['book-4-ch-01'], 'https://www.youtube.com/watch?v=ZZZZZZZZZZZ');
  assert.deepStrictEqual(rep.plan.report.audio.replaced.map(a => a.id), ['book-4-ch-01']);
});

test('audio: the file\'s comments and the other books\' links are untouched, and Windows line endings are kept', () => {
  const t = newTopic(), r = drafts('# A\n\na\n', 1);
  const crlf = AUDIO.replace(/\r?\n/g, '\r\n');
  const { state } = run(stateFor(t.books, { 'assets/data/audio-links.js': crlf }), { topicId: 4, sources: [src(r, 'notes.md', { audio: { s1: 'https://youtu.be/abcDEF12345' } })] });
  const out = state.files['assets/data/audio-links.js'];
  assert(/\r\n/.test(out) && !/[^\r]\n/.test(out), 'CRLF kept');
  const before = I.readAudio(crlf), after = I.readAudio(out);
  Object.keys(before).forEach(k => assert.strictEqual(after[k], before[k], k));
  assert(out.startsWith(crlf.split('\r\nwindow.FIELD_AUDIO_LINKS[')[0].replace(/(\r\n)+$/, '')), 'header comment unchanged');
});

test('audio: invalid links are refused; removing a section removes its link; ignored for excluded sections', () => {
  const t = newTopic(), r = drafts('# A\n\na\n\n# B\n\nb\n', 1);
  const bad = I.planImport(stateFor(t.books), { topicId: 4, sources: [src(r, 'notes.md', { audio: { s1: 'https://example.com/video' } })] });
  assert(!bad.ok && /not a YouTube link/.test(bad.blocked[0]));
  const first = run(stateFor(t.books), { topicId: 4, sources: [src(r, 'notes.md', { audio: { s2: 'https://youtu.be/abcDEF12345' } })] });
  const dropB = run(first.state, { topicId: 4, sources: [src(drafts('# A\n\na\n', 1))] });
  assert.strictEqual(I.readAudio(dropB.state.files['assets/data/audio-links.js'])['book-4-ch-02'], undefined);
  assert.deepStrictEqual(dropB.plan.report.audio.removed.map(a => a.id), ['book-4-ch-02']);
  const ex = run(stateFor(t.books), { topicId: 4, sources: [Object.assign(src(r, 'notes.md', { audio: { s2: 'https://youtu.be/abcDEF12345' } }), { drafts: [r.sections[0], I.excludeDraft(r.sections[1])] })] });
  assert(codes(ex.plan.warnings).includes('audio-ignored'));
  assert.strictEqual(I.readAudio(ex.state.files['assets/data/audio-links.js'])['book-4-ch-02'], undefined);
});

/* ================= publish checks block the import ================= */
function blockedBy(md, extraState, mutate) {
  const t = newTopic(), r = I.splitMarkdown(md, { level: 1, fileName: 'x.md' });
  const sources = [src(r)];
  if (mutate) mutate(sources, r);
  return I.planImport(Object.assign(stateFor(t.books), extraState || {}), { topicId: 4, sources });
}
test('an unknown [[term]] BLOCKS the import (it would fail the link check); no files are produced', () => {
  const plan = blockedBy('# A\n\nThis uses [[definitely-not-a-term]].\n');
  assert(!plan.ok && plan.ops.length === 0 && plan.books === null);
  assert(/\[\[definitely-not-a-term\]\]/.test(plan.blocked.join(' ')));
  const known = Object.keys(gloss)[0];
  assert(blockedBy('# A\n\nFine: [[' + known + ']] and `[[code-span]]`.\n').ok, 'known terms and code spans pass');
});

test('links to chapters, books, resources or glossary entries that do not exist BLOCK the import; real ones pass', () => {
  assert(!blockedBy('# A\n\n[x](read.html?chapter=book-1-ch-99)\n').ok);
  assert(!blockedBy('# A\n\n[x](book.html?b=42)\n').ok);
  assert(!blockedBy('# A\n\n[x](resource.html?resource=nope)\n').ok);
  assert(!blockedBy('# A\n\n[x](resource.html?resource=glossary#term-not-real)\n').ok);
  assert(!blockedBy('# A\n\nSee book-3-c12 for more.\n').ok, 'the old Book 3 id format is rejected by the link check');
  const known = Object.keys(gloss)[0];
  assert(blockedBy('# A\n\n[x](read.html?chapter=book-1-ch-02) [y](book.html?b=2) [z](resource.html?resource=glossary#term-' + known + ')\n').ok, 'real links pass');
});

test('a link to a section created by the same import is fine', () => {
  assert(blockedBy('# A\n\nsee [B](read.html?chapter=book-4-ch-02)\n\n# B\n\nb\n').ok);
});

test('an excluded section is not published, so its problems do not block', () => {
  const plan = blockedBy('# A\n\nfine\n\n# B\n\n[[definitely-not-a-term]]\n', null, (sources, r) => { sources[0].drafts = [r.sections[0], I.excludeDraft(r.sections[1])]; });
  assert(plan.ok);
});

test('removing a section that another section links to BLOCKS the import', () => {
  const t = newTopic(), first = run(stateFor(t.books), { topicId: 4, sources: [src(drafts('# A\n\nsee [B](read.html?chapter=book-4-ch-02)\n', 1), 'a.md'), src(drafts('# B\n\nb\n', 1), 'b.md')] });
  const plan = I.planImport(first.state, { topicId: 4, removeSources: ['b.md'] });
  assert(!plan.ok && /existing section "A"/.test(plan.blocked.join(' ')) && /book-4-ch-02/.test(plan.blocked.join(' ')));
  assert(I.planImport(first.state, { topicId: 4, removeSources: ['a.md'] }).ok, 'removing the section that links is fine');
});

test('when existing sections\' text is not supplied, the plan says it could not check them', () => {
  const t = newTopic(), first = run(stateFor(t.books), { topicId: 4, sources: [src(drafts('# A\n\na\n', 1), 'a.md')] });
  const noText = { books: first.state.books, files: { 'assets/data/audio-links.js': AUDIO, 'resources/04_glossary.md': GLOSSARY, 'assets/data/resource-data.js': RESOURCES } };
  const plan = I.planImport(noText, { topicId: 4, sources: [src(drafts('# B\n\nb\n', 1), 'b.md')] });
  assert(plan.ok && codes(plan.warnings).includes('unchecked-sections'));
});

test('the split step already marks these as blocking, so the preview can show them', () => {
  const r = I.splitMarkdown('# A\n\n[[nope-nope]]\n', { level: 1, fileName: 'x.md', glossary: gloss });
  assert(r.warnings.some(w => w.code === 'unknown-term' && w.blocking));
  const c = I.buildContext(realBooks, { 'assets/data/resource-data.js': RESOURCES, 'resources/04_glossary.md': GLOSSARY });
  const r2 = I.splitMarkdown('# A\n\n[x](read.html?chapter=book-1-ch-99)\n', { level: 1, fileName: 'x.md', context: c });
  assert(r2.warnings.some(w => w.code === 'broken-chapter-link' && w.blocking));
});

/* ================= Part 4: decisions are kept, the replaces picker, new topic + first file ================= */
const NOTES = ['# Notes', '', '## Alpha', '', 'Alpha text.', '', '## Beta', '', 'Beta text.', '', '## Gamma', '', 'Gamma text.', '', '## Delta', '', 'Delta text.', ''].join('\n');
// what the admin page does: split, apply what was decided last time, hand the drafts to planImport
function upload(st, text, name, level, replaces) {
  const split = I.splitMarkdown(text, { level, fileName: name });
  const topic = st.books.find(b => b.id === 4);
  const prev = replaces === undefined ? name : replaces;
  const kept = I.rememberedEdits(topic, prev, split);
  return { split, kept, source: Object.assign({ name, level, drafts: kept.drafts, unpublished: split.unpublished, warnings: split.warnings }, replaces === undefined ? {} : { replaces }) };
}

test('keep decisions: a renamed title, a merge and a removed section survive a re-upload (ids unchanged)', () => {
  const t = newTopic(), first = run(stateFor(t.books), { topicId: 4, sources: [src(I.splitMarkdown(NOTES, { level: 2, fileName: 'notes.md' }))] });
  // the person: renames Alpha, merges Beta+Gamma, removes Delta (the bare '# Notes' title has no text, so it is not a section)
  let d = I.splitMarkdown(NOTES, { level: 2, fileName: 'notes.md' }).sections;
  const by = n => d.find(x => x.title === n);
  const merged = I.mergeDrafts([by('Beta'), by('Gamma')], 'Beta and Gamma');
  d = [I.renameDraft(by('Alpha'), 'The first letter'), merged, I.excludeDraft(by('Delta'))];
  const s2 = run(first.state, { topicId: 4, sources: [{ name: 'notes.md', level: 2, drafts: d }] });
  const ids = regularOf(s2.state.books, 4).map(c => c.id + ':' + c.title);
  assert.deepStrictEqual(regularOf(s2.state.books, 4).map(c => c.title), ['The first letter', 'Beta and Gamma']);
  // the file is edited and uploaded again
  const edited = NOTES.replace('Alpha text.', 'Alpha text, edited.').replace('Gamma text.', 'Gamma text, edited.');
  const u = upload(s2.state, edited, 'notes.md', 2);
  assert.deepStrictEqual(u.kept.drafts.map(x => x.title + (x.excluded ? ' (removed)' : '')), ['The first letter', 'Beta and Gamma', 'Delta (removed)']);
  assert.deepStrictEqual(u.kept.notes.map(n => n.kind).sort(), ['exclude', 'merge', 'rename']);
  const s3 = run(s2.state, { topicId: 4, sources: [u.source] });
  assert.deepStrictEqual(regularOf(s3.state.books, 4).map(c => c.id + ':' + c.title), ids, 'same ids, same titles, nothing re-added');
  assert.deepStrictEqual(s3.plan.report.replaced.map(r => r.title).sort(), ['Beta and Gamma', 'The first letter']);
  assert.strictEqual(s3.plan.report.added.length, 0); assert.strictEqual(s3.plan.report.removed.length, 0);
  assert(/Gamma text, edited\./.test(s3.state.files[regularOf(s3.state.books, 4).find(c => c.title === 'Beta and Gamma').file]), 'the merged section has the new text');
});

test('keep decisions: a section removed in the preview stays out, a brand-new heading still comes in, and the same file twice is stable', () => {
  const t = newTopic(), d = I.splitMarkdown(NOTES, { level: 2, fileName: 'notes.md' }).sections.map(x => x.title === 'Delta' ? I.excludeDraft(x) : x);
  const s1 = run(stateFor(t.books), { topicId: 4, sources: [{ name: 'notes.md', level: 2, drafts: d }] });
  assert.deepStrictEqual(s1.state.books.find(b => b.id === 4).sources['notes.md'].excluded, ['Delta']);
  const u = upload(s1.state, NOTES + '\n## Epsilon\n\nNew text.\n', 'notes.md', 2);
  const s2 = run(s1.state, { topicId: 4, sources: [u.source] });
  assert.deepStrictEqual(s2.plan.report.added.map(a => a.title), ['Epsilon']);
  assert(!regularOf(s2.state.books, 4).some(c => c.title === 'Delta'));
  const u2 = upload(s2.state, NOTES + '\n## Epsilon\n\nNew text.\n', 'notes.md', 2);
  const s3 = run(s2.state, { topicId: 4, sources: [u2.source] });
  assert.strictEqual(s3.plan.report.unchanged.length, 4);
  assert.strictEqual(s3.plan.report.added.length + s3.plan.report.replaced.length + s3.plan.report.removed.length, 0);
});

test('merging merged sections keeps every original part, so the page can undo it', () => {
  const all = I.splitMarkdown(NOTES, { level: 2, fileName: 'notes.md' }).sections;
  const m = I.mergeDrafts([I.mergeDrafts([all[0], all[1]]), all[2]]);
  assert.deepStrictEqual(m.parts, [all[0].key, all[1].key, all[2].key]);
  assert.deepStrictEqual(m.sourceHeadings, ['Alpha', 'Beta', 'Gamma']);
});

test('keep decisions: excluding a merged section remembers all of its headings', () => {
  const t = newTopic(), all = I.splitMarkdown(NOTES, { level: 2, fileName: 'notes.md' }).sections;
  const m = I.excludeDraft(I.mergeDrafts([all[2], all[3]]));
  const s1 = run(stateFor(t.books), { topicId: 4, sources: [{ name: 'notes.md', level: 2, drafts: [all[0], all[1], m] }] });
  assert.deepStrictEqual(s1.state.books.find(b => b.id === 4).sources['notes.md'].excluded, ['Gamma', 'Delta']);
  const u = upload(s1.state, NOTES, 'notes.md', 2);
  assert.deepStrictEqual(u.kept.drafts.filter(x => x.excluded).map(x => x.title), ['Gamma', 'Delta']);
});

test('keep decisions: a merge whose parts are no longer all in the file is reported, never applied silently', () => {
  const t = newTopic(), all = I.splitMarkdown(NOTES, { level: 2, fileName: 'notes.md' }).sections;
  const s1 = run(stateFor(t.books), { topicId: 4, sources: [{ name: 'notes.md', level: 2, drafts: [all[0], I.mergeDrafts([all[1], all[2]], 'Two together'), all[3]] }] });
  const u = upload(s1.state, NOTES.replace('## Gamma', '## Something else'), 'notes.md', 2);
  assert(u.kept.notes.some(n => n.kind === 'merge-partial' && /Two together/.test(n.message)));
  assert(!u.kept.drafts.some(x => x.title === 'Two together'), 'the lone Beta is not renamed to the merged title');
  assert.deepStrictEqual(u.kept.drafts.map(x => x.title), ['Alpha', 'Beta', 'Something else', 'Delta']);
});

test('the replaces picker: a renamed file replaces the old one, keeping ids and decisions', () => {
  const t = newTopic(), s1 = run(stateFor(t.books), { topicId: 4, sources: [src(I.splitMarkdown(NOTES, { level: 2, fileName: 'notes.md' }))] });
  const before = regularOf(s1.state.books, 4).map(c => c.id);
  const u = upload(s1.state, NOTES.replace('Beta text.', 'Beta, rewritten.'), 'notes-v2.md', 2, 'notes.md');
  const s2 = run(s1.state, { topicId: 4, sources: [u.source] });
  assert.deepStrictEqual(regularOf(s2.state.books, 4).map(c => c.id), before);
  assert(regularOf(s2.state.books, 4).every(c => c.sourceFile === 'notes-v2.md'));
  const topic = s2.state.books.find(b => b.id === 4);
  assert(topic.sources['notes-v2.md'] && !topic.sources['notes.md'], 'the old file name is forgotten, the new one remembered');
  assert.deepStrictEqual(s2.plan.report.replaced.map(r => r.title), ['Beta']);
});

test('the replaces picker: suggestions by name, by headings, or "new file"', () => {
  const t = newTopic(), s1 = run(stateFor(t.books), { topicId: 4, sources: [src(I.splitMarkdown(NOTES, { level: 2, fileName: 'notes.md' }))] });
  const topic = s1.state.books.find(b => b.id === 4), sec = (text, l, n) => I.splitMarkdown(text, { level: l || 2, fileName: n || 'x.md' }).sections;
  assert.deepStrictEqual(I.suggestReplaces(topic, 'notes.md', sec(NOTES)), { replaces: 'notes.md', how: 'name' });
  assert.strictEqual(I.suggestReplaces(topic, 'renamed.md', sec(NOTES.replace('Delta', 'Delta two'))).replaces, 'notes.md');
  assert.strictEqual(I.suggestReplaces(topic, 'other.md', sec('# Alpha\n\nonly one matching heading among many\n', 1)).replaces, '', 'one shared heading is not enough to guess');
  assert.strictEqual(I.suggestReplaces(topic, 'other.md', sec('# Something\n\nelse\n', 1)).how, 'new');
  assert.deepStrictEqual(I.topicFiles(topic).map(f => f.name + ':' + f.sections + ':' + f.level), ['notes.md:4:2']);
});

test('the replaces picker: wrong choices are blocked with a clear message', () => {
  const t = newTopic(), s1 = run(stateFor(t.books), { topicId: 4, sources: [src(I.splitMarkdown(NOTES, { level: 2, fileName: 'notes.md' }))] });
  const one = (name, extra) => Object.assign(src(I.splitMarkdown('# Q\n\nq\n', { level: 1, fileName: name }), name), extra);
  let p = I.planImport(s1.state, { topicId: 4, sources: [one('q.md', { replaces: 'missing.md' })] });
  assert(!p.ok && /no file with that name/.test(p.blocked.join(' ')));
  p = I.planImport(s1.state, { topicId: 4, sources: [one('notes.md', { replaces: '' })] });
  assert(!p.ok && /already has a file called "notes.md"/.test(p.blocked.join(' ')), 'a "new file" may not take an existing name');
  p = I.planImport(s1.state, { topicId: 4, sources: [one('a.md', { replaces: 'notes.md' }), one('b.md', { replaces: 'notes.md' })] });
  assert(!p.ok && /More than one upload replaces "notes.md"/.test(p.blocked.join(' ')));
  p = I.planImport(s1.state, { topicId: 4, sources: [one('a.md', { replaces: 'notes.md' }), one('notes.md', { replaces: '' })] });
  assert(p.ok, 'moving the old file out of the way and re-using its name is fine: ' + p.blocked.join(' | '));
  p = I.planImport(s1.state, { topicId: 4, sources: [one('q.md', { replaces: '' })] });
  assert(p.ok && p.report.added.length === 1 && p.report.removed.length === 0, 'a new file leaves everything else alone');
  assert.deepStrictEqual(p.sources.map(s => s.replaces), ['']);
});

test('removing every section of a topic is allowed but warned about', () => {
  const t = newTopic(), s1 = run(stateFor(t.books), { topicId: 4, sources: [src(I.splitMarkdown(NOTES, { level: 2, fileName: 'notes.md' }))] });
  const p = I.planImport(s1.state, { topicId: 4, removeSources: ['notes.md'] });
  assert(p.ok && codes(p.warnings).includes('topic-empty') && p.report.removed.length === 4);
});

test('each upload reports what happened to each draft, for the preview', () => {
  const t = newTopic(), s1 = run(stateFor(t.books), { topicId: 4, sources: [src(I.splitMarkdown(NOTES, { level: 2, fileName: 'notes.md' }))] });
  const u = upload(s1.state, NOTES.replace('Beta text.', 'Beta edited.') + '\n## New one\n\nx\n', 'notes.md', 2);
  u.source.drafts = u.source.drafts.map(x => x.title === 'Delta' ? I.excludeDraft(x) : x);
  const p = I.planImport(s1.state, { topicId: 4, sources: [u.source] });
  const st = p.sources[0].drafts, byTitle = {}; u.source.drafts.forEach(d => { byTitle[d.title] = st[d.key].status; });
  assert.deepStrictEqual(byTitle, { Alpha: 'unchanged', Beta: 'replaced', Gamma: 'unchanged', Delta: 'excluded', 'New one': 'added' });
});

test('new topic: published together with its first file, never empty', () => {
  const info = { title: 'Fresh', tagline: 't', description: 'd' }, ct = I.createTopic(realBooks, info);
  assert(ct.ok && !('ops' in ct), 'creating a topic alone produces no file changes at all');
  const st = stateFor(realBooks);
  let p = I.planNewTopic(st, info, [], {});
  assert(!p.ok && p.ops.length === 0 && /together with its first file/.test(p.blocked.join(' ')));
  const empty = I.splitMarkdown('# A\n\nx\n', { level: 1, fileName: 'a.md' }); empty.sections[0] = I.excludeDraft(empty.sections[0]);
  p = I.planNewTopic(st, info, [src(empty, 'a.md')], {});
  assert(!p.ok && p.ops.length === 0, 'a file whose sections are all removed does not count');
  p = I.planNewTopic(st, { title: ' ' }, [src(drafts(DOC, 2), 'a.md')], {});
  assert(!p.ok && /needs a title/.test(p.blocked.join(' ')));
  p = I.planNewTopic(st, info, [src(drafts(DOC, 2), 'a.md')], {});
  assert(p.ok && p.newTopic && p.topic.id === 4 && p.report.added.length === 4);
  const paths = p.ops.map(o => o.path);
  assert(paths.includes('books.json') && paths.filter(x => /^chapters\/b4-0[1-4]-/.test(x)).length === 4);
  const after = JSON.parse(p.ops.find(o => o.path === 'books.json').content);
  assert.strictEqual(after.length, 4); assert(after[3].managed && after[3].title === 'Fresh' && after[3].chapters.length === 5);
  assert.deepStrictEqual(after.slice(0, 3), realBooks, 'the three original books are byte-for-byte unchanged');
  assert.strictEqual(realBooks.length, 3);
  assert(!realBooks.some(b => b.title === 'Fresh'), 'the input list is not modified');
});

test('new topic: still blocked by the publish checks (unknown term)', () => {
  const p = I.planNewTopic(stateFor(realBooks), { title: 'Fresh' }, [src(drafts('# A\n\n[[no-such-term]]\n', 1), 'a.md')], {});
  assert(!p.ok && p.ops.length === 0 && /no-such-term/.test(p.blocked.join(' ')));
});

test('split level: suggested from the file; the topic remembers the one used last time', () => {
  assert.strictEqual(I.suggestLevel(DOC), 2, 'one title, several chapters');
  assert.strictEqual(I.suggestLevel('# A\n\nx\n\n# B\n\ny\n\n# C\n\nz\n'), 1);
  assert.strictEqual(I.suggestLevel('plain text only'), 1);
  assert.strictEqual(I.suggestLevel('---\ntitle: x\n---\n# T\n\n## a\n\n## b\n\n## c\n\n## d\n'), 2);
  const t = newTopic(), s1 = run(stateFor(t.books), { topicId: 4, sources: [src(I.splitMarkdown(NOTES, { level: 2, fileName: 'notes.md' }))] });
  assert.strictEqual(I.topicFiles(s1.state.books.find(b => b.id === 4))[0].level, 2);
});

/* ================= fixes after review: synthetic / "(" headings keep their rename; <tags> stay in titles ================= */
const INTRO = ['Some opening words before any heading.', '', '## Alpha', '', 'Alpha text.', '', '## (Optional) Setup', '', 'Setup text.', '', '## Omega', '', 'Omega text.', ''].join('\n');
const sectionsOf = (text, level, name) => I.splitMarkdown(text, { level, fileName: name || 'intro.md' });

test('re-upload keeps a rename of the opening-text section', () => {
  const t = newTopic(), split = sectionsOf(INTRO, 2);
  assert.deepStrictEqual(split.sections.map(s => s.title), ['Intro', 'Alpha', '(Optional) Setup', 'Omega']);
  const drafts = split.sections.map(d => d.sourceHeadings[0] === '(opening text)' ? I.renameDraft(d, 'Overview') : d);
  const s1 = run(stateFor(t.books), { topicId: 4, sources: [{ name: 'intro.md', level: 2, drafts }] });
  assert.strictEqual(regularOf(s1.state.books, 4)[0].title, 'Overview');
  const u = upload(s1.state, INTRO.replace('Alpha text.', 'Alpha text, edited.'), 'intro.md', 2);
  assert.deepStrictEqual(u.kept.drafts.map(d => d.title), ['Overview', 'Alpha', '(Optional) Setup', 'Omega']);
  assert.deepStrictEqual(u.kept.notes.map(n => n.kind + ':' + (n.to || '')), ['rename:Overview']);
  const s2 = run(s1.state, { topicId: 4, sources: [u.source] });
  assert.deepStrictEqual(regularOf(s2.state.books, 4).map(c => c.title), ['Overview', 'Alpha', '(Optional) Setup', 'Omega']);
  assert.deepStrictEqual(s2.plan.report.replaced.map(r => r.title), ['Alpha'], 'only the edited section changes');
});

test('an untouched opening-text title is not treated as a rename (it follows the file name when the file is renamed)', () => {
  const t = newTopic(), s1 = run(stateFor(t.books), { topicId: 4, sources: [src(sectionsOf(INTRO, 2), 'intro.md')] });
  const same = upload(s1.state, INTRO, 'intro.md', 2);
  assert.strictEqual(same.kept.notes.length, 0, 'no "kept" note when nothing was renamed');
  const moved = upload(s1.state, INTRO, 'start-here.md', 2, 'intro.md');
  assert.strictEqual(moved.kept.drafts[0].title, 'Start here', 'the made-up title follows the new file name');
  assert.strictEqual(moved.kept.notes.length, 0);
});

test('re-upload keeps a rename of a whole-file section and of a heading that starts with "("', () => {
  const t = newTopic(), plain = 'Just text, no headings at all.\n';
  const a = sectionsOf(plain, 1, 'plain.md'), b = sectionsOf(INTRO, 2);
  const s1 = run(stateFor(t.books), { topicId: 4, sources: [
    { name: 'plain.md', level: 1, drafts: a.sections.map(d => I.renameDraft(d, 'The plain one')) },
    { name: 'intro.md', level: 2, drafts: b.sections.map(d => d.title === '(Optional) Setup' ? I.renameDraft(d, 'Setup (optional)') : d) }] });
  const u1 = upload(s1.state, plain + '\nMore text.\n', 'plain.md', 1);
  assert.strictEqual(u1.kept.drafts[0].title, 'The plain one');
  const u2 = upload(s1.state, INTRO, 'intro.md', 2);
  assert.deepStrictEqual(u2.kept.drafts.map(d => d.title), ['Intro', 'Alpha', 'Setup (optional)', 'Omega']);
  assert.deepStrictEqual(u2.kept.notes.map(n => n.kind + ':' + n.from + '>' + n.to), ['rename:(Optional) Setup>Setup (optional)']);
});

test('a merge that starts with the opening text keeps its renamed title too', () => {
  const t = newTopic(), b = sectionsOf(INTRO, 2).sections;
  const s1 = run(stateFor(t.books), { topicId: 4, sources: [{ name: 'intro.md', level: 2, drafts: [I.mergeDrafts([b[0], b[1]], 'Start'), b[2], b[3]] }] });
  const u = upload(s1.state, INTRO, 'intro.md', 2);
  assert.deepStrictEqual(u.kept.drafts.map(d => d.title), ['Start', '(Optional) Setup', 'Omega']);
});

test('titles keep every word: "Using <div> tags" stays "Using <div> tags"', () => {
  const r = I.splitMarkdown('## Using <div> tags\n\nBody.\n\n## Use `<span>` and <br> here\n\nBody.\n\n## See <https://example.com/x>\n\nBody.\n\n## A <b>bold</b> idea\n\nBody.\n', { level: 2, fileName: 'x.md' });
  assert.deepStrictEqual(r.sections.map(s => s.title), ['Using <div> tags', 'Use <span> and <br> here', 'See https://example.com/x', 'A <b>bold</b> idea']);
  assert.strictEqual(r.sections[0].rawTitle, 'Using <div> tags', 'the Markdown heading itself is untouched');
  assert(/^# Using <div> tags\n/.test(r.sections[0].md));
  assert.strictEqual(I.plainText('Using <div> tags'), 'Using <div> tags');
  assert.strictEqual(I.countWords('Using <div> tags'), 3);
  assert.strictEqual(r.stats.inputWords, r.stats.accountedWords, 'the word check still balances');
  const t = newTopic(), p = run(stateFor(t.books), { topicId: 4, sources: [src(r, 'x.md')] });
  assert.deepStrictEqual(regularOf(p.state.books, 4).map(c => c.title), r.sections.map(s => s.title));
  assert.strictEqual(I.headingKey('Using <div> tags'), 'using div tags', 'matching ignores the punctuation, not the words');
});

test('a section saved earlier as "Using tags" is repaired on re-upload, not kept as if renamed', () => {
  const t = newTopic(), text = '## Using <div> tags\n\nBody.\n\n## Other\n\nBody.\n';
  const s1 = run(stateFor(t.books), { topicId: 4, sources: [src(sectionsOf(text, 2, 'x.md'), 'x.md')] });
  s1.state.books.find(b => b.id === 4).chapters.forEach(c => { delete c.titleEdited; if (c.title === 'Using <div> tags') c.title = 'Using tags'; });     // how the old code saved it
  const u = upload(s1.state, text, 'x.md', 2);
  assert.strictEqual(u.kept.notes.length, 0, 'the old shortened title was not a decision of the person');
  const s2 = run(s1.state, { topicId: 4, sources: [u.source] });
  assert.deepStrictEqual(regularOf(s2.state.books, 4).map(c => c.title), ['Using <div> tags', 'Other']);
  assert.deepStrictEqual(s2.plan.report.replaced.map(r => r.title), ['Using <div> tags']);
  // ...while a real rename to something else is still kept
  const s3 = run(s1.state, { topicId: 4, sources: [{ name: 'x.md', level: 2, drafts: sectionsOf(text, 2, 'x.md').sections.map(d => I.renameDraft(d, d.title === 'Other' ? 'Other' : 'My own title')) }] });
  assert.strictEqual(upload(s3.state, text, 'x.md', 2).kept.drafts[0].title, 'My own title');
});

/* ================= "Don't split": the whole file is one chapter ================= */
const BOOKISH = ['# My Field Guide', '', 'Intro words.', '', '## Part A', '', 'A text.', '', '### Deep', '', 'Deep text.', '', '## Part B', '', 'B text.', ''].join('\n');

test('don\'t split: one section, titled by the first # heading, every other heading kept as a sub-heading', () => {
  const r = I.splitMarkdown(BOOKISH, { level: 0, fileName: 'guide.md' });
  assert.strictEqual(r.level, 0); assert.strictEqual(r.sections.length, 1);
  const s = r.sections[0];
  assert.strictEqual(s.title, 'My Field Guide');
  assert.strictEqual(s.md, '# My Field Guide\n\nIntro words.\n\n## Part A\n\nA text.\n\n### Deep\n\nDeep text.\n\n## Part B\n\nB text.\n');
  assert.strictEqual(r.stats.inputWords, r.stats.accountedWords, 'the word check balances');
  assert.strictEqual(r.unpublished.length, 0); assert(!codes(r.warnings).includes('no-headings'));
});

test('don\'t split: no # heading means the file name is the title, and all headings stay as they are', () => {
  const r = I.splitMarkdown('Some words first.\n\n## Part A\n\nA text.\n\n## Part B\n\nB text.\n', { level: 0, fileName: 'field-notes.md' });
  assert.strictEqual(r.sections.length, 1); assert.strictEqual(r.sections[0].title, 'Field notes');
  assert.strictEqual(r.sections[0].md, '# Field notes\n\nSome words first.\n\n## Part A\n\nA text.\n\n## Part B\n\nB text.\n');
  assert.strictEqual(r.stats.inputWords, r.stats.accountedWords);
  const plain = I.splitMarkdown('just text, no headings\n', { level: 0, fileName: 'plain.md' });
  assert.strictEqual(plain.sections[0].title, 'Plain'); assert.strictEqual(plain.stats.inputWords, plain.stats.accountedWords);
});

test('don\'t split: a second # heading becomes ## so the title is the only #; text before the title is kept; code is not touched', () => {
  const doc = 'Words before the title.\n\n# First\n\nOne.\n\n# Second\n\nTwo.\n\n## Under second\n\n```sh\n# shell comment\n```\n';
  const r = I.splitMarkdown(doc, { level: 0, fileName: 'x.md' }), s = r.sections[0];
  assert.strictEqual(s.title, 'First');
  assert.strictEqual(s.md, '# First\n\nWords before the title.\n\nOne.\n\n## Second\n\nTwo.\n\n### Under second\n\n```sh\n# shell comment\n```\n');
  assert.strictEqual(r.stats.inputWords, r.stats.accountedWords);
  const setext = I.splitMarkdown('Big Title\n=========\n\nBody.\n\nSmall\n-----\n\nMore.\n', { level: 0, fileName: 'x.md' });
  assert.strictEqual(setext.sections[0].title, 'Big Title'); assert(/^## Small$/m.test(setext.sections[0].md) === false && /^Small\n-----$/m.test(setext.sections[0].md), 'a ## setext heading stays as written');
  const fm = I.splitMarkdown('---\ntitle: x\n---\n# T\n\nBody.\n', { level: 0, fileName: 'x.md' });
  assert.strictEqual(fm.sections[0].title, 'T'); assert.strictEqual(fm.unpublished[0].kind, 'front-matter');
});

test('don\'t split: imports as one section; the topic remembers level 0; re-upload keeps a rename and follows a changed heading', () => {
  const t = newTopic(), r = I.splitMarkdown(BOOKISH, { level: 0, fileName: 'guide.md' });
  const s1 = run(stateFor(t.books), { topicId: 4, sources: [src(r, 'guide.md')] });
  assert.deepStrictEqual(regularOf(s1.state.books, 4).map(c => c.title), ['My Field Guide']);
  assert.strictEqual(s1.state.books.find(b => b.id === 4).sources['guide.md'].level, 0);
  assert.strictEqual(I.topicFiles(s1.state.books.find(b => b.id === 4))[0].level, 0);
  assert.strictEqual(regularOf(s1.state.books, 4)[0].titleEdited, false);
  // the title heading changes in the file: the same section (same id) follows it
  const u = upload(s1.state, BOOKISH.replace('# My Field Guide', '# My Better Field Guide'), 'guide.md', 0);
  assert.strictEqual(u.kept.notes.length, 0); assert.strictEqual(u.kept.drafts[0].title, 'My Better Field Guide');
  const s2 = run(s1.state, { topicId: 4, sources: [u.source] });
  assert.strictEqual(regularOf(s2.state.books, 4)[0].id, 'book-4-ch-01'); assert.strictEqual(s2.plan.report.added.length, 0); assert.strictEqual(s2.plan.report.removed.length, 0);
  assert.deepStrictEqual(regularOf(s2.state.books, 4).map(c => c.title), ['My Better Field Guide']);
  // a rename by the person is kept even when the heading changes again
  const renamed = run(s2.state, { topicId: 4, sources: [{ name: 'guide.md', level: 0, drafts: [I.renameDraft(upload(s2.state, BOOKISH, 'guide.md', 0).kept.drafts[0], 'Chosen name')] }] });
  const u3 = upload(renamed.state, BOOKISH.replace('# My Field Guide', '# Yet another heading'), 'guide.md', 0);
  assert.strictEqual(u3.kept.drafts[0].title, 'Chosen name'); assert.deepStrictEqual(u3.kept.notes.map(n => n.kind), ['rename']);
});

test('the title-edited flag: a section saved without it (older data) is still judged by comparing', () => {
  const t = newTopic(), text = '## Using <div> tags\n\nBody.\n\n## Other\n\nBody.\n';
  const s1 = run(stateFor(t.books), { topicId: 4, sources: [src(I.splitMarkdown(text, { level: 2, fileName: 'x.md' }), 'x.md')] });
  const ch = s1.state.books.find(b => b.id === 4).chapters;
  ch.forEach(c => { delete c.titleEdited; if (c.title === 'Other') c.title = 'Renamed long ago'; });
  const u = upload(s1.state, text, 'x.md', 2);
  assert.deepStrictEqual(u.kept.drafts.map(d => d.title), ['Using <div> tags', 'Renamed long ago']);
});

test('replaces guess: two different files kept whole are never guessed to be the same file (they share the made-up heading)', () => {
  const t = newTopic(), a = I.splitMarkdown('# Book One\n\nOne.\n', { level: 0, fileName: 'one.md' });
  const s1 = run(stateFor(t.books), { topicId: 4, sources: [src(a, 'one.md')] }), topic = s1.state.books.find(b => b.id === 4);
  const other = I.splitMarkdown('# Book Two\n\nTwo.\n', { level: 0, fileName: 'two.md' }).sections;
  assert.strictEqual(I.suggestReplaces(topic, 'two.md', other).replaces, '');
  const same = I.splitMarkdown('# Book One\n\nOne, revised.\n', { level: 0, fileName: 'one-final.md' }).sections;
  assert.deepStrictEqual([I.suggestReplaces(topic, 'one-final.md', same).replaces, I.suggestReplaces(topic, 'one-final.md', same).how], ['one.md', 'headings']);
});

/* ================= Stage 1 of "manage": delete topic / section, edit details, remove a link, undo ================= */
const PUB = '\n\nPublished from the admin page.';
const RET = 'retired-topics.json';
const withPaths = st => Object.assign({}, st, { paths: Object.keys(st.files).concat(['chapters/b4-00-complete-book.part-001.md', 'chapters/b4-00-complete-book.part-001.content.js']) });
function topicWith(text, level, name, title) {            // a topic 4 holding one imported file
  const t = newTopic(realBooks, title || 'Topic four');
  return run(stateFor(t.books), { topicId: 4, sources: [src(I.splitMarkdown(text, { level, fileName: name || 'notes.md' }), name || 'notes.md')] });
}
const idsOf = (books, id) => regularOf(books, id).map(c => c.id);

test('delete a topic: lists every section, file and audio link; the original books are refused', () => {
  const s1 = topicWith(NOTES, 2), books = s1.state.books, ch = regularOf(books, 4);
  const withAudio = Object.assign({}, s1.state, { files: Object.assign({}, s1.state.files, { 'assets/data/audio-links.js': I.updateAudioLinks(s1.state.files['assets/data/audio-links.js'], { set: { [ch[1].id]: 'https://youtu.be/abcdefghijk' } }) }) });
  const p = I.planDeleteTopic(withPaths(withAudio), 4);
  assert(p.ok, p.blocked.join()); assert.strictEqual(p.kind, 'delete-topic');
  assert.deepStrictEqual(p.report.removed.map(r => r.title), ['Alpha', 'Beta', 'Gamma', 'Delta']);
  assert.strictEqual(p.report.audio.removed.length, 1);
  const del = p.ops.filter(o => o.delete).map(o => o.path);
  ch.forEach(c => assert(del.includes(c.file), 'deletes ' + c.file));
  assert(del.includes('chapters/b4-00-complete-book.part-001.md'), 'the generated complete-book pieces go too');
  assert(p.fileCount >= 5);
  const after = JSON.parse(p.ops.find(o => o.path === 'books.json').content);
  assert.deepStrictEqual(after, realBooks, 'only the three original books are left, unchanged');
  assert(!/book-4-ch-02/.test(p.ops.find(o => o.path === 'assets/data/audio-links.js').content), 'its audio link is gone');
  [1, 2, 3].forEach(id => { const r = I.planDeleteTopic({ books: allBooks }, id); assert(!r.ok && r.ops.length === 0 && /original books/.test(r.blocked.join()), 'book ' + id); });
  assert(!I.planDeleteTopic(s1.state, 99).ok);
});

test('delete a topic: its number is never given out again', () => {
  const s1 = topicWith(NOTES, 2), p = I.planDeleteTopic(s1.state, 4);
  const files = I.applyOps(s1.state.files, p.ops);
  assert.deepStrictEqual(I.readRetired(files[RET]), [4]);
  const next = I.planNewTopic({ books: p.books, files }, { title: 'Another' }, [src(drafts(DOC, 2), 'a.md')], {});
  assert(next.ok && next.topic.id === 5, 'a new topic is number 5, not 4');
  assert(next.ops.some(o => /^chapters\/b5-01-/.test(o.path)) && !next.ops.some(o => /^chapters\/b4-/.test(o.path)));
  // delete that one too and the next is 6; retired accumulates
  const files2 = I.applyOps(files, next.ops), p2 = I.planDeleteTopic({ books: next.books, files: files2 }, 5);
  assert.deepStrictEqual(I.readRetired(I.applyOps(files2, p2.ops)[RET]), [4, 5]);
  assert.strictEqual(I.createTopic(p2.books, { title: 'x' }, [4, 5]).topic.id, 6);
  assert.strictEqual(I.createTopic(realBooks, { title: 'x' }, []).topic.id, 4, 'with nothing retired the numbering is unchanged');
  assert.deepStrictEqual(I.readRetired('not json'), []); assert.deepStrictEqual(I.readRetired(null), []);
});

test('delete a topic: blocked while another topic links into it', () => {
  const s1 = topicWith(NOTES, 2), second = I.planNewTopic(s1.state, { title: 'Second' }, [src(drafts('# Linker\n\nSee [alpha](read.html?chapter=book-4-ch-01).\n', 1), 'l.md')], {});
  assert(second.ok, second.blocked.join());
  const st = { books: second.books, files: I.applyOps(s1.state.files, second.ops) };
  const p = I.planDeleteTopic(st, 4);
  assert(!p.ok && p.ops.length === 0 && /Linker/.test(p.blocked.join()) && /would break/.test(p.blocked.join()));
  assert(I.planDeleteTopic(st, 5).ok, 'the topic that only links outwards can be deleted');
});

test('delete one section: it goes without a re-upload, its id is not reused, and a re-upload keeps it deleted', () => {
  const s1 = topicWith(NOTES, 2), ch = regularOf(s1.state.books, 4), beta = ch.find(c => c.title === 'Beta');
  const withAudio = Object.assign({}, s1.state, { files: Object.assign({}, s1.state.files, { 'assets/data/audio-links.js': I.updateAudioLinks(s1.state.files['assets/data/audio-links.js'], { set: { [beta.id]: 'https://youtu.be/abcdefghijk' } }) }) });
  const p = I.planImport(withPaths(withAudio), { topicId: 4, deleteSections: [beta.id] });
  assert(p.ok, p.blocked.join()); assert.deepStrictEqual(p.report.removed.map(r => r.title), ['Beta']);
  assert(p.ops.some(o => o.delete && o.path === beta.file) && p.report.audio.removed.length === 1);
  const s2 = { books: p.books, files: I.applyOps(withAudio.files, p.ops) };
  assert.deepStrictEqual(regularOf(s2.books, 4).map(c => c.title), ['Alpha', 'Gamma', 'Delta']);
  assert.deepStrictEqual(regularOf(s2.books, 4).map(c => c.label), ['01', '02', '03'], 'numbers close up, ids stay');
  assert(s2.books.find(b => b.id === 4).sources['notes.md'].excluded.includes('Beta'), 'remembered as left out');
  // re-upload the same (edited) file: Beta stays deleted, the rest is unchanged, no new ids
  const u = upload(s2, NOTES.replace('Alpha text.', 'Alpha edited.'), 'notes.md', 2);
  assert(u.kept.notes.some(n => n.kind === 'exclude' && n.title === 'Beta'));
  const s3 = run(s2, { topicId: 4, sources: [u.source] });
  assert.deepStrictEqual(regularOf(s3.state.books, 4).map(c => c.title), ['Alpha', 'Gamma', 'Delta']);
  assert.strictEqual(s3.plan.report.added.length, 0);
  // a brand-new section never gets the deleted id
  const s4 = run(s3.state, { topicId: 4, sources: [src(drafts('# Fresh\n\nnew\n', 1, 'fresh.md'), 'fresh.md')] });
  assert.strictEqual(regularOf(s4.state.books, 4).slice(-1)[0].id, 'book-4-ch-05');
});

test('delete sections: a merged one remembers all its headings; deleting every section of a file keeps the file out', () => {
  const t = newTopic(), all = I.splitMarkdown(NOTES, { level: 2, fileName: 'notes.md' }).sections;
  const s1 = run(stateFor(t.books), { topicId: 4, sources: [{ name: 'notes.md', level: 2, drafts: [all[0], I.mergeDrafts([all[1], all[2]], 'BG'), all[3]] }] });
  const merged = regularOf(s1.state.books, 4).find(c => c.title === 'BG');
  const p = run(s1.state, { topicId: 4, deleteSections: [merged.id] });
  assert.deepStrictEqual(p.state.books.find(b => b.id === 4).sources['notes.md'].excluded, ['Beta', 'Gamma']);
  const u = upload(p.state, NOTES, 'notes.md', 2);
  assert.deepStrictEqual(u.kept.drafts.filter(d => d.excluded).map(d => d.title), ['Beta', 'Gamma']);
  const everything = run(p.state, { topicId: 4, deleteSections: regularOf(p.state.books, 4).map(c => c.id) });
  assert.strictEqual(regularOf(everything.state.books, 4).length, 0); assert(everything.plan.warnings.some(w => w.code === 'topic-empty'));
  const again = upload(everything.state, NOTES, 'notes.md', 2);
  assert(again.kept.drafts.every(d => d.excluded), 'every heading stays deleted after the file is uploaded again');
});

test('delete the last section of a file, upload the file again: it stays deleted, and can be brought back or forgotten', () => {
  const s1 = topicWith(NOTES, 2), ids = regularOf(s1.state.books, 4).map(c => c.id);
  const gone = run(s1.state, { topicId: 4, deleteSections: ids });
  const topic = gone.state.books.find(b => b.id === 4);
  assert.strictEqual(regularOf(gone.state.books, 4).length, 0);
  // the page still knows the file (the way it picks "Replaces" and the split level for an upload)
  const known = I.topicFiles(topic).find(f => f.name === 'notes.md');
  assert(known && known.emptied && known.sections === 0 && known.leftOut === 4 && known.level === 2, JSON.stringify(known));
  const split = I.splitMarkdown(NOTES, { level: 2, fileName: 'notes.md' });
  const guess = I.suggestReplaces(topic, 'notes.md', split.sections);
  assert.deepStrictEqual([guess.replaces, guess.how], ['notes.md', 'name']);
  const kept = I.rememberedEdits(topic, guess.replaces, split);
  assert(kept.drafts.length === 4 && kept.drafts.every(d => d.excluded), 'every heading stays deleted');
  const again = run(gone.state, { topicId: 4, sources: [{ name: 'notes.md', level: 2, replaces: guess.replaces, drafts: kept.drafts, unpublished: split.unpublished, warnings: split.warnings }] });
  assert.strictEqual(regularOf(again.state.books, 4).length, 0, 'nothing came back');
  assert.strictEqual(again.plan.report.added.length, 0);
  assert.deepStrictEqual(again.plan.report.excluded.map(x => x.title), ['Alpha', 'Beta', 'Gamma', 'Delta']);
  // bring one back: it is published as a new section with a new number, never an old id
  const back = kept.drafts.map(d => d.title === 'Beta' ? I.excludeDraft(d, false) : d);
  const brought = run(gone.state, { topicId: 4, sources: [{ name: 'notes.md', level: 2, replaces: 'notes.md', drafts: back, unpublished: split.unpublished, warnings: split.warnings }] });
  const now = regularOf(brought.state.books, 4);
  assert.deepStrictEqual(now.map(c => c.title), ['Beta']);
  assert(!ids.includes(now[0].id), 'a deleted section number is not handed out again');
  assert.deepStrictEqual(brought.state.books.find(b => b.id === 4).sources['notes.md'].excluded.sort(), ['Alpha', 'Delta', 'Gamma']);
  // "forget this file": the memory goes without a warning, so the whole file comes in again next time
  const forgot = run(gone.state, { topicId: 4, removeSources: ['notes.md'] });
  assert(!forgot.plan.warnings.some(w => w.code === 'nothing-to-remove') && !forgot.state.books.find(b => b.id === 4).sources['notes.md']);
  assert(!I.topicFiles(forgot.state.books.find(b => b.id === 4)).some(f => f.name === 'notes.md'));
  // a file that was never fully deleted is listed as before
  assert(!I.topicFiles(s1.state.books.find(b => b.id === 4)).some(f => f.emptied));
});

const ABC = '# A\n\na\n\n# B\n\nb\n\n# C\n\nc\n';
function abc() { return run(stateFor(newTopic().books), { topicId: 4, sources: [src(drafts(ABC, 1))] }); }
const titlesOf = (st) => regularOf(st.books, 4).map(c => c.title);

test('rename a published section: the title and its file change, ids and order stay, and a re-upload keeps the new title', () => {
  const s1 = abc(), b = regularOf(s1.state.books, 4)[1];
  const p = run(s1.state, { topicId: 4, rename: { [b.id]: '  Better   name ' } });
  assert.deepStrictEqual(titlesOf(p.state), ['A', 'Better name', 'C']);
  assert.deepStrictEqual(idsOf(p.state.books, 4), idsOf(s1.state.books, 4));
  assert.deepStrictEqual(p.plan.report.renamed, [{ id: b.id, from: 'B', to: 'Better name' }]);
  assert(/^# Better name\n/.test(p.state.files[b.file]) && /\nb\n/.test(p.state.files[b.file]), 'only the first line changed');
  assert.strictEqual(regularOf(p.state.books, 4)[1].titleEdited, true);
  assert(Object.keys(p.plan.report).includes('renamed'));
  // upload the original file again: the section is matched by its heading and keeps the new title
  const u = upload(p.state, ABC, 'notes.md', 1), again = run(p.state, { topicId: 4, sources: [u.source] });
  assert.deepStrictEqual(titlesOf(again.state), ['A', 'Better name', 'C']);
  assert.deepStrictEqual(idsOf(again.state.books, 4), idsOf(s1.state.books, 4));
  assert.strictEqual(again.plan.report.added.length, 0);
});

test('rename: empty and over-long titles, unknown ids, and "rename + upload the same file" are blocked; a no-op changes nothing', () => {
  const s1 = abc(), [a, b] = regularOf(s1.state.books, 4);
  assert(!I.planImport(s1.state, { topicId: 4, rename: { [a.id]: '   ' } }).ok);
  assert(!I.planImport(s1.state, { topicId: 4, rename: { [a.id]: 'x'.repeat(201) } }).ok);
  assert(!I.planImport(s1.state, { topicId: 4, rename: { 'book-4-ch-77': 'Nope' } }).ok);
  const both = I.planImport(s1.state, { topicId: 4, rename: { [a.id]: 'New' }, sources: [upload(s1.state, ABC, 'notes.md', 1).source] });
  assert(!both.ok && /same publish/.test(both.blocked.join()));
  const same = run(s1.state, { topicId: 4, rename: { [b.id]: 'B' } });
  assert.strictEqual(same.plan.report.renamed.length, 0);
  assert.deepStrictEqual(same.plan.ops.filter(o => !o.delete && s1.state.files[o.path] !== o.content), []);
  assert(!I.planImport({ books: realBooks }, { topicId: 1, rename: { 'book-1-ch-01': 'x' } }).ok, 'the originals cannot be renamed');
});

test('reorder published sections: the listed ones swap places, ids stay, numbers follow the place; unknown or repeated ids are blocked', () => {
  const s1 = abc(), [a, b, c] = regularOf(s1.state.books, 4).map(x => x.id);
  const p = run(s1.state, { topicId: 4, reorder: [c, a, b] });
  assert.deepStrictEqual(titlesOf(p.state), ['C', 'A', 'B']);
  assert.deepStrictEqual(idsOf(p.state.books, 4), [c, a, b]);
  assert.deepStrictEqual(regularOf(p.state.books, 4).map(x => x.label), ['01', '02', '03']);
  assert.strictEqual(p.plan.report.reordered, true);
  assert.strictEqual(run(s1.state, { topicId: 4, reorder: [a, b, c] }).plan.report.reordered, false);
  // only some listed: they use the places they already hold
  assert.deepStrictEqual(idsOf(run(s1.state, { topicId: 4, reorder: [c, a] }).state.books, 4), [c, b, a]);
  assert(!I.planImport(s1.state, { topicId: 4, reorder: [a, 'book-4-ch-77'] }).ok);
  assert(!I.planImport(s1.state, { topicId: 4, reorder: [a, a] }).ok);
});

test('re-upload keeps the order you made on the site; a new section goes after the one before it in the file; "Use the file\'s order" follows the file', () => {
  const s1 = abc(), [a, b, c] = regularOf(s1.state.books, 4).map(x => x.id);
  const moved = run(s1.state, { topicId: 4, reorder: [c, a, b] });            // site order C, A, B; the file says A, B, C
  const same = run(moved.state, { topicId: 4, sources: [upload(moved.state, ABC, 'notes.md', 1).source] });
  assert.deepStrictEqual(titlesOf(same.state), ['C', 'A', 'B'], 'unchanged file, unchanged order');
  assert.strictEqual(same.plan.report.unchanged.length, 3);
  // a new section "A2" after A in the file lands right after A on the site, not at the end
  const withNew = ABC.replace('# B', '# A2\n\na2\n\n# B');
  const grown = run(moved.state, { topicId: 4, sources: [upload(moved.state, withNew, 'notes.md', 1).source] });
  assert.deepStrictEqual(titlesOf(grown.state), ['C', 'A', 'A2', 'B']);
  assert.deepStrictEqual(idsOf(grown.state.books, 4).slice(0, 2).concat(idsOf(grown.state.books, 4)[3]), [c, a, b]);
  assert.strictEqual(grown.plan.report.added.length, 1);
  // a new section at the very top of the file goes just before the first section that was already there
  const top = run(moved.state, { topicId: 4, sources: [upload(moved.state, '# Z\n\nz\n\n' + ABC, 'notes.md', 1).source] });
  assert.deepStrictEqual(titlesOf(top.state), ['C', 'Z', 'A', 'B']);
  // "Use the file's order"
  const follow = run(moved.state, { topicId: 4, sources: [Object.assign(upload(moved.state, ABC, 'notes.md', 1).source, { useFileOrder: true })] });
  assert.deepStrictEqual(titlesOf(follow.state), ['A', 'B', 'C']);
  // another file's sections keep their places when this file is replaced
  const two = run(moved.state, { topicId: 4, sources: [src(drafts('# X\n\nx\n', 1, 'other.md'), 'other.md')] });
  const upd = run(two.state, { topicId: 4, sources: [upload(two.state, withNew, 'notes.md', 1).source] });
  assert.deepStrictEqual(titlesOf(upd.state), ['C', 'A', 'A2', 'B', 'X']);
  // a removed heading drops out, the rest keep their places
  const less = run(moved.state, { topicId: 4, sources: [upload(moved.state, '# A\n\na\n\n# C\n\nc\n', 'notes.md', 1).source] });
  assert.deepStrictEqual(titlesOf(less.state), ['C', 'A']);
});

test('a rename, a move and a deletion in one publish', () => {
  const s1 = abc(), [a, b, c] = regularOf(s1.state.books, 4).map(x => x.id);
  const p = run(s1.state, { topicId: 4, rename: { [c]: 'Cee' }, reorder: [c, b, a], deleteSections: [b] });
  assert.deepStrictEqual(titlesOf(p.state), ['Cee', 'A']);
  assert.deepStrictEqual(regularOf(p.state.books, 4).map(x => x.label), ['01', '02']);
});

test('delete a section: unknown ids and "delete + upload the same file" are blocked', () => {
  const s1 = topicWith(NOTES, 2), alpha = regularOf(s1.state.books, 4)[0];
  assert(!I.planImport(s1.state, { topicId: 4, deleteSections: ['book-4-ch-77'] }).ok);
  const p = I.planImport(s1.state, { topicId: 4, deleteSections: [alpha.id], sources: [src(I.splitMarkdown(NOTES, { level: 2, fileName: 'notes.md' }))] });
  assert(!p.ok && /same publish/.test(p.blocked.join()));
  assert(!I.planImport({ books: allBooks }, { topicId: 1, deleteSections: ['book-1-ch-01'] }).ok, 'the originals cannot lose sections');
});

test('edit a topic\'s title, tagline and description: only books.json changes, ids and numbers stay', () => {
  const s1 = topicWith(NOTES, 2), before = s1.state.books.find(b => b.id === 4);
  const p = I.planImport(s1.state, { topicId: 4, topicEdit: { title: '  New title ', tagline: 'New tagline', description: 'New description' } });
  assert(p.ok, p.blocked.join()); assert.deepStrictEqual(p.ops.map(o => o.path), ['books.json']);
  const t = p.books.find(b => b.id === 4);
  assert.deepStrictEqual([t.title, t.tagline, t.subtitle, t.description], ['New title', 'New tagline', 'New tagline', 'New description']);
  assert.strictEqual(t.chapters[0].title, 'Complete Book — New title');
  assert.deepStrictEqual(t.chapters.map(c => c.id), before.chapters.map(c => c.id)); assert.strictEqual(t.id, 4); assert.strictEqual(t.slug, 'book-4'); assert.strictEqual(t.nextSection, before.nextSection);
  assert.deepStrictEqual(p.report.details.map(d => d.field), ['title', 'tagline', 'description']);
  assert.strictEqual(I.planImport(s1.state, { topicId: 4, topicEdit: { title: 'Topic four', tagline: 'A tagline', description: 'A description' } }).report.details.length, 0, 'unchanged text is not a change');
  const only = I.planImport(s1.state, { topicId: 4, topicEdit: { tagline: 'Only this' } });
  assert.deepStrictEqual(only.report.details.map(d => d.field), ['tagline']); assert.strictEqual(only.books.find(b => b.id === 4).title, 'Topic four');
  assert(!I.planImport(s1.state, { topicId: 4, topicEdit: { title: '   ' } }).ok);
  assert(!I.planImport(s1.state, { topicId: 4, topicEdit: { title: 'x'.repeat(121) } }).ok);
  assert(!I.planImport({ books: allBooks }, { topicId: 2, topicEdit: { title: 'Hacked' } }).ok, 'an original book cannot be renamed');
});

test('remove a YouTube link without deleting the section; an empty box still changes nothing', () => {
  const s1 = topicWith(NOTES, 2), ch = regularOf(s1.state.books, 4);
  const withAudio = run(s1.state, { topicId: 4, audio: { [ch[0].id]: 'https://youtu.be/abcdefghijk', [ch[1].id]: 'https://youtu.be/bbbbbbbbbbb' } });
  assert(I.readAudio(withAudio.state.files['assets/data/audio-links.js'])[ch[0].id]);
  const p = run(withAudio.state, { topicId: 4, removeAudio: [ch[0].id] });
  const left = I.readAudio(p.state.files['assets/data/audio-links.js']);
  assert(!left[ch[0].id] && left[ch[1].id], 'only that link is gone'); assert.strictEqual(regularOf(p.state.books, 4).length, 4, 'the section stays');
  assert.deepStrictEqual(p.plan.report.audio.removed.map(a => a.id), [ch[0].id]); assert.deepStrictEqual(p.plan.ops.map(o => o.path).sort(), ['assets/data/audio-links.js', 'books.json']);
  assert(!p.plan.ops.some(o => /^chapters\//.test(o.path)), 'no section file is touched');
  const empty = run(withAudio.state, { topicId: 4, audio: { [ch[1].id]: '' } });
  assert.strictEqual(empty.plan.report.audio.removed.length + empty.plan.report.audio.added.length + empty.plan.report.audio.replaced.length, 0);
  assert(I.planImport(withAudio.state, { topicId: 4, removeAudio: [ch[3].id] }).warnings.some(w => w.code === 'no-link-to-remove'));
  assert(!I.planImport(withAudio.state, { topicId: 4, audio: { [ch[1].id]: 'https://youtu.be/ccccccccccc' }, removeAudio: [ch[1].id] }).ok, 'set and remove together is refused');
});

/* ---- undo ---- */
function afterWithMessage(prevState, plan, extraFiles) {
  return { books: plan.books, files: I.applyOps(prevState.files, plan.ops) };
}
const asHead = (st, message) => ({ message: message || 'Admin: something' + PUB, parents: ['p1'], books: st.books, retired: st.files[RET] == null ? null : st.files[RET] });
const asPrev = st => ({ books: st.books, retired: st.files[RET] == null ? null : st.files[RET] });

test('undo: a publish that created a topic is reversed, and that topic number is never used again', () => {
  const before = stateFor(realBooks), plan = I.planNewTopic(before, { title: 'Oops' }, [src(drafts(DOC, 2), 'a.md')], {});
  const after = afterWithMessage(before, plan);
  const u = I.planUndo({ head: asHead(after), prev: asPrev(before) });
  assert(u.ok, u.blocked.join()); assert.deepStrictEqual(u.report.topicsAdded.map(t => t.title), ['Oops']);
  assert.deepStrictEqual(u.books, realBooks); assert.deepStrictEqual(u.retired, [4]);
  const files = Object.assign({}, before.files, { [RET]: u.ops.find(o => o.path === RET).content, 'books.json': u.ops.find(o => o.path === 'books.json').content });
  const again = I.planNewTopic({ books: u.books, files }, { title: 'Second try' }, [src(drafts(DOC, 2), 'a.md')], {});
  assert(again.ok && again.topic.id === 5, 'the next topic is 5');
});

test('undo: sections added by a publish are removed, and their numbers stay used', () => {
  const s1 = topicWith(NOTES, 2), plan = I.planImport(s1.state, { topicId: 4, sources: [src(drafts('# Fresh\n\nnew text\n', 1, 'fresh.md'), 'fresh.md')] });
  const after = afterWithMessage(s1.state, plan);
  assert.strictEqual(regularOf(after.books, 4).slice(-1)[0].id, 'book-4-ch-05');
  const u = I.planUndo({ head: asHead(after), prev: asPrev(s1.state) });
  assert(u.ok, u.blocked.join()); assert.deepStrictEqual(u.report.sectionsAdded.map(s => s.title), ['Fresh']);
  assert.deepStrictEqual(idsOf(u.books, 4), idsOf(s1.state.books, 4), 'the section is gone again');
  assert.strictEqual(u.books.find(b => b.id === 4).nextSection, 6, 'but 05 is remembered as used');
  const next = I.planImport({ books: u.books, files: s1.state.files }, { topicId: 4, sources: [src(drafts('# Later\n\nmore\n', 1, 'later.md'), 'later.md')] });
  assert.strictEqual(next.report.added[0].id, 'book-4-ch-06', 'the next section is 06');
  assert(!u.ops.some(o => /^chapters\//.test(o.path)), 'only the two bookkeeping files are patched; the rest comes from the previous commit\'s tree');
});

test('undo: a topic deletion is reversed (the topic returns and its number is no longer retired); details edits are reversed', () => {
  const s1 = topicWith(NOTES, 2), del = I.planDeleteTopic(s1.state, 4), afterDel = { books: del.books, files: I.applyOps(s1.state.files, del.ops) };
  const u = I.planUndo({ head: asHead(afterDel), prev: asPrev(s1.state) });
  assert(u.ok, u.blocked.join()); assert.deepStrictEqual(u.report.topicsRemoved.map(t => t.title), ['Topic four']);
  assert.deepStrictEqual(u.retired, []); assert.deepStrictEqual(u.books, s1.state.books);
  const ed = I.planImport(s1.state, { topicId: 4, topicEdit: { title: 'Renamed' } }), afterEd = { books: ed.books, files: s1.state.files };
  const u2 = I.planUndo({ head: asHead(afterEd), prev: asPrev(s1.state) });
  assert.strictEqual(u2.books.find(b => b.id === 4).title, 'Topic four'); assert.deepStrictEqual(u2.report.details.map(d => d.field), ['title']);
});

test('undo is refused unless the latest commit is an admin publish', () => {
  const s1 = topicWith(NOTES, 2), plan = I.planNewTopic(stateFor(realBooks), { title: 'X' }, [src(drafts(DOC, 2), 'a.md')], {}), after = afterWithMessage(stateFor(realBooks), plan);
  const tryIt = h => I.planUndo({ head: Object.assign(asHead(after), h), prev: asPrev(stateFor(realBooks)) });
  assert(!tryIt({ message: 'Fix a typo' }).ok && /not made by the admin page/.test(tryIt({ message: 'Fix a typo' }).blocked.join()));
  assert(!tryIt({ message: 'Admin: undo' + '\n\nUndone from the admin page.' }).ok && /already an undo/.test(tryIt({ message: 'Admin: undo\n\nUndone from the admin page.' }).blocked.join()));
  assert(!tryIt({ parents: ['a', 'b'] }).ok, 'a merge commit');
  assert(!tryIt({ parents: [] }).ok);
  const tampered = JSON.parse(JSON.stringify(after.books)); tampered[0].title = 'Changed original';
  assert(!tryIt({ books: tampered }).ok && /original books differ/.test(tryIt({ books: tampered }).blocked.join()));
  assert(I.isAdminPublish('Admin: new topic "Google APM Prep" (1 new)\n\n+ book-4-ch-01 x\n\nPublished from the admin page.') && !I.isAdminPublish('Published from the admin page. Really not.'));
});

/* ================= the original books: order of chapters and audio links only ================= */
const chapterIds = (books, id) => regularOf(books, id).map(c => c.id);
const NO_LINKS = AUDIO.replace(/^window\.FIELD_AUDIO_LINKS\["[^\n]*\n/gm, '');     // these tests never depend on which chapters have links today
const edit = (req, files) => I.planOriginalEdit(stateFor(realBooks, Object.assign({ 'assets/data/audio-links.js': NO_LINKS }, files || {})), req);
const moveDown = id => { const ids = chapterIds(realBooks, id); return [ids[1], ids[0]].concat(ids.slice(2)); };

test('original book: moving a chapter changes only its place; id, number, text file and the complete book stay', () => {
  const p = edit({ topicId: 1, reorder: moveDown(1) });
  assert(p.ok, p.blocked.join()); assert.strictEqual(p.report.reordered, true);
  assert.deepStrictEqual(p.ops.map(o => o.path), ['books.json'], 'no chapter file is written or deleted');
  const was = realBooks[0].chapters, now = JSON.parse(p.ops[0].content)[0].chapters;
  assert.deepStrictEqual(now[0], was[0], 'the complete book stays first');
  assert.deepStrictEqual([now[1], now[2]], [was[2], was[1]], 'the two chapters swapped, each exactly as it was');
  assert.deepStrictEqual(now.slice(3), was.slice(3));
  assert.deepStrictEqual(JSON.parse(p.ops[0].content).slice(1), realBooks.slice(1), 'the other books are untouched');
});

test('original book: an unchanged order writes nothing', () => {
  const p = edit({ topicId: 3, reorder: chapterIds(realBooks, 3) });
  assert(p.ok && !p.report.reordered && p.ops.length === 0);
});

test('original book: a link can be added, replaced and removed, and only the audio file changes', () => {
  const id = chapterIds(realBooks, 2)[0], url = 'https://youtu.be/abcDEF12345';
  const add = edit({ topicId: 2, audio: { [id]: url } });
  assert(add.ok, add.blocked.join()); assert.deepStrictEqual(add.ops.map(o => o.path), ['assets/data/audio-links.js']);
  assert.strictEqual(I.readAudio(add.ops[0].content)[id], url);
  const files = { 'assets/data/audio-links.js': add.ops[0].content };
  const gone = edit({ topicId: 2, removeAudio: [id] }, files);
  assert(gone.ok, gone.blocked.join()); assert.strictEqual(I.readAudio(gone.ops[0].content)[id], undefined);
  assert.deepStrictEqual(gone.report.audio.removed.map(a => a.id), [id]);
  assert.strictEqual(edit({ topicId: 2, audio: { [id]: url } }, files).ops.length, 0, 'the same link again changes nothing');
});

test('original book: nothing but order and links is accepted', () => {
  const id = chapterIds(realBooks, 1)[0];
  [{ rename: { [id]: 'X' } }, { deleteSections: [id] }, { sources: [] }, { topicEdit: { title: 'X' } }, { removeSources: ['a'] }].forEach(extra => {
    const p = edit(Object.assign({ topicId: 1 }, extra));
    assert(!p.ok && p.ops.length === 0 && /only the order/i.test(p.blocked.join()), Object.keys(extra)[0]);
  });
  assert(!edit({ topicId: 1, reorder: ['book-2-ch-01'] }).ok, 'a chapter of another book cannot be moved in');
  assert(!edit({ topicId: 1, reorder: [id, id] }).ok, 'listed twice');
  assert(!edit({ topicId: 1, reorder: ['book-1-full-book'] }).ok, 'the complete book cannot be moved');
  assert(!edit({ topicId: 1, audio: { 'book-2-ch-01': 'https://youtu.be/abcDEF12345' } }).ok);
  assert(!edit({ topicId: 1, audio: { [id]: 'https://example.com/x' } }).ok);
  assert(!I.planOriginalEdit({ books: [{ id: 4, title: 'T', managed: true, chapters: [] }] }, { topicId: 4 }).ok, 'topics made here use the import planner');
});

test('undo restores an original book\'s order and links, and says so', () => {
  const id = chapterIds(realBooks, 1)[0], p = edit({ topicId: 1, reorder: moveDown(1), audio: { [id]: 'https://youtu.be/abcDEF12345' } });
  assert(p.ok, p.blocked.join());
  const after = I.applyOps(stateFor(realBooks, { 'assets/data/audio-links.js': NO_LINKS }).files, p.ops);
  const u = I.planUndo({ head: { message: 'Admin: update\n\nPublished from the admin page.', parents: ['a'], books: p.books, retired: null, audio: after['assets/data/audio-links.js'] },
    prev: { books: realBooks, retired: null, audio: NO_LINKS } });
  assert(u.ok, u.blocked.join());
  assert.deepStrictEqual(u.books, realBooks);
  assert.deepStrictEqual(u.report.order.map(b => b.id), [1]);
  assert.deepStrictEqual(u.report.audio.map(a => a.id), [id]);
});

console.log('\n' + passed + ' passed, ' + failed.length + ' failed' + (failed.length ? ': ' + failed.join('; ') : ''));
process.exit(failed.length ? 1 : 0);
