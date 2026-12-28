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
  const files = {}; ['books.json', 'assets/audio-links.js', 'resources/04_glossary.md', 'assets/resource-data.js'].forEach(p => { files[p] = read(p); });
  JSON.parse(files['books.json']).forEach(b => b.chapters.forEach(c => { if (c.kind !== 'full-book') { files[c.file] = ''; if (c.contentFile) files[c.contentFile] = ''; } }));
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
  page.on('request', r => session.requests.push({ url: r.url(), auth: r.headers().authorization || '' }));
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
async function stats(page) { const t = await text(page, '#stats'); const m = {}; t.split('\n').reduce((k, line) => { if (/^\d+$/.test(line.trim())) k = Number(line); else if (line.trim() && k != null) m[line.trim().toLowerCase()] = k; return k; }, null); return m; }
async function publishNow(page) {
  await page.check('#ok-public');
  if (await page.locator('#ok-remove').count()) await page.check('#ok-remove');
  await page.click('#publish');
}
async function waitBuild(page, re) { await page.waitForFunction(r => new RegExp(r).test((document.querySelector('#build-status') || {}).innerText || ''), re.source, { timeout: 15000 }); }
const topicTitles = gh => JSON.parse(gh.headFiles()['books.json']).filter(b => b.managed).map(b => b.title);

(async () => {
  const browser = await launch();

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
    check((await text(page, 'body')).includes('public'), 'the sign-in page warns that everything uploaded is public');

    await page.fill('#repo', 'me/site'); await page.fill('#token', 'wrong-token'); await page.click('button[type=submit]');
    await page.waitForSelector('[role=alert]');
    check(/did not accept the token/.test(await text(page, '[role=alert]')) && await page.locator('#topic').count() === 0, 'a wrong token is refused with a clear message');
    check(await page.inputValue('#token') === '', 'the token box is emptied after use');

    const wrongTry = gh.log.length;
    await page.fill('#repo', 'me/site'); await page.fill('#token', TOKEN); await page.click('button[type=submit]');
    await page.waitForSelector('#topic');
    const stored = await page.evaluate(() => JSON.stringify([Object.entries(localStorage), Object.entries(sessionStorage), document.cookie, location.href, document.documentElement.outerHTML]));
    check(!stored.includes(TOKEN), 'the token is nowhere: not in localStorage, sessionStorage, cookies, the URL or the page');
    check(await page.evaluate(() => sessionStorage.length === 0), 'sessionStorage is empty (the token is in memory only)');
    check(gh.log.length > 3 && gh.log.slice(wrongTry).every(r => r.headers.authorization === 'Bearer ' + TOKEN), 'every request to GitHub after sign-in carried the token');
    check(s.requests.filter(r => !/^https:\/\/api\.github\.com\//.test(r.url)).every(r => r.url.startsWith(base) && !r.auth), 'the token went nowhere but api.github.com; every other request was to this site');
    check(s.requests.every(r => r.url.startsWith(base) || r.url.startsWith('https://api.github.com/')), 'the page contacted no other address');
    check(!s.requests.some(r => /\/(books\.json|assets\/audio-links\.js|chapters\/|resources\/)/.test(r.url.replace(base, '/'))), 'repository files were read from GitHub at the commit, not from the live website');
    check(gh.log.some(r => /\/git\/trees\//.test(r.path)) && gh.log.some(r => /\/git\/blobs\//.test(r.path)), 'it read the commit\'s tree and files through the git API');
    const opts = await page.locator('#topic option').evaluateAll(os => os.map(o => ({ v: o.value, d: o.disabled, t: o.textContent })));
    check(opts.filter(o => o.d).length === 3 && opts.filter(o => o.d).every(o => /original book/.test(o.t)), 'the three original books are listed but cannot be selected');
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
    check(st.new === 2 && (await text(page, 'body')).includes('Left out of the site by your choice'), 'after rename + merge + leaving one out: 2 new sections, 1 left out');
    check(await page.locator('#publish').isDisabled(), 'Publish needs the "this is public" box');
    await page.check('#ok-public');
    check(await page.locator('#publish').isEnabled(), 'ticking the public box enables Publish');

    const commitsBefore = Object.keys(gh.commits).length;
    await page.click('#publish');
    await waitBuild(page, /build passed and the site is deployed/);
    check(Object.keys(gh.commits).length === commitsBefore + 1, 'exactly one commit was made');
    const patches = gh.log.filter(r => r.method === 'PATCH');
    check(patches.length === 1 && patches[0].body.force === false, 'the branch was moved once, with force: false');
    const head = gh.headFiles(), books = JSON.parse(head['books.json']), live = JSON.parse(liveFiles()['books.json']);
    check(books.length === 4 && JSON.stringify(books.slice(0, 3)) === JSON.stringify(live), 'the three original books in books.json are unchanged');
    const t4 = books[3];
    check(t4.managed && t4.title === 'Field notes' && t4.chapters.filter(c => c.kind !== 'full-book').map(c => c.title).join('|') === 'The first letter|Beta', 'the new topic holds the renamed and merged sections (Delta left out)');
    check(Object.keys(head).filter(p => /^chapters\/b[123]-/.test(p)).every(p => head[p] === liveFiles()[p]), 'no file of the original books changed');
    check(/Alpha text/.test(head[t4.chapters[1].file]) && /Beta text\./.test(head[t4.chapters[2].file]) && /## Gamma/.test(head[t4.chapters[2].file]), 'the section files hold the right text (the merged one keeps Gamma as a ## heading)');
    check(/Published/.test(await text(page, 'h1')) && /passed/.test(await text(page, '#build-steps')), 'the page shows the build and deploy as passed');

    /* ---- re-upload: decisions are kept ---- */
    await page.click('#again'); await page.waitForSelector('#topic');
    check(await page.inputValue('#topic') === '4', 'the new topic is now selected');
    check(await page.locator('text=notes.md').count() > 0, 'the topic lists notes.md as one of its files');
    const edited = NOTES.replace('Alpha text.', 'Alpha text, edited.').replace('Gamma text.', 'Gamma text, edited.');
    await upload(page, 'notes.md', edited);
    check(await page.inputValue('#level-2') === '2' && /Same as last time/.test(await text(page, '[data-upload="notes.md"]')), 'the split level defaults to the one used last time (## here, not the new-file default)');
    const cardText = await text(page, '[data-upload="notes.md"]');
    check(/Kept from last time/.test(cardText) && /stays "The first letter"/.test(cardText) && /Merged again/.test(cardText) && /"Delta" stays removed/.test(cardText), 'the preview says which renames, merges and removals were kept');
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
    check(await page.locator('#topic option[disabled]').count() === 3, 'the same rules apply: the original books cannot be chosen');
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
