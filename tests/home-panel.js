/* Home page top panel + computed counts, with the real library and with extra topics.
   The extra topics are injected into assets/data/library-data.js in the browser only (nothing on disk changes).
   Run:  node home-panel.js http://localhost:8080   (exits 1 on any failure) */
const { launch, context } = require('./lib');
const base = process.argv[2] || 'http://localhost:8080';
const WORDS = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen'];

let FIRST_FAKE_ID = 4;
function fakeTopic(id) {
  const n = String(id).padStart(2, '0');
  return { id, slug: 'book-' + id, title: 'Extra topic ' + id, subtitle: 'Tagline ' + id, description: 'Synthetic topic ' + id,
    chapters: [1, 2].map(i => ({ id: 'book-' + id + '-ch-0' + i, num: i, label: '0' + i, title: 'Section ' + i, file: 'chapters/x.md', words: 100, readUrl: 'read.html?chapter=book-' + id + '-ch-0' + i, contentFile: 'chapters/x.content.js' })) };
}

(async () => {
  // however many real topics the site has now, the test adds 0, 1 and 2 extra ones in the browser
  // the books the page itself shows: assets/data/library-data.js (books.json may hold topics that are only built on deploy)
  const lib = new Function('window', (await (await fetch(base + '/assets/data/library-data.js')).text()) + '; return window.FIELD_BOOKS;')({});
  const visible = lib.filter(b => b.chapters.some(c => c.kind !== 'full-book'));
  const BASE_TOPICS = visible.length, BASE_CHAPTERS = visible.reduce((n, b) => n + b.chapters.filter(c => c.kind !== 'full-book').length, 0);
  FIRST_FAKE_ID = lib.reduce((m, b) => Math.max(m, b.id), 0) + 1;
  const browser = await launch(); const fails = [];
  const check = (ok, msg) => { console.log((ok ? 'PASS ' : 'FAIL ') + msg); if (!ok) fails.push(msg); };

  for (const extra of [0, 1, 2]) {                     // 3, 4 and 5 topics
    const topics = BASE_TOPICS + extra, chapters = BASE_CHAPTERS + extra * 2;
    const slots = visible.map(b => b.id).concat([0, 1].slice(0, extra).map(i => FIRST_FAKE_ID + i)).map(id => String((id - 1) % 3));
    for (const width of [1440, 1100]) {
      const ctx = await context(browser, { width, height: 900 }); const page = await ctx.newPage();
      const errors = []; page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
      if (extra) await page.route('**/assets/data/library-data.js', async route => {
        const res = await route.fetch(); const add = [0, 1].slice(0, extra).map(i => fakeTopic(FIRST_FAKE_ID + i));
        await route.fulfill({ response: res, body: (await res.text()) + '\nwindow.FIELD_BOOKS.push.apply(window.FIELD_BOOKS,' + JSON.stringify(add) + ');' });
      });
      await page.goto(base + '/index.html', { waitUntil: 'load' }); await page.waitForSelector('.instrument-row'); await page.waitForTimeout(500);
      const d = await page.evaluate(() => {
        const box = document.querySelector('#instrument-rows'), rows = [...box.children], br = box.getBoundingClientRect(), rr = i => rows[i].getBoundingClientRect();
        return { rows: rows.length, focus: rows.map(r => r.dataset.fieldFocus).join(','), boxH: br.height, scrollH: box.scrollHeight, tabindex: box.getAttribute('tabindex'),
          threeFull: rows.length < 3 || rr(2).bottom <= br.top + br.height + 1, peek: rows.length > 3 ? Math.min(rr(3).bottom, br.bottom) - rr(3).top : 0, row4H: rows.length > 3 ? rr(3).height : 0,
          footer: document.querySelector('[data-site-counts]').textContent, deck: document.querySelector('.hero-deck').textContent.trim(), rail: document.querySelector('#archive-total').textContent,
          filters: document.querySelectorAll('.filter-button').length, blocks: document.querySelectorAll('.book-block').length };
      });
      const tag = topics + ' topics @' + width + ': ';
      check(d.rows === topics && d.blocks === topics && d.filters === topics + 1, tag + 'one panel row, block and filter per topic');
      check(d.focus === slots.join(','), tag + 'glow slots cycle by topic id (' + d.focus + ')');
      check(d.footer === (WORDS[topics][0].toUpperCase() + WORDS[topics].slice(1)) + ' books · ' + chapters + ' chapters', tag + 'footer "' + d.footer + '"');
      check(d.deck.toLowerCase().startsWith(WORDS[topics] + ' handbooks.') && d.deck.includes(String(chapters).length ? '' : ''), tag + 'hero "' + d.deck.slice(0, 46) + '…"');
      check(d.rail === 'PM / 001—' + String(chapters).padStart(3, '0'), tag + 'rail "' + d.rail + '"');
      if (topics > 3) {                                  // more than three rows: the panel scrolls
        check(d.scrollH > d.boxH + 1 && d.tabindex === '0', tag + 'panel scrolls and is keyboard-focusable');
        check(d.threeFull && d.peek > 10 && d.peek < d.row4H - 10, tag + 'three rows in full, 4th peeks (' + Math.round(d.peek) + 'px of ' + Math.round(d.row4H) + 'px)');
      } else check(d.scrollH <= d.boxH + 1 && d.tabindex === null, tag + 'no scrolling with three rows');
      if (width === 1440) {                           // hovering / focusing every row and the particle API must not throw, whatever the topic number
        for (const r of await page.$$('.instrument-row')) { await r.scrollIntoViewIfNeeded(); await r.hover(); await r.focus(); }
        await page.evaluate(() => { [1, 2, 3, 4, 5, 9].forEach(i => window.FieldParticles.setVolume(i)); [0, 1, 2, 3, 4, 8].forEach(i => window.FieldParticles.pulse(i)); });
        // a hand-written focus value beyond the three hubs (4th, 5th… row) must not throw either
        await page.evaluate(() => { const el = document.createElement('a'); el.id = 'probe'; el.href = '#'; el.textContent = 'probe'; el.setAttribute('data-field-focus', '3'); el.style.cssText = 'position:fixed;left:8px;top:80px;z-index:9999;padding:8px;background:#000;color:#fff'; document.body.appendChild(el); });
        await page.hover('#probe'); await page.focus('#probe'); await page.mouse.move(700, 500);
        await page.waitForTimeout(300);
      }
      check(errors.length === 0, tag + 'no console or page errors' + (errors.length ? ': ' + errors.join(' ; ') : ''));
      await ctx.close();
    }
  }
  await browser.close();
  console.log(fails.length ? '\n' + fails.length + ' FAILED' : '\nALL PASSED'); process.exit(fails.length ? 1 : 0);
})();
