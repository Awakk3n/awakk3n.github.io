/* THE PRODUCT FIELD — admin page.
   Upload Markdown files into a topic, preview what will change, publish it as ONE commit, watch the build.

   Safety rules this file keeps (tests/admin-static.js and tests/admin.js check them):
   - The token lives in one variable in memory. It is never written to storage, the URL, the page, a log or a commit. Log out (or closing the tab) forgets it.
   - The token is sent only to api.github.com (and the page's Content-Security-Policy would block any other address).
   - Uploaded text is untrusted: it is only ever shown with textContent, never as HTML.
   - Publishing never forces. If the branch moved, or GitHub refuses, it stops and says so.
   - Repository files are read from the commit being built on (git API), not from the live website.
   All the import rules (splitting, matching, ids, checks) live in assets/js/import-core.js. */
(function () {
  'use strict';
  var I = window.FieldImport;
  var app = document.getElementById('app'), live = document.getElementById('live');
  var LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  var EMBED = window.parent !== window && /^#embed$/.test(location.hash);   // opened as a layer over another page
  function tell(message, veil) { window.parent.postMessage({ fieldAdmin: message, veil: !!veil }, location.origin); }
  function veiled() { return document.documentElement.classList.contains('admin-veil'); }
  // under the pop-up the page behind must not scroll (the pop-up itself still can)
  ['wheel', 'touchmove'].forEach(function (type) {
    window.addEventListener(type, function (e) { if (EMBED && veiled() && !(e.target.closest && e.target.closest('dialog') && e.target.closest('dialog').scrollHeight > e.target.closest('dialog').clientHeight)) e.preventDefault(); }, { passive: false });
  });
  var POLL_MS = LOCAL && Number(new URLSearchParams(location.search).get('poll')) > 0 ? Number(new URLSearchParams(location.search).get('poll')) : 5000;
  var API = 'https://api.github.com';

  var token = null;          // in memory only
  var fake = null;           // the pretend GitHub, in practice mode
  var S = freshState();
  var R = {};                // the regions of the main view

  function freshState() {
    return { stage: 'login', mode: 'real', repo: '', branch: '', repoUrl: '', snap: null, error: '', topicSel: '', newTopic: { title: '', tagline: '', description: '' },
      uploads: [], nextUpload: 1, removeFiles: {}, audioEdits: {}, okPublic: false, okRemove: false, removeSig: '', plan: null, pub: null, notice: '',
      detailsEdit: null, deleteSections: {}, removeAudio: {}, deleting: false, delPlan: null, undo: null, renames: {}, order: null };
  }

  /* ------------------------------------------------------------------ small helpers */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k]; if (v == null || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k.slice(0, 2) === 'on') el.addEventListener(k.slice(2), v);
      else if (k in el && k !== 'list') { try { el[k] = v; } catch (e) { el.setAttribute(k, v); } }
      else el.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) add(el, arguments[i]);
    return el;
  }
  function add(el, kid) {
    if (kid == null || kid === false) return;
    if (Array.isArray(kid)) kid.forEach(function (k) { add(el, k); });
    else el.appendChild(typeof kid === 'string' || typeof kid === 'number' ? document.createTextNode(String(kid)) : kid);
  }
  function say(msg) { live.textContent = ''; setTimeout(function () { live.textContent = msg; }, 20); }
  function n(num, one, many) { return num + ' ' + (num === 1 ? one : many || one + 's'); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function short(sha) { return String(sha || '').slice(0, 7); }
  function ghLink(url, label) {
    return (!fake && /^https:\/\/github\.com\//.test(url || '')) ? h('a', { href: url, target: '_blank', rel: 'noopener noreferrer', text: label }) : h('span', { text: label });
  }
  function pool(items, size, fn) {
    var i = 0, workers = [];
    function next() { if (i >= items.length) return Promise.resolve(); var item = items[i++]; return fn(item).then(next); }
    for (var w = 0; w < Math.min(size, items.length); w++) workers.push(next());
    return Promise.all(workers);
  }
  function loadScript(src) {
    return new Promise(function (res, rej) { var s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = function () { rej(new Error('Could not load ' + src)); }; document.head.appendChild(s); });
  }

  /* ------------------------------------------------------------------ talking to GitHub */
  function ApiError(status, message) { this.status = status; this.message = message; }
  ApiError.prototype = Object.create(Error.prototype);

  function api(method, path, body, raw) {
    var url = API + path, headers = { accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json', 'x-github-api-version': '2022-11-28' };
    if (token) headers.authorization = 'Bearer ' + token;
    var payload = body ? JSON.stringify(body) : undefined;
    if (payload) headers['content-type'] = 'application/json';
    var request;
    if (fake) {
      request = sleep(30).then(function () { var r = fake.handle(method, url, headers, payload || null); return { status: r.status, text: r.body }; });
    } else {
      request = fetch(url, { method: method, headers: headers, body: payload, credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer' })
        .then(function (res) { return res.text().then(function (t) { return { status: res.status, text: t }; }); },
          function () { throw new ApiError(0, 'Could not reach GitHub. Check your connection.'); });
    }
    return request.then(function (r) {
      if (r.status < 200 || r.status >= 300) {
        var msg = ''; try { msg = JSON.parse(r.text).message; } catch (e) { /* not JSON */ }
        throw new ApiError(r.status, msg || ('GitHub answered ' + r.status));
      }
      return raw ? r.text : (r.text ? JSON.parse(r.text) : null);
    });
  }

  function explain(e) {
    if (!(e instanceof ApiError)) return String(e && e.message || e);
    var m = e.message;
    if (e.status === 0) return m;
    if (e.status === 401) return 'GitHub did not accept the token (it may be mistyped, expired or revoked). GitHub said: ' + m;
    if (e.status === 403) return 'GitHub refused this: the token is not allowed to do it. It needs "Contents: read and write" and "Actions: read" on this repository. GitHub said: ' + m;
    if (e.status === 404) return 'GitHub says "Not Found": the repository name may be wrong, or the token cannot see that repository. GitHub said: ' + m;
    if (e.status === 409) return 'GitHub refused to change the branch: ' + m + '. The branch may be protected (it only accepts pull requests). Nothing was published.';
    if (e.status === 422 && /fast forward/i.test(m)) return 'The branch changed while you were working (a fast-forward was not possible), so GitHub refused. Nothing was published. Reload from GitHub and check again.';
    return 'GitHub said (' + e.status + '): ' + m;
  }

  /* ------------------------------------------------------------------ reading the repository at one commit */
  function refPath() { return '/repos/' + S.repo + '/git/ref/heads/' + S.branch.split('/').map(encodeURIComponent).join('/'); }

  function loadSnapshot() {
    var base = '/repos/' + S.repo + '/git', snap = { commit: '', tree: '', paths: [], files: {}, books: [], headMessage: '', parents: [] }, shaOf = {};
    return api('GET', refPath()).then(function (ref) {
      snap.commit = ref.object.sha;
      return api('GET', base + '/commits/' + snap.commit);
    }).then(function (commit) {
      snap.tree = commit.tree.sha; snap.headMessage = commit.message || ''; snap.parents = (commit.parents || []).map(function (p) { return p.sha; });
      return api('GET', base + '/trees/' + snap.tree + '?recursive=1');
    }).then(function (tree) {
      if (tree.truncated) throw new Error('The repository is too large to list in one request, so the admin page cannot safely work with it.');
      tree.tree.forEach(function (e) { if (e.type === 'blob') { snap.paths.push(e.path); shaOf[e.path] = e.sha; } });
      if (!shaOf['books.json']) throw new Error('This repository has no books.json. Is it the right repository?');
      function get(p) { if (shaOf[p] == null) return Promise.resolve(); return api('GET', base + '/blobs/' + shaOf[p], null, true).then(function (t) { snap.files[p] = t; }); }
      return Promise.all(['books.json', 'assets/data/audio-links.js', 'resources/04_glossary.md', 'assets/data/resource-data.js', I.RETIRED_PATH].map(get)).then(function () {
        snap.books = JSON.parse(snap.files['books.json']);
        var sections = [];
        snap.books.forEach(function (b) { if (b.managed) b.chapters.forEach(function (c) { if (c.kind !== 'full-book') sections.push(c.file); }); });
        return pool(sections, 6, get);
      });
    }).then(function () { return snap; });
  }

  /* ------------------------------------------------------------------ signing in */
  function enter() {
    S.error = ''; if (!document.getElementById('signin-form')) { S.stage = 'loading'; render(); } say('Reading the repository…');
    return api('GET', '/repos/' + S.repo).then(function (info) {
      if (!info.permissions || !info.permissions.push) throw new Error('This token can read ' + S.repo + ' but cannot write to it. It needs "Contents: read and write".');
      S.branch = info.default_branch; S.repoUrl = info.html_url || '';
      return api('GET', '/repos/' + S.repo + '/actions/runs?per_page=1').catch(function (e) {
        if (e instanceof ApiError && (e.status === 403 || e.status === 404)) throw new Error('This token cannot read GitHub Actions, so the page could not show whether the build passed. Give the token "Actions: read" for this repository.');
        throw e;
      });
    }).then(loadSnapshot).then(function (snap) {
      S.snap = snap; S.stage = 'main'; S.busy = false;
      var managed = snap.books.filter(function (b) { return b.managed; });
      S.topicSel = managed.length ? String(managed[0].id) : 'new';
      render(); say('Signed in. ' + S.repo + ', branch ' + S.branch + '.');
    }).catch(function (e) {
      token = null; fake = null; var msg = explain(e); S = freshState(); S.error = msg; render();
    });
  }

  function signIn(repoText, tokenText) {
    var repo = String(repoText || '').trim().replace(/^https?:\/\/github\.com\//, '').replace(/\.git$/, '').replace(/\/$/, '');
    var t = String(tokenText || '').trim();
    lastRepo = repo;
    if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo)) return 'Write the repository as owner/name, for example Awakk3n/awakk3n.github.io.';
    if (!t || /\s/.test(t)) return 'Paste the token (one line, no spaces).';
    token = t; fake = null; S.mode = 'real'; S.repo = repo; S.busy = true;
    enter();
    return '';
  }

  function startPractice() {
    S.error = ''; S.stage = 'loading'; render(); say('Starting practice mode…');
    loadScript('tests/fake-github.js').then(function () { return loadScript('tests/fake-automation.js'); }).then(function () {
      function text(p) { return fetch(p, { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('Could not read ' + p + ' from this server.'); return r.text(); }).then(function (t) { return t.replace(/\r\n/g, '\n'); }); }
      var files = {}, names = ['books.json', 'assets/data/audio-links.js', 'resources/04_glossary.md', 'assets/data/resource-data.js'];
      return Promise.all(names.map(function (p) { return text(p).then(function (t) { files[p] = t; }); })).then(function () {
        var books = JSON.parse(files['books.json']), todo = [];
        books.forEach(function (b) { b.chapters.forEach(function (c) {
          if (b.managed && c.kind !== 'full-book') todo.push(c.file); else if (c.kind !== 'full-book') files[c.file] = '';       // original chapters are never read by the admin page
        }); });
        return pool(todo, 6, function (p) { return text(p).then(function (t) { files[p] = t; }); }).then(function () { return files; });
      });
    }).then(function (files) {
      fake = window.FakeGitHub.create({ owner: 'practice', repo: 'site', branch: 'main', files: files });
      practiceAutomation = window.FakeAutomation.create({ books: files['books.json'], audio: files['assets/data/audio-links.js'], readAudio: I.readAudio });
      token = null; S = freshState(); S.mode = 'practice'; S.repo = 'practice/site';
      return enter();
    }).catch(function (e) { S = freshState(); S.error = 'Practice mode could not start: ' + explain(e) + ' (It needs tests/fake-github.js, which is only there when you run the site from the repository folder.)'; render(); });
  }

  function logOut() {
    closePreview(); token = null; fake = null; S = freshState(); R = {}; render(); say('Signed out. The token has been forgotten.');
  }

  /* ------------------------------------------------------------------ topics and uploads */
  function topicObj() {
    if (!S.snap || !S.topicSel || S.topicSel === 'new') return null;
    return S.snap.books.filter(function (b) { return String(b.id) === S.topicSel; })[0] || null;
  }
  function isNew() { return S.topicSel === 'new'; }
  // the split level used the last time this file was imported (0, 1 or 2), or null if the topic has no such file
  function topicFileLevel(topic, name) { var f = I.topicFiles(topic).filter(function (x) { return x.name === name; })[0]; return f ? f.level : null; }

  // (Re)split an upload and re-apply what was decided the last time this file was imported.
  function rebuild(u) {
    var topic = topicObj(), rep, level = u.level;
    function split(l) { return I.splitMarkdown(u.text, { level: l, fileName: u.name }); }
    if (isNew() || !topic) rep = { replaces: '', how: 'new' };
    else if (u.replacesChoice !== 'auto') rep = { replaces: u.replacesChoice, how: 'chosen' };
    else {
      if (u.levelTouched) rep = I.suggestReplaces(topic, u.name, split(u.level).sections);
      else if (topicFileLevel(topic, u.name) != null) rep = { replaces: u.name, how: 'name' };
      else {                                  // a new name: look for an existing file with the same sections, whichever way it was split
        rep = { replaces: '', how: 'new' };
        [0, 1, 2].forEach(function (l) { var g = I.suggestReplaces(topic, u.name, split(l).sections); if (g.replaces && (rep.how === 'new' || g.score > rep.score)) rep = g; });
      }
    }
    if (!u.levelTouched) {
      var remembered = topic && rep.replaces ? topicFileLevel(topic, rep.replaces) : null;
      level = remembered != null ? remembered : 0; u.levelHow = remembered != null ? 'remembered' : 'default';      // new files are not split unless you choose to
    } else u.levelHow = 'chosen';
    u.level = level; u.rep = rep;
    u.split = split(level); u.base = u.split.sections;
    var kept = (!u.ignorePrev && topic && rep.replaces) ? I.rememberedEdits(topic, rep.replaces, u.split) : { drafts: u.base.slice(), notes: [] };
    u.drafts = kept.drafts; u.notes = kept.notes; u.audio = {}; u.sel = {};
  }
  function rebuildAll() { S.uploads.forEach(rebuild); }

  function addFiles(list) {
    var files = Array.prototype.slice.call(list || []), errors = [];
    return files.reduce(function (p, f) {
      return p.then(function () { return f.text(); }).then(function (text) {
        if (/\u0000/.test(text)) { errors.push('"' + f.name + '" does not look like a text file.'); return; }
        if (S.uploads.some(function (x) { return x.name === f.name; })) { errors.push('"' + f.name + '" is already in the list. Remove it first to add it again.'); return; }
        var u = { id: S.nextUpload++, name: f.name, text: text, level: 1, levelTouched: false, replacesChoice: 'auto', ignorePrev: false };
        rebuild(u); S.uploads.push(u);
      });
    }, Promise.resolve()).then(function () {
      S.notice = errors.join(' '); redo();
      if (files.length) say(n(files.length, 'file') + ' added.');
    });
  }

  /* ------------------------------------------------------------------ planning */
  function computePlan() {
    var topic = topicObj(), news = isNew();
    if (!news && !topic) return null;
    var sources = S.uploads.map(function (u) {
      return { name: u.name, level: u.level, drafts: u.drafts, unpublished: u.split.unpublished, warnings: u.split.warnings, replaces: news ? '' : u.rep.replaces, audio: u.audio, useFileOrder: !!u.useFileOrder };
    });
    var st = { books: S.snap.books, files: S.snap.files, paths: S.snap.paths };
    if (news) {
      if (!S.uploads.length) return { ok: false, blocked: ['A new topic is published together with its first file. Add a file below.'].concat(S.newTopic.title.trim() ? [] : ['Give the topic a title.']), warnings: [], ops: [], sources: [], report: null, newTopic: true };
      return I.planNewTopic(st, S.newTopic, sources, {});
    }
    var replaced = {}; S.uploads.forEach(function (u) { if (u.rep.replaces) replaced[u.rep.replaces] = true; });
    var removing = Object.keys(S.removeFiles).filter(function (name) { return S.removeFiles[name] && !replaced[name]; });
    var audio = {}; Object.keys(S.audioEdits).forEach(function (id) { if (String(S.audioEdits[id]).trim()) audio[id] = String(S.audioEdits[id]).trim(); });
    var ids = function (m) { return Object.keys(m).filter(function (id) { return m[id]; }); };
    if (!topic.managed) return I.planOriginalEdit(st, { topicId: topic.id, audio: audio, removeAudio: ids(S.removeAudio), reorder: S.order || undefined });
    return I.planImport(st, { topicId: topic.id, sources: sources, removeSources: removing, audio: audio, topicEdit: S.detailsEdit || undefined, deleteSections: ids(S.deleteSections), removeAudio: ids(S.removeAudio), rename: S.renames, reorder: S.order || undefined });
  }

  function publishOps(plan) {
    if (!plan || !plan.ok) return [];
    return plan.ops.filter(function (op) { return op.delete || S.snap.files[op.path] !== op.content; });
  }

  function refresh() { S.plan = computePlan(); updateBadges(); renderSummary(); }
  function redo() { renderTopic(); renderUploads(); refresh(); }

  /* ------------------------------------------------------------------ views (the site's own header, footer, fonts, colours and buttons; one centred column) */
  var session = document.getElementById('session'), backLink = document.getElementById('back-link'), lastRepo = '';
  function secHead(id, label, title) {
    return h('div', { class: 'study-section-heading' }, h('div', {}, h('p', { class: 'section-kicker', text: label }), h('h2', { id: id + '-h' }, title, h('span', { class: 'period', text: '.' }))));
  }
  function sec(id, label, title) { return h('section', { class: 'study-section admin-section', id: id, 'aria-labelledby': id + '-h' }, secHead(id, label, title)); }
  // the numbers shown in each section's label: sections the page is not showing do not take a number
  function isOriginal() { var t = isNew() ? null : topicObj(); return !!t && !t.managed; }     // one of the three original books: order and audio links only
  function nos() {
    if (isOriginal()) return { topic: 1, files: 0, sections: 2, publish: 3, undo: 4 };
    var withSections = !isNew() && !!topicObj(); return { topic: 1, files: 2, sections: withSections ? 3 : 0, publish: withSections ? 4 : 3, undo: withSections ? 5 : 4 };
  }
  function kick(no, label) { return String(no).padStart(2, '0') + ' / ' + label; }

  /* ---- while the sign-in pop-up is open, the page you came from shows behind it (a same-site frame that cannot be clicked or focused) */
  var PUBLIC_PAGE = /^(index|book|read|resource|search|study|privacy|404)\.html([?#].*)?$/;
  var origin = null;        // worked out once: what the page before this one handed over, this tab's history entry, or the referrer
  function cameFrom() {
    if (origin) return origin;
    var m = /^field-from:([^|]*)\|(\d+)$/.exec(window.name), state = window.history.state, page = '', y = 0;
    try {
      if (m) { window.name = ''; page = decodeURIComponent(m[1]); y = Number(m[2]); }
      else if (state && state.fieldAdmin) { page = String(state.from); y = Number(state.y) || 0; }
      else if (document.referrer && new URL(document.referrer).origin === location.origin) { var u = new URL(document.referrer); page = (u.pathname.split('/').pop() || 'index.html') + u.search; }
    } catch (e) { page = ''; }
    origin = PUBLIC_PAGE.test(page) ? { page: page, y: y } : { page: 'index.html', y: 0 };
    return origin;
  }
  function syncBackdrop() {
    if (EMBED) {                                   // opened as a layer: the real page is behind, so only the pop-up is drawn until sign-in
      document.documentElement.classList.toggle('admin-veil', S.stage === 'login');
      if (window.FieldParticles) window.FieldParticles[veiled() ? 'pause' : 'resume']();     // nothing to animate while only the pop-up is drawn
      tell('ready', veiled()); return;
    }
    var frame = document.getElementById('backdrop');
    document.body.classList.toggle('has-backdrop', S.stage === 'login');
    if (S.stage !== 'login') { if (frame) frame.remove(); return; }
    if (frame) return;
    var from = cameFrom();
    frame = h('iframe', { class: 'admin-backdrop', id: 'backdrop', title: 'The page you came from', tabIndex: -1, 'aria-hidden': 'true' });
    frame.setAttribute('inert', '');
    frame.addEventListener('load', function () { try { frame.contentWindow.scrollTo({ top: from.y, behavior: 'instant' }); } catch (e) { /* the frame stays at the top */ } });
    frame.src = from.page;
    document.body.append(frame);
  }
  function field(id, label, input, note) { return h('div', { class: 'admin-field' }, h('label', { for: id, text: label }), input, note ? h('small', { class: 'practice-config-note', text: note }) : null); }

  function render() {
    session.replaceChildren(); session.hidden = true;
    if (S.stage === 'main' || S.stage === 'publishing') {
      session.hidden = false;
      session.append(h('span', { class: 'admin-mono', id: 'session-info', text: S.repo + ' · ' + S.branch + ' · ' + short(S.snap && S.snap.commit) }), h('button', { class: 'reader-tool', type: 'button', id: 'logout', text: 'Log out', onclick: logOut }));
    }
    if (S.stage === 'login') renderLogin();
    else if (S.stage === 'loading') app.replaceChildren(h('section', { class: 'study-section' }, h('p', { class: 'loading-line', text: 'Reading the repository…' })));
    else if (S.stage === 'publishing') renderPublish();
    else renderMain();
    syncBackdrop();
    syncAudiobooks();
    syncLinks();
  }

  /* ---- the Audiobooks view (assets/js/audiobooks.js) is there while signed in. It asks GitHub through this page, and is never given the token. */
  var practiceAutomation = null;
  function syncAudiobooks() {
    var view = window.FieldAudiobooks; if (!view) return;
    if (S.stage !== 'main' && S.stage !== 'publishing') { view.detach(); return; }
    var from = S.repo, at = S.branch;
    view.attach({
      repo: fake ? '' : from,
      owner: fake ? '' : from.split('/')[0],
      send: api,
      read: function (path) { return api('GET', '/repos/' + from + '/contents/' + path + '?ref=' + encodeURIComponent(at), null, true); },
      practice: fake ? practiceAutomation : null,
      pollMs: LOCAL && new URLSearchParams(location.search).get('poll') ? POLL_MS : 0
    });
  }

  /* Links go where they say, in this tab. Opened as a layer, they must move the whole window, not just the layer. */
  function syncLinks() {
    if (!EMBED) return;
    [].forEach.call(document.querySelectorAll('a[href]'), function (a) {
      var href = a.getAttribute('href');
      if (href && href.charAt(0) !== '#' && href !== 'admin.html' && !a.target) a.target = '_top';
    });
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="admin.html"]');
    if (a && S.stage !== 'login' && !e.defaultPrevented && !e.button && !e.metaKey && !e.ctrlKey && !e.shiftKey) { e.preventDefault(); window.scrollTo(0, 0); }
  });
  // in the layer, Back closes the layer
  backLink.addEventListener('click', function (e) { if (EMBED) { e.preventDefault(); e.stopPropagation(); tell('close'); } });
  function goBack() { backLink.click(); }

  function renderLogin() {
    var repoDefault = /\.github\.io$/.test(location.hostname) ? location.hostname.split('.')[0] + '/' + location.hostname : '';
    // a normal sign-in form (a username-style field and a password field), so Chrome can offer to save and fill the token; the page itself keeps it in memory only
    var repo = h('input', { type: 'text', id: 'repo', name: 'username', value: lastRepo || repoDefault, autocomplete: 'username', autocapitalize: 'off', spellcheck: false, placeholder: 'owner/name' });
    var tok = h('input', { type: 'password', id: 'token', name: 'password', autocomplete: 'current-password', spellcheck: false });
    var err = h('div', { class: 'admin-box admin-box-bad', role: 'alert', id: 'login-error', hidden: !S.error });
    if (S.error) err.append(h('strong', { text: 'Could not sign in. ' }), S.error);
    var go = h('button', { class: 'button button-bright', type: 'submit', id: 'signin-go', text: 'Sign in' });
    var form = h('form', { id: 'signin-form', class: 'a-form', method: 'post', onsubmit: function (e) {
      e.preventDefault(); if (S.busy) return;
      var msg = signIn(repo.value, tok.value);
      if (msg) { err.replaceChildren(h('strong', { text: 'Could not sign in. ' }), msg); err.hidden = false; say(msg); }
      else { go.disabled = true; go.textContent = 'Signing in…'; err.hidden = true; }
    } },
      field('repo', 'Repository', repo), field('token', 'GitHub token', tok),
      h('p', { class: 'admin-small admin-muted', id: 'token-help', text: 'A fine-grained token for this repository: Contents read and write, Actions read. For Audiobooks, add the automation repository to it, with Actions read and write. Kept in memory only.' }), go);
    var dlg = h('dialog', { class: 'admin-dialog', id: 'signin', 'aria-labelledby': 'signin-title' },
      h('div', { class: 'a-dialog-head' }, h('h2', { id: 'signin-title', text: 'Sign in' }), h('button', { class: 'a-close', type: 'button', id: 'signin-close', 'aria-label': 'Close and go back', text: '✕', onclick: goBack })),
      err, form,
      LOCAL ? h('div', { class: 'a-dialog-foot' }, h('button', { class: 'a-linkbtn', type: 'button', id: 'practice', text: 'Practice mode (no GitHub)', onclick: startPractice })) : null);
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); goBack(); });          // Esc does what Back does
    app.replaceChildren(dlg); dlg.showModal();
    if (!matchMedia('(pointer: coarse)').matches) (repo.value ? tok : repo).focus();   // on a phone, opening the pop-up must not raise the keyboard
  }

  function renderMain() {
    var kids = [];
    if (S.mode === 'practice' || S.error) {
      var top = h('section', { class: 'study-section admin-top' });
      if (S.mode === 'practice') top.append(practiceBar());
      if (S.error) { top.append(h('div', { class: 'admin-box admin-box-bad', role: 'alert' }, S.error)); S.error = ''; }
      kids.push(top);
    }
    R.topic = h('section', { class: 'study-section admin-section', id: 'panel-topic', 'aria-labelledby': 'panel-topic-h' });
    R.uploads = h('section', { class: 'study-section admin-section', id: 'panel-files', 'aria-labelledby': 'panel-files-h' });
    R.sections = h('section', { class: 'study-section admin-section', id: 'panel-sections', 'aria-labelledby': 'panel-sections-h' });
    R.summary = h('section', { class: 'study-section admin-section', id: 'panel-publish', 'aria-labelledby': 'panel-publish-h' });
    R.undo = h('section', { class: 'study-section admin-section data-section', id: 'panel-undo', 'aria-labelledby': 'panel-undo-h' });
    kids.push(R.topic, R.uploads, R.sections, R.summary, R.undo);
    app.replaceChildren.apply(app, kids);
    renderTopic(); renderUploads(); renderSections(); refresh(); renderUndo();
  }

  function practiceBar() {
    var sel = h('select', { id: 'practice-outcome', 'aria-label': 'Pretend the build result', onchange: function (e) { fake.outcome = e.target.value; } },
      h('option', { value: 'success', text: 'The build passes' }), h('option', { value: 'build-fails', text: 'The build fails' }), h('option', { value: 'deploy-fails', text: 'The deploy fails' }));
    sel.value = fake.outcome;
    var msg = h('span', { class: 'admin-small admin-muted', id: 'practice-msg' });
    return h('div', { class: 'admin-practice' }, h('strong', { text: 'PRACTICE MODE' }), sel,
      h('button', { class: 'reader-tool', type: 'button', id: 'practice-race', text: 'Someone else pushes first', onclick: function () { fake.raceBeforeNextPush(); msg.textContent = 'Done. The next publish will find that the branch has moved.'; } }), msg);
  }

  /* ---- 1. topic: pick, create, edit its details, delete it */
  function resetTopicState() {
    S.removeFiles = {}; S.audioEdits = {}; S.okRemove = false; S.detailsEdit = null; S.deleteSections = {}; S.removeAudio = {}; S.deleting = false;
    S.renames = {}; S.order = null; closePreview();
  }
  function renderTopic() {
    var box = R.topic; box.replaceChildren();
    box.append(secHead('panel-topic', kick(nos().topic, 'TOPIC'), 'Choose a topic'));
    var sel = h('select', { id: 'topic', onchange: function (e) { S.topicSel = e.target.value; resetTopicState(); rebuildAll(); renderTopic(); renderUploads(); renderSections(); refresh(); renderUndo(); } });
    S.snap.books.forEach(function (b) {
      var count = b.chapters.filter(function (c) { return c.kind !== 'full-book'; }).length;
      sel.append(h('option', { value: String(b.id), selected: S.topicSel === String(b.id), text: b.managed ? b.title + ' (' + n(count, 'section') + ')' : b.title + ' (original book)' }));
    });
    sel.append(h('option', { value: 'new', selected: isNew(), text: '+ Create a new topic' }));
    var pick = h('div', { class: 'practice-config' }, h('label', { for: 'topic', text: 'Topic' }), sel);
    if (isNew()) {
      function nfield(id, label, key, area) {
        var el = h(area ? 'textarea' : 'input', { id: id, value: S.newTopic[key], type: area ? undefined : 'text', maxLength: key === 'title' ? 120 : 600, oninput: function (e) { S.newTopic[key] = e.target.value; }, onchange: refresh });
        return field(id, label, el);
      }
      box.append(h('div', { class: 'practice-layout' }, pick,
        h('div', { class: 'practice-card admin-form' }, h('div', { class: 'practice-card-top' }, h('span', { class: 'section-kicker', text: 'NEW TOPIC' })),
          nfield('nt-title', 'Title', 'title', false), nfield('nt-tagline', 'Tagline', 'tagline', false), nfield('nt-desc', 'Description', 'description', true))));
      return;
    }
    var topic = topicObj(); if (!topic) return;
    box.append(h('div', { class: 'practice-layout' }, pick, topic.managed ? detailsCard(topic) : originalCard()));
    var files = I.topicFiles(topic);
    if (!files.length) return;
    box.append(h('h3', { class: 'admin-subhead', text: 'Files in this topic' }));
    box.append(h('div', { class: 'admin-table-wrap' }, h('table', { class: 'admin-table' },
      h('thead', {}, h('tr', {}, h('th', { text: 'File' }), h('th', { text: 'Split at' }), h('th', { class: 'num', text: 'Sections' }), h('th', { class: 'num', text: 'Words' }), h('th', { text: 'Remove' }))),
      h('tbody', {}, files.map(function (f) {
        var being = S.uploads.some(function (u) { return u.rep.replaces === f.name; });
        return h('tr', {}, h('td', { class: 'admin-mono', text: f.name }), h('td', { text: f.level === 2 ? '##' : f.level === 0 ? 'whole file' : '#' }), h('td', { class: 'num', text: f.emptied ? '0 (' + f.leftOut + ' deleted)' : f.sections }), h('td', { class: 'num', text: f.words.toLocaleString() }),
          h('td', {}, being ? h('span', { class: 'admin-muted admin-small', text: 'being replaced by an upload' }) :
            h('label', { class: 'admin-check' }, h('input', { type: 'checkbox', checked: !!S.removeFiles[f.name], 'aria-label': (f.emptied ? 'Forget ' : 'Remove all sections from ') + f.name, onchange: function (e) { S.removeFiles[f.name] = e.target.checked; refresh(); } }), h('span', { class: 'admin-small', text: f.emptied ? 'Forget this file' : 'Remove' }))));
      })))));
    [].forEach.call(box.querySelectorAll('.admin-table'), stackable);
  }

  function originalCard() {
    return h('div', { class: 'practice-card admin-form', id: 'original-box' }, h('div', { class: 'practice-card-top' }, h('span', { class: 'section-kicker', text: 'ORIGINAL BOOK' })),
      h('p', { text: 'You can change the order of its chapters and their YouTube links below. Nothing in it can be added, renamed or deleted.' }),
      S.uploads.length ? h('p', { class: 'admin-small admin-muted', text: n(S.uploads.length, 'uploaded file') + ' kept for later: choose a topic you made here to publish.' }) : null);
  }

  // title, tagline and description of the topic: always open; delete is one click away
  function detailsCard(topic) {
    if (!S.detailsEdit) S.detailsEdit = { title: topic.title || '', tagline: topic.tagline || '', description: topic.description || '' };
    var d = S.detailsEdit;
    function f(id, label, key, area) {
      var el = h(area ? 'textarea' : 'input', { id: id, value: d[key], type: area ? undefined : 'text', maxLength: key === 'title' ? 120 : 600, oninput: function (e) { d[key] = e.target.value; }, onchange: refresh });
      return field(id, label, el);
    }
    return h('div', { class: 'practice-card admin-form', id: 'details-box' }, h('div', { class: 'practice-card-top' }, h('span', { class: 'section-kicker', text: 'TOPIC DETAILS' })),
      f('td-title', 'Title', 'title', false), f('td-tagline', 'Tagline', 'tagline', false), f('td-desc', 'Description', 'description', true),
      h('div', { class: 'admin-actions' }, h('button', { class: 'a-danger', type: 'button', id: 'delete-topic', text: 'Delete this topic', onclick: function () { S.deleting = true; S.typed = ''; renderTopic(); document.getElementById('delete-title').focus(); } })),
      S.deleting ? deletePanel(topic) : null);
  }

  function deletePanel(topic) {
    var plan = S.delPlan = I.planDeleteTopic({ books: S.snap.books, files: S.snap.files, paths: S.snap.paths }, topic.id), box = h('div', { class: 'admin-box admin-box-bad', id: 'delete-panel' });
    function close() { S.deleting = false; renderTopic(); }
    box.append(h('strong', { text: 'Delete the topic "' + topic.title + '"' }));
    if (!plan.ok) { box.append(h('ul', {}, plan.blocked.map(function (m) { return h('li', { text: m }); })), h('input', { type: 'hidden', id: 'delete-title' }), h('div', { class: 'admin-actions' }, h('button', { class: 'reader-tool', type: 'button', text: 'Close', onclick: close }))); return box; }
    var r = plan.report, ok = h('input', { type: 'checkbox', id: 'ok-delete' }), typed = h('input', { type: 'text', id: 'delete-title', autocomplete: 'off', spellcheck: false, 'aria-label': 'Type the topic title to confirm' }),
      go = h('button', { class: 'button button-bright', type: 'button', id: 'delete-confirm', disabled: true, text: 'Delete the topic', onclick: function () { startPublish(plan, plan.ops, {}); } });
    function check() { go.disabled = !(ok.checked && typed.value.trim() === topic.title); }
    ok.addEventListener('change', check); typed.addEventListener('input', check);
    box.append(h('p', { text: 'This removes the topic and:' }),
      h('ul', { id: 'delete-list' }, [h('li', { text: n(r.removed.length, 'section') + (r.removed.length ? ': ' + r.removed.map(function (x) { return x.title; }).join(', ') : '') }), h('li', { text: n(plan.fileCount, 'file') + ' in the repository' }), r.audio.removed.length ? h('li', { text: n(r.audio.removed.length, 'audio link') }) : null]),
      h('p', { class: 'admin-small', text: 'The topic number is never used again. Readers\' bookmarks and notes for these sections stop working. "Undo last publish" can bring it back if the build passes.' }),
      field('delete-title', 'Type the title to confirm: ' + topic.title, typed),
      h('label', { class: 'admin-check' }, ok, h('span', { text: 'I understand this deletes the topic and its sections.' })),
      h('div', { class: 'admin-actions' }, go, h('button', { class: 'reader-tool', type: 'button', id: 'delete-cancel', text: 'Cancel', onclick: close })));
    return box;
  }

  /* ---- 2. files: drop, split, match, preview */
  var rowRefs = [], orderRefs = [];

  function renderUploads() {
    var box = R.uploads; box.replaceChildren(); rowRefs = []; orderRefs = [];
    box.hidden = isOriginal();
    if (box.hidden) return;
    box.append(secHead('panel-files', kick(nos().files, 'FILES'), 'Add files'));
    var input = h('input', { type: 'file', id: 'file-input', multiple: true, accept: '.md,.markdown,.txt,text/markdown,text/plain', onchange: function (e) { addFiles(e.target.files); e.target.value = ''; } });
    input.hidden = true;
    var drop = h('div', { class: 'admin-drop', id: 'drop' }, h('p', { text: 'Drop Markdown files here, or' }), h('button', { class: 'button', type: 'button', id: 'choose', text: 'Choose files', onclick: function () { input.click(); } }), input);
    ['dragenter', 'dragover'].forEach(function (t) { drop.addEventListener(t, function (e) { e.preventDefault(); drop.classList.add('over'); }); });
    ['dragleave', 'drop'].forEach(function (t) { drop.addEventListener(t, function (e) { e.preventDefault(); drop.classList.remove('over'); }); });
    drop.addEventListener('drop', function (e) { addFiles(e.dataTransfer.files); });
    box.append(drop);
    if (S.notice) box.append(h('div', { class: 'admin-box admin-box-warn', role: 'alert' }, S.notice));
    S.uploads.forEach(function (u) { box.append(uploadCard(u)); });
  }

  function replacesLabel(u) { return u.rep.how === 'name' ? 'same file name' : u.rep.how === 'headings' ? 'the headings match' : 'no match'; }

  function uploadCard(u) {
    var topic = topicObj(), card = h('div', { class: 'practice-card admin-upload', 'data-upload': u.name });
    card.append(h('div', { class: 'practice-card-top' }, h('span', { class: 'section-kicker admin-mono', text: u.name }),
      h('span', { class: 'admin-muted admin-small', text: I.countWords(u.text).toLocaleString() + ' words' }),
      h('button', { class: 'reader-tool', type: 'button', text: 'Remove this upload', onclick: function () { S.uploads = S.uploads.filter(function (x) { return x !== u; }); redo(); } })));
    var controls = h('div', { class: 'admin-row' });
    var lvl = h('select', { id: 'level-' + u.id, 'aria-label': 'Split ' + u.name + ' at', onchange: function (e) { u.level = Number(e.target.value); u.levelTouched = true; rebuild(u); redo(); } },
      h('option', { value: '0', selected: u.level === 0, text: 'Don\'t split: one chapter' }), h('option', { value: '1', selected: u.level === 1, text: '# headings' }), h('option', { value: '2', selected: u.level === 2, text: '## headings' }));
    controls.append(field('level-' + u.id, 'Split at', lvl));
    if (!isNew() && topic) {
      var files = I.topicFiles(topic);
      var rs = h('select', { id: 'rep-' + u.id, 'aria-label': 'Which existing file ' + u.name + ' replaces', onchange: function (e) { u.replacesChoice = e.target.value; rebuild(u); redo(); } });
      rs.append(h('option', { value: 'auto', selected: u.replacesChoice === 'auto', text: 'Choose for me' + (u.replacesChoice === 'auto' ? ': ' + (u.rep.replaces ? 'replaces "' + u.rep.replaces + '" (' + replacesLabel(u) + ')' : 'a new file') : '') }));
      rs.append(h('option', { value: '', selected: u.replacesChoice === '', text: 'A new file (replaces nothing)' }));
      files.forEach(function (f) { rs.append(h('option', { value: f.name, selected: u.replacesChoice === f.name, text: 'Replaces "' + f.name + '" (' + (f.emptied ? 'all deleted' : n(f.sections, 'section')) + ')' })); });
      controls.append(field('rep-' + u.id, 'Replaces', rs));
    }
    card.append(controls);
    // "Use the file's order": only offered when the file lists its sections differently from the site
    var orderBox = h('label', { class: 'admin-check', hidden: true }, h('input', { type: 'checkbox', id: 'fileorder-' + u.id, checked: !!u.useFileOrder, onchange: function (e) { u.useFileOrder = e.target.checked; refresh(); } }),
      h('span', { text: 'Use the file\'s order' }));
    orderRefs.push({ u: u, box: orderBox }); card.append(orderBox);

    if (u.notes.length) {
      var kept = h('div', { class: 'admin-notes' }, h('strong', { text: 'Kept from last time' }), h('ul', {}, u.notes.map(function (note) {
        if (note.kind === 'rename') return h('li', { text: 'Title "' + note.from + '" stays "' + note.to + '".' });
        if (note.kind === 'merge') return h('li', { text: 'Merged again: ' + note.parts.map(function (p) { return '"' + p + '"'; }).join(' + ') + ' → "' + note.title + '".' });
        if (note.kind === 'exclude') return h('li', { text: '"' + note.title + '" stays deleted. Tick "Include" to bring it back.' });
        return h('li', { class: 'admin-warn', text: note.message });
      })), h('button', { class: 'reader-tool', type: 'button', text: 'Start fresh instead', onclick: function () { u.ignorePrev = true; rebuild(u); redo(); } }));
      card.append(kept);
    } else if (u.ignorePrev) {
      card.append(h('div', { class: 'admin-notes' }, 'Starting fresh: last time\'s renames, merges and deletions are not applied. ',
        h('button', { class: 'reader-tool', type: 'button', text: 'Apply them again', onclick: function () { u.ignorePrev = false; rebuild(u); redo(); } })));
    }
    u.split.warnings.forEach(function (w) { card.append(h('div', { class: 'admin-box ' + (w.blocking ? 'admin-box-bad' : 'admin-box-warn') }, w.message)); });

    // the sections table
    var tbody = h('tbody');
    u.drafts.forEach(function (d) { tbody.append(sectionRow(u, d)); });
    var selected = u.drafts.filter(function (d) { return u.sel[d.key] && !d.excluded; });
    card.append(h('div', { class: 'admin-table-wrap' }, h('table', { class: 'admin-table' },
      h('caption', { class: 'sr-only', text: 'Sections made from ' + u.name }),
      h('thead', {}, h('tr', {}, h('th', { text: 'Include' }), h('th', { text: 'Merge' }), h('th', { text: 'Status' }), h('th', { text: 'Title' }), h('th', { class: 'num', text: 'Words' }), h('th', { text: 'YouTube link' }), h('th', { text: 'Preview' }))), tbody)));
    card.append(h('div', { class: 'admin-actions' }, h('button', { class: 'reader-tool', type: 'button', disabled: selected.length < 2, text: 'Merge ' + (selected.length >= 2 ? selected.length + ' ' : '') + 'selected', onclick: function () {
      var merged = I.mergeDrafts(selected);
      u.drafts = u.drafts.filter(function (d) { return selected.indexOf(d) < 0 || d === selected[0]; }); u.drafts[u.drafts.indexOf(selected[0])] = merged; u.sel = {};
      redo(); say('Merged into "' + merged.title + '".');
    } })));

    if (u.split.unpublished.length) {
      card.append(h('details', { class: 'admin-details' }, h('summary', { text: 'Not published (' + u.split.unpublished.length + ')' }),
        h('ul', { class: 'admin-list' }, u.split.unpublished.map(function (x) { return h('li', { class: 'admin-small', text: x.kind + (x.line ? ' (line ' + x.line + ')' : '') + ': ' + String(x.text).slice(0, 160).replace(/\s+/g, ' ') }); }))));
    }
    [].forEach.call(card.querySelectorAll('.admin-table'), stackable);
    return card;
  }

  function sectionRow(u, d) {
    function idx() { return u.drafts.findIndex(function (x) { return x.key === d.key; }); }
    var badge = h('span', { class: 'admin-badge' }), audio = h('input', { type: 'url', value: u.audio[d.key] || '', placeholder: 'https://youtu.be/…', 'aria-label': 'YouTube link for ' + d.title, disabled: d.excluded,
      oninput: function (e) { u.audio[d.key] = e.target.value; }, onchange: refresh });
    var title = h('input', { type: 'text', value: d.title, 'aria-label': 'Title of the section', disabled: d.excluded, maxLength: 200,
      oninput: function (e) { var v = e.target.value; if (v.trim()) u.drafts[idx()] = I.renameDraft(u.drafts[idx()], v); },
      onchange: function (e) { if (!e.target.value.trim()) e.target.value = u.drafts[idx()].title; refresh(); } });
    var tr = h('tr', { class: d.excluded ? 'left-out' : '' },
      h('td', {}, h('input', { type: 'checkbox', checked: !d.excluded, 'aria-label': 'Include "' + d.title + '"', onchange: function (e) { u.drafts[idx()] = I.excludeDraft(u.drafts[idx()], !e.target.checked); if (!e.target.checked) delete u.sel[d.key]; redo(); } })),
      h('td', {}, h('input', { type: 'checkbox', checked: !!u.sel[d.key], disabled: d.excluded, 'aria-label': 'Select "' + d.title + '" to merge', onchange: function (e) { u.sel[d.key] = e.target.checked; redo(); } })),
      h('td', {}, badge), h('td', { class: 'col-title' }, title, d.merged ? h('div', { class: 'admin-small admin-muted' }, 'merged from ' + d.sourceHeadings.length + ' sections ', h('button', { class: 'reader-tool', type: 'button', text: 'Undo merge', onclick: function () {
        var at = idx(), parts = u.base.filter(function (b) { return (d.parts || d.merged).indexOf(b.key) >= 0; });
        u.drafts.splice.apply(u.drafts, [at, 1].concat(parts)); redo();
      } })) : null),
      h('td', { class: 'num', text: d.words.toLocaleString() }), h('td', { class: 'col-audio' }, audio),
      h('td', {}, h('button', { class: 'reader-tool', type: 'button', disabled: d.excluded, text: 'Preview', 'aria-label': 'Preview "' + d.title + '"', onclick: function () { openPreview(u.drafts[idx()].title, u.drafts[idx()].md); } })));
    rowRefs.push({ u: u, key: d.key, badge: badge, audio: audio });
    return tr;
  }

  var BADGES = { added: 'NEW', replaced: 'UPDATED', unchanged: 'SAME', excluded: 'LEFT OUT' };
  function updateBadges() {
    var plan = S.plan, audioNow = S.snap ? I.readAudio(S.snap.files['assets/data/audio-links.js'] || '') : {};
    rowRefs.forEach(function (r) {
      var idx = S.uploads.indexOf(r.u), ps = plan && plan.sources && plan.sources[idx], st = ps && ps.drafts[r.key];
      r.badge.textContent = st ? BADGES[st.status] : '—'; r.badge.className = 'admin-badge ' + (st ? st.status : '');
      r.badge.title = st && st.was ? 'was: ' + st.was : '';
      if (st && st.id && audioNow[st.id]) r.audio.placeholder = 'now: ' + audioNow[st.id] + ' (empty = keep)'; else r.audio.placeholder = 'https://youtu.be/…';
    });
    // "Use the file's order" only matters (and is only shown) when the file lists its sections differently from the site
    orderRefs.forEach(function (o) {
      var i = S.uploads.indexOf(o.u), ps = plan && plan.sources && plan.sources[i], topic = topicObj(), differs = false;
      if (ps && topic && o.u.rep.replaces) {
        var site = siteOrder(topic), inFile = o.u.drafts.filter(function (d) { return !d.excluded; }).map(function (d) { return ps.drafts[d.key] && ps.drafts[d.key].id; }).filter(function (id) { return id && site.indexOf(id) >= 0; });
        differs = inFile.join() !== site.filter(function (id) { return inFile.indexOf(id) >= 0; }).join();
      }
      o.box.hidden = !differs && !o.u.useFileOrder;
    });
  }

  /* ---- approximate preview of a chapter, in the site's reading style (nothing in the text can run, link out or load) */
  var previewDlg = null;
  function closePreview() { if (previewDlg) { var d = previewDlg; previewDlg = null; if (d.open) d.close(); d.remove(); } }
  function openPreview(title, md) {
    var P = window.FieldPreview; closePreview();
    if (!P || md == null) { say('The text of this section is not available to preview.'); return; }
    var doc = P.parse(md, { labels: P.glossaryLabels((S.snap && S.snap.files['resources/04_glossary.md']) || ''), dropFirstH1: true });
    var body = h('div', { class: 'prose admin-prose', id: 'preview-body' }), STEP = 150, shown = 0;
    var more = h('button', { class: 'reader-tool', type: 'button', id: 'preview-more', onclick: next });
    function next() { shown = P.renderInto(body, doc, shown, shown + STEP); more.hidden = shown >= doc.blocks.length; more.textContent = 'Show more (' + (doc.blocks.length - shown) + ' blocks left)'; }
    var dlg = h('dialog', { class: 'admin-preview', id: 'preview', 'aria-labelledby': 'preview-title' },
      h('div', { class: 'admin-preview-top' }, h('span', { class: 'a-preview-label', id: 'preview-label', text: 'Approximate preview' }), h('button', { class: 'reader-tool', type: 'button', id: 'preview-close', text: 'Close', onclick: closePreview })),
      h('h3', { id: 'preview-title', text: title }),
      h('p', { class: 'admin-small admin-muted', id: 'preview-note', text: 'Links and images are switched off here.' }),
      h('div', { class: 'admin-scroll' }, body, more));
    dlg.addEventListener('close', function () { if (previewDlg === dlg) { previewDlg = null; dlg.remove(); } });
    document.body.append(dlg); previewDlg = dlg; next(); dlg.showModal();
  }

  // make a table readable on a phone: each cell carries its column name
  function stackable(table) {
    var heads = [].map.call(table.tHead.rows[0].cells, function (c) { return c.textContent; });
    [].forEach.call(table.tBodies, function (tb) { [].forEach.call(tb.rows, function (tr) { [].forEach.call(tr.cells, function (td, i) { td.setAttribute('data-label', heads[i] || ''); }); }); });
    return table;
  }

  /* ---- 3. the sections already on the site: rename, reorder, YouTube link, delete, preview */
  function regularOf(topic) { return topic.chapters.filter(function (c) { return c.kind !== 'full-book'; }); }
  function siteOrder(topic) {
    var ids = regularOf(topic).map(function (c) { return c.id; });
    if (!S.order) return ids;
    var have = {}; ids.forEach(function (id) { have[id] = true; });
    var out = S.order.filter(function (id) { return have[id]; }); ids.forEach(function (id) { if (out.indexOf(id) < 0) out.push(id); });
    return out;
  }
  function moveSection(topic, id, dir) {
    var order = siteOrder(topic), at = order.indexOf(id), to = at + dir;
    if (at < 0 || to < 0 || to >= order.length) return;
    order[at] = order[to]; order[to] = id;
    S.order = order.join() === regularOf(topic).map(function (c) { return c.id; }).join() ? null : order;
    renderSections(); refresh();
    var b = R.sections.querySelector('[data-move="' + id + ':' + dir + '"]') || R.sections.querySelector('[data-move="' + id + ':' + -dir + '"]');
    if (b && !b.disabled) b.focus(); else if (b) { var other = R.sections.querySelector('[data-move="' + id + ':' + -dir + '"]'); if (other) other.focus(); }
    say('Moved to position ' + (siteOrder(topic).indexOf(id) + 1) + '.');
  }

  function renderSections() {
    var box = R.sections; box.replaceChildren();
    var topic = topicObj();
    if (isNew() || !topic) { box.hidden = true; return; }
    box.hidden = false;
    var own = !!topic.managed, noun = own ? 'section' : 'chapter';
    var regular = regularOf(topic), byId = {}, now = I.readAudio(S.snap.files['assets/data/audio-links.js'] || '');
    regular.forEach(function (c) { byId[c.id] = c; });
    box.append(secHead('panel-sections', kick(nos().sections, own ? 'SECTIONS' : 'CHAPTERS'), own ? 'Sections on the site' : 'Chapters on the site'));
    if (!regular.length) { box.append(h('p', { class: 'admin-muted', text: 'No sections yet.' })); return; }
    if (!own) box.append(h('p', { class: 'admin-small admin-muted', id: 'original-note', text: 'A chapter keeps its number when you move it, because the text refers to chapters by number. The complete book keeps its original order.' }));
    var order = siteOrder(topic);
    var rows = order.map(function (id, i) {
      var c = byId[id], gone = !!S.deleteSections[id];
      var tr = h('tr', { class: gone ? 'left-out' : '', 'data-section': id });
      tr.append(h('td', { class: 'num', text: own ? String(i + 1).padStart(2, '0') : c.label }),
        h('td', { class: 'col-title' }, own ? h('input', { type: 'text', value: S.renames[id] != null ? S.renames[id] : c.title, maxLength: 200, 'aria-label': 'Title of the section ' + c.title,
          onchange: function (e) {
            var v = e.target.value.trim();
            if (!v || v === c.title) { delete S.renames[id]; e.target.value = c.title; } else S.renames[id] = v;
            refresh();
          } }) : h('span', { text: c.title })),
        h('td', {}, h('div', { class: 'admin-moves' }, h('button', { class: 'reader-tool', type: 'button', 'data-move': id + ':-1', disabled: i === 0, 'aria-label': 'Move ' + c.title + ' up', text: '▲', onclick: function () { moveSection(topic, id, -1); } }),
          h('button', { class: 'reader-tool', type: 'button', 'data-move': id + ':1', disabled: i === order.length - 1, 'aria-label': 'Move ' + c.title + ' down', text: '▼', onclick: function () { moveSection(topic, id, 1); } }))),
        h('td', { class: 'col-audio' }, h('input', { type: 'url', value: S.audioEdits[id] != null ? S.audioEdits[id] : (now[id] || ''), placeholder: 'https://youtu.be/…', 'aria-label': 'YouTube link for ' + c.title,
          oninput: function (e) { S.audioEdits[id] = e.target.value; }, onchange: refresh })),
        h('td', {}, now[id] ? h('input', { type: 'checkbox', checked: !!S.removeAudio[id], 'aria-label': 'Remove the link of ' + c.title, onchange: function (e) { S.removeAudio[id] = e.target.checked; refresh(); } }) : h('span', { class: 'admin-muted admin-small', text: 'none' })));
      if (own) tr.append(h('td', {}, h('input', { type: 'checkbox', checked: gone, 'aria-label': 'Delete the section ' + c.title, onchange: function (e) { S.deleteSections[id] = e.target.checked; tr.classList.toggle('left-out', e.target.checked); refresh(); } })),
        h('td', {}, h('button', { class: 'reader-tool', type: 'button', 'aria-label': 'Preview ' + c.title, text: 'Preview', onclick: function () { openPreview(S.renames[id] || c.title, S.snap.files[c.file]); } })));
      return tr;
    });
    box.append(h('div', { class: 'admin-table-wrap', id: 'sections-box' }, stackable(h('table', { class: 'admin-table' },
      h('caption', { class: 'admin-small admin-muted', text: n(regular.length, noun) }),
      h('thead', {}, h('tr', {}, h('th', { class: 'num', text: 'No.' }), h('th', { text: 'Title' }), h('th', { text: 'Move' }), h('th', { text: 'YouTube link' }), h('th', { text: 'Remove link' }), own ? h('th', { text: 'Delete' }) : null, own ? h('th', { text: 'Preview' }) : null)),
      h('tbody', {}, rows)))));
    if (S.order) box.append(h('div', { class: 'admin-actions' }, h('button', { class: 'reader-tool', type: 'button', id: 'reset-order', text: 'Reset the order', onclick: function () { S.order = null; renderSections(); refresh(); } })));
  }

  /* ---- 4. summary and publish */
  function renderSummary() {
    var box = R.summary; if (!box) return; box.replaceChildren();
    var plan = S.plan, ops = publishOps(plan), topic = topicObj();
    box.append(secHead('panel-publish', kick(nos().publish, 'PUBLISH'), 'Check and publish'));
    if (!plan) return;
    if (!plan.ok) {
      box.append(h('div', { class: 'admin-box admin-box-bad', role: 'alert', id: 'blocked' }, h('strong', { text: 'Before you can publish' }), h('ul', {}, plan.blocked.map(function (m) { return h('li', { text: m }); }))));
      box.append(publishButton(false, ''));
      return;
    }
    var r = plan.report, audioChanges = r.audio.added.length + r.audio.replaced.length + r.audio.removed.length, renamed = r.renamed || [];
    var counts = [[r.added.length, 'new'], [r.replaced.length, 'updated'], [r.unchanged.length, 'same'], [r.removed.length, 'removed'], [renamed.length, 'renamed'], [audioChanges, audioChanges === 1 ? 'audio link' : 'audio links']].filter(function (c) { return c[0] > 0; });
    if (counts.length) box.append(h('p', { class: 'a-counts', id: 'stats', text: counts.map(function (c) { return c[0] + ' ' + c[1]; }).join(' · ') }));
    function list(title, items, fmt) { if (!items.length) return null; return h('details', { class: 'admin-details', open: true }, h('summary', { text: title + ' (' + items.length + ')' }), h('ul', { class: 'admin-list' }, items.map(function (x) { return h('li', { text: fmt(x) }); }))); }
    [list('New sections', r.added, function (x) { return x.title + ' — ' + x.id + ', ' + x.words.toLocaleString() + ' words'; }),
      list('Updated sections', r.replaced, function (x) { return x.title + (x.was && x.was !== x.title ? ' (was "' + x.was + '")' : '') + ' — ' + x.id; }),
      list('Renamed sections', renamed, function (x) { return '"' + x.from + '" → "' + x.to + '" — ' + x.id; }),
      r.reordered ? list('New order', r.order, function (x) { return x.label + ' · ' + x.title; }) : null,
      list('Topic details', r.details || [], function (x) { return x.field + ': "' + x.from + '" → "' + x.to + '"'; }),
      list('Audio links', r.audio.added.concat(r.audio.replaced), function (x) { return x.title + ' → ' + x.url; }),
      list('Left out by your choice', r.excluded, function (x) { return x.title + ' (from ' + x.source + ', ' + x.words.toLocaleString() + ' words)'; })].forEach(function (el) { if (el) box.append(el); });
    if (plan.warnings.length) box.append(h('div', { class: 'admin-box admin-box-warn' }, h('strong', { text: 'Worth a look' }), h('ul', {}, plan.warnings.map(function (w) { return h('li', { text: (w.source ? w.source + ': ' : '') + w.message }); }))));

    // anything that will be removed must be listed and ticked
    var removed = r.removed, audioGone = r.audio.removed, sig = JSON.stringify(removed.map(function (x) { return x.id; }));
    if (sig !== S.removeSig) { S.removeSig = sig; S.okRemove = false; }
    if (removed.length || audioGone.length) {
      box.append(h('div', { class: 'admin-box admin-box-bad', id: 'removal-box' }, h('strong', { text: 'This will remove ' + n(removed.length, 'section') + ' from the site' }),
        h('ul', { id: 'removal-list' }, removed.map(function (x) { return h('li', { text: x.title + ' (' + x.id + ', from ' + (x.source || 'a file') + ', ' + x.words.toLocaleString() + ' words)' }); })
          .concat(audioGone.map(function (x) { return h('li', { text: 'The audio link of "' + x.title + '"' }); }))),
        h('p', { class: 'admin-small', text: 'A removed section\'s number is never reused, and readers\' notes and bookmarks for it stop working.' }),
        h('label', { class: 'admin-check' }, h('input', { type: 'checkbox', id: 'ok-remove', checked: S.okRemove, onchange: function (e) { S.okRemove = e.target.checked; renderSummary(); } }), h('span', { text: 'I understand that these will be removed.' }))));
    }
    if (!ops.length) { box.append(h('p', { class: 'admin-muted', id: 'nothing', text: 'Nothing to publish yet.' })); box.append(publishButton(false, '')); return; }

    box.append(h('div', { class: 'admin-box admin-box-warn', id: 'public-box' }, h('strong', { text: 'This is public. ' }), 'These ' + n(ops.length, 'file change') + ' go into ' + S.repo + ' and onto the website. Anyone can read them.',
      h('label', { class: 'admin-check' }, h('input', { type: 'checkbox', id: 'ok-public', checked: S.okPublic, onchange: function (e) { S.okPublic = e.target.checked; renderSummary(); } }), h('span', { text: 'I understand that everything I uploaded will be public.' }))));
    var ready = S.okPublic && (!(removed.length || audioGone.length) || S.okRemove);
    box.append(publishButton(ready, ops.length));
  }

  function publishButton(ready, count) {
    return h('div', { class: 'admin-actions' }, h('button', { class: 'button button-bright', type: 'button', id: 'publish', disabled: !ready, text: count ? 'Publish ' + n(count, 'file change') : 'Publish', onclick: doPublish }));
  }

  /* ------------------------------------------------------------------ publishing: one commit, never forced */
  function commitMessage(plan, opts) {
    opts = opts || {};
    var r = plan.report || {}, lines;
    if (plan.kind === 'undo') {
      lines = ['Admin: undo "' + String(opts.subject || '').slice(0, 80) + '"', '', 'Reverts ' + opts.undoOf, ''];
      plan.report.topicsAdded.forEach(function (x) { lines.push('- topic ' + x.id + ' ' + x.title); });
      plan.report.topicsRemoved.forEach(function (x) { lines.push('+ topic ' + x.id + ' ' + x.title); });
      plan.report.sectionsAdded.forEach(function (x) { lines.push('- ' + x.id + ' ' + x.title); });
      plan.report.sectionsRemoved.forEach(function (x) { lines.push('+ ' + x.id + ' ' + x.title); });
      lines.push('', 'Undone from the admin page.');
      return lines.join('\n');
    }
    if (plan.kind === 'delete-topic') {
      lines = ['Admin: delete topic "' + String(plan.topic.title).slice(0, 60) + '" (' + n(r.removed.length, 'section') + ')', ''];
      r.removed.forEach(function (x) { lines.push('- ' + x.id + ' ' + x.title); });
      lines.push('', 'Published from the admin page.');
      return lines.join('\n');
    }
    var topic = (plan.newTopic ? plan.topic : topicObj()) || {}, bits = [];
    if (r.added.length) bits.push(r.added.length + ' new'); if (r.replaced.length) bits.push(r.replaced.length + ' updated'); if (r.removed.length) bits.push(r.removed.length + ' removed');
    if ((r.renamed || []).length) bits.push(r.renamed.length + ' renamed'); if (r.reordered) bits.push('reordered');
    if ((r.details || []).length) bits.push('details'); if (r.audio.removed.length || r.audio.added.length || r.audio.replaced.length) bits.push('audio');
    var title = String(topic.title || '').slice(0, 60);
    lines = [(plan.newTopic ? 'Admin: new topic "' + title + '"' : 'Admin: update "' + title + '"') + (bits.length ? ' (' + bits.join(', ') + ')' : ''), ''];
    r.added.forEach(function (x) { lines.push('+ ' + x.id + ' ' + x.title); });
    r.replaced.forEach(function (x) { lines.push('~ ' + x.id + ' ' + x.title); });
    r.removed.forEach(function (x) { lines.push('- ' + x.id + ' ' + x.title); });
    (r.renamed || []).forEach(function (x) { lines.push('~ ' + x.id + ' renamed: ' + String(x.from).slice(0, 60) + ' -> ' + String(x.to).slice(0, 60)); });
    if (r.reordered) lines.push('~ order of sections');
    (r.details || []).forEach(function (x) { lines.push('~ ' + x.field); });
    r.audio.added.concat(r.audio.replaced).forEach(function (x) { lines.push('audio ' + x.id); });
    r.audio.removed.forEach(function (x) { lines.push('- audio ' + x.id); });
    lines.push('', 'Published from the admin page.');
    return lines.join('\n');
  }

  function doPublish() {
    var plan = S.plan, ops = publishOps(plan);
    if (!plan || !plan.ok || !ops.length || !S.okPublic) return;
    var removing = plan.report.removed.length || plan.report.audio.removed.length;
    if (removing && !S.okRemove) return;
    startPublish(plan, ops, {});
  }

  // One commit on the branch, never forced. Used for a normal publish, deleting a topic and undoing a publish.
  // opts: { baseTree } the tree the changes are made on (undo starts from the previous commit's tree), { subject, undoOf } for an undo.
  function startPublish(plan, ops, opts) {
    var base = '/repos/' + S.repo + '/git', branchPath = S.branch.split('/').map(encodeURIComponent).join('/'), kind = plan.kind || 'normal';
    var pub = S.pub = { kind: kind, steps: [{ label: 'Check that nobody changed the branch since you loaded it', state: 'todo' }, { label: 'Prepare the commit (' + n(ops.length, 'file change') + ')', state: 'todo' }, { label: 'Save it to ' + S.branch + ' (not forced)', state: 'todo' }],
      sha: '', parent: S.snap.commit, error: '', pushed: false, build: { state: 'idle' }, topicId: kind === 'normal' || kind === 'original' ? (plan.newTopic ? plan.topic.id : (topicObj() || {}).id) : null, ambiguous: false };
    S.stage = 'publishing'; render(); say('Publishing…');
    function step(i, state) { pub.steps[i].state = state; renderPublish(); }
    var stale = false;
    step(0, 'run');
    api('GET', refPath()).then(function (ref) {
      if (ref.object.sha !== S.snap.commit) { stale = true; throw new Error('The branch ' + S.branch + ' has changed since you loaded this page (' + short(S.snap.commit) + ' → ' + short(ref.object.sha) + '). Nothing was published. Go back, reload from GitHub, and check the preview again.'); }
      step(0, 'done'); step(1, 'run');
      var entries = ops.map(function (op) { return op.delete ? { path: op.path, mode: '100644', type: 'blob', sha: null } : { path: op.path, mode: '100644', type: 'blob', content: op.content }; });
      return api('POST', base + '/trees', { base_tree: opts.baseTree || S.snap.tree, tree: entries });
    }).then(function (tree) {
      return api('POST', base + '/commits', { message: commitMessage(plan, opts), tree: tree.sha, parents: [S.snap.commit] });
    }).then(function (commit) {
      pub.sha = commit.sha; step(1, 'done'); step(2, 'run');
      return api('PATCH', base + '/refs/heads/' + branchPath, { sha: commit.sha, force: false });
    }).then(function () {
      pub.pushed = true; step(2, 'done'); say('Published. Waiting for the build.');
      if (window.FieldAudiobooks) window.FieldAudiobooks.published();      // a new chapter gets its audiobook started straight away
      return watchBuild(pub.sha);
    }).catch(function (e) {
      var running = pub.steps.filter(function (s) { return s.state === 'run'; })[0];
      if (running) running.state = 'fail';
      pub.error = stale ? e.message : explain(e);
      if (e instanceof ApiError && e.status === 0 && running === pub.steps[2]) { pub.ambiguous = true; pub.error += ' The last request may or may not have reached GitHub: look at the commit history before trying again.'; }
      renderPublish(); say('Publishing stopped: ' + pub.error);
    });
  }

  function watchBuild(sha) {
    var pub = S.pub, started = Date.now(), run = null, failures = 0;
    pub.build = { state: 'waiting', jobs: [], run: null };
    renderPublish();
    function loop() {
      return sleep(POLL_MS).then(function () {
        if (S.stage !== 'publishing' || S.pub !== pub) return;
        var look = run ? Promise.resolve(run) : api('GET', '/repos/' + S.repo + '/actions/runs?head_sha=' + sha + '&per_page=5').then(function (res) {
          var list = res.workflow_runs || []; return list.filter(function (x) { return x.event === 'push'; })[0] || list[0] || null;
        });
        return look.then(function (found) {
          if (!found) {
            if (Date.now() - started > 120000) { pub.build = { state: 'norun' }; renderPublish(); return; }
            return loop();
          }
          run = found;
          return api('GET', '/repos/' + S.repo + '/actions/runs/' + run.id + '/jobs').then(function (jr) {
            return api('GET', '/repos/' + S.repo + '/actions/runs/' + run.id).then(function (fresh) {
              failures = 0; run = fresh;
              var done = fresh.status === 'completed';
              pub.build = { state: done ? (fresh.conclusion === 'success' ? 'success' : 'failed') : 'running', jobs: jr.jobs || [], run: fresh };
              renderPublish();
              if (done) { say(fresh.conclusion === 'success' ? 'The site was built and deployed.' : 'The build or deploy failed.'); return; }
              if (Date.now() - started > 20 * 60000) { pub.build.state = 'timeout'; renderPublish(); return; }
              return loop();
            });
          });
        }).catch(function (e) {
          if (++failures >= 5) { pub.build = { state: 'unknown', message: explain(e) }; renderPublish(); return; }
          return loop();
        });
      });
    }
    return loop();
  }

  function jobFor(jobs, name) { return (jobs || []).filter(function (j) { return j.name === name; })[0] || null; }
  function jobText(j) {
    if (!j) return { state: 'todo', text: 'waiting' };
    if (j.status !== 'completed') return { state: j.status === 'in_progress' ? 'run' : 'todo', text: j.status === 'in_progress' ? 'running…' : 'queued' };
    return j.conclusion === 'success' ? { state: 'done', text: 'passed' } : j.conclusion === 'skipped' ? { state: 'todo', text: 'skipped (the build failed first)' } : { state: 'fail', text: 'FAILED' };
  }

  function renderPublish() {
    if (S.stage !== 'publishing') return;
    var pub = S.pub, b = pub.build || { state: 'idle' }, kids = [];
    var s1 = sec('panel-steps', kick(1, 'COMMIT'), pub.error ? 'Publishing stopped' : pub.pushed ? (pub.kind === 'undo' ? 'Undone' : pub.kind === 'delete-topic' ? 'Topic deleted' : 'Published') : 'Publishing');
    if (S.mode === 'practice') s1.append(h('div', { class: 'admin-practice' }, h('strong', { text: 'PRACTICE MODE' }), h('span', { class: 'admin-small', text: 'Nothing here is real.' })));
    s1.append(h('ul', { class: 'admin-steps', id: 'steps' }, pub.steps.map(function (s) { return h('li', { class: s.state, text: s.label }); })));
    kids.push(s1);
    if (pub.error) {
      s1.append(h('div', { class: 'admin-box admin-box-bad', role: 'alert', id: 'publish-error' }, h('strong', { text: pub.pushed ? 'Problem: ' : 'Nothing was published. ' }), pub.error));
      if (!pub.pushed && !pub.ambiguous) s1.append(h('div', { class: 'admin-actions' }, h('button', { class: 'button button-bright', type: 'button', id: 'back', text: 'Back to the preview (reload from GitHub)', onclick: function () { backToPreview(false); } })));
    }
    if (pub.pushed) {
      var url = S.repoUrl ? S.repoUrl + '/commit/' + pub.sha : '';
      s1.append(h('p', { class: 'admin-small' }, 'Commit ', h('span', { class: 'admin-mono', id: 'commit-sha', text: pub.sha }), ' ', url ? ghLink(url, '(view on GitHub)') : null));
      var build = jobText(jobFor(b.jobs, 'build')), dep = jobText(jobFor(b.jobs, 'deploy'));
      var runUrl = b.run && b.run.html_url;
      var s2 = sec('panel-build', kick(2, 'BUILD'), 'Build and deploy'); kids.push(s2);
      if (b.state === 'waiting') s2.append(h('p', { class: 'admin-muted', id: 'build-status', text: 'Waiting for GitHub Actions to start the build…' }));
      else if (b.state === 'norun') s2.append(h('div', { class: 'admin-box admin-box-warn', id: 'build-status' }, 'No build started within two minutes. Your commit is saved. Check the Actions tab of the repository.'));
      else if (b.state === 'unknown') s2.append(h('div', { class: 'admin-box admin-box-warn', id: 'build-status' }, 'Could not read the build status: ' + b.message + ' Check the Actions tab of the repository.'));
      else if (b.state === 'timeout') s2.append(h('div', { class: 'admin-box admin-box-warn', id: 'build-status' }, 'The build is taking longer than 20 minutes. Check it on GitHub.'));
      else {
        s2.append(h('ul', { class: 'admin-steps', id: 'build-steps' }, h('li', { class: build.state, text: 'Build the site and run the checks: ' + build.text }), h('li', { class: dep.state, text: 'Put it on GitHub Pages: ' + dep.text })));
        if (runUrl) s2.append(h('p', { class: 'admin-small' }, ghLink(runUrl, 'Open this run on GitHub')));
      }
      if (b.state === 'success') {
        s2.append(h('div', { class: 'admin-box admin-box-good', id: 'build-status' }, h('strong', { text: 'The build passed and the site is deployed. ' }), 'Your changes are live. Refresh if you do not see them.'));
        s2.append(h('div', { class: 'admin-actions' }, h('button', { class: 'button button-bright', type: 'button', id: 'again', text: 'Done. Add more', onclick: finishToPreview }),
          S.mode === 'real' && pub.topicId ? h('a', { class: 'button', href: 'book.html?b=' + pub.topicId, text: 'View the topic' }) : null));
      }
      if (b.state === 'failed') {
        var which = build.state === 'fail' ? 'The build failed' : 'The deploy failed';
        s2.append(h('div', { class: 'admin-box admin-box-bad', role: 'alert', id: 'build-status' }, h('strong', { text: which + '. ' }),
          build.state === 'fail' ? 'Your commit is on GitHub, but the site was not rebuilt: visitors still see the previous version. Open the run (above) to read the error.' :
            'The build passed but putting it on GitHub Pages failed. Visitors probably still see the previous version. Opening the run and choosing "Re-run failed jobs" often fixes this.'));
        s2.append(undoHelp(pub));
      }
    }
    app.replaceChildren.apply(app, kids);
    syncLinks();
  }

  function undoHelp(pub) {
    var b = S.branch, cmd = 'git fetch\ngit checkout ' + b + '\ngit pull\ngit revert --no-edit ' + pub.sha + '\ngit push';
    return h('div', { class: 'admin-box', id: 'undo' }, h('strong', { text: 'How to undo this upload' }),
      h('p', { text: 'Fix the problem and upload again, or take this commit out with a new commit that reverses it:' }),
      h('code', { class: 'admin-code', id: 'undo-cmd', text: cmd }),
      h('div', { class: 'admin-actions' }, h('button', { class: 'reader-tool', type: 'button', text: 'Copy the commands', onclick: function (e) {
        var btn = e.target; (navigator.clipboard ? navigator.clipboard.writeText(cmd) : Promise.reject()).then(function () { btn.textContent = 'Copied'; }, function () { btn.textContent = 'Select the text and copy it'; });
      } }), h('button', { class: 'reader-tool', type: 'button', text: 'Back to the preview', onclick: finishToPreview })));
  }

  // Reads the repository again. After a successful publish (clearUploads) the session starts clean; after a refusal the uploads and edits are kept.
  function backToPreview(clearUploads, rebuildUploads) {
    var state = S, wasNew = isNew();
    state.stage = 'loading'; render();
    loadSnapshot().then(function (snap) {
      state.snap = snap; state.stage = 'main'; state.pub = null; state.okPublic = false; state.okRemove = false; state.removeFiles = {}; state.audioEdits = {};
      state.detailsEdit = null; state.deleteSections = {}; state.removeAudio = {}; state.deleting = false; state.undo = null; state.renames = {}; state.order = null; closePreview();
      if (clearUploads) {
        state.uploads = []; state.newTopic = { title: '', tagline: '', description: '' };
        if (wasNew) { var made = snap.books.filter(function (b) { return b.managed; }).pop(); state.topicSel = made ? String(made.id) : 'new'; }
      }
      if (state.topicSel !== 'new' && !topicObj()) { var first = snap.books.filter(function (b) { return b.managed; })[0]; state.topicSel = first ? String(first.id) : 'new'; }
      if (rebuildUploads) rebuildAll();
      render(); say('Reloaded from GitHub (' + short(snap.commit) + ').');
    }).catch(function (e) { state.stage = 'main'; state.error = explain(e); render(); });
  }
  // after a publish that went through: a normal publish starts clean; deleting a topic or an undo keeps staged uploads but re-checks them against the new state
  function finishToPreview() { var normal = !S.pub || S.pub.kind === 'normal'; backToPreview(normal, !normal); }

  /* ---- 5. undo the latest admin publish: always on the page */
  function renderUndo() {
    var box = R.undo; if (!box) return; box.replaceChildren();
    var snap = S.snap, eligible = I.isAdminPublish(snap.headMessage) && !I.isAdminUndo(snap.headMessage) && snap.parents.length === 1, u = S.undo;
    box.append(secHead('panel-undo', kick(nos().undo, 'UNDO'), 'Undo last publish'));
    if (!eligible) { box.append(h('p', { class: 'admin-muted', id: 'undo-none', text: 'Nothing to undo.' })); return; }
    var subject = String(snap.headMessage).split('\n')[0];
    var card = h('div', { class: 'practice-card admin-form' }, h('div', { class: 'practice-card-top' }, h('span', { class: 'section-kicker', text: 'LATEST PUBLISH · ' + short(snap.commit) })),
      h('h3', { id: 'undo-subject', text: subject }));
    box.append(card);
    if (!u) { card.append(h('div', { class: 'admin-actions' }, h('button', { class: 'reader-tool', type: 'button', id: 'undo-check', text: 'Undo this publish…', onclick: loadUndo }))); return; }
    if (u.loading) { card.append(h('p', { class: 'admin-muted', text: 'Reading the previous version…' })); return; }
    if (u.error) { card.append(h('div', { class: 'admin-box admin-box-bad', role: 'alert' }, u.error)); return; }
    var plan = u.plan, rep = plan.report;
    if (!plan.ok) { card.append(h('div', { class: 'admin-box admin-box-bad', id: 'undo-blocked' }, h('strong', { text: 'It cannot be undone' }), h('ul', {}, plan.blocked.map(function (m) { return h('li', { text: m }); })))); return; }
    function list(title, items, fmt) { return items.length ? [h('h3', { class: 'admin-subhead admin-subhead-sm', text: title }), h('ul', { class: 'admin-list' }, items.map(function (x) { return h('li', { text: fmt(x) }); }))] : null; }
    card.append(h('div', { class: 'admin-box admin-box-warn', id: 'undo-plan' }, h('strong', { text: 'Undoing it will' }),
      list('Remove these topics', rep.topicsAdded, function (x) { return x.title + ' (topic ' + x.id + ')'; }), list('Bring these topics back', rep.topicsRemoved, function (x) { return x.title + ' (topic ' + x.id + ')'; }),
      list('Remove these sections', rep.sectionsAdded, function (x) { return x.title + ' (' + x.id + ', ' + x.topic + ')'; }), list('Bring these sections back', rep.sectionsRemoved, function (x) { return x.title + ' (' + x.id + ', ' + x.topic + ')'; }),
      list('Restore the earlier chapter order of', rep.order, function (x) { return x.title; }), list('Restore audio links', rep.audio, function (x) { return x.title + (x.to ? ' → ' + x.to : ': no link'); }),
      list('Restore earlier titles', rep.renamed, function (x) { return '"' + x.from + '" → "' + x.to + '"'; }), list('Restore topic details', rep.details, function (x) { return x.topic + ': ' + x.field + ' → "' + x.to + '"'; }),
      h('p', { class: 'admin-small', text: 'It adds a new commit; nothing is erased. Numbers already used are not given out again.' })));
    var ok = h('input', { type: 'checkbox', id: 'ok-undo' }), go = h('button', { class: 'button button-bright', type: 'button', id: 'undo-go', disabled: true, text: 'Undo this publish', onclick: function () { startPublish(plan, plan.ops, { baseTree: u.prevTree, subject: subject, undoOf: snap.commit }); } });
    ok.addEventListener('change', function () { go.disabled = !ok.checked; });
    card.append(h('label', { class: 'admin-check' }, ok, h('span', { text: 'I understand this reverses the changes listed above.' })), h('div', { class: 'admin-actions' }, go));
  }

  function loadUndo() {
    var base = '/repos/' + S.repo + '/git', snap = S.snap, shaOf = {}, prevTree = '';
    S.undo = { loading: true }; renderUndo();
    api('GET', base + '/commits/' + snap.parents[0]).then(function (c) {
      prevTree = c.tree.sha; return api('GET', base + '/trees/' + prevTree + '?recursive=1');
    }).then(function (tree) {
      tree.tree.forEach(function (e) { if (e.type === 'blob') shaOf[e.path] = e.sha; });
      function get(p) { return shaOf[p] == null ? Promise.resolve(null) : api('GET', base + '/blobs/' + shaOf[p], null, true); }
      return Promise.all([get('books.json'), get(I.RETIRED_PATH), get('assets/data/audio-links.js')]);
    }).then(function (got) {
      if (got[0] == null) throw new Error('The previous version has no books.json.');
      var plan = I.planUndo({ head: { message: snap.headMessage, parents: snap.parents, books: snap.books, retired: snap.files[I.RETIRED_PATH] == null ? null : snap.files[I.RETIRED_PATH], audio: snap.files['assets/data/audio-links.js'] }, prev: { books: JSON.parse(got[0]), retired: got[1], audio: got[2] } });
      S.undo = { plan: plan, prevTree: prevTree }; renderUndo();
    }).catch(function (e) { S.undo = { error: explain(e) }; renderUndo(); });
  }

  function unfinished() { return !!((S.stage === 'main' && S.uploads.length) || (S.stage === 'publishing' && S.pub && !S.pub.error && S.pub.build && S.pub.build.state !== 'success')); }
  window.FieldAdminDirty = unfinished;
  window.addEventListener('beforeunload', function (e) { if (unfinished()) { e.preventDefault(); e.returnValue = ''; } });

  render();
})();
