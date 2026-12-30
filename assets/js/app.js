/* THE PRODUCT FIELD — shared site shell.
   Exposes window.FieldSite: DOM helpers, storage, reading progress, theme and
   the search-highlight behaviour used by both the chapter reader and resources. */
(function () {
  'use strict';

  /* ---- Chapter ids ----
     Book 3 used book-3-cNN; it now follows the same pattern as the other books (book-N-ch-NN). Old links still work (canonicalChapterId),
     and anything already saved in a reader's browser (progress, bookmarks, notes, audio positions, last read) is renamed once, before any
     module reads it. */
  var OLD_BOOK3_ID = /book-3-c(\d+)/g;
  function canonicalChapterId(id) { return typeof id === 'string' ? id.replace(/^book-3-c(\d+)$/, 'book-3-ch-$1') : id; }
  (function migrateStoredIds() {
    try {
      if (localStorage.getItem('field-ids-v2')) return;
      Object.keys(localStorage).forEach(function (key) {
        if (key.indexOf('field-') !== 0 || key === 'field-theme') return;
        var raw = localStorage.getItem(key); OLD_BOOK3_ID.lastIndex = 0;
        if (raw && OLD_BOOK3_ID.test(raw)) { OLD_BOOK3_ID.lastIndex = 0; localStorage.setItem(key, raw.replace(OLD_BOOK3_ID, 'book-3-ch-$1')); }
      });
      localStorage.setItem('field-ids-v2', '1');
    } catch (error) { /* storage unavailable: nothing to migrate */ }
  })();

  var root = document.documentElement;
  root.classList.add('js');

  // Smooth scrolling starts with the first tap or key. Switched on from the start, it also animates the browser restoring your
  // place after a reload, so the page showed the top and then glided down.
  ['pointerdown', 'keydown'].forEach(function (type) {
    window.addEventListener(type, function () { root.classList.add('smooth-scroll'); }, { capture: true, once: true });
  });

  /* ---- Constants ---- */
  var THEME = window.FIELD_THEME || { storageKey: 'field-theme', colors: { dark: '#060708', light: '#eeece3' } };
  var PROGRESS_KEY = 'field-progress';
  var READ_THRESHOLD = 0.95;          // scroll depth at which a chapter counts as read
  var THEME_SWAP_FRAMES = 2;          // frames to hold transitions off while tokens swap
  var SEARCH_WORD_LIMIT = 8;
  var SEARCH_FIELDS = '#chapter-search, #book-search, #resource-search, #global-search';
  var TYPING_TARGET = /^(INPUT|TEXTAREA|SELECT)$/;

  /* ---- DOM helpers ---- */
  function $(selector, context) { return (context || document).querySelector(selector); }
  function $$(selector, context) { return Array.prototype.slice.call((context || document).querySelectorAll(selector)); }

  var HTML_ESCAPES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (character) { return HTML_ESCAPES[character]; });
  }

  function debounce(fn, wait) {
    var timer = 0;
    return function () {
      var context = this, args = arguments;
      window.clearTimeout(timer);
      timer = window.setTimeout(function () { fn.apply(context, args); }, wait);
    };
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function scrollBehavior() { return prefersReducedMotion() ? 'auto' : 'smooth'; }

  /* ---- Storage (always guarded: private mode and blocked storage must not throw) ---- */
  var progressCache = null;

  function readJSON(key, fallback) {
    try {
      var parsed = JSON.parse(localStorage.getItem(key) || 'null');
      return parsed && typeof parsed === 'object' ? parsed : fallback;
    } catch (error) { return fallback; }
  }

  function writeJSON(key, value) {
    if (key === PROGRESS_KEY) progressCache = null;
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (error) { return false; }
  }

  window.addEventListener('storage', function (event) {
    if (event.key === null || event.key === PROGRESS_KEY) progressCache = null;
  });
  window.addEventListener('pageshow', function (event) { if (event.persisted) progressCache = null; });

  /* Reading progress is read on every scroll frame, so it is cached in memory and
     only written back when the value actually changes. Pass `null` to read. */
  function rememberProgress(id, done) {
    if (!progressCache) progressCache = readJSON(PROGRESS_KEY, {});
    if (done === null) return progressCache[id] || 0;
    if (progressCache[id] !== done) {
      progressCache[id] = done;
      writeJSON(PROGRESS_KEY, progressCache);
    }
    return done;
  }

  function isRead(id) { return rememberProgress(id, null) >= READ_THRESHOLD; }

  /* ---- Theme: choice is persisted only when the reader makes one ---- */
  var systemQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: light)') : null;

  function applyTheme(theme) {
    root.dataset.theme = theme;
    var themeColor = $('meta[name="theme-color"]');
    if (themeColor) themeColor.setAttribute('content', THEME.colors[theme]);
    var toDark = theme === 'light';
    $$('.theme-toggle').forEach(function (button) {
      button.setAttribute('aria-label', toDark ? 'Switch to dark mode' : 'Switch to light mode');
      var glyph = $('.toggle-glyph', button);
      if (glyph) glyph.textContent = toDark ? '◐' : '☼';
    });
  }

  /* Hold every transition off while the tokens swap, so the whole page changes in
     one frame instead of surfaces fading at different speeds. */
  function switchTheme(theme) {
    root.classList.add('theme-switching');
    applyTheme(theme);
    try { localStorage.setItem(THEME.storageKey, theme); } catch (error) { /* non-fatal */ }
    var frames = THEME_SWAP_FRAMES;
    (function release() {
      if (--frames > 0) window.requestAnimationFrame(release);
      else root.classList.remove('theme-switching');
    })();
  }

  applyTheme(root.dataset.theme === 'light' ? 'light' : 'dark');

  $$('.theme-toggle').forEach(function (button) {
    button.addEventListener('click', function () {
      var theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      switchTheme(theme);
      track('theme_change', { method: theme });
    });
  });

  // Until the reader chooses, follow the operating system live.
  if (systemQuery) {
    var followSystem = function (event) {
      var chosen = null;
      try { chosen = localStorage.getItem(THEME.storageKey); } catch (error) { /* treat as unset */ }
      if (!chosen) applyTheme(event.matches ? 'light' : 'dark');
    };
    if (systemQuery.addEventListener) systemQuery.addEventListener('change', followSystem);
    else if (systemQuery.addListener) systemQuery.addListener(followSystem);
  }

  /* ---- The header's tools (Admin, Search, Study desk, theme, text size) sit behind one chevron, collapsed by default ---- */
  $$('.topbar').forEach(function (bar) {
    var toggle = $('.nav-toggle', bar), tools = $('.nav-actions', bar);
    if (!toggle || !tools) return;
    function setOpen(open, returnFocus) {
      bar.classList.toggle('nav-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Hide Admin, Search, Study desk and display options' : 'Show Admin, Search, Study desk and display options');
      if (!open && returnFocus) toggle.focus();
    }
    toggle.addEventListener('click', function () { setOpen(!bar.classList.contains('nav-open')); });
    document.addEventListener('keydown', function (event) { if (event.key === 'Escape' && bar.classList.contains('nav-open')) setOpen(false, true); });
    document.addEventListener('pointerdown', function (event) { if (bar.classList.contains('nav-open') && !bar.contains(event.target)) setOpen(false); });
  });

  /* ---- "← Back": history back when the reader came from this site, otherwise the link's own destination ---- */
  document.addEventListener('click', function (event) {
    var link = event.target.closest ? event.target.closest('a[data-back]') : null;
    if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey) return;
    var sameSite = false;
    try { sameSite = document.referrer && new URL(document.referrer).origin === location.origin; } catch (error) { sameSite = false; }
    if (sameSite && window.history.length > 1) { event.preventDefault(); window.history.back(); }
  });

  /* ---- Admin opens as a layer over the current page, without leaving it. The admin page runs inside the layer with its own strict policy ---- */
  var adminFrame = null, adminOpener = null, adminTimer = 0, adminTitle = '';
  function cameFromHere() { return { page: (location.pathname.split('/').pop() || 'index.html') + location.search + location.hash, y: Math.round(window.scrollY) }; }
  function openAdmin(opener) {
    var from = cameFromHere();
    adminOpener = opener; adminTitle = document.title;
    if (window.FieldParticles) window.FieldParticles.pause();        // the page behind holds still
    adminFrame = document.createElement('iframe');
    adminFrame.className = 'admin-overlay'; adminFrame.title = 'Admin';
    adminFrame.src = 'admin.html#embed';
    Array.prototype.forEach.call(document.body.children, function (el) { if (!el.inert) { el.inert = true; el.setAttribute('data-admin-inert', ''); } });
    document.body.appendChild(adminFrame);
    document.documentElement.classList.add('has-admin');
    window.history.pushState({ fieldAdmin: true, from: from.page, y: from.y }, '', 'admin.html');       // the address bar says where you are
    document.title = 'Admin — The Product Field';
    adminTimer = window.setTimeout(function () { window.location.href = 'admin.html'; }, 8000);      // the layer did not start: go to the page instead
  }
  function closeAdmin() {
    window.clearTimeout(adminTimer);
    adminFrame.remove(); adminFrame = null;
    document.documentElement.classList.remove('has-admin', 'has-admin-full');
    document.title = adminTitle;
    if (window.FieldParticles) window.FieldParticles.resume();
    Array.prototype.forEach.call(document.querySelectorAll('[data-admin-inert]'), function (el) { el.inert = false; el.removeAttribute('data-admin-inert'); });
    if (adminOpener) adminOpener.focus({ preventScroll: true });
  }
  document.addEventListener('click', function (event) {
    var link = event.target.closest ? event.target.closest('a[href="admin.html"]') : null;
    if (!link || document.body.classList.contains('admin') || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey) return;
    // once a Google script (Analytics or YouTube) is running on this page it could reach into the layer (and the token box), so load the separate page instead
    if (window.gtag || window.YT || document.querySelector('script[src*="youtube.com"]')) {
      var from = cameFromHere();
      window.name = 'field-from:' + encodeURIComponent(from.page) + '|' + from.y;        // handed to the admin page without showing in its address
      return;
    }
    event.preventDefault();
    if (!adminFrame) openAdmin(link);
  });
  window.addEventListener('message', function (event) {
    if (!adminFrame || event.origin !== location.origin || event.source !== adminFrame.contentWindow || !event.data) return;
    if (event.data.fieldAdmin === 'ready') {
      window.clearTimeout(adminTimer);
      // scrolling is locked only once the admin screens cover the page: locking it under the pop-up would shift the page sideways
      document.documentElement.classList.toggle('has-admin-full', !event.data.veil);
      var first = !adminFrame.classList.contains('is-ready'); adminFrame.classList.add('is-ready'); if (!first) return;
      adminFrame.focus();
      var box = adminFrame.contentDocument.querySelector('#signin #repo');       // put the cursor in the first empty box of the pop-up
      if (box && !window.matchMedia('(pointer: coarse)').matches) (box.value ? adminFrame.contentDocument.getElementById('token') : box).focus();
    }
    if (event.data.fieldAdmin === 'close') window.history.back();
  });
  // the theme switch used inside the layer applies to the page behind as well
  window.addEventListener('storage', function (event) {
    if (adminFrame && event.key === 'field-theme' && (event.newValue === 'light' || event.newValue === 'dark')) applyTheme(event.newValue);
  });
  window.addEventListener('popstate', function () {
    if (!adminFrame) return;
    var dirty = adminFrame.contentWindow.FieldAdminDirty;
    if (dirty && dirty() && !window.confirm('Close Admin? Files you added and have not published will be lost.')) { window.history.pushState({ fieldAdmin: true }, '', 'admin.html'); return; }
    closeAdmin();
  });

  /* ---- "/" focuses whichever search field the page has ---- */
  document.addEventListener('keydown', function (event) {
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
    var active = document.activeElement;
    if (active && (TYPING_TARGET.test(active.tagName) || active.isContentEditable)) return;
    var search = $(SEARCH_FIELDS);
    if (search) { event.preventDefault(); search.focus(); }
  });

  /* ---- Search terms and in-page highlighting ---- */
  function tokenize(text) {
    return (String(text).toLowerCase().match(/[a-z0-9]+/g) || []).filter(function (token) { return token.length > 1; });
  }

  function wrapMatches(node, words) {
    var text = node.nodeValue, lower = text.toLowerCase(), ranges = [];
    words.forEach(function (word) {
      var at = 0;
      while ((at = lower.indexOf(word, at)) !== -1) { ranges.push([at, at + word.length]); at += word.length; }
    });
    if (!ranges.length) return null;
    ranges.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; });
    var merged = [];
    ranges.forEach(function (range) {
      var last = merged[merged.length - 1];
      if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
      else merged.push(range);
    });
    var fragment = document.createDocumentFragment(), cursor = 0, first = null;
    merged.forEach(function (range) {
      if (range[0] > cursor) fragment.appendChild(document.createTextNode(text.slice(cursor, range[0])));
      var mark = document.createElement('mark');
      mark.className = 'search-hit';
      mark.textContent = text.slice(range[0], range[1]);
      fragment.appendChild(mark);
      if (!first) first = mark;
      cursor = range[1];
    });
    if (cursor < text.length) fragment.appendChild(document.createTextNode(text.slice(cursor)));
    node.parentNode.replaceChild(fragment, node);
    return first;
  }

  /* When a page is opened from full-text search (?find=…), show a dismissible
     banner above `container` and highlight every term inside it.
     Returns the first highlighted <mark>, or null. */
  function applySearchContext(container, skipSelector) {
    var term = (new URLSearchParams(location.search).get('find') || '').trim();
    if (!term || !container) return null;

    var banner = document.getElementById('search-context');
    if (!banner) {
      banner = document.createElement('aside');
      banner.id = 'search-context';
      banner.className = 'search-context';
      banner.setAttribute('role', 'status');
      container.parentNode.insertBefore(banner, container);
    }
    banner.innerHTML = '<span>OPENED FROM SEARCH</span><strong></strong><button type="button" aria-label="Clear search highlighting">Clear highlight</button>';
    banner.querySelector('strong').textContent = term;
    banner.querySelector('button').addEventListener('click', function () {
      $$('mark.search-hit', container).forEach(function (mark) {
        var parent = mark.parentNode;
        parent.replaceChild(document.createTextNode(mark.textContent), mark);
        parent.normalize();
      });
      banner.remove();
    });

    var words = tokenize(term).slice(0, SEARCH_WORD_LIMIT);
    if (!words.length) return null;

    var skip = 'script,style,code,pre,mark' + (skipSelector ? ',' + skipSelector : '');
    var walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        if (!node.nodeValue || !node.nodeValue.trim() || node.parentElement.closest(skip)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    var textNodes = [], first = null;
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    textNodes.forEach(function (node) {
      var mark = wrapMatches(node, words);
      if (mark && !first) first = mark;
    });
    return first;
  }

  /* ---- Topic look: three accent colours and three glow positions, reused in turn by topic id ---- */
  var ACCENTS = ['mint', 'blue', 'amber'];
  function slotOf(book) {                                   // 0..2: which accent / particle hub this topic uses
    var n = Math.floor(Number(book && book.id)) || 1;
    return ((n - 1) % ACCENTS.length + ACCENTS.length) % ACCENTS.length;
  }
  function accentOf(book) {
    return book && ACCENTS.indexOf(book.accent) >= 0 ? book.accent : ACCENTS[slotOf(book)];
  }

  /* ---- Counts: every number on the site is derived from books.json, never typed ---- */
  var ONES = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen',
    'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
  var TENS = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
  function numberWord(n) {                                  // 0–99 in words; larger numbers stay digits
    n = Math.floor(Number(n));
    if (!(n >= 0 && n < 100)) return String(n);
    if (n < 20) return ONES[n];
    return TENS[Math.floor(n / 10)] + (n % 10 ? '-' + ONES[n % 10] : '');
  }
  function capital(text) { return text.charAt(0).toUpperCase() + text.slice(1); }
  function regularChapters(book) {
    return (book.chapters || []).filter(function (chapter) { return chapter.kind !== 'full-book'; });
  }
  function shownBooks(books) {                              // a topic with no sections yet is not shown anywhere
    return books.filter(function (book) { return regularChapters(book).length > 0; });
  }
  function libraryStats(books) {
    var shown = shownBooks(books);
    return {
      books: shown.length,
      chapters: shown.reduce(function (sum, book) { return sum + regularChapters(book).length; }, 0)
    };
  }
  function plural(count, word) { return count + ' ' + word + (count === 1 ? '' : 's'); }
  function footerCounts(stats) {                            // "Three books · 85 chapters"
    return capital(numberWord(stats.books)) + (stats.books === 1 ? ' book' : ' books') + ' · ' + plural(stats.chapters, 'chapter');
  }
  function fillSiteCounts() {                               // every page's footer has <span data-site-counts>
    var targets = $$('[data-site-counts]');
    if (!targets.length) return;
    window.FieldSite.loadBooks().then(function (books) {
      var text = footerCounts(libraryStats(books));
      targets.forEach(function (node) { node.textContent = text; });
    }).catch(function () { /* the footer simply stays empty */ });
  }

  /* ---- Library data ---- */
  /* A Google Analytics event. It does nothing unless analytics.js has loaded Analytics (the live site, and not opted out). */
  function track(name, params) { if (window.gtag) window.gtag('event', name, params || {}); }
  function trackError(description) { if (window.FieldErrors) window.FieldErrors.note(description); }   // a failure the page caught itself

  /* What was typed into a search box, once it has settled. Anything with an "@" is left out, so an email address is never sent.
     A result count of 0 shows what readers look for and the library lacks. count() gives the number of results then showing. The
     returned function sends a term still waiting, for when a result is opened before the pause ran out. */
  var SEARCH_REPORT_DELAY_MS = 1500;
  function trackSearch(input, count) {
    var timer = 0, reported = '';
    function report() {
      window.clearTimeout(timer);
      timer = 0;
      var term = input.value.trim().toLowerCase().slice(0, 100);
      if (term === reported || term.indexOf('@') >= 0 || !tokenize(term).length) return;
      reported = term;
      track('search', { search_term: term, result_count: count() });
    }
    function flush() { if (timer) report(); }
    input.addEventListener('input', function () { window.clearTimeout(timer); timer = window.setTimeout(report, SEARCH_REPORT_DELAY_MS); });
    window.addEventListener('pagehide', flush);                    // leaving before the pause ran out
    return flush;
  }

  window.FieldSite = {
    track: track,
    trackError: trackError,
    trackSearch: trackSearch,
    $: $,
    $$: $$,
    esc: esc,
    ACCENTS: ACCENTS,
    slotOf: slotOf,
    accentOf: accentOf,
    numberWord: numberWord,
    capital: capital,
    regularChapters: regularChapters,
    shownBooks: shownBooks,
    libraryStats: libraryStats,
    footerCounts: footerCounts,
    plural: plural,
    debounce: debounce,
    tokenize: tokenize,
    prefersReducedMotion: prefersReducedMotion,
    scrollBehavior: scrollBehavior,
    readJSON: readJSON,
    writeJSON: writeJSON,
    rememberProgress: rememberProgress,
    isRead: isRead,
    canonicalChapterId: canonicalChapterId,
    READ_THRESHOLD: READ_THRESHOLD,
    applySearchContext: applySearchContext,

    // The bundled catalogue works on GitHub Pages and from file://; books.json is the fallback.
    loadBooks: function () {
      if (Array.isArray(window.FIELD_BOOKS)) return Promise.resolve(window.FIELD_BOOKS);
      return fetch('books.json').then(function (response) {
        if (!response.ok) throw new Error('Could not load books.json');
        return response.json();
      });
    },

    // audio-links.js is the editable, browser-local source of truth.
    loadAudio: function () { return Promise.resolve(window.FIELD_AUDIO_LINKS || {}); },

    allChapters: function (books) {
      return books.reduce(function (all, book) {
        return all.concat(book.chapters.map(function (chapter) {
          chapter.bookId = book.id;
          chapter.bookTitle = book.title;
          chapter.bookSlug = book.slug;
          return chapter;
        }));
      }, []);
    },

    thumbId: function (url) {
      try {
        var parsed = new URL(url);
        var host = parsed.hostname.toLowerCase();
        if (host === 'youtu.be' || host.endsWith('.youtu.be')) return parsed.pathname.split('/').filter(Boolean)[0] || '';
        if (host === 'youtube.com' || host.endsWith('.youtube.com')) {
          var video = parsed.searchParams.get('v');
          if (video) return video;
          var match = parsed.pathname.match(/\/(?:shorts|embed|live)\/([^/?]+)/);
          return match ? match[1] : '';
        }
        return '';
      } catch (error) { return ''; }
    }
  };
  fillSiteCounts();
})();

/* Back-to-top: the #top anchor sits on the sticky header on most pages, and a sticky element is already "in view", so the
   native jump does nothing (and on the reader a #hash is read as a chapter id). Scroll explicitly instead. */
(function () {
  'use strict';
  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a.back-top');
    if (!link || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, left: 0, behavior: reduce ? 'auto' : 'smooth' });
  });
})();

/* Jumping to a section (the reader's outline, the glossary's letters, any "#…" link) replaces the history entry instead of adding
   one, so Back, ours or the browser's, leaves the page rather than stepping back through the sections visited. */
(function () {
  'use strict';
  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a[href^="#"]');
    if (!link || link.target === '_blank' || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.location.replace(link.getAttribute('href'));
    var name = (link.textContent || '').trim().slice(0, 100);
    if (name) window.FieldSite.track('section_jump', { section_name: name });
  });
})();
