/* Copies the site into _site/ and checks that copy before it can be uploaded.
   Run from the repository root:  node scripts/package-site.js   (exits 1 on any problem; CI deploys only if this passes)
   What is served is what is in the repository today, minus tooling and extras: .git, .github, node_modules, tests/, EntireWebSite/ and _site itself. The .md sources stay. */
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..'), out = path.join(root, '_site');
const SKIP = new Set(['.git', '.github', 'node_modules', '_site', 'tests', 'EntireWebSite', 'docs', 'scripts']);
const MAX_BYTES = 900 * 1024 * 1024;           // GitHub Pages refuses sites over 1 GB

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out);
for (const name of fs.readdirSync(root)) if (!SKIP.has(name)) fs.cpSync(path.join(root, name), path.join(out, name), { recursive: true });

const problems = [];
const exists = rel => fs.existsSync(path.join(out, rel));
const read = rel => fs.readFileSync(path.join(out, rel), 'utf8');

// 1. the files every visit needs
['index.html', '404.html', 'admin.html', 'assets/js/admin.js', 'assets/css/admin.css', 'assets/js/import-core.js', 'assets/js/preview.js', 'assets/js/audiobooks.js', 'assets/css/audiobooks.css', 'books.json', 'assets/data/library-data.js', 'assets/data/search-index.js', 'assets/js/app.js', 'assets/css/site.css'].forEach(f => { if (!exists(f)) problems.push('missing from the site: ' + f); });

// 2. every file the catalogue names is in the package (chapter pages, complete-book parts)
let books = [];
try { books = JSON.parse(read('books.json')); } catch (e) { problems.push('books.json is not valid JSON: ' + e.message); }
books.forEach(b => (b.chapters || []).forEach(c => {
  [c.contentFile, ...(c.contentParts || [])].forEach(f => { if (!f || !exists(f)) problems.push(c.id + ': missing ' + f); });
}));

// 3. every local script, stylesheet, icon and image an HTML page asks for is in the package
for (const page of fs.readdirSync(out).filter(f => f.endsWith('.html'))) {
  for (const m of read(page).matchAll(/\b(?:src|href)="([^"#?]+)(?:[?#][^"]*)?"/g)) {
    const ref = m[1];
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/|mailto:)/i.test(ref)) continue;                  // external
    const rel = ref.replace(/^\//, '');
    if (rel && !exists(rel)) problems.push(page + ': refers to ' + ref + ', which is not in the site');
  }
}

// 4. the sitemap for search engines (submitted in Search Console), made from the catalogue so a newly published topic appears by itself
const sandbox = { window: {} };
require('vm').runInNewContext(read('assets/data/resource-data.js'), sandbox);
const sitemap = ['', 'study.html',
  ...books.map(b => 'book.html?b=' + b.id),
  ...books.flatMap(b => (b.chapters || []).filter(c => c.kind !== 'full-book').map(c => c.readUrl)),     // a complete book repeats its chapters, so it is left out
  ...sandbox.window.FIELD_RESOURCES.map(r => 'resource.html?resource=' + r.id)];
const xml = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
fs.writeFileSync(path.join(out, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
  + sitemap.map(u => '  <url><loc>' + xml('https://awakk3n.github.io/' + u) + '</loc></url>\n').join('') + '</urlset>\n');

// 5. size
let bytes = 0, files = 0;
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else { bytes += fs.statSync(p).size; files++; } } })(out);
if (bytes > MAX_BYTES) problems.push('site is ' + Math.round(bytes / 1048576) + ' MB; Pages allows 1 GB (limit used here: 900 MB)');

console.log('packaged ' + files + ' files, ' + (bytes / 1048576).toFixed(1) + ' MB into _site/;', problems.length ? 'PROBLEMS:\n  ' + problems.slice(0, 40).join('\n  ') : 'no problems');
process.exit(problems.length ? 1 : 0);
