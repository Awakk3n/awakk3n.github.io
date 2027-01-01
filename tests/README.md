# Regression checks

Not part of the deployed site. They drive a real Chromium (Playwright) against a local copy of the site.

```bash
cd tests && npm install && npx playwright install chromium
npm run serve &            # static server that mimics GitHub Pages (brotli/gzip, max-age=600, no custom headers)
npm run test:functional    # field, audio (YouTube stubbed), reader, search, text size, bonds never stretch, theme, outline
npm run test:behaviour     # header menu, Back button, chapter ids + migration, new-tab links, chapter start, reference-page notes, chapter actions
npm run test:narrow        # 8 widths × both themes × 10 pages, header collapsed and expanded: no overflow, panel fits the screen
npm run test:links         # no browser: every internal link, chapter id, glossary anchor and catalogue entry resolves
npm run test:import       # import logic (splitting, ids, matching, audio, warnings); no browser, no dependencies
npm run test:import-e2e   # applies real imports to a copy of the site, runs the real build and the link check; needs Python + markdown-it-py (PYTHON=… to choose)
npm run test:admin-static # admin page promises, no browser: policy in a <meta> tag, no storage, no forcing, no HTML injection, not linked from the site (also runs in the deploy workflow)
npm run test:admin        # the admin page in a browser against a pretend GitHub (tests/fake-github.js): sign-in, new topic, keeping decisions, replaces picker, removals, stale branch, failed build, practice mode
npm run test:admin-look  # the admin page against the Study desk page, dark and light, desktop and phone: header, menu, theme switch, Back link, dropdowns, buttons and footer compute the same; the strict security policy is unchanged
npm run test:layout      # layout: the footer sits at the bottom of short pages (404, Search, Privacy; also at 1920x1080); the admin page is one centred column of about 960px; tick boxes and Choose files do not look switched off; the NEW badge and title fields on a phone; preview Show more never overlaps text
npm run test:admin-axe   # accessibility (axe, WCAG 2.2 AA) of every admin screen: sign-in, signed in, upload, delete panel, preview window, publishing, result, undo
npm run test:audiobooks  # the Audiobooks view against both pretend GitHubs (fake-automation.js): finding the automation with the one sign-in, where the key goes, what it may start, list and tiles, fifteen books, eight screen sizes, smoothness, accessibility
npm run test:preview     # the approximate chapter preview against the real builder (needs Python + markdown-it-py): every chapter in the repository, including the real "Google APM Prep" one, plus lists, tables, code, quotes and hostile text
npm run test:admin-home   # on a copy of the site, with the real build: an edited topic title and tagline show on the home page, a deleted topic leaves it, the next topic gets a new number (needs Python + markdown-it-py)
npm run test:home          # home page top panel and every computed count: the real topics, plus 4 and 5 topics injected in the browser only
npm run test:responsive    # 11 pages × 8 widths × light+dark: overflow, clipping, tiny targets, tiny text, <h1> count
npm run test:a11y          # axe-core, WCAG 2.2 AA + best practices
npm run test:audio-size    # YouTube player must be ≥ 200×200 and unobscured at 8 widths
npm run bench              # particle frame pacing under CPU throttling (set CORES=8 to start at full quality)
npm run lighthouse         # set CHROME_PATH if Chrome is not found
```

Split levels in the admin page: **Don't split** (the default for a new file: one chapter, titled by the first # heading or the file name, every other heading kept inside as a sub-heading), **# headings**, **## headings**. A file already in the topic keeps the level used last time.

The admin page also edits a topic's title, tagline and description, deletes a topic or a single section, removes a YouTube link, and can undo the latest admin publish (a new commit on top; topic and section numbers are never handed out again: deleted topic numbers are listed in `retired-topics.json`).

The admin page also renames and reorders published sections (both are kept when the file is uploaded again; "Use the file's order" follows the file instead), shows an **approximate** preview of any chapter in the reading style (`assets/js/preview.js`, our own small renderer: it makes elements and text only, links are inert, images are never loaded), and keeps a deleted file-last-section deleted when the file is uploaded again (tick Include to bring it back).

Trying the admin page yourself: run `npm run serve` and open http://localhost:8080/admin.html, then press **Start practice mode**. It uses `fake-github.js`, a pretend GitHub inside the page (and `fake-automation.js` for the Audiobooks view): no token, no network, your repository is never touched (reload to reset; the banner lets you rehearse a failing build, or someone else pushing first). Practice mode appears only on localhost and `tests/` is left out of the deployed site.

Known limits: Chromium only; no real iOS/Android; YouTube is stubbed (the tests check *our* logic, not YouTube's);
timing numbers are noisy on a single-core or software-rendered machine (compare A/B runs, don't trust one run).
