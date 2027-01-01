/* The admin page, in a real browser, against a pretend GitHub (tests/fake-github.js). Nothing here can touch the real repository:
   requests to https://api.github.com are answered by the fake from Node, and the page is served from this folder.
   Run:  node admin.js http://localhost:8080      (start the server first: npm run serve)   Exits 1 on any failure. */
const fs = require('fs'), path = require('path');
const { launch, context } = require('./lib');
const FakeGitHub = require('./fake-github');
const base = process.argv[2] || 'http://localhost:8080';
const root = path.resolve(__dirname, '..');
const TOKEN = 'github_pat_TESTTOKEN_do_not_leak_0123456789';

const read = p => fs.readFileSync(path.join(root, p), 'utf8').replace(/\r\n/g, '\n');
function liveFiles() {          // the real site's files, as a repository snapshot (original chapters are empty placeholders: the admin page never reads them)
  const files = {}; ['assets/data/audio-links.js', 'resources/04_glossary.md', 'assets/data/resource-data.js'].forEach(p => { files[p] = read(p); });
  // only the three original books: topics added later on the real site must not change what these tests expect
  const originals = JSON.parse(read('books.json')).filter(b => !b.managed); files['books.json'] = JSON.stringify(originals, null, 2) + '\n';
  const originalIds = new Set(originals.map(b => b.id));          // and their audio links would collide with the test topic's section ids
  files['assets/data/audio-links.js'] = files['assets/data/audio-links.js'].replace(/^window\.FIELD_AUDIO_LINKS\["book-(\d+)-[^\n]*\n/gm, (line, id) => originalIds.has(Number(id)) ? line : '');
  originals.forEach(b => b.chapters.forEach(c => { if (c.kind !== 'full-book') { files[c.file] = ''; if (c.contentFile) files[c.contentFile] = ''; } }));
  return files;
}
const NOTES = ['# Notes', '', '## Alpha', '', 'Alpha text.', '', '## Beta', '', 'Beta text.', '', '## Gamma', '', 'Gamma text.', '', '## Delta', '', 'Delta text.', ''].join('\n');
const md = (name, text) => ({ name, mimeType: 'text/markdown', buffer: Buffer.from(text) });

const fails = []; let passed = 0;
function check(ok, msg) { console.log((ok ? 'PASS ' : 'FAIL ') + msg); if (ok) passed++; else fails.push(msg); }

async function newSession(browser, ghOptions) {
  const gh = FakeGitHub.create(Object.assign({ owner: 'me', repo: 'site', branch: 'main', files: liveFiles(), token: TOKEN }, ghOptions || {}));
  const ctx = await context(browser, { width: 1280, height: 900 });
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  const session = { gh, ctx, apiCalls: 0, requests: [], errors: [] };
  await ctx.route('https://api.github.com/**', async route => {
    const req = route.request(); session.apiCalls++;
    if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    const r = gh.handle(req.method(), req.url(), req.headers(), req.postData());
    await route.fulfill({ status: r.status, headers: Object.assign({}, r.headers, cors), body: r.body });
  });
  const page = await ctx.newPage(); session.page = page;
  page.on('request', r => { let framed = false; try { framed = r.frame() !== page.mainFrame(); } catch (e) { /* no frame */ } session.requests.push({ url: r.url(), auth: r.headers().authorization || '', framed }); });   // framed: asked for by the background page behind the sign-in pop-up
  page.on('pageerror', e => session.errors.push(String(e.message)));
  // the deliberate probes of the security policy, and the 401/422/409/403 answers the tests provoke on purpose, are expected
  page.on('console', m => { if (m.type() === 'error' && !/example\.com|Executing inline script|status of (401|403|409|422)/.test(m.text())) session.errors.push(m.text()); });
  return session;
}
async function signIn(s, repo) {
  await s.page.goto(base + '/admin.html?poll=80');
  await s.page.fill('#repo', repo || 'me/site'); await s.page.fill('#token', TOKEN); await s.page.click('button[type=submit]');
  await s.page.waitForSelector('#topic', { timeout: 10000 });
}
const text = (page, sel) => page.locator(sel).innerText();
async function upload(page, name, body) { await page.setInputFiles('#file-input', md(name, body)); await page.waitForSelector('[data-upload="' + name + '"]'); }
// the counts line reads like "4 new · 1 updated" and lists only the counts above zero
async function stats(page) { const m = { new: 0, updated: 0, same: 0, removed: 0, renamed: 0, 'audio links': 0 }; if (!(await page.locator('#stats').count())) return m; (await text(page, '#stats')).split('·').forEach(p => { const x = /^\s*(\d+)\s+(.+?)\s*$/.exec(p); if (x) m[/^audio/.test(x[2]) ? 'audio links' : x[2].toLowerCase()] = Number(x[1]); }); return m; }
async function publishNow(page) {
  await page.check('#ok-public');
  if (await page.locator('#ok-remove').count()) await page.check('#ok-remove');
  await page.click('#publish');
}
async function waitBuild(page, re) { await page.waitForFunction(r => new RegExp(r).test((document.querySelector('#build-status') || {}).innerText || ''), re.source, { timeout: 15000 }); }
const topicTitles = gh => JSON.parse(gh.headFiles()['books.json']).filter(b => b.managed).map(b => b.title);

(async () => {
  const browser = await launch();

  /* ============ the sign-in pop-up, the page hero, the footer, and links while signed in ============ */
  {
    for (const how of ['the ✕ button', 'the Esc key']) {
      const t = await newSession(browser);
      await t.page.goto(base + '/index.html'); await t.page.goto(base + '/admin.html?poll=80'); await t.page.waitForSelector('#signin[open]');
      if (how === 'the Esc key') await t.page.keyboard.press('Escape'); else await t.page.click('#signin-close');
      await t.page.waitForURL(/index\.html/, { timeout: 8000 });
      check(/index\.html/.test(t.page.url()), how + ' does what Back does (goes back to where you came from)');
    }
    const s = await newSession(browser), { page } = s;
    await signIn(s);
    check(await page.locator('#signin').count() === 0 && await page.locator('#signin-form').count() === 0, 'the pop-up closes after sign-in');
    await page.click('#logout'); await page.waitForSelector('#signin[open]'); await page.click('#practice'); await page.waitForSelector('#delete-topic');      // practice mode has a topic with sections
    const top = await page.evaluate(() => { const t = document.querySelector('.a-hero'); return { back: !!t.querySelector('#back-link'), h1: t.querySelector('h1').textContent, info: document.querySelector('#session-info').textContent, out: !!t.querySelector('#logout'), kickers: [...document.querySelectorAll('main .study-section-heading .section-kicker')].map(e => e.textContent).join('|'), cards: document.querySelectorAll('.practice-config, .practice-card').length }; });
    check(top.back && top.h1 === 'Admin.' && /^(me|practice)\/site · main · [0-9a-f]{7}$/.test(top.info) && top.out, 'the page hero holds Back, "Admin.", the repository line and Log out (' + top.info + ')');
    check(top.kickers === '01 / TOPIC|02 / FILES|03 / SECTIONS|04 / PUBLISH|05 / UNDO' && top.cards >= 2, 'numbered section labels and cards, as on the other pages (' + top.kickers + ')');
    const heads = await page.locator('main h2').allTextContents();
    check(heads.join('|') === 'Choose a topic.|Add files.|Sections on the site.|Check and publish.|Undo last publish.', 'headings: ' + heads.join(' '));
    const deleteBtn = await page.locator('#delete-topic').evaluate(e => { const c = getComputedStyle(e); return { border: c.borderTopWidth, bg: c.backgroundColor, color: c.color, text: e.textContent }; });
    check(deleteBtn.border === '0px' && deleteBtn.bg === 'rgba(0, 0, 0, 0)' && /^Delete this topic/.test(deleteBtn.text) && (m => m && m[1] > m[2] && m[1] > m[3])(/rgb\((\d+), (\d+), (\d+)\)/.exec(deleteBtn.color)), '"Delete this topic" is a quiet red text button (' + deleteBtn.color + ')');
    const foot = await page.evaluate(() => { const f = document.querySelector('.site-footer'), brand = f.querySelector('.footer-brand').getBoundingClientRect(), nav = f.querySelector('.footer-nav'), n = nav.getBoundingClientRect(), fr = f.getBoundingClientRect();
      return { brand: [...f.querySelectorAll('.footer-brand a, .footer-brand span')].map(e => e.matches('[data-site-counts]') ? 'counts' : e.matches('.wordmark') ? 'logo' : '?').filter(x => x !== '?').join(','), links: [...nav.querySelectorAll('a')].map(a => a.textContent.trim().replace(/\s+/g, ' ')).join('|'), brandLeft: brand.left < fr.left + 120, navRight: n.right > fr.right - 120 }; });
    check(foot.brand === 'logo,counts' && foot.links === 'Privacy & YouTube|Admin|BACK TO TOP ↑' && foot.brandLeft && foot.navRight, 'footer: logo and counts on the left; Privacy, Admin and Back to top together on the right');
    // links while signed in stay in this tab
    const targets = await page.evaluate(() => [...document.querySelectorAll('header a[href], footer a[href], .a-hero a[href]')].map(a => a.target).join(''));
    check(targets === '', 'while signed in, no link is forced into a new tab');
    await page.locator('.site-footer a', { hasText: 'Admin' }).click(); await page.waitForTimeout(200);
    check(/admin\.html/.test(page.url()) && await page.locator('#topic').count() === 1, 'the Admin links do not reload the page while signed in');
    await page.click('#logout'); await page.waitForSelector('#signin[open]');
    check(await page.inputValue('#token') === '', 'after Log out the pop-up returns with an empty token box');
    await page.click('#practice'); await page.waitForSelector('#topic'); await page.locator('.topbar .wordmark').click(); await page.waitForURL(/index\.html/);
    check(page.context().pages().length === 1, 'the logo goes to the home page in the same tab');
  }

  /* ============ an original book: change the order and a link, publish, undo ============ */
  {
    const s = await newSession(browser), { page, gh } = s;
    await signIn(s);
    const orig = () => JSON.parse(gh.headFiles()['books.json'])[0].chapters.filter(c => c.kind !== 'full-book');
    const links = () => gh.headFiles()['assets/data/audio-links.js'], before = orig(), linksBefore = links(), books0 = gh.headFiles()['books.json'];
    await page.selectOption('#topic', '1'); await page.waitForSelector('#original-box');
    check(await page.locator('#panel-files').isHidden() && await page.locator('#delete-topic, #td-title').count() === 0, 'an original book offers no upload, no details to edit and no delete');
    const widths = await page.locator('#sections-box table').evaluate(t => [t.tHead.rows[0].cells.length].concat([...t.tBodies[0].rows].map(r => r.childNodes.length)));
    check(widths.every(w => w === widths[0]), 'every row has exactly the cells the headings name, with no stray text');
    check(await page.locator('#sections-box tbody input[type=text]').count() === 0 && await page.locator('[aria-label^="Delete the section"]').count() === 0, 'its chapters cannot be renamed or deleted');
    const headings = await page.locator('main h2:visible').allTextContents(), kickers = await page.locator('main .study-section-heading:visible .section-kicker').allTextContents();
    check(headings.join('|') === 'Choose a topic.|Chapters on the site.|Check and publish.|Undo last publish.' && kickers.join('|') === '01 / TOPIC|02 / CHAPTERS|03 / PUBLISH|04 / UNDO', 'the parts are numbered without a gap (' + kickers.join(', ') + ')');
    await page.click('[data-move="' + before[0].id + ':1"]');
    check(await text(page, '#sections-box tbody tr:first-child td:first-child') === before[1].label, 'a moved chapter keeps its number');
    await page.fill('[aria-label="YouTube link for ' + before[2].title + '"]', 'https://youtu.be/ZZZZZZZZZZZ'); await page.press('[aria-label="YouTube link for ' + before[2].title + '"]', 'Tab');
    await publishNow(page); await waitBuild(page, /deployed/);
    check(orig()[0].id === before[1].id && orig()[1].id === before[0].id && /ZZZZZZZZZZZ/.test(links()), 'publishing changes the order and the link');
    const byId = list => JSON.stringify(list.slice().sort((a, b) => a.id < b.id ? -1 : 1));
    check(byId(orig()) === byId(before), 'every chapter entry is otherwise exactly as it was');
    await page.click('#again'); await page.waitForSelector('#undo-check'); await page.click('#undo-check'); await page.waitForSelector('#undo-plan');
    check(/chapter order/.test(await text(page, '#undo-plan')) && /audio links/.test(await text(page, '#undo-plan')), 'undo lists the order and the link it will restore');
    await page.check('#ok-undo'); await page.click('#undo-go'); await waitBuild(page, /deployed/);
    check(gh.headFiles()['books.json'] === books0 && links() === linksBefore, 'undo puts both back exactly');
    check(s.errors.length === 0, 'original books: no unexpected console errors' + (s.errors.length ? ': ' + s.errors.join(' | ') : ''));
    await s.ctx.close();
  }

  /* ============ Admin opens over the current page without leaving it ============ */
  {
    const s = await newSession(browser), { page } = s;
    await page.goto(base + '/study.html'); await page.evaluate(() => { window.__same = 1; window.scrollTo({ top: 600, behavior: 'instant' }); });
    const click = () => page.evaluate(() => document.querySelector('.footer-nav a[href="admin.html"]').click());
    const layer = page.frameLocator('.admin-overlay'), gone = async () => { await page.waitForSelector('.admin-overlay', { state: 'detached' }); return page.evaluate(() => window.__same === 1 && window.scrollY === 600); };
    await click(); await layer.locator('#signin[open]').waitFor(); await page.waitForSelector('.admin-overlay.is-ready');
    check(await page.evaluate(() => window.__same === 1 && window.scrollY === 600) && /admin\.html$/.test(page.url()), 'the pop-up opens over the page without reloading or scrolling it, and the address says admin.html');
    check(await page.evaluate(() => getComputedStyle(document.documentElement).overflowY !== 'hidden'), 'the page behind keeps its scrollbar (nothing shifts sideways)');
    await page.mouse.move(50, 50); await page.mouse.wheel(0, 500); await page.waitForTimeout(200);
    check(await page.evaluate(() => window.scrollY === 600), 'and does not scroll under the pop-up');
    check(await page.evaluate(() => document.querySelector('.admin-overlay').contentDocument.activeElement.id) === 'repo', 'the cursor is in the first box');
    await page.keyboard.press('Escape'); check(await gone(), 'Esc closes it and the page is as it was');
    await click(); await layer.locator('#signin-close').click(); check(await gone(), 'the close button does too');
    await click(); await layer.locator('#signin[open]').waitFor(); await page.goBack(); check(await gone(), 'and so does the browser\'s Back button');
    await click(); await layer.locator('#practice').click(); await layer.locator('#topic').waitFor();
    await layer.locator('#file-input').setInputFiles(md('notes.md', '# Notes\n\nText.\n')); await layer.locator('[data-upload]').waitFor();
    page.once('dialog', d => d.dismiss()); await page.goBack(); await page.waitForTimeout(300);
    check(await page.locator('.admin-overlay').count() === 1, 'with unpublished files, Back asks first and Cancel keeps Admin open');
    page.once('dialog', d => d.accept()); await page.goBack(); check(await gone(), 'accepting closes it');
    await page.evaluate(() => { window.YT = {}; }); await click(); await page.waitForURL(/admin\.html$/);
    await page.waitForSelector('#signin[open]');
    check(await page.getAttribute('#backdrop', 'src') === 'study.html', 'with YouTube\'s script on the page, Admin loads as its own page (the earlier page shown behind)');
  }

  /* ============ sign-in, token handling, and what the page may talk to ============ */
  {
    const s = await newSession(browser), { page, gh } = s;
    await page.goto(base + '/admin.html?poll=80');
    const csp = await page.locator('meta[http-equiv="Content-Security-Policy"]').getAttribute('content');
    check(/connect-src 'self' https:\/\/api\.github\.com/.test(csp) && /script-src 'self'/.test(csp) && /default-src 'none'/.test(csp), 'the security policy is a <meta> tag and allows only this site and api.github.com');
    check(await page.locator('meta[name=robots]').getAttribute('content') === 'noindex, nofollow, noarchive', 'the page asks search engines to ignore it');
    check(await page.evaluate(() => fetch('https://example.com/').then(() => 'allowed', () => 'blocked')) === 'blocked', 'the policy really blocks a request to another site');
    await page.evaluate(() => { window.__ran = 0; const el = document.createElement('script'); el.textContent = 'window.__ran = 1'; document.body.appendChild(el); });
    check(await page.evaluate(() => window.__ran) === 0, 'the policy really blocks an inline script');
    const dlg = await page.evaluate(() => { const d = document.querySelector('#signin'), r = d.getBoundingClientRect(), tok = document.querySelector('#token'), rep = document.querySelector('#repo');
      let backdrop = ''; try { backdrop = getComputedStyle(d, '::backdrop').backgroundColor; } catch (e) { /* older engines */ }
      return { modal: d.matches(':modal'), cx: Math.round(r.left + r.width / 2), cy: Math.round(r.top + r.height / 2), vw: innerWidth, vh: innerHeight, backdrop, tokType: tok.type, tokAc: tok.autocomplete, repAc: rep.autocomplete, sameForm: !!tok.form && tok.form === rep.form, help: document.querySelector('#token-help').textContent, closeLabel: document.querySelector('#signin-close').getAttribute('aria-label') }; });
    check(dlg.modal && Math.abs(dlg.cx - dlg.vw / 2) <= 3 && Math.abs(dlg.cy - dlg.vh / 2) <= 3, 'sign-in is a pop-up in the middle of the screen');
    check(!dlg.backdrop || /rgba\(\d+, \d+, \d+, 0?\.[5-9]/.test(dlg.backdrop), 'the page behind the pop-up is dimmed (' + (dlg.backdrop || 'not readable here') + ')');
    check(dlg.tokType === 'password' && dlg.tokAc === 'current-password' && dlg.repAc === 'username' && dlg.sameForm, 'the pop-up is a real sign-in form (username-style field + password field), so Chrome can offer to save and fill the token');
    check(/Contents read and write, Actions read/.test(dlg.help), 'it names the token permissions');

    await page.fill('#repo', 'me/site'); await page.fill('#token', 'wrong-token'); await page.click('button[type=submit]');
    await page.waitForSelector('[role=alert]');
    check(/did not accept the token/.test(await text(page, '[role=alert]')) && await page.locator('#topic').count() === 0, 'a wrong token is refused with a clear message');
    check(await page.inputValue('#token') === '' && await page.locator('#signin[open]').count() === 1, 'after a refusal the pop-up stays, with an empty token box');

    const wrongTry = gh.log.length;
    await page.fill('#repo', 'me/site'); await page.fill('#token', TOKEN); await page.click('button[type=submit]');
    await page.waitForSelector('#topic');
    const stored = await page.evaluate(() => JSON.stringify([Object.entries(localStorage), Object.entries(sessionStorage), document.cookie, location.href, document.documentElement.outerHTML]));
    check(!stored.includes(TOKEN), 'the token is nowhere: not in localStorage, sessionStorage, cookies, the URL or the page');
    check(await page.evaluate(() => sessionStorage.length === 0), 'sessionStorage is empty (the token is in memory only)');
    check(gh.log.length > 3 && gh.log.slice(wrongTry).every(r => r.headers.authorization === 'Bearer ' + TOKEN), 'every request to GitHub after sign-in carried the token');
    check(s.requests.filter(r => !/^https:\/\/api\.github\.com\//.test(r.url)).every(r => r.url.startsWith(base) && !r.auth), 'the token went nowhere but api.github.com; every other request was to this site');
    check(s.requests.every(r => r.url.startsWith(base) || r.url.startsWith('https://api.github.com/')), 'the page contacted no other address');
    check(!s.requests.some(r => !r.framed && !r.url.startsWith('https://api.github.com/') && /\/(books\.json|assets\/data\/audio-links\.js|chapters\/|resources\/)/.test(r.url.replace(base, '/'))), 'repository files were read from GitHub at the commit, not from the live website');
    check(gh.log.some(r => /\/git\/trees\//.test(r.path)) && gh.log.some(r => /\/git\/blobs\//.test(r.path)), 'it read the commit\'s tree and files through the git API');
    const opts = await page.locator('#topic option').evaluateAll(os => os.map(o => ({ v: o.value, d: o.disabled, t: o.textContent })));
    check(opts.filter(o => /\(original book\)$/.test(o.t) && !o.d).length === 3, 'the three original books are listed, for order and audio links only');
    check(opts.some(o => o.v === 'new'), 'there is a "create a new topic" choice');

    /* ---- a new topic must come with its first file ---- */
    await page.selectOption('#topic', 'new');
    await page.fill('#nt-title', 'Field notes'); await page.fill('#nt-tagline', 'Notes from the field'); await page.fill('#nt-desc', 'A test topic'); await page.press('#nt-desc', 'Tab');
    check(await page.locator('#publish').isDisabled() && /first file/.test(await text(page, '#blocked')), 'a new topic cannot be published without a file');
    await upload(page, 'notes.md', NOTES);
    check(await page.inputValue('#level-1') === '0' && (await page.locator('#level-1 option').allTextContents()).some(t => /Don't split/.test(t)), 'a new file defaults to "Don\'t split: the whole file is one chapter"');
    let one = await stats(page);
    check(one.new === 1 && (await page.locator('[data-upload="notes.md"] input[aria-label="Title of the section"]').inputValue()) === 'Notes', 'not split: one new section, titled from the heading (here the file has a # Notes title)');
    await page.selectOption('#level-1', '2');
    check((await stats(page)).new === 4, 'choosing ## splits it: the preview counts 4 new sections');
    const line = await page.locator('#stats').evaluate(e => ({ text: e.textContent, kids: e.children.length, h: Math.round(e.getBoundingClientRect().height) }));
    check(/^\d+ new$/.test(line.text) && line.kids === 0 && line.h < 40, 'the publish counts are one line and list only counts above zero ("' + line.text + '")');
    check(!/\b(null|undefined|NaN)\b/.test(await text(page, 'main')), 'no stray "null" or "undefined" text anywhere on the page');

    /* rename, merge, leave out */
    const card = page.locator('[data-upload="notes.md"]');
    const titleBox = i => card.locator('input[aria-label="Title of the section"]').nth(i);
    await titleBox(0).fill('The first letter'); await titleBox(0).press('Tab');
    await card.locator('input[aria-label=\'Select "Beta" to merge\']').check();
    await card.locator('input[aria-label=\'Select "Gamma" to merge\']').check();
    await card.getByRole('button', { name: /Merge 2 selected/ }).click();
    await page.locator('[data-upload="notes.md"] input[aria-label=\'Include "Delta"\']').uncheck();
    let st = await stats(page);
    check(st.new === 2 && (await text(page, 'body')).includes('Left out by your choice'), 'after rename + merge + leaving one out: 2 new sections, 1 left out');
    check(await page.locator('#publish').isDisabled(), 'Publish needs the "this is public" box');
    await page.check('#ok-public');
    check(await page.locator('#publish').isEnabled(), 'ticking the public box enables Publish');

    await page.evaluate(() => { window.__told = 0; const view = window.FieldAudiobooks, real = view.published; view.published = () => { window.__told++; real(); }; });
    const commitsBefore = Object.keys(gh.commits).length;
    await page.click('#publish');
    await waitBuild(page, /build passed and the site is deployed/);
    check(Object.keys(gh.commits).length === commitsBefore + 1, 'exactly one commit was made');
    check(await page.evaluate(() => window.__told) === 1, 'and the audiobook automation is told there is something new, once');
    const patches = gh.log.filter(r => r.method === 'PATCH');
    check(patches.length === 1 && patches[0].body.force === false, 'the branch was moved once, with force: false');
    const head = gh.headFiles(), books = JSON.parse(head['books.json']), live = JSON.parse(liveFiles()['books.json']);
    check(books.length === 4 && JSON.stringify(books.slice(0, 3)) === JSON.stringify(live), 'the three original books in books.json are unchanged');
    const t4 = books[3];
    check(t4.managed && t4.title === 'Field notes' && t4.chapters.filter(c => c.kind !== 'full-book').map(c => c.title).join('|') === 'The first letter|Beta', 'the new topic holds the renamed and merged sections (Delta left out)');
    check(Object.keys(head).filter(p => /^chapters\/b[123]-/.test(p)).every(p => head[p] === liveFiles()[p]), 'no file of the original books changed');
    check(/Alpha text/.test(head[t4.chapters[1].file]) && /Beta text\./.test(head[t4.chapters[2].file]) && /## Gamma/.test(head[t4.chapters[2].file]), 'the section files hold the right text (the merged one keeps Gamma as a ## heading)');
    check(/Published/.test(await text(page, '#panel-steps-h')) && /passed/.test(await text(page, '#build-steps')), 'the page shows the build and deploy as passed');

    /* ---- re-upload: decisions are kept ---- */
    await page.click('#again'); await page.waitForSelector('#topic');
    check(await page.inputValue('#topic') === '4', 'the new topic is now selected');
    check(await page.locator('text=notes.md').count() > 0, 'the topic lists notes.md as one of its files');
    const edited = NOTES.replace('Alpha text.', 'Alpha text, edited.').replace('Gamma text.', 'Gamma text, edited.');
    await upload(page, 'notes.md', edited);
    check(await page.inputValue('#level-2') === '2' , 'the split level defaults to the one used last time (## here, not the new-file default)');
    const cardText = await text(page, '[data-upload="notes.md"]');
    check(/Kept from last time/.test(cardText) && /stays "The first letter"/.test(cardText) && /Merged again/.test(cardText) && /"Delta" stays deleted/.test(cardText), 'the preview says which renames, merges and removals were kept');
    st = await stats(page);
    check(st.new === 0 && st.updated === 2 && st.removed === 0, 'the same ids are updated: 0 new, 2 updated, 0 removed');
    check(await page.locator('#removal-box').count() === 0, 'nothing is removed, so there is nothing to confirm');
    await publishNow(page); await waitBuild(page, /deployed/);
    const books2 = JSON.parse(gh.headFiles()['books.json']);
    check(books2[3].chapters.map(c => c.id).join() === t4.chapters.map(c => c.id).join() && books2[3].chapters.map(c => c.title).join() === t4.chapters.map(c => c.title).join(), 'after the second publish: same ids and titles');
    check(/Gamma text, edited/.test(gh.headFiles()[books2[3].chapters[2].file]), 'the edited text is published');

    /* ---- the Replaces picker, and removals need a tick ---- */
    await page.click('#again'); await page.waitForSelector('#topic');
    await upload(page, 'other.md', '# Alpha\n\nA completely different file that happens to share a heading.\n');
    check(/a new file/.test(await text(page, '[data-upload="other.md"] select[id^=rep-]')) , 'a file with one shared heading is not guessed to replace another (it is "a new file")');
    await page.selectOption('[data-upload="other.md"] select[id^=rep-]', 'notes.md');
    check(await page.locator('#removal-box').isVisible() && /Beta/.test(await text(page, '#removal-list')), 'choosing to replace notes.md lists what disappears (the merged section)');
    await page.check('#ok-public');
    check(await page.locator('#publish').isDisabled(), 'Publish stays disabled until the removal box is ticked as well');
    await page.check('#ok-remove');
    check(await page.locator('#publish').isEnabled(), 'ticking both enables Publish');
    await page.uncheck('#ok-public');
    await page.selectOption('[data-upload="other.md"] select[id^=rep-]', '');
    check(await page.locator('#removal-box').count() === 0 && (await stats(page)).removed === 0, 'choosing "a new file" instead removes nothing');
    await page.locator('[data-upload="other.md"] >> text=Remove this upload').click();

    /* ---- a file renamed on disk: the picker replaces the old file and keeps its ids ---- */
    await upload(page, 'notes-v2.md', edited.replace('Beta text.', 'Beta text, v2.'));
    check(/notes\.md/.test(await text(page, '[data-upload="notes-v2.md"] select[id^=rep-]')) && /headings match/.test(await text(page, '[data-upload="notes-v2.md"] select[id^=rep-]')), 'a renamed file is recognised by its headings');
    st = await stats(page);
    check(st.new === 0 && st.removed === 0 && st.updated === 1, 'it updates the existing sections rather than adding new ones');
    await publishNow(page); await waitBuild(page, /deployed/);
    const books3 = JSON.parse(gh.headFiles()['books.json']);
    check(books3[3].chapters.map(c => c.id).join() === t4.chapters.map(c => c.id).join() && books3[3].chapters.slice(1).every(c => c.sourceFile === 'notes-v2.md'), 'same ids, and the sections now belong to notes-v2.md');

    /* ---- blocking checks ---- */
    await page.click('#again'); await page.waitForSelector('#topic');
    await upload(page, 'bad.md', '# Bad\n\nUses [[no-such-term-anywhere]] and nothing else.\n');
    check(/no-such-term-anywhere/.test(await text(page, '#blocked')) && await page.locator('#publish').isDisabled(), 'an unknown [[term]] blocks publishing');
    await page.locator('[data-upload="bad.md"] >> text=Remove this upload').click();

    /* ---- uploaded text is untrusted ---- */
    await upload(page, 'evil.md', '# <img src=x onerror="window.__pwned=1">Title <script>window.__pwned=2</script>\n\nBody <b>x</b>\n');
    check(await page.evaluate(() => window.__pwned) === undefined && await page.locator('[data-upload="evil.md"] img, [data-upload="evil.md"] script, [data-upload="evil.md"] b').count() === 0, 'HTML inside an uploaded file is shown as text, never run');
    await page.locator('[data-upload="evil.md"] >> text=Remove this upload').click();

    /* ---- stale branch: someone else pushed ---- */
    await upload(page, 'extra.md', '# Extra\n\nSome extra text.\n');
    await page.check('#ok-public');
    gh.pushOther();
    const before = Object.keys(gh.commits).length;
    await page.click('#publish'); await page.waitForSelector('#publish-error');
    check(/has changed since you loaded/.test(await text(page, '#publish-error')) && /Nothing was published/.test(await text(page, '#publish-error')) && Object.keys(gh.commits).length === before, 'if the branch moved, it stops before making any commit');
    await page.click('#back'); await page.waitForSelector('#topic');
    check(await page.locator('[data-upload="extra.md"]').count() === 1, 'going back reloads from GitHub and keeps the upload');

    /* ---- the race: the branch moves between the check and the save ---- */
    await page.check('#ok-public'); gh.raceBeforeNextPush();
    await page.click('#publish'); await page.waitForSelector('#publish-error');
    check(/changed while you were working/.test(await text(page, '#publish-error')), 'a refused (non-fast-forward) save is explained');
    check(gh.log.filter(r => r.method === 'PATCH').every(r => r.body.force === false), 'no request ever asked GitHub to force');
    await page.click('#back'); await page.waitForSelector('#topic');

    /* ---- build fails: how to undo ---- */
    gh.outcome = 'build-fails';
    await page.check('#ok-public'); await page.click('#publish'); await waitBuild(page, /build failed/i);
    const sha = await text(page, '#commit-sha');
    const undo = await text(page, '#undo-cmd');
    check(/FAILED/.test(await text(page, '#build-steps')) && /previous version/.test(await text(page, '#build-status')), 'a failed build is shown, with the reassurance that visitors keep the previous version');
    check(new RegExp('git revert --no-edit ' + sha + '\\n').test(undo) && /git push/.test(undo) && /git checkout main/.test(undo), 'it shows the exact commands to undo this upload (git revert of that commit)');
    check(s.errors.length === 0, 'no unexpected console errors in the whole session (the page never broke its own security policy)' + (s.errors.length ? ': ' + s.errors.join(' | ') : ''));

    /* ---- log out ---- */
    await page.click('text=Log out'); await page.waitForSelector('#token');
    check(await page.locator('#topic').count() === 0 && !(await page.evaluate(() => document.documentElement.outerHTML)).includes(TOKEN), 'Log out returns to the sign-in page and shows nothing of the session');
    const calls = gh.log.length; await page.waitForTimeout(300);
    check(gh.log.length === calls, 'after logging out the page makes no more requests');
    check(gh.log.every(r => !r.body || !r.body.force), 'overall: not one request in the session had force set');
    await s.ctx.close();
  }

  /* ============ managing what is already published: details, delete, remove link, undo ============ */
  {
    const I = require(path.join(root, 'assets', 'js', 'import-core.js'));
    const seed = () => {                      // a repository that already holds one topic made with the admin page (number 4), with an audio link on Alpha
      const files = liveFiles(), books = JSON.parse(files['books.json']);
      const split = I.splitMarkdown(NOTES, { level: 2, fileName: 'notes.md' });
      const plan = I.planNewTopic({ books, files }, { title: 'Seeded topic', tagline: 'Seed tagline', description: 'Seed description' }, [{ name: 'notes.md', level: 2, drafts: split.sections, unpublished: split.unpublished, warnings: split.warnings }], {});
      const out = I.applyOps(files, plan.ops); const alpha = plan.books.find(b => b.id === 4).chapters.find(c => c.title === 'Alpha');
      out['assets/data/audio-links.js'] = I.updateAudioLinks(out['assets/data/audio-links.js'], { set: { [alpha.id]: 'https://youtu.be/abcdefghijk' } });
      return out;
    };
    const s = await newSession(browser, { files: seed() }), { page, gh } = s;
    await signIn(s);
    check(await page.inputValue('#topic') === '4', 'a topic made earlier is selected after sign-in');
    const bookOf = () => JSON.parse(gh.headFiles()['books.json']).find(b => b.id === 4);
    const idsNow = () => bookOf().chapters.map(c => c.id).join();
    const beforeIds = idsNow();

    /* ---- edit title, tagline and description ---- */
    await page.fill('#td-title', 'A better title'); await page.fill('#td-tagline', 'A better tagline'); await page.fill('#td-desc', 'A better description'); await page.press('#td-desc', 'Tab');
    check(/Topic details/.test(await text(page, '#panel-publish')) && /A better tagline/.test(await text(page, '#panel-publish')), 'the preview lists the changed details');
    let c0 = Object.keys(gh.commits).length;
    await publishNow(page); await waitBuild(page, /deployed/);
    let t = bookOf();
    check(Object.keys(gh.commits).length === c0 + 1 && t.title === 'A better title' && t.tagline === 'A better tagline' && t.subtitle === 'A better tagline' && t.description === 'A better description', 'details are published in one commit');
    check(idsNow() === beforeIds && t.id === 4, 'ids and the topic number are unchanged');
    check(t.chapters[0].title === 'Complete Book — A better title', 'the "Complete Book" entry follows the new title');
    await page.click('#again'); await page.waitForSelector('#topic');
    check((await page.locator('#topic option:checked').innerText()).startsWith('A better title'), 'the topic list shows the new title');

    /* ---- remove a YouTube link, keep the section ---- */
    check(await page.locator('input[aria-label="Delete the section Alpha"]').count() === 1, 'every section has a Delete box');
    await page.check('input[aria-label="Remove the link of Alpha"]');
    check(/audio link of "Alpha"/.test(await text(page, '#removal-list')), 'removing a link is listed in the box that needs a tick');
    check(await page.locator('#publish').isDisabled(), 'Publish is disabled until the removal is confirmed');
    await publishNow(page); await waitBuild(page, /deployed/);
    check(!/book-4-ch-01/.test(gh.headFiles()['assets/data/audio-links.js']) && bookOf().chapters.some(c => c.title === 'Alpha'), 'the link is gone and the section is still there');
    await page.click('#again'); await page.waitForSelector('#topic');

    /* ---- delete one section; it stays deleted on re-upload ---- */
    await page.check('input[aria-label="Delete the section Beta"]');
    check(/Beta/.test(await text(page, '#removal-list')) && await page.locator('#publish').isDisabled(), 'deleting a section lists it and needs the tick');
    const betaFile = bookOf().chapters.find(c => c.title === 'Beta').file;
    await publishNow(page); await waitBuild(page, /deployed/);
    check(!bookOf().chapters.some(c => c.title === 'Beta') && gh.headFiles()[betaFile] === undefined, 'the section and its file are gone');
    check(bookOf().sources['notes.md'].excluded.includes('Beta'), 'it is remembered as left out');
    await page.click('#again'); await page.waitForSelector('#topic');
    await upload(page, 'notes.md', NOTES.replace('Alpha text.', 'Alpha text, edited.'));
    check(/"Beta" stays deleted/.test(await text(page, '[data-upload="notes.md"]')), 'uploading the file again says that Beta stays deleted');
    const st2 = await stats(page);
    check(st2.new === 0 && st2.removed === 0, 're-upload: nothing new, nothing removed, Beta does not come back');
    await publishNow(page); await waitBuild(page, /deployed/);
    check(!bookOf().chapters.some(c => c.title === 'Beta'), 'after the re-upload Beta is still gone');
    await page.click('#again'); await page.waitForSelector('#topic');

    /* ---- undo the latest publish; numbers are never reused ---- */
    await upload(page, 'fresh.md', '# Fresh\n\nFresh text.\n');
    await publishNow(page); await waitBuild(page, /deployed/);
    const freshId = bookOf().chapters.find(c => c.title === 'Fresh').id;
    await page.click('#again'); await page.waitForSelector('#topic');
    check(await page.locator('#undo-subject').count() === 1 && /Admin: update/.test(await text(page, '#undo-subject')), 'after a publish, "Undo last publish" names that commit');
    await page.click('#undo-check'); await page.waitForSelector('#undo-plan');
    check(/Remove these sections/.test(await text(page, '#undo-plan')) && /Fresh/.test(await text(page, '#undo-plan')) && /not given out again/.test(await text(page, '#undo-plan')), 'it lists exactly what the undo removes, and says numbers are not reused');
    check(await page.locator('#undo-go').isDisabled(), 'the undo needs a tick');
    await page.check('#ok-undo'); c0 = Object.keys(gh.commits).length;
    await page.click('#undo-go'); await waitBuild(page, /deployed/);
    check(Object.keys(gh.commits).length === c0 + 1 && /Undone from the admin page\.$/.test(gh.commits[gh.head()].message) && gh.commits[gh.head()].parents.length === 1, 'the undo is one new commit on top (no rewriting)');
    check(!bookOf().chapters.some(c => c.title === 'Fresh') && Object.keys(gh.headFiles()).every(p => !/b4-.*fresh/.test(p)), 'the section is gone again');
    check(gh.log.filter(r => r.method === 'PATCH').every(r => r.body.force === false), 'the undo never forced anything');
    await page.click('#again'); await page.waitForSelector('#topic');
    check(await page.locator('#undo-none').count() === 1 && await page.locator('#undo-check').count() === 0, 'an undo cannot itself be undone');
    await upload(page, 'fresh.md', '# Fresh\n\nFresh text.\n'); await publishNow(page); await waitBuild(page, /deployed/);
    const freshAgain = bookOf().chapters.find(c => c.title === 'Fresh').id;
    check(freshAgain !== freshId && Number(freshAgain.slice(-2)) > Number(freshId.slice(-2)), 'the undone section\'s number is not handed out again (' + freshId + ' then ' + freshAgain + ')');
    await page.click('#again'); await page.waitForSelector('#topic');
    gh.pushOther(); await page.reload(); await page.fill('#repo', 'me/site'); await page.fill('#token', TOKEN); await page.click('button[type=submit]'); await page.waitForSelector('#topic');
    check(await page.locator('#undo-none').count() === 1 && /Nothing to undo/.test(await text(page, '#undo-none')), 'once anything else is committed, there is nothing to undo');

    /* ---- rename and reorder published sections; both are kept when the file is uploaded again ---- */
    check((await page.locator('#sections-box').isVisible()) && (await page.locator('#delete-topic').isVisible()) && (await page.locator('#details-box').isVisible()) && (await page.locator('#panel-undo').isVisible()), 'edit, delete, rename, reorder and undo are all on the page, not inside closed boxes');
    const titlesNow = () => bookOf().chapters.filter(c => c.kind !== 'full-book').map(c => c.title).join('|');
    const idsOnly = () => bookOf().chapters.filter(c => c.kind !== 'full-book').map(c => c.id).join();
    const idsBefore = idsOnly().split(',').sort().join();
    const startTitles = titlesNow();
    await page.fill('input[aria-label="Title of the section Gamma"]', 'The third letter'); await page.press('input[aria-label="Title of the section Gamma"]', 'Tab');
    await page.click('button[aria-label="Move Delta up"]');
    check(/Renamed sections/.test(await text(page, '#panel-publish')) && /"Gamma" → "The third letter"/.test(await text(page, '#panel-publish')) && /New order/.test(await text(page, '#panel-publish')), 'the summary lists the rename and the new order');
    check(await page.evaluate(() => document.activeElement && document.activeElement.getAttribute('aria-label')) === 'Move Delta up', 'focus stays on the button that was pressed');
    c0 = Object.keys(gh.commits).length;
    await publishNow(page); await waitBuild(page, /deployed/);
    check(Object.keys(gh.commits).length === c0 + 1 && /renamed/.test(gh.commits[gh.head()].message) && /order of sections/.test(gh.commits[gh.head()].message), 'a rename and a move are one commit that says so');
    const afterMove = titlesNow().split('|');
    check(afterMove.indexOf('Delta') < afterMove.indexOf('The third letter') && afterMove.indexOf('The third letter') > -1 && !afterMove.includes('Gamma'), 'the new title and order are published (' + afterMove.join(', ') + ')');
    check(idsOnly().split(',').sort().join() === idsBefore, 'every section keeps its permanent id');
    const gammaFile = bookOf().chapters.find(c => c.title === 'The third letter').file;
    check(/^# The third letter\n/.test(gh.headFiles()[gammaFile]) && /Gamma text\./.test(gh.headFiles()[gammaFile]), 'the section file has the new heading and the same text');
    await page.click('#again'); await page.waitForSelector('#topic');
    const orderAfter = titlesNow();
    await upload(page, 'notes.md', NOTES);
    const cardNow = await text(page, '[data-upload="notes.md"]');
    check(/stays "The third letter"/.test(cardNow), 'uploading the file again says the new title is kept');
    check(await page.locator('[id^="fileorder-"]').isVisible(), '"Use the file\'s order" is offered, because the file lists the sections differently');
    await page.fill('#td-tagline', await page.inputValue('#td-tagline'));      // refresh the plan
    const st3 = await stats(page);
    check(st3.new === 0 && st3.removed === 0, 're-upload keeps everything: nothing new, nothing removed');
    check(!(/New order/.test(await text(page, '#panel-publish'))), 'the site order is kept by default (no order change in the summary)');
    await page.check('[id^="fileorder-"]');
    check(/New order/.test(await text(page, '#panel-publish')), 'ticking "Use the file\'s order" changes the order in the summary');
    await page.uncheck('[id^="fileorder-"]');
    await page.locator('[data-upload="notes.md"] >> text=Remove this upload').click();

    /* ---- preview of a published section, labelled approximate ---- */
    await page.click('button[aria-label="Preview Alpha"]'); await page.waitForSelector('#preview[open]');
    const pv = await page.evaluate(() => ({ label: document.querySelector('#preview-label').textContent, title: document.querySelector('#preview-title').textContent, body: document.querySelector('#preview-body').textContent,
      live: document.querySelectorAll('#preview [href], #preview [src], #preview img, #preview script, #preview iframe').length, prose: document.querySelector('#preview-body').classList.contains('prose'), modal: document.querySelector('#preview').matches(':modal') }));
    check(/approximate/i.test(pv.label) && pv.title === 'Alpha' && /Alpha text/.test(pv.body) && pv.prose && pv.modal, 'the preview opens in the reading style and is labelled approximate');
    check(pv.live === 0, 'nothing in the preview can link out or load');
    await page.keyboard.press('Escape'); await page.waitForSelector('#preview', { state: 'detached' });
    check(true, 'Escape closes the preview');

    /* ---- the last section of a file is deleted, then the file is uploaded again: it stays deleted, and can be brought back ---- */
    const lastId = bookOf().chapters.find(c => c.title === 'Fresh').id;
    await page.check('input[aria-label="Delete the section Fresh"]'); await page.check('#ok-remove');
    await publishNow(page); await waitBuild(page, /deployed/);
    check(!bookOf().chapters.some(c => c.title === 'Fresh') && bookOf().sources['fresh.md'].excluded.length === 1, 'the only section of fresh.md is deleted, and the file remembers it');
    await page.click('#again'); await page.waitForSelector('#topic');
    check(/fresh\.md[\s\S]*0 \(1 deleted\)/.test(await text(page, '#panel-topic')), 'the file is still listed, marked with its deleted section');
    await upload(page, 'fresh.md', '# Fresh\n\nFresh text.\n');
    check(/"Fresh" stays deleted/.test(await text(page, '[data-upload="fresh.md"]')) && /LEFT OUT/.test(await text(page, '[data-upload="fresh.md"]')), 'uploading fresh.md again does NOT bring Fresh back');
    const st4 = await stats(page);
    check(st4.new === 0, 'nothing new in the summary');
    await page.check('input[aria-label="Include \\"Fresh\\""]');
    check((await stats(page)).new === 1, 'ticking Include brings it back');
    await publishNow(page); await waitBuild(page, /deployed/);
    const back = bookOf().chapters.find(c => c.title === 'Fresh');
    check(!!back && back.id !== lastId, 'it comes back as a new section with a new number (' + lastId + ' then ' + (back && back.id) + ')');
    await page.click('#again'); await page.waitForSelector('#topic');

    /* ---- delete a whole topic ---- */
    await page.click('#delete-topic'); await page.waitForSelector('#delete-panel');
    check(/Alpha/.test(await text(page, '#delete-list')) && /files in the repository/.test(await text(page, '#delete-list')) && /never used again/.test(await text(page, '#delete-panel')), 'the delete panel lists what goes and says the number is retired');
    check(await page.locator('#delete-confirm').isDisabled(), 'the Delete button starts disabled');
    await page.check('#ok-delete'); await page.fill('#delete-title', 'wrong title');
    check(await page.locator('#delete-confirm').isDisabled(), 'ticking the box is not enough, the title must be typed');
    await page.fill('#delete-title', 'A better title');
    check(await page.locator('#delete-confirm').isEnabled(), 'box ticked and title typed: Delete is enabled');
    c0 = Object.keys(gh.commits).length;
    await page.click('#delete-confirm'); await waitBuild(page, /deployed/);
    const head = gh.headFiles(), after = JSON.parse(head['books.json']);
    check(Object.keys(gh.commits).length === c0 + 1 && after.length === 3 && JSON.stringify(after) === JSON.stringify(JSON.parse(liveFiles()['books.json'])), 'one commit deletes the topic: only the three original books remain, unchanged');
    check(Object.keys(head).every(p => !/^chapters\/b4-/.test(p)) && !/book-4-ch/.test(head['assets/data/audio-links.js']), 'all its files and audio links are gone');
    check(JSON.parse(head['retired-topics.json']).retired.join() === '4', 'its number is recorded as retired');
    await page.click('#again'); await page.waitForSelector('#topic');
    check(await page.locator('#topic option[value="4"]').count() === 0, 'the topic is no longer in the list');
    await page.selectOption('#topic', 'new'); await page.fill('#nt-title', 'After the delete'); await page.press('#nt-title', 'Tab');
    await upload(page, 'n.md', '# N\n\nText.\n'); await publishNow(page); await waitBuild(page, /deployed/);
    const made = JSON.parse(gh.headFiles()['books.json']).pop();
    check(made.id === 5 && made.title === 'After the delete' && Object.keys(gh.headFiles()).some(p => /^chapters\/b5-01-/.test(p)) && Object.keys(gh.headFiles()).every(p => !/^chapters\/b4-/.test(p)), 'the next topic is number 5: the deleted number 4 is not reused');
    check(s.errors.length === 0, 'managing session: no unexpected console errors' + (s.errors.length ? ': ' + s.errors.join(' | ') : ''));
    await s.ctx.close();
  }

  /* ============ the Admin links on the public pages ============ */
  {
    const s = await newSession(browser); const { page } = s;
    await page.goto(base + '/index.html');
    const header = await page.locator('.nav-actions .header-utility').evaluateAll(els => els.map(e => e.textContent));      // the header tools are folded away until the chevron is pressed
    check(header.join('|') === 'Admin|Search|Study desk', 'the header reads Admin, Search, Study desk: ' + header.join('|'));
    await page.click('.nav-toggle');
    check(await page.locator('.nav-actions .header-utility').first().isVisible() && (await page.locator('.nav-actions .header-utility').first().innerText()) === 'Admin', 'opening the header shows Admin first');
    const foot = page.locator('.site-footer .footer-nav a', { hasText: 'Admin' });
    check(await foot.count() === 1 && await foot.getAttribute('href') === 'admin.html', 'the footer has a small Admin link');
    await foot.click(); await page.frameLocator('.admin-overlay').locator('#repo').waitFor();
    check(/admin\.html$/.test(page.url()) && await page.locator('.admin-overlay').count() === 1, 'the footer link opens Admin over the home page, without leaving it');
    await s.ctx.close();
  }

  /* ============ a protected branch, and a token that cannot write ============ */
  {
    const s = await newSession(browser, { protectedBranch: true }); await signIn(s);
    await s.page.selectOption('#topic', 'new'); await s.page.fill('#nt-title', 'Protected test');
    await upload(s.page, 'a.md', '# A\n\nSome text.\n'); await s.page.check('#ok-public'); await s.page.click('#publish'); await s.page.waitForSelector('#publish-error');
    check(/protected/i.test(await text(s.page, '#publish-error')) && /Nothing was published/.test(await text(s.page, '#publish-error')) && s.gh.headFiles()['books.json'] === liveFiles()['books.json'], 'a protected branch is explained and nothing changes');
    await s.ctx.close();
    const r = await newSession(browser, { pushAccess: false }); r.page.goto(base + '/admin.html'); await r.page.fill('#repo', 'me/site'); await r.page.fill('#token', TOKEN); await r.page.click('button[type=submit]');
    await r.page.waitForSelector('[role=alert]');
    check(/cannot write/.test(await text(r.page, '[role=alert]')), 'a read-only token is refused at sign-in');
    await r.ctx.close();
    const a = await newSession(browser, { actionsAccess: false }); a.page.goto(base + '/admin.html'); await a.page.fill('#repo', 'me/site'); await a.page.fill('#token', TOKEN); await a.page.click('button[type=submit]');
    await a.page.waitForSelector('[role=alert]');
    check(/Actions/.test(await text(a.page, '[role=alert]')), 'a token without Actions: read is refused with a clear message');
    await a.ctx.close();
  }

  /* ============ practice mode (localhost only): the pretend GitHub is inside the page ============ */
  {
    const s = await newSession(browser, {}); const { page } = s;
    await page.goto(base + '/admin.html?poll=80'); await page.click('#practice'); await page.waitForSelector('#topic');
    check(s.apiCalls === 0 && s.requests.every(r => r.url.startsWith(base)), 'practice mode makes no request to GitHub at all');
    check(/PRACTICE MODE/.test(await text(page, '.admin-practice')), 'a banner says it is practice mode');
    check(await page.locator('#topic option', { hasText: '(original book)' }).count() === 3, 'the same rules apply to the original books');
    await page.selectOption('#topic', 'new'); await page.fill('#nt-title', 'Practice topic'); await page.press('#nt-title', 'Tab');
    await upload(page, 'p.md', '# One\n\nText one.\n\n# Two\n\nText two.\n');
    await page.check('#ok-public'); await page.click('#publish'); await waitBuild(page, /deployed/);
    check(await text(page, '#commit-sha') !== '', 'a practice publish ends in "built and deployed"');
    await page.click('#again'); await page.waitForSelector('#topic');
    await page.selectOption('#practice-outcome', 'build-fails');
    await upload(page, 'p2.md', '# Three\n\nText three.\n'); await page.check('#ok-public'); await page.click('#publish'); await waitBuild(page, /build failed/i);
    check(await page.locator('#undo-cmd').count() === 1, 'practice mode can rehearse a failed build and the undo help');
    check(s.apiCalls === 0, 'still no request to GitHub after the whole practice session');
    check(s.errors.length === 0, 'practice session: no console errors' + (s.errors.length ? ': ' + s.errors.join(' | ') : ''));
    await s.ctx.close();
  }

  await browser.close();
  console.log('\n' + passed + ' passed, ' + fails.length + ' failed' + (fails.length ? ':\n - ' + fails.join('\n - ') : ''));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
