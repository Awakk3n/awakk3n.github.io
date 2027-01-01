/* The Audiobooks view of the Admin page, in a real browser, against a pretend GitHub (tests/fake-github.js) and a pretend
   audiobook automation (tests/fake-automation.js). Nothing here can touch a real repository.
   Run:  node audiobooks.js http://localhost:8080      (start the server first: npm run serve)   Exits 1 on any failure. */
const fs = require('fs'), path = require('path');
const { launch, context } = require('./lib');
const FakeGitHub = require('./fake-github');
const FakeAutomation = require('./fake-automation');
const I = require('../assets/js/import-core');
const base = process.argv[2] || 'http://localhost:8080';
const root = path.resolve(__dirname, '..');
const TOKEN = 'github_pat_WEBSITE_do_not_leak_0123456789';
const ALL = ['me/site', 'me/nothing', 'me/auto'];     // the private repositories the sign-in key reaches, the automation last

const read = p => fs.readFileSync(path.join(root, p), 'utf8').replace(/\r\n/g, '\n');
const originals = () => JSON.parse(read('books.json')).filter(b => !b.managed);
// which chapters have audio is decided here, so the checks do not change as the real site gets more of it
const LINKED = ['book-1-ch-01', 'book-1-ch-02', 'book-1-ch-03', 'book-1-ch-04', 'book-1-ch-05', 'book-3-ch-01', 'book-3-ch-02'];
const linkLine = (id, n) => 'window.FIELD_AUDIO_LINKS["' + id + '"] = "https://youtu.be/TEST_' + String(n).padStart(6, '0') + '";\n';
const AUDIO = 'window.FIELD_AUDIO_LINKS = window.FIELD_AUDIO_LINKS || {};\n' + LINKED.map(linkLine).join('');
function siteFiles(books) {
  const files = { 'books.json': JSON.stringify(books, null, 2) + '\n', 'assets/data/audio-links.js': AUDIO };
  ['resources/04_glossary.md', 'assets/data/resource-data.js'].forEach(p => { files[p] = read(p); });
  books.forEach(b => b.chapters.forEach(c => { if (c.kind !== 'full-book') { files[c.file] = ''; if (c.contentFile) files[c.contentFile] = ''; } }));
  return files;
}
function manyBooks(count) {             // copies of the real books under new numbers, to see how a long list behaves
  const real = originals(), books = real.slice();
  for (let n = books.length + 1; n <= count; n++) {
    const copy = JSON.parse(JSON.stringify(real[n % real.length]));
    copy.id = n; copy.title = 'Extra book number ' + n;
    copy.chapters.forEach(c => { c.id = c.id.replace(/^book-\d+-/, 'book-' + n + '-'); });
    books.push(copy);
  }
  return books;
}

const fails = []; let passed = 0;
function check(ok, msg) { console.log((ok ? 'PASS ' : 'FAIL ') + msg); if (ok) passed++; else fails.push(msg); }
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function newSession(browser, o) {
  o = o || {};
  const books = o.books || originals();
  const gh = FakeGitHub.create({ owner: 'me', repo: 'site', branch: 'main', files: siteFiles(books), token: TOKEN });
  const auto = FakeAutomation.create({ books: JSON.stringify(books), audio: AUDIO, readAudio: I.readAudio, owner: 'me', repo: 'auto', key: TOKEN, speed: o.speed || 1e9 });
  const ctx = await context(browser, Object.assign({ width: 1536, height: 740 }, o.view || {}));
  const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
  const s = { gh, auto, ctx, books, repos: ALL.slice(), slow: 0, fault: null, sent: [], hosts: new Set(), errors: [] };
  await ctx.route('https://api.github.com/**', async route => {
    const req = route.request();
    if (req.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    const p = new URL(req.url()).pathname, headers = req.headers(), mine = /^\/repos\/me\/auto(\/|$)/.test(p);
    s.sent.push({ method: req.method(), path: p, auth: headers.authorization || '', body: req.postData() });
    let r = /^\/repos\/me\/nothing(\/|$)/.test(p) ? { status: 404, body: '{"message":"Not Found"}' } : s.fault && s.fault(req.method(), p);
    if (!r && p === '/user/repos') { if (s.slow) await sleep(s.slow); r = { status: 200, body: JSON.stringify(s.repos.map(n => ({ full_name: n }))) }; }
    if (!r) r = (mine ? auto : gh).handle(req.method(), req.url(), headers, req.postData());
    await route.fulfill({ status: r.status, headers: Object.assign({ 'content-type': 'application/json' }, r.headers, cors), body: r.body });
  });
  await ctx.route('https://github.com/**', route => route.fulfill({ status: 200, body: 'stub' }));
  const page = await ctx.newPage(); s.page = page;
  page.on('request', r => s.hosts.add(new URL(r.url()).host));
  page.on('pageerror', e => s.errors.push(String(e.message)));
  page.on('console', m => { if (m.type() === 'error' && !/status of (401|403|404|422)/.test(m.text())) s.errors.push(m.text()); });
  return s;
}
async function signIn(s, poll) {
  await s.page.goto(base + '/admin.html?poll=' + (poll || 120));
  await s.page.fill('#repo', 'me/site'); await s.page.fill('#token', TOKEN); await s.page.click('#signin-form button[type=submit]');
  await s.page.waitForSelector('#audiobooks', { timeout: 15000 });
}
async function openView(s) { await s.page.click('#audiobooks'); await s.page.waitForSelector('dialog.ab[open]'); await s.page.waitForSelector('.ab-connect[data-screen=setup], .ab-shelves .ab-cell, .ab-shelves .ab-bk'); }
async function typeName(s, repo) {            // the name of the automation, typed by hand on the setup screen
  await s.page.evaluate(() => { document.querySelector('.ab-connect details').open = true; });
  await s.page.fill('#ab-repo', repo); await s.page.click('.ab-byname .ab-tool');
}
async function connected(s) { await s.page.waitForSelector('.ab-connect', { state: 'detached', timeout: 10000 }); await s.page.waitForSelector('.ab-name'); }
async function ready(browser, o, before) {       // signed in, view open, automation connected
  const s = await newSession(browser, o); if (before) before(s);
  await signIn(s, o && o.poll); await openView(s); await connected(s); await sleep(500);
  return s;
}
const writes = s => s.sent.filter(r => r.method !== 'GET' && /^\/repos\/me\/auto\//.test(r.path)).map(r => ({ method: r.method, path: r.path.replace('/repos/me/auto/actions/workflows/', ''), body: r.body ? JSON.parse(r.body) : null }));
const text = (s, sel) => s.page.locator(sel).innerText();
const toast = async s => { await s.page.waitForSelector('.ab-toast:not([hidden])', { timeout: 5000 }); return text(s, '.ab-toast'); };
const chip = (s, action) => s.page.getAttribute('.ab-round[data-do=' + action + ']', 'aria-label');
const where = (s, sel) => s.page.locator(sel).evaluate(e => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top)].join(','); });

(async () => {
  const browser = await launch();

  /* ============ the button, and reaching the automation with the one sign-in ============ */
  {
    const s = await newSession(browser), { page } = s; s.repos = [];          // to begin with the key does not reach the automation
    await page.goto(base + '/admin.html?poll=120'); await page.waitForSelector('#signin[open]');
    check(await page.locator('#audiobooks').count() === 0 && await page.locator('dialog.ab').count() === 0, 'nothing of the Audiobooks view is there before signing in');
    await signIn(s);
    const fab = await page.locator('#audiobooks').evaluate(b => ({ text: b.innerText.trim(), label: b.getAttribute('aria-label'), w: b.offsetWidth, h: b.offsetHeight }));
    check(fab.text === '' && /^Audiobooks/.test(fab.label) && fab.w >= 56 && fab.w === fab.h, 'a round button with a headphones picture and no words, named for screen readers (' + fab.label + ')');
    await openView(s);
    check(await page.locator('.ab-connect[data-screen=setup]').count() === 1 && await page.locator('dialog.ab input[type=password]').count() === 0, 'if the sign-in key does not reach the automation, the view says how to let it, and asks for no second key');
    check(await page.locator('.ab-round[data-do=timer]').isHidden() && await page.locator('.ab-round[data-do=look]').isHidden(), 'and shows no automation buttons yet');
    await sleep(700);
    const before_ = await page.evaluate(() => { const d = document.querySelector('dialog.ab'), f = document.querySelector('#audiobooks'); return { words: d.innerText, built: d.querySelectorAll('.ab-shelf, .ab-bk, .ab-cell').length, shown: d.querySelector('.ab-lib').getClientRects().length, fab: f.getAttribute('aria-label'), arc: getComputedStyle(f.querySelector('.ab-arc')).opacity }; });
    check(before_.built === 0 && before_.shown === 0 && !/chapter|complete|\d+ of \d+|Mastery|Playbook/i.test(before_.words), 'and nothing about the audiobooks: no count, no shelves, no book names');
    check(before_.fab === 'Audiobooks' && before_.arc === '0', 'nor does the round button show any progress yet');
    const mid = await page.evaluate(() => { const d = document.querySelector('dialog.ab').getBoundingClientRect(), f = document.querySelector('.ab-connect').getBoundingClientRect(); return Math.abs(f.left + f.width / 2 - d.left - d.width / 2); });
    check(mid <= 2, 'what it says sits in the middle of the view');
    check(await page.getAttribute('#ab-repo', 'value') === null && await page.inputValue('#ab-repo') === 'me/', 'only the owner is filled in: the private repository\'s name is written nowhere');
    const guide = await page.evaluate(() => { const a = document.querySelector('.ab-connect li a'); return [document.querySelectorAll('.ab-connect li').length, a.getAttribute('href'), a.target, a.rel]; });
    check(guide[0] === 4 && guide[1] === 'https://github.com/settings/personal-access-tokens' && guide[2] === '_blank' && /noopener/.test(guide[3]), 'four short steps, with a link to your GitHub keys');
    await page.click('.ab-again');
    await page.waitForFunction(() => /Still can’t reach it/.test((document.querySelector('.ab-error') || {}).textContent || ''), null, { timeout: 5000 }).then(() => check(true, '"Check again" says so when nothing has changed'), () => check(false, '"Check again" says so when nothing has changed'));

    const refusal = async (repo, want, why) => {
      await typeName(s, repo);
      await page.waitForFunction(w => { const e = document.querySelector('.ab-error'), b = document.querySelector('.ab-byname .ab-tool'); return e && !e.hidden && e.textContent.indexOf(w) >= 0 && b && !b.disabled; }, want, { timeout: 5000 }).then(() => check(true, why), () => check(false, why));
      check(await page.inputValue('#ab-repo') === repo && await page.evaluate(() => document.querySelector('.ab-connect details').open), 'what was typed stays on screen to be put right');
    };
    await refusal('nonsense', 'owner/name', 'a name without an owner is refused');
    await refusal('me/nothing', 'Not found', 'a repository that is not there is reported');
    s.fault = (m, p) => /contents\/jobs\.json$/.test(p) ? { status: 404, body: '{"message":"Not Found"}' } : null;
    await refusal('me/auto', 'no jobs.json', 'a repository without jobs.json is not taken for the automation');
    s.fault = (m, p) => /^\/repos\/me\/auto\//.test(p) ? { status: 403, body: '{"message":"Resource not accessible"}' } : null;
    await refusal('me/auto', 'Actions: Read and write', 'a key without the permissions is told which ones it needs');
    s.fault = null;
    s.repos = ALL.slice();                                   // the key is given the repository on GitHub
    await page.click('.ab-again'); await connected(s);
    check(await page.locator('.ab-connect, #ab-repo').count() === 0, 'once the key reaches it, "Check again" finds it by its job file and the setup screen is gone');
    check(/of 85 chapters complete/.test(await text(s, '.ab-total')) && (await text(s, '.ab-total b')) === '7', 'and then the chapters show: 7 of 85 complete');
    const legend = await text(s, '.ab-legend');
    check(/Complete/.test(legend) && /In Progress/.test(legend) && /Queued/.test(legend) && /Needs you/.test(legend) && !/Has audio|Being made|Waiting/i.test(legend), 'the key to the colours reads Complete, In Progress, Needs you, Queued (' + legend.replace(/\s*\n\s*/g, ', ') + ')');
    check((await text(s, '.ab-word')) === 'Needs you' && await page.locator('.ab-pager button').count() === 3, 'what needs you comes first, with a dot for each of the three chapters in hand');
    check(await page.locator('.ab-pip:not([hidden])').count() === 0, 'timers on and the last run fine: no dots on the top buttons');
    check(await page.locator('.ab-latest, .ab-play').count() === 0, 'nothing extra at the foot but the key to the colours');
    const corners = await page.evaluate(() => ['dialog.ab', '.ab-round', '.ab-views', '.ab-act'].map(q => getComputedStyle(document.querySelector(q)).borderTopLeftRadius).join());
    check(corners === '0px,8px,8px,8px', 'corners are the site\'s: a square pop-up, 8px buttons (' + corners + ')');
    await page.mouse.move(700, 400); await page.mouse.move(760, 430); await sleep(900);
    const glow = await page.evaluate(() => { const g = document.querySelector('dialog.ab .field-cursor'); return g ? Number(g.style.opacity) : -1; });
    check(glow > .5, 'the pointer casts its glow (a shadow on the light theme) on the view too (' + glow + ')');
    check(writes(s).length === 0, 'connecting started nothing, as nothing was due');

    /* ---- the one key goes to GitHub only, and is kept nowhere */
    const stray = s.sent.filter(r => r.auth !== 'Bearer ' + TOKEN || !/^(\/repos\/me\/(site|auto|nothing)(\/|$)|\/user\/repos$)/.test(r.path));
    check(s.sent.some(r => /^\/repos\/me\/auto\//.test(r.path)) && stray.length === 0, 'one sign-in key serves the website and the automation, and nothing else is asked for (' + s.sent.length + ' requests)' + (stray.length ? ' ' + JSON.stringify(stray[0]) : ''));
    const kept = await page.evaluate(() => JSON.stringify([Object.entries(localStorage), Object.entries(sessionStorage), document.cookie, location.href, document.documentElement.outerHTML, [...document.querySelectorAll('input')].map(i => i.value)]));
    check(kept.indexOf(TOKEN) < 0, 'the key is not in storage, cookies, the address or anywhere on the page');
    check([...s.hosts].every(h => h === new URL(base).host || h === 'api.github.com'), 'the page talks to this site and api.github.com only (' + [...s.hosts].join(', ') + ')');

    /* ---- list, tiles, one book */
    check(await page.getAttribute('.ab-views [data-do=list]', 'aria-pressed') === 'true' && await page.locator('.ab-shelves.list .ab-shelf').count() === 3, 'the list (a shelf for each book) is what shows first');
    const before = await where(s, '.ab-views');
    await page.click('.ab-views [data-do=tiles]');
    check(await page.locator('.ab-shelves.tiles .ab-bk').count() === 3 && await page.getAttribute('.ab-views [data-do=tiles]', 'aria-pressed') === 'true', 'the tile button shows a cover for each book');
    check(await where(s, '.ab-views') === before, 'the view buttons stay exactly where they were (' + before + ')');
    await page.click('.ab-bk >> nth=0');
    check(await page.locator('.ab-shelves.one .ab-cell').count() === 21 && await where(s, '.ab-views') === before, 'a cover opens its book: 21 chapters, and still nothing else moves');
    await page.click('.ab-cell[data-id="book-1-ch-02"]');
    const play = await page.locator('.ab-card .ab-listen').evaluate(a => [a.textContent.trim(), a.getAttribute('href'), a.target, a.rel, !!a.querySelector('svg'), a.getAttribute('aria-label')]);
    check(play[0] === '' && play[4] && /^Play: /.test(play[5]) && play[1] === 'read.html?chapter=book-1-ch-02' && play[2] === '_blank' && /noopener/.test(play[3]), 'a chapter with audio has a play button (a picture, no words) that opens its page on this site in a new tab');
    check(!/has audio/i.test(await text(s, '.ab-card')), 'and does not say "Has audio"');
    await s.ctx.route(base + '/assets/data/audio-links.js', r => r.fulfill({ status: 200, contentType: 'application/javascript', body: AUDIO.replace(/TEST_(\d{6})/g, 'TEST_$1') }));
    const opened = page.waitForEvent('popup');
    await page.click('.ab-card .ab-listen');
    const reader = await opened;
    await reader.waitForSelector('iframe.audio-frame', { timeout: 10000 }).then(() => check(true, 'the chapter page starts the player by itself'), () => check(false, 'the chapter page starts the player by itself'));
    const src = await reader.getAttribute('iframe.audio-frame', 'src');
    check(/\/embed\/TEST_000001\?/.test(src) && /autoplay=1/.test(src), 'with that chapter\'s video, asked to play');
    await reader.waitForTimeout(1500);
    const seen = await reader.evaluate(() => { const r = document.querySelector('.audio-panel').getBoundingClientRect(); return { top: r.top, bottom: r.bottom, h: innerHeight, note: localStorage.getItem('field-listen') }; });
    check(seen.top >= 0 && seen.top < seen.h * .7 && seen.bottom > 0, 'and scrolls to the video (' + Math.round(seen.top) + 'px from the top)');
    check(seen.note === null, 'the note that asked for it is used up');
    await reader.reload(); await reader.waitForSelector('.audio-play'); await reader.waitForTimeout(500);
    check(await reader.locator('iframe.audio-frame').count() === 0, 'so the same address opened again, or shared, starts nothing by itself');
    await reader.close();
    await page.keyboard.press('Escape');
    check(await page.locator('.ab-card').isHidden() && await page.locator('.ab-shelves.one').count() === 1, 'Esc closes the small card first');
    await page.keyboard.press('Escape');
    check(await page.locator('.ab-shelves.tiles').count() === 1 && await page.locator('dialog.ab[open]').count() === 1, 'then goes back to all books');
    await page.keyboard.press('Escape'); await page.waitForSelector('dialog.ab[open]', { state: 'detached', timeout: 3000 }).catch(() => {});
    await sleep(300);
    check(await page.locator('dialog.ab[open]').count() === 0 && await page.evaluate(() => document.activeElement.id) === 'audiobooks', 'then closes the view, and the round button has the focus again');
    check(await page.evaluate(() => document.querySelector('canvas.field-canvas').parentNode === document.body && document.querySelector('.field-lights').parentNode === document.body), 'the particle field and the pointer\'s glow go back to the page');
    await openView(s);
    await page.waitForSelector('dialog.ab > canvas.field-canvas', { state: 'attached', timeout: 3000 }).catch(() => {});
    check(await page.evaluate(() => document.querySelector('dialog.ab').contains(document.querySelector('canvas.field-canvas'))), 'and moves behind the view while it is open');
    await page.click('.ab-views [data-do=list]'); await page.click('.ab-views [data-do=tiles]');
    await page.mouse.click(6, 6); await sleep(500);
    check(await page.locator('dialog.ab[open]').count() === 0, 'a click on the dimmed page around the view closes it');
    await signIn(s); await openView(s);
    check(await page.locator('.ab-connect').count() === 0 && await page.locator('.ab-shelves.tiles').count() === 1, 'after a reload, signing in is all it takes: it connects by itself, and tiles are remembered');
    check(s.errors.length === 0, 'no errors in the console' + (s.errors.length ? ': ' + s.errors[0] : ''));
    await s.ctx.close();
  }

  /* ============ making, trying again, and what is allowed to change ============ */
  {
    const s = await ready(browser, { speed: 250 }), { page } = s;
    await page.click('.ab-book >> nth=0'); await page.click('.ab-cell[data-id="book-1-ch-09"]');
    check((await page.getAttribute('.ab-card .ab-go', 'aria-label')) === 'Make next' && await page.locator('.ab-card .ab-go svg').count() === 1 && (await page.locator('.ab-card .ab-go').textContent()) === '', 'a waiting chapter offers "Make next", as a picture');
    const put = await page.evaluate(() => { const p = document.querySelector('.ab-card .ab-go').getBoundingClientRect(), w = document.querySelector('.ab-card-words').getBoundingClientRect(); return { off: Math.abs(p.top + p.height / 2 - w.top - w.height / 2), left: p.left - w.right, w: p.width, h: p.height }; });
    check(put.off <= 1 && put.left >= 8 && put.w === 36 && put.h === 36, 'to the right of the chapter name, centred on it, at the size of the site\'s own tool buttons');
    await page.hover('.ab-card .ab-go');
    check(await page.locator('.ab-tip:not([hidden])').count() === 1 && /Make next/.test(await text(s, '.ab-tip')), 'and says what it does when the pointer rests on it');
    await page.click('.ab-card .ab-go');
    check(/Asked/.test(await toast(s)), 'and says it has asked');
    let sent = writes(s);
    check(sent.length === 1 && sent[0].method === 'POST' && sent[0].path === 'find-chapters.yml/dispatches' && JSON.stringify(sent[0].body) === '{"ref":"main","inputs":{"chapter":"book-1-ch-09"}}', 'it starts the search with that chapter, and nothing else (' + JSON.stringify(sent) + ')');
    await page.waitForSelector('.ab-cell[data-id="book-1-ch-09"]:not(.waiting)', { timeout: 10000 }).then(() => check(true, 'the chapter then shows as in line or being made, without reloading'), () => check(false, 'the chapter then shows as in line or being made'));
    await sleep(2500);                                              // let the pretend runs finish
    await page.click('[data-do=back]');
    await page.click('.ab-pager button.stopped');
    const act = page.locator('.ab-act[data-do=act]');
    check((await act.getAttribute('aria-label')) === 'Try again' && (await act.getAttribute('data-icon')) === 'again' && (await act.textContent()) === '', 'the stopped chapter offers "Try again", as a retry picture');
    const worded = await page.evaluate(() => [...document.querySelectorAll('dialog.ab button, dialog.ab a')].filter(b => b.getClientRects().length && !b.matches('.ab-book, .ab-bk, .ab-cell') && b.textContent.trim()).map(b => b.textContent.trim()));
    check(worded.length === 0, 'no button on the view has words on it' + (worded.length ? ': ' + worded.join(', ') : ''));
    const n = writes(s).length;
    await act.click();
    const bar = await page.evaluate(() => { const c = document.querySelector('.ab-spines .ab-cell[data-id="book-1-ch-07"]'); return { asked: c.classList.contains('asked'), label: c.getAttribute('aria-label'), fill: getComputedStyle(c, '::after').animationName, own: getComputedStyle(c).animationName, wide: document.querySelector('.ab-lib').classList.contains('looking') }; });
    check(bar.asked && /asked again/.test(bar.label) && bar.fill === 'ab-fill' && bar.own === 'none' && !bar.wide, 'while it is asked for again, its own bar stays where it is and fills, and nothing else sweeps the shelves (' + JSON.stringify(bar) + ')');
    check(await act.count() === 0 || await act.isHidden() || await act.isDisabled(), 'which cannot be pressed twice');
    await sleep(300);
    sent = writes(s).slice(n);
    check(sent.length === 1 && sent[0].path === 'find-chapters.yml/dispatches' && sent[0].body.inputs.chapter === 'book-1-ch-07', 'it asks for that chapter once (' + JSON.stringify(sent) + ')');
    check(writes(s).every(w => (w.method === 'POST' && /\/dispatches$/.test(w.path)) || (w.method === 'PUT' && /\/enable$/.test(w.path))), 'the only changes ever asked for are switching a workflow on and starting it');
    check(s.errors.length === 0, 'no errors in the console' + (s.errors.length ? ': ' + s.errors[0] : ''));
    await s.ctx.close();
  }
  {
    const s = await ready(browser), { page } = s;
    s.fault = m => m === 'POST' ? { status: 403, body: '{"message":"Resource not accessible"}' } : null;
    await page.click('.ab-act[data-do=act]');
    check(/can look but not start/.test(await toast(s)), 'a read-only key is told what to change when it tries to start something');
    await s.ctx.close();
  }

  {
    const s = await ready(browser, {}, x => { x.auto.workflows['find-chapters.yml'] = 'disabled_manually'; }), { page } = s;
    await page.click('.ab-act[data-do=act]');
    check(/switched it on again/.test(await toast(s)), 'asking for a chapter while the search is switched off says that it is on again');
    check(writes(s).map(w => w.method + ' ' + w.path).join() === 'PUT find-chapters.yml/enable,POST find-chapters.yml/dispatches', 'having switched it on, then started it');
    await s.ctx.close();
  }

  {                                           // the view's own look is still on its way when a chapter is asked for by hand
    const s = await ready(browser, {}, x => { x.auto.jobs['book-1-ch-06'].lookFrom = new Date(Date.now() - 60000).toISOString(); x.fault = (m, p) => m === 'GET' && /^\/repos\/me\/auto\/actions\/runs$/.test(p) ? { status: 200, body: '{"workflow_runs":[]}' } : null; }), { page } = s;
    check(writes(s).map(w => w.path).join() === 'check.yml/dispatches', 'opening sent a look of its own, and no run has shown up yet');
    await page.click('.ab-pager button.stopped'); await page.click('.ab-act[data-do=act]'); await sleep(300);
    let sent = writes(s);
    check(sent.length === 2 && sent[1].path === 'find-chapters.yml/dispatches' && sent[1].body.inputs.chapter === 'book-1-ch-07', '"Try again" pressed meanwhile is still sent (' + JSON.stringify(sent.map(w => w.path)) + ')');
    check(await page.locator('.ab-spines .ab-cell.asked[data-id="book-1-ch-07"]').count() === 1, 'and its bar shows it was asked for');
    await page.click('.ab-book >> nth=0'); await page.click('.ab-cell[data-id="book-1-ch-09"]'); await page.click('.ab-card .ab-go');
    check(/Still sending/.test(await toast(s)) && writes(s).length === 2, 'a second chapter by hand in the same moment is told to wait, not silently dropped');
    await s.ctx.close();
  }

  /* ============ opening the view starts a look only when it would achieve something ============ */
  {
    const now = () => new Date().toISOString(), ago = ms => new Date(Date.now() - ms).toISOString();
    const due = s => { s.auto.jobs['book-1-ch-06'].lookFrom = ago(60000); };
    const cases = [
      ['nothing is due: nothing is started', () => {}, []],
      ['a chapter is due: the check is started', due, ['POST check.yml/dispatches {"ref":"main"}']],
      ['the check had switched itself off: it is switched on, then started', s => { due(s); s.auto.workflows['check.yml'] = 'disabled_inactivity'; }, ['PUT check.yml/enable null', 'POST check.yml/dispatches {"ref":"main"}']],
      ['a chapter the automation has not seen: the search is started', s => { delete s.auto.listed.left['book-2-ch-05']; }, ['POST find-chapters.yml/dispatches {"ref":"main"}']],
      ['something ran a minute ago: nothing is started', s => { due(s); s.auto.runs[0].created_at = now(); }, []],
      ['the search is switched off on GitHub, which pauses things: nothing is started', s => { due(s); s.auto.workflows['find-chapters.yml'] = 'disabled_manually'; }, []],
      ['a run is already going: nothing is started', s => { due(s); s.auto.runs.unshift({ id: 900, file: 'check.yml', started: Date.now() - 1.5e9, created_at: ago(30 * 60000), status: 'in_progress', conclusion: null }); }, []],
      ['a run GitHub has not started in half an hour is not waited for', s => { due(s); s.auto.runs.unshift({ id: 900, file: 'check.yml', started: Date.now(), created_at: ago(30 * 60000), status: 'queued', conclusion: null }); }, ['POST check.yml/dispatches {"ref":"main"}']],
      ['a run waits behind a long one: nothing is started', s => { due(s); s.auto.runs.unshift({ id: 901, file: 'check.yml', started: Date.now(), created_at: ago(20 * 60000), status: 'queued', conclusion: null }, { id: 900, file: 'check.yml', started: Date.now() - 1.5e9, created_at: ago(90 * 60000), status: 'in_progress', conclusion: null }); }, []]
    ];
    for (const [why, before, want] of cases) {
      const s = await ready(browser, {}, before);
      const got = writes(s).map(w => w.method + ' ' + w.path + ' ' + JSON.stringify(w.body));
      check(JSON.stringify(got) === JSON.stringify(want), why + (JSON.stringify(got) === JSON.stringify(want) ? '' : ' (got ' + JSON.stringify(got) + ')'));
      if (/pauses/.test(why)) check(/paused/.test(await chip(s, 'timer')) && await s.page.locator('.ab-round[data-do=timer] .ab-pip.bad:not([hidden])').count() === 1, 'and the timer button says they are paused, with a red dot');
      if (/already going/.test(why)) {
        check(await s.page.locator('.ab-round[data-do=look].turning').count() === 1, 'the refresh button turns while GitHub works');
        await s.page.click('.ab-round[data-do=look]');
        check(/already working/.test(await toast(s)) && writes(s).length === 0, 'pressing it then starts nothing more');
      }
      if (/nothing is due/.test(why)) {
        check(/Timers are on · next/.test(await chip(s, 'timer')), 'the timer button says when the next run is');
        await s.page.click('.ab-round[data-do=look]'); await sleep(400);
        check(writes(s).length === 1, 'pressing refresh does start a look');
      }
      await s.ctx.close();
    }
  }

  {
    const s = await ready(browser, {}, x => { Object.keys(x.auto.jobs).forEach(id => { if (x.auto.jobs[id].status !== 'done') delete x.auto.jobs[id]; }); x.auto.runs[0].created_at = new Date().toISOString(); }), { page } = s;
    check(await page.locator('.ab-dot:not([hidden])').count() === 0 && await page.locator('.ab-pip:not([hidden])').count() === 0, 'with nothing going on and nothing wrong there is no dot anywhere');
    await s.ctx.close();
  }

  {                                           // the button's ring says what is going on, not how far along
    const ring = page => page.evaluate(() => { const f = document.querySelector('#audiobooks'), a = f.querySelector('.ab-arc'); return [f.dataset.tone, Math.round(100 * parseFloat(a.getAttribute('stroke-dasharray')) / (2 * Math.PI * 27)) + '%', getComputedStyle(f.querySelector('.ab-ringsmall')).animationName, f.querySelector('.ab-dot:not([hidden])') ? 'dot' : 'no dot'].join(', '); });
    const idle = x => { Object.keys(x.auto.jobs).forEach(id => { if (x.auto.jobs[id].status !== 'done') delete x.auto.jobs[id]; }); x.auto.runs[0].created_at = new Date().toISOString(); };
    const allDone = originals().filter(b => b.id === 1).map(b => Object.assign(b, { chapters: b.chapters.filter(c => LINKED.indexOf(c.id) >= 0) }));
    for (const [want, why, o, before] of [
      ['quiet, 0%, none, no dot', 'resting: a plain ring, though some chapters are complete', {}, idle],
      ['work, 26%, ab-turn, no dot', 'while something is made: a piece that turns', {}, x => { Object.keys(x.auto.jobs).forEach(id => { if (x.auto.jobs[id].stopped) delete x.auto.jobs[id]; }); }],
      ['needs, 100%, none, dot', 'when it needs you: a whole ring and a dot', {}, null],
      ['quiet, 100%, none, no dot', 'when every chapter is complete: a whole ring', { books: allDone }, idle]
    ]) {
      const s = await ready(browser, o, before), got = await ring(s.page);
      check(got === want, why + (got === want ? '' : ' (got ' + got + ')'));
      await s.ctx.close();
    }
  }

  {                                           // under the ring: a dot for each of three in hand; what comes next is marked on its shelf only
    const held = (id, queued, older, minutes) => ({ status: 'generating', backlog: older, total: 1, notebooks: [id], ready: [], queued: queued ? [id] : undefined, when: queued ? 'later' : 'now', askedAt: new Date(Date.now() - minutes * 60000).toISOString(), lookFrom: new Date(Date.now() + 3600000).toISOString() });
    const inHand = jobs => x => { Object.keys(x.auto.jobs).forEach(id => delete x.auto.jobs[id]); Object.assign(x.auto.jobs, jobs); x.auto.runs[0].created_at = new Date().toISOString(); };
    const three = { 'book-1-ch-07': held('a', false, true, 50), 'book-1-ch-08': held('b', false, true, 40), 'book-1-ch-09': held('c', true, true, 30) };
    const dots = page => page.locator('.ab-pager button').evaluateAll(list => list.map(d => d.dataset.id.slice(-5) + ':' + d.className).join());
    const marked = page => page.locator('.ab-cell.next').evaluateAll(list => list.map(c => c.dataset.id).join());
    let s = await ready(browser, {}, inHand(three)), page = s.page;
    let got = await dots(page);
    check(got === 'ch-07:making,ch-08:making,ch-09:inline', 'under the ring: two dots for what is being made and one for what waits at NotebookLM (' + got + ')');
    got = await marked(page);
    check(got === 'book-1-ch-06' && await page.evaluate(() => getComputedStyle(document.querySelector('.ab-cell.next'), '::after').content) === 'none', 'what comes next is outlined on its shelf, one bar and no arrow (' + got + ')');
    const legend = await text(s, '.ab-legend');
    check(!/Waiting at NotebookLM|Up next/.test(legend), 'and neither look has a line in the key (' + legend.replace(/\s*\n\s*/g, ', ') + ')');
    await page.click('.ab-pager button >> nth=2');
    check((await text(s, '.ab-word')) === 'In queue', 'a dot shows that chapter on the ring');
    await s.ctx.close();

    s = await ready(browser, {}, inHand(Object.assign({ 'book-1-ch-06': held('d', true, false, 1) }, three))); page = s.page;
    got = await dots(page);
    check(got === 'ch-07:making,ch-08:making,ch-09:inline', 'an upload asked behind them waits fourth: still three dots (' + got + ')');
    check(await marked(page) === '' && await page.locator('.ab-cell.inline[data-id="book-1-ch-06"]').count() === 1, 'and shows on its own bar, with no older one marked as next');
    await s.ctx.close();

    s = await ready(browser, {}, inHand(Object.assign({ 'book-1-ch-06': { status: 'wanted' } }, { 'book-1-ch-07': three['book-1-ch-07'] }))); page = s.page;
    check(await marked(page) === '' && await page.locator('.ab-cell.queued[data-id="book-1-ch-06"]').count() === 1, 'an upload still to be sent is the one outlined, and no other');
    await s.ctx.close();
  }

  {                                           // a long upload: one arc for each part inside the ring, and nothing older marked before its later parts
    const big = (queued) => ({ status: 'generating', total: 7, notebooks: ['a', 'b'], ready: [], queued, when: queued.length ? 'later' : 'now', askedAt: new Date().toISOString(), lookFrom: new Date(Date.now() + 3600000).toISOString() });
    for (const [queued, want, word] of [[['a', 'b'], 'wait,wait,,,,,', 'In queue'], [['b'], 'now,wait,,,,,', 'Making audio']]) {
      const s = await ready(browser, {}, x => { Object.keys(x.auto.jobs).forEach(id => delete x.auto.jobs[id]); x.auto.jobs['book-1-ch-06'] = big(queued); x.auto.runs[0].created_at = new Date().toISOString(); }), { page } = s;
      const arcs = await page.locator('.ab-part').evaluateAll(list => list.map(p => p.getAttribute('class').replace('ab-part', '').trim()).join());
      check(arcs === want && (await text(s, '.ab-word')) === word && (await text(s, '.ab-mini')) === 'parts 1–2 of 7', 'a long chapter, ' + word.toLowerCase() + ': seven arcs with the two asked for lit (' + arcs + ', ' + (await text(s, '.ab-mini')) + ')');
      check(await page.locator('.ab-cell.next').count() === 0, 'and no older chapter is marked as next while parts are still to be asked for');
      await s.ctx.close();
    }
  }

  {                                           // opening the view leaves the page behind it as it was: top bar, scroll and background
    const s = await ready(browser), { page } = s;
    await page.keyboard.press('Escape'); await sleep(500);
    await page.evaluate(() => window.scrollTo(0, 300)); await sleep(200);
    const first = await page.evaluate(() => { document.querySelector('#audiobooks').click();
      return { bar: Math.round(document.querySelector('.topbar').getBoundingClientRect().top), y: Math.round(scrollY), taken: Boolean(document.querySelector('canvas.field-canvas').closest('dialog')) }; });
    check(first.bar === 0 && first.y === 300 && !first.taken, 'opened with the page scrolled down, the top bar, the scroll and the background stay put (' + JSON.stringify(first) + ')');
    await sleep(900);
    await page.mouse.move(6, 6); await page.mouse.wheel(0, 500); await sleep(300);
    const later = await page.evaluate(() => ({ bar: Math.round(document.querySelector('.topbar').getBoundingClientRect().top), y: Math.round(scrollY), taken: Boolean(document.querySelector('dialog.ab > canvas.field-canvas.is-live')) }));
    check(later.bar === 0 && later.y === 300 && later.taken, 'once open, the field is in the view, and the page does not scroll behind it (' + JSON.stringify(later) + ')');
    await page.keyboard.press('Escape'); await sleep(700);
    check(await page.evaluate(() => !document.querySelector('dialog.ab canvas') && document.querySelector('canvas.field-canvas.is-live') !== null && !document.documentElement.classList.contains('ab-gutter') && getComputedStyle(document.body).overflowY !== 'hidden'), 'closing gives back the field and the scrolling');
    await page.click('#audiobooks'); await page.keyboard.press('Escape'); await sleep(900);
    check(await page.evaluate(() => !document.querySelector('dialog.ab canvas') && !document.querySelector('dialog.ab[open]')), 'closed before it has finished opening, the field stays on the page');
    await s.ctx.close();
  }

  {                                           // GitHub can leave a run waiting for ever: the view must not say it is working
    const s = await ready(browser, {}, x => { Object.keys(x.auto.jobs).forEach(id => { if (x.auto.jobs[id].stopped) delete x.auto.jobs[id]; });
      x.auto.runs.unshift({ id: 900, file: 'check.yml', started: Date.now(), created_at: new Date(Date.now() - 30 * 60000).toISOString(), status: 'queued', conclusion: null }); }), { page } = s;
    check(writes(s).length === 0, 'with nothing due, a run left waiting starts nothing by itself');
    check(/has not started the run/.test(await chip(s, 'health')) && await page.locator('.ab-round[data-do=health] .ab-pip.warn:not([hidden])').count() === 1, 'the key button says GitHub has not started it (' + await chip(s, 'health') + ')');
    const stage = await text(s, '.ab-stage');
    check(!/GitHub is working now/.test(stage) && /has not started the last run/.test(stage) && await page.locator('.ab-round[data-do=look].turning').count() === 0, 'and nothing claims that GitHub is working');
    await page.click('.ab-round[data-do=look]'); await sleep(900);
    check(writes(s).length === 1 && /dispatches$/.test(writes(s)[0].path), 'refresh starts another instead of saying GitHub is busy');
    await page.waitForFunction(() => !/has not started/.test(document.querySelector('.ab-round[data-do=health]').getAttribute('aria-label')), null, { timeout: 5000 }).then(() => check(true, 'and the warning goes once a newer run is there'), () => check(false, 'and the warning goes once a newer run is there'));
    await s.ctx.close();
  }

  /* ============ publishing on the Admin page starts the automation's search ============ */
  {
    const s = await ready(browser), { page } = s;
    await page.keyboard.press('Escape'); await sleep(300);
    const sent = () => writes(s).map(w => w.method + ' ' + w.path + ' ' + JSON.stringify(w.body)).join();
    await page.evaluate(() => window.FieldAudiobooks.published()); await sleep(500);
    check(sent() === 'POST find-chapters.yml/dispatches {"ref":"main"}', 'after a publish the search is started at once, with the view closed (' + sent() + ')');
    s.auto.workflows['find-chapters.yml'] = 'disabled_manually'; await sleep(1500);
    await page.evaluate(() => window.FieldAudiobooks.published()); await sleep(500);
    check(writes(s).length === 1, 'but not while the search is switched off on GitHub, which pauses things');
    await s.ctx.close();
  }

  /* ============ a chapter that finishes while the view is open ============ */
  for (const layout of ['list', 'tiles']) {
    const s = await ready(browser), { page } = s, id = 'book-1-ch-06';
    await page.click('.ab-views [data-do=' + layout + ']');
    const look = () => page.evaluate(([id, layout]) => {
      const cell = document.querySelector('.ab-cell[data-id="' + id + '"]');
      return { total: document.querySelector('.ab-total b').textContent, bar: cell ? cell.className : '', kept: Boolean(document.querySelector('[data-seen]')), count: document.querySelector(layout === 'list' ? '.ab-count' : '.ab-bc').textContent };
    }, [id, layout]);
    const was = await look();
    await page.evaluate(() => { document.querySelector('.ab-shelves').firstElementChild.dataset.seen = '1'; });
    s.fault = (m, p) => m === 'GET' && /contents\/assets\/data\/audio-links\.js$/.test(p) ? { status: 200, body: AUDIO + linkLine(id, 99) } : null;
    Object.assign(s.auto.jobs[id], { status: 'done', link: 'https://youtu.be/TEST_000099' });
    await page.waitForFunction(n => document.querySelector('.ab-total b').textContent !== n, was.total, { timeout: 8000 });
    const now = await look();
    check(was.count.startsWith('5/') && now.count.startsWith('6/') && (layout === 'tiles' || /\bdone\b/.test(now.bar)), layout + ': a chapter finished meanwhile shows on its ' + (layout === 'list' ? 'bar and its book\'s count' : 'book\'s cover') + ' without reopening (' + was.count + ' to ' + now.count + (now.bar ? ', ' + now.bar : '') + ')');
    check(now.kept, layout + ': and the shelves are not built again for it, so nothing jumps');
    await s.ctx.close();
  }

  /* ============ trouble, logging out, and text that tries to be code ============ */
  {
    const books = originals(); books[0].title = '<img src=x onerror=alert(1)>';
    const s = await ready(browser, { books }, x => { x.auto.runs[0].conclusion = 'failure'; x.auto.jobs['book-1-ch-07'].stopped = '<script>alert(2)</script>'; }), { page } = s;
    check(/failed while working on a chapter/.test(await chip(s, 'health')), 'a failed run is explained on the key button (' + await chip(s, 'health') + ')');
    check(await page.locator('.ab-round[data-do=health] .ab-pip.bad:not([hidden])').count() === 1, 'which then has a red dot');
    const popup = page.waitForEvent('popup', { timeout: 5000 });
    await page.click('.ab-round[data-do=health]');
    check(/^https:\/\/github\.com\/me\/auto\/actions\/runs\/\d+$/.test((await popup).url()), 'and pressing it opens that run on GitHub');
    check(await page.locator('dialog.ab img, dialog.ab script').count() === 0 && (await text(s, '.ab-book >> nth=0')).indexOf('<img') === 0 && (await text(s, '.ab-where')).indexOf('<script>') >= 0, 'titles and messages that look like code are shown as text');
    s.fault = (m, p) => /^\/repos\/me\/auto\//.test(p) ? { status: 401, body: '{"message":"Bad credentials"}' } : null;
    await page.waitForSelector('.ab-connect[data-screen=setup]', { timeout: 10000 });
    check(/no longer accepts this key/.test(await text(s, '.ab-error')), 'a key that stops working is forgotten, and the view says why');
    check(await page.locator('.ab-shelf, .ab-bk, .ab-cell').count() === 0 && await page.getAttribute('#audiobooks', 'aria-label') === 'Audiobooks', 'and everything about the audiobooks is taken off the screen with it');
    s.fault = null;
    await page.click('.ab-again'); await connected(s);
    await page.keyboard.press('Escape'); await sleep(400);
    await page.click('#logout'); await page.waitForSelector('#signin[open]');
    check(await page.locator('#audiobooks').count() === 0 && await page.locator('dialog.ab').count() === 0, 'Log out takes the button and the view away');
    const n = s.sent.length; await sleep(800);
    check(s.sent.length === n, 'and nothing more is asked of GitHub');
    await page.fill('#repo', 'me/site'); await page.fill('#token', TOKEN); await page.click('#signin-form button[type=submit]');
    await page.waitForSelector('#audiobooks'); await openView(s);
    check(await page.locator('.ab-connect').count() === 0 && await page.locator('.ab-shelves .ab-cell, .ab-shelves .ab-bk').count() > 0, 'signing in again is enough to see the audiobooks again');
    await s.ctx.close();
  }

  {
    const s = await newSession(browser), { page } = s; s.slow = 1500;
    await signIn(s); await page.click('#audiobooks'); await page.waitForSelector('dialog.ab[open]');
    const looking = await page.evaluate(() => { const d = document.querySelector('dialog.ab'); return { screen: (d.querySelector('.ab-connect') || {}).dataset?.screen || '', built: d.querySelectorAll('.ab-shelf, .ab-bk, .ab-cell').length, words: d.innerText }; });
    check(looking.screen === 'finding' && looking.built === 0 && /Looking for the automation/.test(looking.words), 'while the automation is being looked for it says only that');
    await connected(s);
    await s.ctx.close();
  }

  /* ============ smoothness ============ */
  {
    const s = await ready(browser, { poll: 80 }), { page } = s;
    const changes = () => page.evaluate(() => new Promise(done => {
      const seen = []; const o = new MutationObserver(list => list.forEach(m => { if (m.target.closest && m.target.closest('.field-lights')) return; if (m.target.matches && m.target.matches('.ab-round[data-do=timer]') && /^(data-tip|aria-label)$/.test(m.attributeName)) return; seen.push(m.type + ' ' + (m.target.className || m.target.nodeName) + ' ' + (m.attributeName || '')); }));
      o.observe(document.querySelector('dialog.ab'), { subtree: true, childList: true, attributes: true, characterData: true });
      setTimeout(() => { o.disconnect(); done(seen); }, 1500);
    }));
    const asked = () => s.sent.filter(r => /contents\/jobs\.json$/.test(r.path)).length;
    let polls = asked(), seen = await changes();
    check(asked() - polls >= 5 && seen.length === 0, 'in the list, ' + (asked() - polls) + ' readings with no news change nothing on screen' + (seen.length ? ': ' + seen.slice(0, 3).join('; ') : ''));
    await page.click('.ab-views [data-do=tiles]'); polls = asked(); seen = await changes();
    check(asked() - polls >= 5 && seen.length === 0, 'and in the tiles' + (seen.length ? ': ' + seen.slice(0, 3).join('; ') : ''));
    await page.click('.ab-views [data-do=list]');
    const moving = () => page.evaluate(() => document.getAnimations().filter(a => !window.CSSTransition || !(a instanceof CSSTransition))
      .flatMap(a => a.effect.getKeyframes().flatMap(k => Object.keys(k))).filter(k => !/^(offset|easing|composite|computedOffset)$/.test(k)));
    let used = await moving();
    check(used.length > 0 && used.every(k => k === 'transform' || k === 'opacity'), 'everything that moves does so by transform or see-through only (' + [...new Set(used)].join(', ') + ')');
    // the ring moves when you go to another chapter, and only then
    const ringMoves = () => page.evaluate(() => document.getAnimations().filter(a => a.constructor.name === 'Animation' && a.playState !== 'finished' && a.effect.target && a.effect.target.closest('.ab-show'))
      .map(a => (a.effect.target.getAttribute('class') || a.effect.target.nodeName).split(' ')[0]));
    await sleep(900);
    check((await ringMoves()).length === 0, 'readings with no news do not move the ring');
    await page.click('.ab-pager button >> nth=1'); await sleep(60);
    let moved = await ringMoves();
    check(['ab-name', 'ab-where', 'ab-actions', 'ab-core', 'ab-node'].every(c => moved.indexOf(c) >= 0), 'going to another chapter moves the words, the middle and the stops (' + [...new Set(moved)].join(', ') + ')');
    used = await moving();
    check(used.every(k => k === 'transform' || k === 'opacity'), 'by size, position and see-through only');
    await sleep(900);
    await page.evaluate(() => { document.querySelector('.ab-core').dataset.seen = '1'; });
    const b = await page.getAttribute('.ab-pager button[aria-pressed=true]', 'data-id');     // the one on the ring
    const current = await text(s, '.ab-name');
    s.auto.jobs[b].status = 'uploaded';
    await page.waitForFunction(() => document.querySelector('.ab-word').textContent === 'Adding to site', null, { timeout: 5000 });
    moved = await ringMoves();
    check((await text(s, '.ab-name')) === current && moved.indexOf('ab-core') >= 0 && moved.indexOf('ab-node') >= 0, 'a new state of the same chapter changes the middle over and swells its stop (' + [...new Set(moved)].join(', ') + ')');
    await page.keyboard.press('Escape'); await sleep(400);
    await page.click('#audiobooks'); await sleep(40);
    used = await moving();
    check(used.length > 0 && used.every(k => k === 'transform' || k === 'opacity'), 'opening grows from the button the same way');
    await s.ctx.close();
  }
  {
    const s = await ready(browser, { view: { reducedMotion: 'reduce' } }), { page } = s;
    check(await page.evaluate(() => document.getAnimations().length) === 0, 'with "reduce motion" on, nothing moves');
    await page.click('.ab-pager button >> nth=1');
    check(await page.evaluate(() => document.getAnimations().length) === 0, 'going to another chapter included');
    await page.click('[data-do=close]');
    check(await page.locator('dialog.ab[open]').count() === 0, 'and the view closes at once');
    await s.ctx.close();
  }

  /* ============ the particle field: in the view it is the quiet one below a page's opening screen, and the page is as it was ============ */
  {
    const s = await ready(browser), { page } = s;
    const stats = () => page.evaluate(() => window.FieldParticles.stats());
    const burst = async (x, y) => { const a = (await stats()).bursts; await sleep(150); await page.mouse.click(x, y); await sleep(100); return (await stats()).bursts - a; };
    const box = await page.locator('dialog.ab').boundingBox(), canvas = (await stats()).canvas;
    check(Math.abs(canvas[0] - box.width) <= 3 && Math.abs(canvas[1] - box.height) <= 3, 'the field is sized to the view (' + canvas.join('x') + ')');
    const bottom = box.y + box.height - 12;
    check(await burst(box.x + 60, box.y + 100) === 0 && await burst(box.x + 60, bottom) === 0 && await burst(box.x + box.width / 2, bottom) === 0, 'a click on the view sets nothing off, top or bottom');
    await page.click('[data-do=close]'); await sleep(500);
    check((await stats()).canvas[0] === 1536, 'closed, the field has the page\'s size again');
    const hero = await page.locator('.a-hero').boundingBox();
    check(await burst(hero.x + hero.width - 80, hero.y + 60) === 1 && await burst(8, hero.y + hero.height + 120) === 0, 'and on the page taps count in the opening screen only, as before');
    await s.ctx.close();
  }
  for (const theme of ['dark', 'light']) {            // as faint in the view as on the page below its opening screen
    const s = await ready(browser, { view: { theme } }), { page } = s;
    // how much is drawn: the canvas's see-through, averaged over all of it and over a few frames
    const drawn = () => page.evaluate(() => new Promise(done => {
      const c = document.querySelector('canvas.field-canvas');
      let sum = 0, n = 0;
      const take = () => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let on = 0; for (let i = 3; i < d.length; i += 4) on += d[i]; sum += on / (d.length / 4); if (++n < 12) setTimeout(take, 150); else done(sum / n); };
      take();
    }));
    await sleep(1500);
    const inView = await drawn();
    await page.click('[data-do=close]'); await sleep(500);
    await page.mouse.move(0, 0);
    const opening = await drawn();
    check(inView < opening * .6, theme + ': in the view the field is far fainter than on the opening screen (' + inView.toFixed(2) + ' against ' + opening.toFixed(2) + ')');
    await s.ctx.close();
  }

  /* ============ fifteen books ============ */
  {
    const s = await ready(browser, { books: manyBooks(15) }), { page } = s;
    const list = await page.locator('.ab-shelves').evaluate(e => ({ shelves: e.querySelectorAll('.ab-shelf').length, scrolls: e.scrollHeight > e.clientHeight + 100, sideways: e.scrollWidth - e.clientWidth }));
    check(list.shelves === 15 && list.scrolls && list.sideways <= 0, '15 books: the list holds them all and scrolls');
    await page.locator('.ab-book >> nth=14').click();
    check((await text(s, '.ab-crumb b')) === 'Extra book number 15', 'the last one can be reached and opened');
    await page.click('[data-do=back]');
    const before = await where(s, '.ab-views');
    await page.click('.ab-views [data-do=tiles]');
    const tiles = await page.locator('.ab-shelves').evaluate(e => ({ covers: e.querySelectorAll('.ab-bk').length, sideways: e.scrollWidth - e.clientWidth }));
    check(tiles.covers === 15 && tiles.sideways <= 0 && await where(s, '.ab-views') === before, 'and 15 covers in the tiles, with nothing pushed sideways or moved');
    await s.ctx.close();
  }

  /* ============ every size of screen ============ */
  const SIZES = [['large screen', { width: 1920, height: 960 }], ['laptop', { width: 1536, height: 740 }], ['small laptop', { width: 1366, height: 650 }], ['tablet upright', { width: 820, height: 1180, mobile: true }], ['tablet sideways', { width: 1180, height: 820, mobile: true }], ['phone', { width: 390, height: 780, mobile: true }], ['smallest phone', { width: 320, height: 640, mobile: true }], ['phone sideways', { width: 844, height: 390, mobile: true }]];
  for (const [name, view] of SIZES) {
    const s = await newSession(browser, { view }), { page } = s; s.repos = [];
    await signIn(s); await openView(s); await sleep(500);
    const door = await page.evaluate(() => { const d = document.querySelector('dialog.ab'), D = d.getBoundingClientRect(), f = d.querySelector('.ab-connect').getBoundingClientRect(); return { off: Math.abs(f.left + f.width / 2 - D.left - D.width / 2), other: d.querySelectorAll('.ab-shelf, .ab-bk, .ab-cell').length + d.querySelector('.ab-lib').getClientRects().length }; });
    check(door.off <= 8 && door.other === 0, name + ': the setup screen is alone, in the middle (' + Math.round(door.off) + 'px off)');
    const setup = await page.evaluate(() => { const d = document.querySelector('dialog.ab'), b = d.querySelector('.ab-body'), f = d.querySelector('.ab-connect'); d.querySelector('details').open = true; return { sideways: Math.max(b.scrollWidth - b.clientWidth, d.scrollWidth - d.clientWidth, f.scrollWidth - f.clientWidth) }; });
    await page.locator('.ab-connect .ab-fine').scrollIntoViewIfNeeded();
    const foot = await page.locator('.ab-connect .ab-fine').boundingBox(), head = await page.evaluate(() => { document.querySelector('dialog.ab .ab-body').scrollTop = 0; return document.querySelector('.ab-badge').getBoundingClientRect().top - document.querySelector('.ab-head').getBoundingClientRect().bottom; });
    check(setup.sideways <= 0 && foot && foot.y + foot.height <= view.height + 1 && head >= 0, name + ': all of the setup screen can be reached, top to bottom, with nothing sideways' + (setup.sideways > 0 ? ' (' + setup.sideways + 'px)' : ''));
    s.repos = ALL.slice(); await page.click('.ab-again'); await connected(s); await sleep(500);
    if (name === 'small laptop') {                          // a card beside its chapter closes when that chapter scrolls away, not before
      await page.locator('.ab-shelf .ab-cell >> nth=2').click();
      await page.locator('.ab-shelves').evaluate(e => e.dispatchEvent(new Event('scroll'))); await sleep(150);
      check(await page.locator('.ab-card:not([hidden])').count() === 1, name + ': a scroll that moves nothing leaves the chapter card open');
      await page.keyboard.press('Escape');
    }
    const fit = await page.evaluate(() => {
      const d = document.querySelector('dialog.ab'), b = d.querySelector('.ab-body'), r = d.getBoundingClientRect();
      const inside = [...d.querySelectorAll('.ab-head .ab-round:not([hidden])')].every(x => { const q = x.getBoundingClientRect(); return q.left >= r.left - 1 && q.right <= r.right + 1 && q.top >= r.top - 1; });
      return { inside, whole: r.left >= 0 && r.top >= 0 && r.right <= innerWidth + 1 && r.bottom <= innerHeight + 1, sideways: Math.max(b.scrollWidth - b.clientWidth, d.scrollWidth - d.clientWidth) };
    });
    check(fit.whole && fit.inside && fit.sideways <= 0, name + ': the view fits the screen, with every top button on it and nothing sideways' + (fit.sideways > 0 ? ' (' + fit.sideways + 'px)' : ''));
    if (!view.mobile) {
      const room = await page.evaluate(() => { const rows = [...document.querySelectorAll('.ab-shelf')].map(r => r.getBoundingClientRect()), b = document.querySelector('.ab-shelves'), st = document.querySelector('.ab-stage');
        return { gap: Math.min(...rows.slice(1).map((r, i) => r.top - rows[i].bottom)), shelves: b.scrollHeight - b.clientHeight, stage: st.scrollHeight - st.clientHeight }; });
      check(room.gap >= 20 && room.shelves <= 0 && room.stage <= 0, name + ': the shelves stand well apart, and neither side needs scrolling (' + Math.round(room.gap) + 'px apart)');
    }
    const act = await page.locator('.ab-act[data-do=act]').boundingBox();
    check(act && act.y + act.height <= view.height, name + ': the main button is on screen without scrolling');
    const small = () => page.evaluate(() => [...document.querySelectorAll('dialog.ab button, dialog.ab a')].filter(x => { const q = x.getBoundingClientRect(); return q.width && getComputedStyle(x).pointerEvents !== 'none' && !(x.classList.contains('ab-cell') && x.closest('.ab-spines')) && (q.width < 24 || q.height < 24); }).map(x => x.className + ' ' + Math.round(x.getBoundingClientRect().width) + 'x' + Math.round(x.getBoundingClientRect().height)));
    if (view.mobile) {
      let tiny = await small();
      check(tiny.length === 0, name + ': everything you can tap is big enough' + (tiny.length ? ': ' + tiny.slice(0, 4).join(', ') : ''));
      await page.locator('.ab-shelf .ab-rows >> nth=1').click();
      check(await page.locator('.ab-shelves.one').count() === 1, name + ': tapping a shelf opens its book, as one spine is too thin to tap');
      if (view.width < 700) {
        const tile = await page.locator('.ab-nums .ab-cell >> nth=0').boundingBox();
        check(tile && tile.width >= 44 && tile.height >= 44, name + ': where each chapter is a numbered square a finger can hit');
        await page.click('.ab-nums .ab-cell >> nth=0');
        await page.locator('.ab-body').evaluate(b => { b.scrollTop = Math.max(0, b.scrollTop - 90); }); await sleep(200);
        check(await page.locator('.ab-card.sheet:not([hidden])').count() === 1, name + ': the card at the foot of the screen stays when the page moves under it');
      }
    }
    check(s.errors.length === 0, name + ': no errors' + (s.errors.length ? ': ' + s.errors[0] : ''));
    await page.click('[data-do=close]'); await sleep(400);
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight)); await sleep(200);
    const covered = await page.evaluate(() => { const f = document.querySelector('#audiobooks').getBoundingClientRect(); return [...document.querySelectorAll('.site-footer a')].filter(a => { const q = a.getBoundingClientRect(); return q.left < f.right && q.right > f.left && q.top < f.bottom && q.bottom > f.top; }).length; });
    check(covered === 0, name + ': the round button covers no link at the foot of the page');
    await s.ctx.close();
  }

  /* ============ practice mode, and the Admin page opened as a layer over another page ============ */
  {
    const s = await newSession(browser), { page } = s;
    await page.goto(base + '/admin.html'); await page.click('#practice'); await page.waitForSelector('#audiobooks', { timeout: 20000 }); await sleep(800);
    await openView(s); await page.waitForSelector('.ab-word');
    check(await page.locator('.ab-connect').count() === 0 && s.sent.length === 0, 'practice mode shows a pretend automation: nothing to set up, nothing sent to GitHub');
    check(s.errors.length === 0, 'no errors in practice mode' + (s.errors.length ? ': ' + s.errors[0] : ''));
    await page.goto(base + '/index.html'); await page.click('.footer-nav a[href="admin.html"]');
    const frame = await (await page.waitForSelector('iframe[src="admin.html#embed"]', { timeout: 8000 })).contentFrame();
    await frame.click('#practice'); await frame.waitForSelector('#audiobooks', { timeout: 20000 }); await frame.click('#audiobooks');
    await frame.waitForSelector('dialog.ab[open] .ab-word', { timeout: 10000 }).then(() => check(true, 'it works the same when Admin is opened as a layer over another page'), () => check(false, 'it works when Admin is opened as a layer'));
    await s.ctx.close();
  }

  /* ============ accessibility: axe-core (WCAG 2.2 AA and best practice) on each screen of the view ============ */
  {
    const axeSrc = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8'), found = [];
    let screens = 0;
    for (const theme of ['dark', 'light']) for (const view of [{ width: 1536, height: 740 }, { width: 390, height: 780, mobile: true }]) {
      const s = await newSession(browser, { view: Object.assign({ theme, reducedMotion: 'reduce' }, view) }), { page } = s;
      const scan = async label => {
        await page.waitForTimeout(250); await page.evaluate(axeSrc); screens++;
        // one thin spine in the list is small on purpose: its book's name opens the same chapters at full size (WCAG 2.5.8 "equivalent")
        const res = await page.evaluate(() => axe.run({ include: [['dialog.ab']], exclude: [['.ab-shelves.list .ab-spines']] }, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } })
          .then(r => r.violations.map(v => v.id + ' ' + v.nodes.length + 'x ' + v.nodes[0].target.join(' '))));
        res.forEach(v => found.push(theme + '@' + view.width + ' ' + label + ': ' + v));
      };
      s.repos = []; await signIn(s); await openView(s); await scan('setup');
      await page.click('.ab-connect summary'); await scan('setup, name open');
      s.repos = ALL.slice(); await page.click('.ab-again'); await connected(s); await scan('list');
      await page.click('.ab-views [data-do=tiles]'); await scan('tiles');
      await page.click('.ab-bk >> nth=0'); await scan('one book');
      await page.click('.ab-cell >> nth=2'); await scan('chapter card');
      await s.ctx.close();
    }
    check(found.length === 0, 'accessibility: nothing found on ' + screens + ' screens, dark and light, laptop and phone' + (found.length ? ': ' + found.slice(0, 8).join(' | ') : ''));
  }

  await browser.close();
  console.log('\n' + passed + ' passed, ' + fails.length + ' failed' + (fails.length ? ':\n  ' + fails.join('\n  ') : ''));
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
