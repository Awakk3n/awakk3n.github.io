/* The admin page must look and behave like the other pages. This opens the Study desk page (the reference) and the Admin page
   (sign-in, and signed in with practice mode) in dark and light, on a desktop and on a phone, and compares what the browser
   actually computes for the shared parts: header, menu, theme switch, hero, section headings, cards, buttons, dropdowns, footer.
   It also checks the page's behaviour: the theme switch works (and is the site's own), the phone menu opens and closes,
   nothing scrolls sideways, and nothing is reported to the console (a policy violation would show up there).
   Run:  node admin-look.js http://localhost:8080      (exits 1 on any failure) */
const { launch, context } = require('./lib');
const base = process.argv[2] || 'http://localhost:8080';
const fails = []; let passed = 0;
const check = (ok, msg) => { console.log((ok ? 'PASS ' : 'FAIL ') + msg); if (ok) passed++; else fails.push(msg); };

const PROPS = ['fontFamily', 'fontSize', 'fontWeight', 'letterSpacing', 'lineHeight', 'color', 'backgroundColor', 'borderTopColor', 'borderBottomColor', 'borderTopWidth', 'borderBottomWidth', 'borderRadius', 'textTransform'];
const PARTS = [   // [name, selector on the Study desk page, selector on the Admin page if it differs]. The Admin page is built from the same hero, section headings and cards.
  ['header bar', '.topbar'], ['logo', '.topbar .wordmark'], ['menu link', '.nav-links .header-utility'], ['theme switch', '.theme-toggle'], ['menu arrow', '.nav-toggle'],
  ['Back link', '.backlink'], ['dropdown', '.practice-config select'],
  ['hero', '.study-hero'], ['hero title', '.study-hero h1'], ['hero label', '.study-hero .section-kicker'], ['section label', '.study-section-heading .section-kicker'], ['section heading', '.study-section-heading h2'], ['card', '.practice-config'], ['large card', '.practice-card'],
  ['bright button', '.button-bright'], ['small button', '.reader-tool'],
  ['footer', '.site-footer'], ['footer logo', '.site-footer .wordmark'], ['footer link', '.footer-nav a'], ['footer counts', '.site-footer [data-site-counts]'], ['footer Back to top', '.footer-nav a.back-top']
];

async function snapshot(page, which) {
  return page.evaluate(([parts, props, which]) => {
    const out = {};
    parts.forEach(([name, studySel, adminSel]) => {
      const sel = which === 'admin' && adminSel ? adminSel : studySel;
      const el = document.querySelector(sel); if (!el) { out[name] = null; return; }
      const cs = getComputedStyle(el), r = el.getBoundingClientRect();
      out[name] = Object.fromEntries(props.map(p => [p, cs[p]]).concat([['height', Math.round(r.height)], ['display', cs.display], ['position', cs.position]]));
    });
    return out;
  }, [PARTS, PROPS, which]);
}

(async () => {
  const browser = await launch();
  const VIEWS = [{ name: 'desktop', width: 1440, height: 900, mobile: false }, { name: 'phone', width: 390, height: 844, mobile: true }];
  for (const theme of ['dark', 'light']) for (const v of VIEWS) {
    const tag = theme + ' ' + v.name + ': ';
    const ctx = await context(browser, { width: v.width, height: v.height, theme, mobile: v.mobile }); const page = await ctx.newPage();
    const problems = []; page.on('pageerror', e => problems.push(e.message)); page.on('console', m => { if (['error', 'warning'].includes(m.type())) problems.push(m.text()); });
    await page.goto(base + '/study.html', { waitUntil: 'load' }); await page.waitForTimeout(700);
    const ref = await snapshot(page);
    const refTheme = await page.evaluate(() => document.documentElement.dataset.theme);

    // ---- sign-in screen
    await page.goto(base + '/admin.html', { waitUntil: 'load' }); await page.waitForTimeout(700);
    const login = await snapshot(page, 'admin');
    // ---- signed in (practice mode), with a topic that has sections
    await page.click('#practice'); await page.waitForSelector('#topic', { timeout: 20000 }); await page.waitForTimeout(500);
    const main = await snapshot(page, 'admin');
    for (const [label, snap] of [['sign-in', login], ['signed in', main]]) {
      const diffs = [];
      PARTS.forEach(([name]) => {
        if (!ref[name] || !snap[name]) return;                                // only parts both pages have
        PROPS.concat(['height', 'display', 'position']).forEach(p => {
          if (p === 'height' && !/^(header bar|logo|menu arrow|theme switch|bright button|dropdown|footer logo)$/.test(name)) return;   // other heights depend on the words inside
          if (p === 'display' && !/^(header bar|hero|footer|logo|menu link|theme switch)$/.test(name)) return;
          if (name === 'menu link' && /^(backgroundColor|color|borderTopColor|borderBottomColor)$/.test(p)) return;            // the current page's link is highlighted
          if (name === 'small button' && p === 'color') return;                                  // the study page's first one is disabled
          if (String(ref[name][p]) !== String(snap[name][p])) diffs.push(name + '.' + p + ' (' + ref[name][p] + ' vs ' + snap[name][p] + ')');
        });
      });
      const present = PARTS.filter(([n]) => ref[n] && snap[n]).length;
      check(present >= 9 && diffs.length === 0, tag + label + ': ' + present + ' shared parts compute exactly like the Study desk page' + (diffs.length ? ' — differences: ' + diffs.slice(0, 6).join('; ') : ''));
    }
    // same background: one global particle canvas, same theme
    const bg = await page.evaluate(() => ({ canvases: document.querySelectorAll('canvas').length, theme: document.documentElement.dataset.theme, bodyBg: getComputedStyle(document.body).backgroundColor, font: getComputedStyle(document.body).fontFamily }));
    check(bg.canvases === 1 && bg.theme === refTheme, tag + 'the same animated background (one canvas) and the same ' + refTheme + ' theme');
    const studyBody = await (async () => { const p2 = await ctx.newPage(); await p2.goto(base + '/study.html', { waitUntil: 'load' }); const r = await p2.evaluate(() => ({ bodyBg: getComputedStyle(document.body).backgroundColor, font: getComputedStyle(document.body).fontFamily })); await p2.close(); return r; })();
    check(bg.bodyBg === studyBody.bodyBg && bg.font === studyBody.font, tag + 'same page colour and body font');

    // ---- behaviour: no sideways scroll; the header menu; the theme switch
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    check(overflow <= 0, tag + 'nothing scrolls sideways (' + overflow + 'px)');
    const toolsHidden = async () => page.evaluate(() => getComputedStyle(document.querySelector('.nav-actions')).visibility === 'hidden' || document.querySelector('.nav-actions').getBoundingClientRect().width === 0);
    const links = await page.$$eval('.nav-links a', as => as.map(a => a.textContent.trim() + (a.getAttribute('aria-current') ? '*' : '')).join('|'));
    check(links === 'Admin*|Search|Study desk', tag + 'the menu reads Admin, Search, Study desk, with Admin marked as the current page (' + links + ')');
    await page.click('.nav-toggle'); await page.waitForTimeout(350);
    const open = await page.evaluate(() => ({ expanded: document.querySelector('.nav-toggle').getAttribute('aria-expanded'), vis: [...document.querySelectorAll('.nav-links a, .theme-toggle')].every(e => { const r = e.getBoundingClientRect(), cs = getComputedStyle(e); return cs.visibility !== 'hidden' && r.width > 0 && r.right <= innerWidth + 1 && r.left >= -1; }) }));
    check(open.expanded === 'true' && open.vis, tag + 'the arrow opens the menu (Admin, Search, Study desk, theme switch) and it fits the screen');
    const before = await page.evaluate(() => document.documentElement.dataset.theme);
    await page.click('.theme-toggle'); await page.waitForTimeout(400);
    const after = await page.evaluate(() => ({ t: document.documentElement.dataset.theme, stored: localStorage.getItem('field-theme') }));
    check(after.t !== before && after.stored === after.t, tag + 'the theme switch works (' + before + ' → ' + after.t + ') and is remembered the way the other pages do it');
    await page.keyboard.press('Escape'); await page.waitForTimeout(300);
    check(await page.evaluate(() => document.querySelector('.nav-toggle').getAttribute('aria-expanded')) === 'false', tag + 'Escape closes the menu');
    check(problems.length === 0, tag + 'nothing in the console (no errors, warnings or policy violations)' + (problems.length ? ': ' + problems.slice(0, 3).join(' | ') : ''));
    await ctx.close();
  }

  // ---- the token page loads nothing but this site's files, and the policy is unchanged
  const ctx = await context(browser, {}); const page = await ctx.newPage(); const hosts = new Set();
  page.on('request', r => { try { hosts.add(new URL(r.url()).host); } catch (e) { /* data: urls */ } });
  await page.goto(base + '/admin.html', { waitUntil: 'load' }); await page.waitForTimeout(800);
  const csp = await page.evaluate(() => document.querySelector('meta[http-equiv="Content-Security-Policy"]').content);
  check(hosts.size === 1, 'the admin page requests files only from its own site (' + [...hosts].join(', ') + ')');
  check(csp === "default-src 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:; connect-src 'self' https://api.github.com; frame-src 'self'; base-uri 'none'; form-action 'none'", 'the security policy is exactly the strict one (nothing loosened to make the site\'s scripts fit)');
  await browser.close();
  console.log('\n' + passed + ' passed, ' + fails.length + ' failed' + (fails.length ? ': ' + fails.join('; ') : ''));
  process.exit(fails.length ? 1 : 0);
})();
