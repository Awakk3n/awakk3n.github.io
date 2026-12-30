/* Accessibility check (axe-core, WCAG 2.2 AA + best practice) of every screen of the admin page: sign-in, signed in, an upload with its
   sections table, the delete-topic panel, the chapter preview window, the publishing and result screens, and the undo panel.
   Dark and light, desktop and phone. Uses practice mode (a pretend GitHub), so nothing real is touched.
   Run:  node admin-axe.js http://localhost:8080      (exits 1 on any violation) */
const fs = require('fs');
const { launch, context } = require('./lib');
const axeSrc = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8');
const base = process.argv[2] || 'http://localhost:8080';
const NOTES = ['# Notes', '', '## Alpha', '', 'Alpha text with a [link](https://example.com) and `code`.', '', '- a list', '- of items', '', '| A | B |', '|---|---|', '| 1 | 2 |', '', '## Beta', '', 'Beta text.', ''].join('\n');

(async () => {
  const browser = await launch(), found = [], screens = [];
  for (const theme of ['dark', 'light']) for (const [w, h, mobile] of [[1280, 900, false], [390, 844, true]]) {
    const ctx = await context(browser, { width: w, height: h, theme, mobile }), page = await ctx.newPage();
    const tag = theme + '@' + w;
    const run = async label => {
      await page.waitForTimeout(250);
      await page.evaluate(axeSrc);                                   // evaluated through the browser's debugging channel: the page's own policy still applies to the page
      const res = await page.evaluate(() => axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] } }).then(r => r.violations.map(v => ({ id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length, sample: v.nodes[0].html.slice(0, 160), target: v.nodes[0].target.join(' ') }))));
      screens.push(tag + ' ' + label); res.forEach(v => found.push(Object.assign({ screen: tag + ' ' + label }, v)));
    };
    await page.goto(base + '/admin.html?poll=80', { waitUntil: 'load' }); await run('sign-in');
    await page.fill('#repo', 'not a repo'); await page.fill('#token', 'x'); await page.click('#signin-go'); await page.waitForSelector('#login-error:not([hidden])'); await run('sign-in with a message');
    await page.click('#practice'); await page.waitForSelector('#topic', { timeout: 20000 });
    const managed = await page.locator('#topic option:not([value=new])').filter({ hasNotText: 'original book' }).first().getAttribute('value');
    if (managed && managed !== 'new') await page.selectOption('#topic', managed);
    await run('signed in, topic with sections');
    await page.selectOption('#topic', 'new'); await run('new topic'); if (managed && managed !== 'new') await page.selectOption('#topic', managed);
    await page.setInputFiles('#file-input', { name: 'notes.md', mimeType: 'text/markdown', buffer: Buffer.from(NOTES) });
    await page.waitForSelector('[data-upload="notes.md"]'); await run('an upload with its sections table');
    await page.check('#ok-public'); await run('ready to publish');
    await page.click('#delete-topic'); await page.waitForSelector('#delete-panel'); await run('delete-topic panel');
    await page.click('#delete-cancel');
    const open = page.locator('button:has-text("Preview")').first();
    if (await open.count()) { await open.click(); await page.waitForSelector('#preview[open]'); await run('chapter preview'); await page.keyboard.press('Escape'); }
    await page.click('#publish'); await page.waitForSelector('#steps'); await run('publishing');
    await page.waitForSelector('#again', { timeout: 20000 }); await run('published');
    await page.click('#again'); await page.waitForSelector('#undo-check'); await page.click('#undo-check'); await page.waitForSelector('#undo-plan'); await run('undo panel');
    await ctx.close();
  }
  await browser.close();
  const sum = {}; found.forEach(v => { sum[v.id] = sum[v.id] || { v, screens: new Set() }; sum[v.id].screens.add(v.screen); });
  console.log('screens checked: ' + screens.length + ' (' + [...new Set(screens.map(s => s.replace(/^\S+ /, '')))].join('; ') + ')');
  Object.values(sum).forEach(o => console.log('[' + o.v.impact + '] ' + o.v.id + ' — ' + o.v.help + '\n    on: ' + [...o.screens].slice(0, 4).join(', ') + (o.screens.size > 4 ? ' …' : '') + '\n    e.g. ' + o.v.target + '  ' + o.v.sample));
  console.log(found.length ? '\n' + Object.keys(sum).length + ' distinct violation(s)' : '\nno violations');
  process.exit(found.length ? 1 : 0);
})();
