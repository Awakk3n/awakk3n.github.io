/* An edited topic title and tagline reach the home page; a deleted topic leaves it; the next topic gets a fresh number.
   Works on a COPY of the site (the repository is never changed): applies the admin page's plans, runs the real build, serves the copy and
   looks at index.html in a browser. Needs Python with markdown-it-py (PYTHON=… to choose) and Playwright (npm install in tests/).
   Run:  node tests/admin-home.js */
const fs = require('fs'), os = require('os'), path = require('path'), cp = require('child_process'), assert = require('assert');
const root = path.resolve(__dirname, '..');
const I = require(path.join(root, 'assets', 'js', 'import-core.js'));
const { launch, context } = require('./lib');

function findPython() {
  for (const p of process.env.PYTHON ? [process.env.PYTHON] : ['python', 'python3', 'py']) if (cp.spawnSync(p, ['-c', 'import markdown_it']).status === 0) return p;
  return null;
}
const python = findPython();
if (!python) { console.log('SKIP: no Python with markdown-it-py found (pip install markdown-it-py==4.3.0, or set PYTHON).'); process.exit(0); }

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'field-home-')), site = path.join(tmp, 'site');
fs.mkdirSync(site);
for (const n of fs.readdirSync(root)) if (!new Set(['.git', 'node_modules', '_site', 'EntireWebSite']).has(n)) fs.cpSync(path.join(root, n), path.join(site, n), { recursive: true });
const abs = p => path.join(site, p), rd = p => fs.readFileSync(abs(p), 'utf8');
const sh = (cmd, args) => cp.spawnSync(cmd, args, { cwd: site, encoding: 'utf8' });
function build() { const r = sh(python, ['scripts/build_site_data.py']); assert.strictEqual(r.status, 0, 'build failed:\n' + r.stdout + r.stderr); const l = sh('node', ['tests/check-links.js']); assert.strictEqual(l.status, 0, 'links:\n' + l.stdout); }
function listAll(dir) { return fs.readdirSync(abs(dir)).map(f => dir + '/' + f); }
function state() {
  const books = JSON.parse(rd('books.json')), files = {}, paths = [];
  ['assets/data/audio-links.js', 'resources/04_glossary.md', 'assets/data/resource-data.js', 'books.json'].forEach(p => { files[p] = rd(p); });
  if (fs.existsSync(abs('retired-topics.json'))) files['retired-topics.json'] = rd('retired-topics.json');
  books.forEach(b => b.managed && b.chapters.forEach(c => { if (c.kind !== 'full-book' && fs.existsSync(abs(c.file))) files[c.file] = rd(c.file); }));
  listAll('chapters').forEach(p => paths.push(p)); Object.keys(files).forEach(p => paths.push(p));
  return { books, files, paths };
}
function commit(plan) {
  assert(plan.ok, 'plan blocked: ' + plan.blocked.join(' | '));
  plan.ops.forEach(op => { if (op.delete) fs.rmSync(abs(op.path), { force: true }); else { fs.mkdirSync(path.dirname(abs(op.path)), { recursive: true }); fs.writeFileSync(abs(op.path), op.content); } });
}

(async () => {
  let failures = 0; const check = (ok, msg) => { console.log((ok ? 'PASS ' : 'FAIL ') + msg); if (!ok) failures++; };
  // a topic of its own for this test, so it does not depend on what is on the real site
  const st0 = state(), plan0 = I.planNewTopic(st0, { title: 'Home test topic', tagline: 'Original tagline', description: 'd' },
    [(() => { const r = I.splitMarkdown('# One\n\nFirst section text.\n\n# Two\n\nSecond section text.\n', { level: 1, fileName: 'home.md' }); return { name: 'home.md', level: 1, drafts: r.sections, unpublished: r.unpublished, warnings: r.warnings }; })()], {});
  commit(plan0); build();
  const id = plan0.topic.id;

  const port = 8900 + Math.floor(Math.random() * 90);
  const server = cp.spawn('node', [path.join(__dirname, 'serve.js'), site, String(port)], { stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const browser = await launch(); const base = 'http://localhost:' + port;
  const home = async () => {
    const ctx = await context(browser, { width: 1440, height: 900 }), page = await ctx.newPage(), errors = [];
    page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    await page.goto(base + '/index.html'); await page.waitForSelector('#instrument-rows .instrument-row, #instrument-rows a, #instrument-rows > *');
    const panel = await page.locator('#instrument-rows').innerText(), body = await page.locator('body').innerText();
    await ctx.close(); return { panel, body, errors };
  };
  try {
    let h = await home();
    check(/Home test topic/.test(h.panel) && /Original tagline/.test(h.panel), 'before the edit: the home page panel shows the original title and tagline');

    const st1 = state(), edit = I.planImport(st1, { topicId: id, topicEdit: { title: 'A renamed topic', tagline: 'A brand new tagline', description: 'New description' } });
    commit(edit); build();
    h = await home();
    check(/A renamed topic/.test(h.panel) && /A brand new tagline/.test(h.panel), 'after the edit: the title and tagline show in the home page panel');
    check(!/Home test topic|Original tagline/.test(h.panel), 'the old title and tagline are gone from the panel');
    check(/A renamed topic/.test(h.body) && !/Home test topic/.test(h.body), 'the new title shows in the library list too, and the old one is nowhere on the page');
    check(h.errors.length === 0, 'the home page has no console errors after the edit' + (h.errors.length ? ': ' + h.errors.join('|') : ''));
    const lib = rd('assets/data/library-data.js'); check(lib.includes('A renamed topic') && lib.includes('Complete Book — A renamed topic'), 'the generated site data carries the new title (including the "Complete Book" entry)');

    const del = I.planDeleteTopic(state(), id); commit(del); build();
    h = await home();
    check(!/A renamed topic|brand new tagline/.test(h.body), 'after deleting the topic it is gone from the home page');
    check(h.errors.length === 0, 'the home page has no console errors after the delete');
    check(!listAll('chapters').some(f => f.indexOf('b' + id + '-') >= 0), 'none of its files are left');

    const again = I.planNewTopic(state(), { title: 'Replacement', tagline: 'Fresh' }, [(() => { const r = I.splitMarkdown('# Only\n\nText.\n', { level: 1, fileName: 'r.md' }); return { name: 'r.md', level: 1, drafts: r.sections, unpublished: r.unpublished, warnings: r.warnings }; })()], {});
    check(again.ok && again.topic.id === id + 1, 'the next topic is number ' + (id + 1) + ', not the deleted ' + id);
    commit(again); build(); h = await home();
    check(/Replacement/.test(h.panel) && /Fresh/.test(h.panel), 'and it shows on the home page');
  } catch (e) { failures++; console.log('FAIL ' + e.message); }
  await browser.close(); server.kill();
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(failures ? '\n' + failures + ' FAILED' : '\nALL PASSED'); process.exit(failures ? 1 : 0);
})();
