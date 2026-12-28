/* Layout fixes that must stay fixed. Run:  node layout.js http://localhost:8080   (exits 1 on any failure)
   1. On a short page (404, Search before a query, Privacy) the footer sits at the very bottom of the screen, also at 1920x1080.
   2. Admin: side-by-side cards are the same height; a card's title line has room under its rule; tick boxes have a clear outline
      (never the dim "switched off" look) and a tick fills them; the NEW badge keeps its own width on a phone; the preview's
      "Show more" button never overlaps text; the plain buttons (Choose files) are not dimmed. */
const { launch, context } = require('./lib');
const base = process.argv[2] || 'http://localhost:8080';
const fails = []; let passed = 0;
const check = (ok, msg) => { console.log((ok ? 'PASS ' : 'FAIL ') + msg); if (ok) passed++; else fails.push(msg); };
let md = '# Notes\n\n## Alpha\n\nAlpha text.\n\n## A very long section title that goes on and on to see how it behaves on a narrow phone screen\n\nBeta.\n\n## Gamma\n\n';
for (let i = 0; i < 200; i++) md += 'Paragraph number ' + i + ' with a few words of text in it.\n\n';

(async () => {
  const browser = await launch();
  for (const theme of ['dark', 'light']) {
    // ---- footers
    for (const v of [{ n: '1920x1080', w: 1920, h: 1080, m: false }, { n: '1440x900', w: 1440, h: 900, m: false }, { n: 'phone', w: 390, h: 844, m: true }]) {
      const ctx = await context(browser, { width: v.w, height: v.h, theme, mobile: v.m }); const page = await ctx.newPage();
      for (const url of ['404.html', 'search.html', 'privacy.html', 'study.html']) {
        await page.goto(base + '/' + url, { waitUntil: 'load' }); await page.waitForTimeout(500);
        const m = await page.evaluate(() => { const f = document.querySelector('.site-footer').getBoundingClientRect(); return { bottom: Math.round(f.bottom + scrollY), doc: document.documentElement.scrollHeight, vh: innerHeight }; });
        check(Math.abs(m.bottom - m.doc) <= 1 && (m.doc > m.vh + 1 || Math.abs(m.bottom - m.vh) <= 1), theme + ' ' + v.n + ' ' + url + ': the footer is at the bottom (footer ends ' + m.bottom + ', page ' + m.doc + ', screen ' + m.vh + ')');
      }
      await ctx.close();
    }
    // ---- admin
    for (const v of [{ n: 'desktop', w: 1440, h: 900, m: false }, { n: 'phone', w: 390, h: 844, m: true }]) {
      const tag = theme + ' ' + v.n + ' admin: ';
      const ctx = await context(browser, { width: v.w, height: v.h, theme, mobile: v.m }); const page = await ctx.newPage();
      await page.goto(base + '/admin.html?poll=80'); await page.waitForTimeout(500);
      const cards = async () => page.evaluate(() => [...document.querySelectorAll('.practice-layout')].map(l => { const k = [...l.children].map(c => Math.round(c.getBoundingClientRect().height)); const r = [...l.children].map(c => Math.round(c.getBoundingClientRect().top)); return { h: k, top: r }; }));
      const sign = await cards();
      if (v.n === 'desktop') check(sign.length === 1 && sign[0].h[0] === sign[0].h[1] && sign[0].top[0] === sign[0].top[1], tag + 'sign-in: the two side-by-side cards line up (heights ' + sign[0].h.join(' and ') + ')');
      await page.click('#practice'); await page.waitForSelector('#topic');
      const sel = await page.locator('#topic option:not([disabled]):not([value=new])').first().getAttribute('value'); if (sel) await page.selectOption('#topic', sel); await page.waitForTimeout(400);
      const topic = await cards();
      if (v.n === 'desktop') check(topic.length >= 1 && topic.every(c => c.h[0] === c.h[1]), tag + 'topic: the two side-by-side cards line up (heights ' + topic[0].h.join(' and ') + ')');
      const gap = await page.evaluate(() => { const top = document.querySelector('#details-box .practice-card-top').getBoundingClientRect(), f = document.querySelector('#details-box .admin-field').getBoundingClientRect(); return Math.round(f.top - top.bottom); });
      check(gap >= 12, tag + 'topic details: the first field has room under the line above it (' + gap + 'px)');
      const btn = await page.evaluate(() => { const c = document.querySelector('#choose'); const s = getComputedStyle(c); return { op: s.opacity, bg: s.backgroundColor, color: s.color, disabled: c.disabled }; });
      check(btn.op === '1' && !btn.disabled && btn.bg !== 'rgba(0, 0, 0, 0)', tag + '"Choose files" looks enabled (opacity ' + btn.op + ', filled ' + btn.bg + ')');
      await page.setInputFiles('#file-input', { name: 'notes.md', mimeType: 'text/markdown', buffer: Buffer.from(md) }); await page.waitForSelector('[data-upload]');
      await page.selectOption('select[id^=level-]', '2'); await page.waitForTimeout(600);
      const box = await page.evaluate(() => { const vis = q => [...document.querySelectorAll(q)].find(e => e.getBoundingClientRect().width > 0); const b = vis('[data-upload] input[type=checkbox]:not(:checked)'), c = vis('[data-upload] input[type=checkbox]:checked');
        const f = e => { const s = getComputedStyle(e); return { w: Math.round(e.getBoundingClientRect().width), border: s.borderTopColor, bw: s.borderTopWidth, bg: s.backgroundColor, op: s.opacity, app: s.appearance }; }; return { empty: f(b), ticked: f(c) }; });
      check(box.empty.op === '1' && box.empty.bw === '2px' && box.empty.app === 'none' && box.empty.w >= 18, tag + 'an empty tick box has a clear 2px outline and is not dimmed (' + JSON.stringify(box.empty) + ')');
      check(box.ticked.op === '1' && box.ticked.bg !== box.empty.bg, tag + 'a ticked box is filled with the accent colour');
      const badge = await page.evaluate(() => { const b = document.querySelector('[data-upload] .admin-badge'), td = b.parentElement; return { b: Math.round(b.getBoundingClientRect().width), td: Math.round(td.getBoundingClientRect().width) }; });
      check(badge.b < 120 && (v.n === 'desktop' || badge.b < badge.td / 2), tag + 'the NEW badge keeps its own small width (' + badge.b + 'px in a ' + badge.td + 'px cell)');
      const tt = await page.evaluate(() => { const i = [...document.querySelectorAll('[data-upload] .col-title input')][1], r = i.getBoundingClientRect(); const row = i.closest('tr, td').getBoundingClientRect(); return { w: Math.round(r.width), full: row.width, inside: r.right <= innerWidth && r.left >= 0 }; });
      check(tt.inside && (v.n === 'desktop' || tt.w > 240), tag + 'the title field fits the screen and gets the full row on a phone (' + tt.w + 'px)');
      await page.locator('[data-upload] button:has-text("Preview")').nth(2).click(); await page.waitForSelector('#preview[open]'); await page.waitForTimeout(300);
      let overlap = 0;
      for (const p of [0, .5, 1]) {
        await page.evaluate(q => { const s = document.querySelector('.admin-scroll'); s.scrollTop = (s.scrollHeight - s.clientHeight) * q; }, p); await page.waitForTimeout(100);
        overlap += await page.evaluate(() => { const b = document.querySelector('#preview-more').getBoundingClientRect(); let n = 0; document.querySelectorAll('#preview-body > *').forEach(e => { const q = e.getBoundingClientRect(); if (q.bottom > b.top + 1 && q.top < b.bottom - 1 && q.right > b.left && q.left < b.right) n++; }); return n; });
      }
      check(overlap === 0, tag + 'preview: "Show more" never overlaps the text (top, middle and end of the scroll)');
      await ctx.close();
    }
  }
  await browser.close();
  console.log('\n' + (fails.length ? fails.length + ' FAILED, ' : 'ALL PASSED, ') + passed + ' passed');
  process.exit(fails.length ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
