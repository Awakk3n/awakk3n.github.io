/* THE PRODUCT FIELD — Audiobooks: a view of the audiobook automation, on the Admin page.
   A round button opens a full-page pop-up: what is being made now, what every chapter has, and what needs you.

   There is one sign-in: the Admin page's. The automation is a separate, private repository that the same key can reach.
   The same promises as the Admin page (tests/admin-static.js and tests/audiobooks.js check them):
   - this file never has the key. It asks GitHub through the Admin page, which keeps it in memory only
   - the only things it changes: switching one of the automation's two workflows on, and starting it
   - text read from files is only ever shown with textContent
   The one thing remembered in the browser is whether you like the list or the tiles. Pressing play also leaves a short note
   (which chapter, and when) that the chapter page uses once to start the audio there. */
(function () {
  'use strict';
  var I = window.FieldImport;
  var VIEW_KEY = 'field-audiobooks-view', LISTEN_KEY = 'field-listen';
  var MINUTE = 60000, HOUR = 60 * MINUTE;
  // these follow the automation's own rules
  var MOST_AUDIOS = 4, MOST_OLDER = 3, MOST_RETRIES = 3, RETRY_AFTER = 24 * HOUR;
  var LOOK_AGAIN = 15 * MINUTE;      // opening the view does not start another look sooner than this
  var STUCK_AFTER = 15 * MINUTE;     // a run GitHub has not started after this long is not waited for
  var BUSY = /^(queued|in_progress|waiting|pending|requested)$/;
  var CHECK = 'check.yml', FIND = 'find-chapters.yml';

  var host = null;                   // what the Admin page hands over once signed in: { read(path), send(method, path, body, raw), repo, owner, practice, pollMs }
  var repo = '', branch = '', repoUrl = '';   // the automation's
  var site = null;                   // the website: { books, chapters, byId }
  var auto = null;                   // the automation: { jobs, listed, runs, workflows, crons, failure }
  var view = { layout: 'list', book: null, pick: null, asking: null, retry: null, finding: false, trying: false, note: '', error: '' };
  var el = null;                     // the elements, made once
  var timer = 0, toastTimer = 0, resizeTimer = 0, inFlight = null, generation = 0, anchor = null;

  /* ------------------------------------------------------------------ small helpers */
  function h(tag, attrs) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k]; if (v == null || v === false) return;
      if (k === 'class') node.className = v;
      else if (k === 'text') node.textContent = v;
      else node.setAttribute(k, v === true ? '' : v);
    });
    for (var i = 2; i < arguments.length; i++) add(node, arguments[i]);
    return node;
  }
  function add(node, kid) {
    if (kid == null || kid === false) return;
    if (Array.isArray(kid)) kid.forEach(function (k) { add(node, k); });
    else node.appendChild(typeof kid === 'string' || typeof kid === 'number' ? document.createTextNode(String(kid)) : kid);
  }
  function svg(tag, attrs) {
    var node = document.createElementNS('http://www.w3.org/2000/svg', tag);
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    return node;
  }
  // change only what differs, so nothing flickers and no animation starts again when the same news arrives
  function put(node, text) { if (node.textContent !== text) node.textContent = text; }
  function set(node, name, value) {
    if (value == null || value === false) { if (node.hasAttribute(name)) node.removeAttribute(name); } else if (node.getAttribute(name) !== String(value)) node.setAttribute(name, value);
  }
  function classed(node, name) { if (node.getAttribute('class') !== name) node.setAttribute('class', name); }
  function shown(node, yes) { if (node.hidden === yes) node.hidden = !yes; }
  function values(object) { return Object.keys(object || {}).map(function (k) { return object[k]; }); }

  var ICONS = {
    headphones: 'M3 18v-6a9 9 0 0 1 18 0v6M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z',
    send: 'M22 2 11 13M22 2l-7 20-4-9-9-4z',
    film: 'M4 5h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM16 10l6-3v10l-6-3',
    globe: 'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zM2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z',
    clock: 'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zM12 6v6l4 2',
    key: 'M7.5 10.5a5 5 0 1 1 0 10 5 5 0 0 1 0-10zM11 12l10-10M16 7l3 3 3-3-3-3',
    alert: 'M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01',
    close: 'M18 6 6 18M6 6l12 12',
    again: 'M21 12a9 9 0 1 1-2.6-6.4M21 3v6h-6',
    check: 'M20 6 9 17l-5-5',
    moon: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
    wait: 'M12 2a10 10 0 1 1 0 20 10 10 0 0 1 0-20zM12 6v6l4 2',
    list: 'M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01',
    tiles: 'M3 3h7.5v7.5H3zM13.5 3H21v7.5h-7.5zM3 13.5h7.5V21H3zM13.5 13.5H21V21h-7.5z',
    back: 'M19 12H5M12 19l-7-7 7-7',
    sync: 'M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5',
    first: 'M5 3h14M18 13l-6-6-6 6M12 7v14',
    out: 'M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3'
  };
  var SOLID = {
    play: ['M6 3.5v17L20 12z', '0 0 24 24'],
    github: ['M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z', '0 0 16 16']
  };
  function icon(name) {
    var solid = SOLID[name], node = svg('svg', { viewBox: solid ? solid[1] : '0 0 24 24', 'class': solid ? 'ab-solid' : 'ab-line', 'aria-hidden': 'true', focusable: 'false' });
    node.appendChild(svg('path', { d: solid ? solid[0] : ICONS[name] }));
    return node;
  }

  // a button that is only a picture: named for screen readers, and in words when the pointer rests on it
  function tool(tag, attrs, picture, name) {
    attrs['aria-label'] = attrs['aria-label'] || name; attrs['data-tip'] = name;
    if (tag === 'button' && !attrs.type) attrs.type = 'button';
    return h(tag, attrs, icon(picture));
  }
  function picture(node, which, name) {
    if (node.getAttribute('data-icon') !== which) { node.setAttribute('data-icon', which); node.replaceChildren(icon(which)); }
    set(node, 'aria-label', name); set(node, 'data-tip', name);
  }

  function savedLayout() { try { return window.localStorage.getItem(VIEW_KEY) === 'tiles' ? 'tiles' : 'list'; } catch (e) { return 'list'; } }
  function saveLayout(value) { try { window.localStorage.setItem(VIEW_KEY, value); } catch (e) { /* private window: not remembered */ } }
  function leaveNote(id) { try { window.localStorage.setItem(LISTEN_KEY, JSON.stringify({ id: id, at: Date.now() })); } catch (e) { /* private window: the page opens, and you press play there */ } }
  function reducedMotion() { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; }
  function touch() { return window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 700; }
  function clockTime(ms) {
    var d = new Date(ms), text = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    return d.toDateString() === new Date().toDateString() ? text : text + ' ' + d.toLocaleDateString([], { weekday: 'short' });
  }
  function youTube(link) { var found = link && I.parseYouTube(link); return found ? 'https://youtu.be/' + found.id : ''; }

  /* ------------------------------------------------------------------ talking to GitHub (through the Admin page, which holds the key) */
  function problem(status, message) { var e = new Error(message); e.status = status; return e; }
  function call(method, path, body, raw) {
    if (!host) return Promise.reject(problem(0, 'Signed out.'));
    if (!host.practice) return host.send(method, path, body, raw);
    return Promise.resolve().then(function () {                 // the pretend automation of practice mode
      var r = host.practice.handle(method, 'https://api.github.com' + path, {}, body ? JSON.stringify(body) : null);
      if (r.status < 200 || r.status >= 300) throw problem(r.status, 'The practice automation answered ' + r.status);
      return raw ? r.body : (r.body ? JSON.parse(r.body) : null);
    });
  }
  function explain(e) { return e && e.status ? 'GitHub said (' + e.status + '): ' + e.message : String(e && e.message || e); }

  /* ------------------------------------------------------------------ reading */
  function loadSite() {
    var mine = generation;
    return Promise.all([host.read('books.json'), host.read('assets/data/audio-links.js')]).then(function (files) {
      if (mine !== generation) return;
      var audio = I.readAudio(files[1]), byHand = /^[ \t]*window\.FIELD_AUDIO_LINKS\[[ \t]*["'`]([^"'`\]]+)["'`][ \t]*\][ \t]*=/gm, m;
      while ((m = byHand.exec(files[1]))) if (!audio[m[1]]) audio[m[1]] = 'written by hand';
      var books = [], chapters = [], byId = {};
      JSON.parse(files[0]).forEach(function (b) {
        var book = { name: String(b.title || b.slug || 'Book'), chapters: [] };
        (function walk(node) {
          if (!node || typeof node !== 'object') return;
          if (node.id && node.file && node.kind !== 'full-book') {
            var id = String(node.id), number = /\d+/.exec(String(node.num));
            var chapter = { id: id, title: String(node.title || id), num: number ? String(Number(number[0])) : '', words: Number(node.words) || 0, link: audio[id] || '', book: book };
            book.chapters.push(chapter); chapters.push(chapter); byId[id] = chapter;
          }
          Object.keys(node).forEach(function (k) { walk(node[k]); });
        })(b);
        if (book.chapters.length) books.push(book);
      });
      site = { books: books, chapters: chapters, byId: byId };
    });
  }

  function fileOf(path) { return String(path || '').split('@')[0].split('/').pop(); }
  function ours(run) { var f = fileOf(run.path); return f === CHECK || f === FIND; }
  function contents(path) { return call('GET', '/repos/' + repo + '/contents/' + path + '?ref=' + encodeURIComponent(branch), null, true); }

  // Reads the automation. Resolves to true when its list of chapters changed, as the website may have changed with it.
  function loadAuto() {
    var base = '/repos/' + repo, mine = generation, before = auto;
    return Promise.all([
      contents('jobs.json').catch(function (e) { if (e.status === 404) throw problem(404, 'no-jobs'); throw e; }),
      contents('chapters.json').catch(function (e) { if (e.status === 404) return '{}'; throw e; }),
      call('GET', base + '/actions/runs?per_page=20'),
      call('GET', base + '/actions/workflows')
    ]).then(function (r) {
      var next = { jobsText: r[0], listText: r[1], jobs: JSON.parse(r[0]), listed: JSON.parse(r[1]), runs: (r[2].workflow_runs || []).filter(ours), workflows: {}, crons: before ? before.crons : {}, failure: null };
      (r[3].workflows || []).forEach(function (w) { next.workflows[fileOf(w.path)] = w.state; });
      return findFailure(next, before).then(function () {
        if (mine !== generation) return false;
        auto = next;
        return !before || before.jobsText !== next.jobsText || before.listText !== next.listText;
      });
    });
  }
  // When the last finished run failed, says at which step, in plain words.
  function findFailure(next, before) {
    var last = next.runs.filter(function (r) { return r.conclusion === 'success' || r.conclusion === 'failure'; })[0];
    next.lastGood = Boolean(last && last.conclusion === 'success');
    if (!last || last.conclusion !== 'failure') return Promise.resolve();
    if (before && before.failure && before.failure.id === last.id) { next.failure = before.failure; return Promise.resolve(); }
    next.failure = { id: last.id, url: String(last.html_url || ''), text: 'The last run failed' };
    return call('GET', '/repos/' + repo + '/actions/runs/' + last.id + '/jobs').then(function (data) {
      var steps = (data.jobs && data.jobs[0] && data.jobs[0].steps) || [], secretsSeen = false;
      for (var i = 0; i < steps.length; i++) {
        var name = String(steps[i].name);
        if (steps[i].conclusion === 'failure') {
          next.failure.text = /secrets are there/i.test(name) ? 'A secret is missing in the automation repository'
            : secretsSeen && /checkout/i.test(name) ? 'The website key (SITE_TOKEN) was not accepted'
              : /move each chapter/i.test(name) ? 'The last run failed while working on a chapter'
                : 'The last run failed at "' + name + '"';
          return;
        }
        if (/secrets are there/i.test(name)) secretsSeen = true;
      }
    }, function () { /* the plain message stays */ });
  }
  // when each timer runs, read once from the workflow files themselves
  function loadCrons() {
    return Promise.all([CHECK, FIND].map(function (file) {
      return contents('.github/workflows/' + file).then(function (text) {
        var m = /cron:\s*['"](\d+) (?:\*|\*\/(\d+)) \* \* \*['"]/.exec(text);
        if (m && auto) auto.crons[file] = { minute: Number(m[1]), every: Number(m[2] || 1) };
      }, function () { /* without it the times are simply not shown */ });
    }));
  }
  function nextRun(file, after) {
    var cron = auto && auto.crons[file]; if (!cron) return 0;
    var d = new Date(after); d.setUTCMinutes(cron.minute, 0, 0);
    for (var i = 0; i < 48 && (d.getTime() <= after || d.getUTCHours() % cron.every); i++) d.setUTCHours(d.getUTCHours() + 1);
    return d.getTime();
  }

  /* ------------------------------------------------------------------ what it all means */
  function jobs() { return auto ? auto.jobs : {}; }
  function pending(job) { return job.status !== 'done' && !job.stopped; }
  function givenUp(job) { return Boolean(job.stopped && (job.final || job.retries >= MOST_RETRIES)); }
  // The automation's own rule (its src/jobs.js) for whether NotebookLM can be given another audio.
  function unmade(job) { return job.status === 'done' || job.stopped ? [] : (job.notebooks || []).filter(function (u) { return (job.ready || []).indexOf(u) < 0; }); }
  function queuedThere(job) { return unmade(job).some(function (u) { return (job.queued || []).indexOf(u) >= 0; }); }
  function room(job) {
    var all = values(jobs()), count = function (list) { return list.reduce(function (sum, j) { return sum + unmade(j).length; }, 0); };
    if (count(all) >= MOST_AUDIOS) return false;
    if (!job.backlog) return true;
    if (all.some(function (j) { return !j.backlog && pending(j) && j.total > (j.notebooks || []).length; })) return false;
    var older = all.filter(function (j) { return j.backlog; });
    return count(older) < MOST_OLDER && !older.some(queuedThere);
  }
  function mustQueue(job) { return job.status === 'wanted' && !room(job); }
  // all it asked for is made and it has parts left, but they cannot be asked for yet
  function held(job) {
    return job.status === 'generating' && job.total > (job.notebooks || []).length && !unmade(job).length
      && (!room(job) || Boolean(job.backlog && values(jobs()).some(function (j) { return !j.backlog && j.status === 'wanted' && !j.stopped; })));
  }
  function due(job, now) { return pending(job) && !mustQueue(job) && !held(job) && !(job.lookFrom && now < Date.parse(job.lookFrom)); }
  // NotebookLM has it but has not started: all that is still to be made is scheduled there.
  function inQueue(job) { var left = unmade(job); return left.length > 0 && left.every(function (u) { return (job.queued || []).indexOf(u) >= 0; }); }
  function toRedo(chapter) { var redo = auto && auto.listed.redo; return Boolean(redo && chapter.link && redo[chapter.id] === chapter.link); }

  function stateOf(chapter) {
    var job = jobs()[chapter.id];
    if (job && job.status !== 'done') {
      if (job.stopped) return givenUp(job) ? 'stopped' : 'resting';
      if (!chapter.link || chapter.link === job.replaces) return job.status === 'wanted' ? 'queued' : job.status === 'generating' && inQueue(job) ? 'inline' : 'making';
    }
    if (chapter.link) return toRedo(chapter) ? 'redo' : 'done';
    return 'waiting';
  }
  var WORDS = { done: 'Completed', redo: 'Complete, to be made again', waiting: 'Queued', queued: 'Up next', making: 'In Progress', inline: 'Waiting at NotebookLM', resting: 'Stopped, tries again by itself', stopped: 'Stopped, needs you' };
  var ORDER = { stopped: 0, making: 1, inline: 2, queued: 3, resting: 4 };
  // Those in hand: by state, and within one state in the order NotebookLM was asked, so an upload queued behind an older chapter comes after it.
  function items() {
    function rank(c) { return ORDER[stateOf(c)] * 10 + (jobs()[c.id].status === 'uploaded' ? 0 : 1); }
    function asked(c) { return Date.parse(jobs()[c.id].askedAt) || 0; }
    return site.chapters.filter(function (c) { return ORDER[stateOf(c)] !== undefined; }).sort(function (a, b) { return rank(a) - rank(b) || asked(a) - asked(b); });
  }
  // The older chapter NotebookLM is given next: the first without audio in book order, then one to be made again. It is marked on its shelf
  // and nowhere else. None while an upload or a further part waits to be sent, while four are in hand (the fourth shows its own state
  // there), or while the search is switched off.
  function upNext() {
    if (!auto || !site || auto.workflows[FIND] !== 'active') return [];
    var hand = items();
    var before = hand.some(function (c) {
      var job = jobs()[c.id];
      return !job.stopped && (job.status === 'wanted' || job.total > (job.notebooks || []).length);
    });
    if (before || hand.length > 3) return [];
    var open = site.chapters.filter(function (c) { return !jobs()[c.id]; });
    return open.filter(function (c) { return !c.link; }).concat(open.filter(toRedo)).slice(0, 1);
  }
  // A run GitHub is doing, or is about to. One that has only waited, long, with nothing else going on, is not counted: GitHub can leave a
  // run waiting for ever (it happened), and the view would say "working" and refuse to start another. A wait behind a long run is normal.
  function activeRun() {
    if (!auto) return undefined;
    var going = auto.runs.some(function (r) { return r.status === 'in_progress'; });
    return auto.runs.filter(function (r) { return BUSY.test(r.status) && (going || Date.now() - Date.parse(r.created_at) <= STUCK_AFTER); })[0];
  }
  // the newest run, when it is one of those
  function heldRun() { var r = auto && auto.runs[0]; return r && BUSY.test(r.status) && !activeRun() ? r : null; }
  // what a look now could achieve, if anything
  function worthALook(now) {
    var listed = auto.listed, all = values(jobs());
    if (listed.done && listed.left && site.chapters.some(function (c) { return !c.link && !jobs()[c.id] && !(c.id in listed.done) && !(c.id in listed.left); })) return FIND;
    if (all.some(function (j) { return due(j, now); })) return CHECK;
    if (all.some(function (j) { return j.stopped && !givenUp(j) && j.stoppedAt && now - Date.parse(j.stoppedAt) >= RETRY_AFTER; })) return FIND;
    if (!all.some(pending) && site.chapters.some(function (c) { return !jobs()[c.id] && (!c.link || toRedo(c)); })) return FIND;
    return null;
  }

  // the chapter that was asked for: true while GitHub is at it and the automation has said nothing new about it yet
  function retrying(id) { var r = view.retry; return Boolean(r && r.id === id && (view.asking || activeRun()) && stateOf(site.byId[id]) === r.was); }

  /* ------------------------------------------------------------------ doing */
  function ask(file, chapter) {
    if (!auto) return;
    // a chapter asked for by hand goes through even while the view's own look is still on its way; two by hand wait their turn
    if (view.asking && (!chapter || view.asking.chapter)) { if (chapter) toast('Still sending the last request. Try again in a moment.'); return; }
    var base = '/repos/' + repo + '/actions/workflows/' + file, mine = generation;
    var paused = file === FIND && auto.workflows[FIND] !== 'active';
    view.asking = { file: file, at: Date.now(), chapter: chapter || null, before: auto.runs.map(function (r) { return r.id; }) };
    if (chapter && site) view.retry = { id: chapter, was: stateOf(site.byId[chapter]) };
    update();
    var on = auto.workflows[file] === 'active' ? Promise.resolve() : call('PUT', base + '/enable');      // the hourly check switches itself off when nothing is left
    return on.then(function () {
      var body = { ref: branch }; if (chapter) body.inputs = { chapter: chapter };
      return call('POST', base + '/dispatches', body);
    }).then(function () {
      if (mine !== generation) return;
      if (paused) toast('The search was switched off on GitHub. Asking has switched it on again.');
      else if (chapter) toast('Asked. It shows up here in a minute or two.');
      schedule(host.pollMs || 3000);
    }, function (e) {
      if (mine !== generation) return;
      view.asking = null; view.retry = null;
      toast(e.status === 403 ? 'This key can look but not start anything. Give it "Actions: Read and write".' : explain(e));
      update();
    });
  }
  function maybeLook() {
    if (!auto || !site || view.asking || activeRun()) return;
    if (auto.workflows[FIND] !== 'active') return;                 // switching the search off on GitHub pauses the automation, so nothing is started
    var now = Date.now();
    if (auto.runs.some(function (r) { return now - Date.parse(r.created_at) < LOOK_AGAIN; })) return;
    var file = worthALook(now);
    if (file) ask(file);
  }
  function lookNow() {
    if (!auto) return;
    if (view.asking || activeRun()) return toast('GitHub is already working.');
    var all = values(jobs());
    ask(worthALook(Date.now()) || (all.some(pending) ? CHECK : FIND));
    toast('Looking now.');
  }

  function settleAsking() {
    var a = view.asking; if (!a) return;
    // a run that was not there before; not told by the time, as this computer's clock and GitHub's may differ
    var seen = auto.runs.some(function (r) { return fileOf(r.path) === a.file && a.before.indexOf(r.id) < 0; });
    if (seen || Date.now() - a.at > 2 * MINUTE) view.asking = null;
  }
  function isOpen() { return Boolean(el && el.dlg.open); }
  function schedule(soon) {
    clearTimeout(timer); timer = 0;
    if (!host || !auto || document.hidden) return;
    var wait = soon || host.pollMs || (!isOpen() ? 2 * MINUTE : view.asking || activeRun() ? 5000 : 20000);
    timer = setTimeout(refresh, wait);
  }
  function refresh() {
    if (!auto) return Promise.resolve();
    if (inFlight) return inFlight;
    var mine = generation;
    inFlight = loadAuto().then(function (changed) { if (changed) return loadSite(); }).then(function () {
      if (mine !== generation) return;
      view.note = ''; settleAsking(); if (!view.asking && !activeRun()) view.retry = null; update();
    }, function (e) {
      if (mine !== generation) return;
      if (e.status === 401) return forget('GitHub no longer accepts this key (it may have expired or been removed).');
      view.note = explain(e); update();
    }).then(function () { inFlight = null; schedule(); });
    return inFlight;
  }

  function forget(message) {
    repo = ''; auto = null; view.asking = null; view.retry = null; view.note = ''; view.error = message || '';
    clearTimeout(timer); update();
  }

  /* ------------------------------------------------------------------ finding the automation */
  // There is one sign-in. The automation is the private repository, other than the website's, that the same key reaches and that has
  // the automation's job file, so its name is written nowhere in this public site.
  function search() {
    return call('GET', '/user/repos?visibility=private&per_page=100').then(function (list) {
      var names = (list || []).map(function (r) { return String(r.full_name || ''); })
        .filter(function (n) { return n && n.toLowerCase() !== String(host.repo).toLowerCase(); }).slice(0, 20);
      function next(i) {
        if (i >= names.length) return '';
        return call('GET', '/repos/' + names[i] + '/contents/jobs.json', null, true).then(function () { return names[i]; }, function (e) {
          if (e.status === 404 || e.status === 403) return next(i + 1);
          throw e;
        });
      }
      return next(0);
    });
  }
  function find(byHand) {
    if (view.finding || auto) return;
    var mine = generation; view.finding = true; view.error = ''; update();
    (host.practice ? Promise.resolve(host.practice.repo) : search()).then(function (name) {
      if (mine !== generation) return;
      if (name) return connect(name);
      view.finding = false;
      if (byHand) view.error = 'Still can’t reach it. Check both settings, then try again.';
      update();
    }, function (e) {
      if (mine !== generation) return;
      view.finding = false; refuse(explain(e));
    });
  }
  function connect(name) {
    var mine = generation; repo = name; view.finding = true;
    return call('GET', '/repos/' + repo).then(function (info) {
      branch = info.default_branch; repoUrl = String(info.html_url || '');
      return loadAuto();
    }).then(loadCrons).then(loadSite).then(function () {
      if (mine !== generation) return;
      view.finding = false; view.trying = false; update(); schedule(); if (isOpen()) maybeLook();
    }, function (e) {
      if (mine !== generation) return;
      view.finding = false; view.trying = false; auto = null; repo = '';
      refuse(e.message === 'no-jobs' ? 'That repository has no jobs.json. Is it the automation’s?'
        : e.status === 403 ? 'Your key cannot see the automation’s runs. Add “Actions: Read and write” to it.'
          : e.status === 404 ? 'Not found. Check the name, and that your key includes that repository.'
            : explain(e));
    });
  }
  // a name typed by hand, for when the search did not turn the automation up
  function byName(value) {
    var name = String(value || '').trim().replace(/^https?:\/\/github\.com\//, '').replace(/\.git$/, '').replace(/\/$/, '');
    if (!/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(name)) return refuse('Write the repository as owner/name.');
    if (view.finding) return;
    view.error = ''; view.trying = true; connect(name); update();       // the form stays as it is, with what was typed
  }
  function refuse(message) {
    view.error = message;
    update();
  }

  /* ------------------------------------------------------------------ building the page parts (once) */
  function chip(name, action, label) { return h('button', { type: 'button', class: 'ab-round', 'data-do': action, 'aria-label': label, 'data-tip': label }, icon(name), h('i', { class: 'ab-pip', hidden: true })); }
  function build() {
    el = {};
    var ring = svg('svg', { viewBox: '0 0 60 60', 'class': 'ab-ringsmall', 'aria-hidden': 'true' });
    ring.appendChild(svg('circle', { cx: 30, cy: 30, r: 27, 'class': 'ab-track' }));
    el.fabArc = ring.appendChild(svg('circle', { cx: 30, cy: 30, r: 27, 'class': 'ab-arc' }));
    el.fab = h('button', { type: 'button', class: 'ab-fab', id: 'audiobooks', 'aria-haspopup': 'dialog', 'aria-label': 'Audiobooks' }, ring, icon('headphones'), el.dot = h('span', { class: 'ab-dot', hidden: true }));
    el.fab.addEventListener('click', open);

    el.timer = chip('clock', 'timer', 'Timers');
    el.health = chip('key', 'health', 'Last run');
    el.look = chip('sync', 'look', 'Look now');
    el.github = h('a', { class: 'ab-round', target: '_blank', rel: 'noopener noreferrer', 'aria-label': 'Open the runs on GitHub', 'data-tip': 'Open the runs on GitHub', hidden: true }, icon('github'));
    el.close = h('button', { type: 'button', class: 'ab-round', 'data-do': 'close', 'aria-label': 'Close' }, icon('close'));
    var head = h('header', { class: 'ab-head' }, h('h2', { id: 'ab-title' }, icon('headphones'), h('span', { text: 'Audiobooks' })), el.timer, el.health, el.look, el.github, el.close);

    /* the ring: four stops round a circle, and whatever is happening in the middle */
    var big = svg('svg', { viewBox: '0 0 360 360', 'aria-hidden': 'true' });
    big.appendChild(svg('circle', { cx: 180, cy: 180, r: 140, 'class': 'ab-track' }));
    el.arc = big.appendChild(svg('circle', { cx: 180, cy: 180, r: 140, 'class': 'ab-arc', transform: 'rotate(-90 180 180)' }));
    el.parts = big.appendChild(svg('g', {}));
    el.comet = h('div', { class: 'ab-comet', hidden: true });
    el.nodes = [['send', 'Sent to NotebookLM'], ['headphones', 'Audio'], ['film', 'Video on YouTube'], ['globe', 'Link on your site']].map(function (n, i) {
      return h('div', { class: 'ab-node ab-n' + i, 'data-tip': n[1] }, icon(n[0]));
    });
    el.core = h('div', { class: 'ab-core', 'aria-live': 'polite' });
    el.name = h('h3', { class: 'ab-name' });
    el.where = h('p', { class: 'ab-where' });
    el.pager = h('div', { class: 'ab-pager' });
    el.act = h('button', { type: 'button', class: 'ab-act', 'data-do': 'act', hidden: true });
    el.open = h('a', { class: 'ab-act', target: '_blank', rel: 'noopener noreferrer', hidden: true });
    el.actions = h('div', { class: 'ab-actions' }, el.act, el.open);
    el.show = h('div', { class: 'ab-show' }, h('div', { class: 'ab-orbit' }, big, el.comet, el.nodes, el.core), h('div', { class: 'ab-title' }, el.name), el.where, el.pager, el.actions);
    el.stage = h('section', { class: 'ab-stage', 'aria-label': 'What is happening now' }, el.show);

    /* the library */
    el.total = h('b'); el.of = h('span');
    el.list = h('button', { type: 'button', 'data-do': 'list', 'aria-label': 'List view', 'data-tip': 'List' }, icon('list'));
    el.tiles = h('button', { type: 'button', 'data-do': 'tiles', 'aria-label': 'Tile view', 'data-tip': 'Tiles' }, icon('tiles'));
    el.shelves = h('div', { class: 'ab-shelves' });
    el.legend = h('div', { class: 'ab-legend' });
    el.lib = h('section', { class: 'ab-lib', 'aria-label': 'Every chapter' },
      h('div', { class: 'ab-total' }, el.total, h('span', {}, el.of, h('span', { class: 'ab-long', text: 'chapters ' }), 'complete'), h('div', { class: 'ab-views', role: 'group', 'aria-label': 'View' }, el.list, el.tiles)),
      el.shelves, el.legend);

    el.body = h('div', { class: 'ab-body' }, el.stage, el.lib);
    el.tip = h('div', { class: 'ab-tip', hidden: true });
    el.card = h('div', { class: 'ab-card', hidden: true });
    el.toast = h('div', { class: 'ab-toast', role: 'status', hidden: true });
    el.dlg = h('dialog', { class: 'ab', 'aria-labelledby': 'ab-title', tabindex: '-1' }, head, el.body, el.tip, el.card, el.toast);

    el.dlg.addEventListener('click', onClick);
    el.dlg.addEventListener('pointerover', function (e) { if (e.pointerType === 'mouse') showTip(e.target); });
    el.dlg.addEventListener('pointerout', hideTip);
    el.dlg.addEventListener('focusin', function (e) { try { if (e.target.matches(':focus-visible')) showTip(e.target); } catch (x) { /* older browser: no tip on focus */ } });
    el.dlg.addEventListener('focusout', hideTip);
    el.dlg.addEventListener('cancel', function (e) {                // Esc steps back: first the small card, then the open book, then the view
      e.preventDefault();
      if (!el.card.hidden) hideCard();
      else if (view.book !== null) { view.book = null; drawLibrary(); } else close();
    });
    el.dlg.addEventListener('close', closed);
    el.body.addEventListener('scroll', onScroll, { passive: true });
    el.shelves.addEventListener('scroll', onScroll, { passive: true });
    document.body.append(el.fab, el.dlg);
    document.body.classList.add('has-audiobooks');
  }
  function hideFloating() { hideTip(); hideCard(); }
  // The small card closes when its chapter is scrolled away from it. The phone's card sits at the foot of the screen and stays, and a
  // page that only shuffled under the tap (the chapter did not move) keeps its card too.
  function onScroll() {
    hideTip();
    if (el.card.hidden || el.card.classList.contains('sheet')) return;
    var now = anchor && anchor.node.isConnected && anchor.node.getBoundingClientRect();
    if (!now || Math.abs(now.top - anchor.top) > 12 || Math.abs(now.left - anchor.left) > 12) hideCard();
  }

  // while the automation is being looked for, and when the key does not reach it: these stand alone, with nothing about the audiobooks
  function findingScreen() {
    return h('div', { class: 'ab-connect', 'data-screen': 'finding', role: 'status' }, h('div', { class: 'ab-radar' }), h('p', { class: 'ab-fine', text: 'Looking for the automation…' }));
  }
  function setupScreen() {
    var name = h('input', { type: 'text', id: 'ab-repo', autocapitalize: 'off', spellcheck: 'false', placeholder: 'owner/name', 'aria-label': 'Automation repository' });
    if (host.owner) name.value = host.owner + '/';
    var typed = h('form', { class: 'ab-byname' }, name, tool('button', { type: 'submit', class: 'ab-tool' }, 'check', 'Use this name'));
    typed.addEventListener('submit', function (e) { e.preventDefault(); byName(name.value); });
    el.error = h('p', { class: 'ab-error', role: 'alert', hidden: true });
    var steps = h('ol', {},
      h('li', {}, 'Open ', h('a', { href: 'https://github.com/settings/personal-access-tokens', target: '_blank', rel: 'noopener noreferrer', text: 'your GitHub keys' }), ' and pick the one you sign in with.'),
      h('li', { text: 'Repository access: add the audiobook automation.' }),
      h('li', { text: 'Permissions: “Contents” and “Actions”, both Read and write.' }),
      h('li', { text: 'Save, then press the button below.' }));
    return h('div', { class: 'ab-connect', 'data-screen': 'setup' },
      h('span', { class: 'ab-badge' }, icon('key')),
      h('h3', { text: 'Your key can’t reach the automation' }),
      steps, el.error,
      tool('button', { class: 'ab-act ab-again', 'data-do': 'find' }, 'sync', 'Check again'),
      h('details', {}, h('summary', { text: 'Already added? Type its name' }), typed),
      h('p', { class: 'ab-fine', text: 'If GitHub will not let you change the key, make a new one the same way and sign in with it.' }));
  }

  /* ------------------------------------------------------------------ drawing what is known */
  function update() {
    if (!el) return;
    drawButton();
    if (!isOpen()) return;
    drawHead(); drawStage(); drawLibrary();
  }

  function tone() {
    if (!auto || !site) return 'quiet';
    var states = site.chapters.map(stateOf);
    if (states.indexOf('stopped') >= 0) return 'needs';
    return activeRun() || view.asking || states.indexOf('making') >= 0 || states.indexOf('inline') >= 0 || states.indexOf('queued') >= 0 ? 'work' : 'quiet';
  }
  function drawButton() {
    var have = auto && site ? site.chapters.filter(function (c) { return c.link; }).length : 0, all = auto && site ? site.chapters.length : 0;
    var around = 2 * Math.PI * 27, t = tone();
    // The ring says what is going on, not how far along: a turning piece while something is made, whole when it needs you or all is done.
    var part = t === 'work' ? 0.26 : t === 'needs' || (all && have === all) ? 1 : 0;
    set(el.fabArc, 'stroke-dasharray', (around * part).toFixed(1) + ' ' + around.toFixed(1));
    set(el.fabArc, 'data-empty', part ? null : 'true');
    shown(el.dot, Boolean(auto) && t === 'needs');
    set(el.fab, 'data-tone', t);
    set(el.fab, 'aria-label', 'Audiobooks' + (all ? ': ' + have + ' of ' + all + ' chapters complete' : '') + (auto ? (t === 'needs' ? ', needs you' : t === 'work' ? ', working' : ', resting') : ''));
  }

  function pip(button, kind, label) {
    var dot = button.lastChild; shown(dot, Boolean(kind)); classed(dot, 'ab-pip ' + (kind || ''));
    set(button, 'data-tip', label); set(button, 'aria-label', label);
  }
  function drawHead() {
    var on = Boolean(auto);
    [el.timer, el.health, el.look].forEach(function (b) { shown(b, on); });
    shown(el.github, on && !host.practice && /^https:\/\/github\.com\//.test(repoUrl));
    if (!el.github.hidden) set(el.github, 'href', repoUrl + '/actions');
    set(el.dlg, 'data-tone', tone());
    el.dlg.classList.toggle('locked', !on);
    if (!on) return;
    var checkOn = auto.workflows[CHECK] === 'active', next = nextRun(checkOn ? CHECK : FIND, Date.now());
    if (auto.workflows[FIND] !== 'active') pip(el.timer, 'bad', 'Timers are paused: the search is switched off on GitHub');
    else pip(el.timer, '', 'Timers are on' + (next ? ' · next ' + (checkOn ? 'check' : 'search') + ' about ' + clockTime(next) : ''));
    var held = heldRun();
    if (view.note) pip(el.health, 'warn', view.note);
    else if (held) pip(el.health, 'warn', 'GitHub has not started the run of ' + clockTime(Date.parse(held.created_at)) + '. Refresh starts another.');
    else if (auto.failure) pip(el.health, 'bad', auto.failure.text);
    else pip(el.health, '', auto.lastGood ? 'The last run worked' : 'No run has finished yet');
    classed(el.look, 'ab-round' + (view.asking || activeRun() ? ' turning' : ''));
  }

  // what the ring and the words under it should say
  function scene() {
    var now = Date.now(), list = items(), running = Boolean(activeRun());
    var chapter = list.filter(function (c) { return c.id === view.pick; })[0] || list[0];
    if (!chapter) {
      if (view.asking || running) return { list: list, step: -1, kind: 'radar', word: 'Looking…', title: 'Checking for new chapters', where: [running ? 'GitHub is working now' : 'Asking GitHub'] };
      if (site.chapters.every(function (c) { return c.link && !toRedo(c); })) return { list: list, step: 4, kind: 'check', word: 'All done', title: 'Every chapter is complete', where: [] };
      var search = nextRun(FIND, now);
      return { list: list, step: -1, kind: 'moon', word: 'Resting', title: 'Nothing is being made',
        where: [search ? 'Next search about ' + clockTime(search) : ''] };
    }
    var job = jobs()[chapter.id], state = stateOf(chapter), total = job.total || 1, ready = (job.ready || []).length;
    var step = job.status === 'wanted' ? 0 : job.status === 'uploaded' ? 3 : ready >= total && job.ready ? 2 : 1;
    var s = { list: list, chapter: chapter, step: step, title: chapter.title, where: [chapter.book.name + (chapter.num ? ' · Chapter ' + chapter.num : '')], running: running };
    var after = Math.max(now, job.lookFrom ? Date.parse(job.lookFrom) : 0), look = nextRun(CHECK, after);
    var soon = running ? 'GitHub is working now' : heldRun() ? 'GitHub has not started the last run' : look ? 'Next look about ' + clockTime(look) : '';
    if (state === 'stopped') {
      s.kind = 'alert'; s.word = 'Needs you'; s.stop = true; s.where = [String(job.stopped).slice(0, 220)];
      if (job.link) s.link = { url: youTube(job.link), label: 'Open the video' }; else s.action = 'Try again';
    } else if (state === 'resting') {
      s.kind = 'clock'; s.word = 'Trying later'; s.stop = true; s.action = 'Try now';
      s.where.push(job.stoppedAt ? 'By itself after ' + clockTime(Date.parse(job.stoppedAt) + RETRY_AFTER) : 'It tries again by itself');
    } else if (state === 'queued') {
      s.kind = 'send'; s.word = running ? 'Starting' : 'Up next';
      s.where.push(mustQueue(job) ? 'Waits for a free slot' : soon);
    } else if (state === 'inline') {
      s.kind = 'wait'; s.word = 'In queue'; s.where.push(soon);
    } else if (step === 3) {
      s.kind = 'globe'; s.word = 'Adding to site'; s.where.push(soon);
    } else if (step === 2) {
      s.kind = 'film'; s.word = 'Making video'; s.where.push(soon);
    } else {
      s.kind = 'eq'; s.word = running && due(job, now) ? 'Checking' : 'Making audio';
      s.where.push(soon);
    }
    // A long chapter: which parts are in hand, and one arc for each inside the ring.
    if (total > 1 && (state === 'making' || state === 'inline') && step === 1) {
      var urls = job.notebooks || [], from = Math.min(ready + 1, total);
      s.mini = (urls.length > from ? 'parts ' + from + '–' + urls.length : 'part ' + from) + ' of ' + total;
      s.parts = [];
      for (var i = 0; i < total; i++) {
        s.parts.push(!urls[i] ? '' : (job.ready || []).indexOf(urls[i]) >= 0 ? 'made' : (job.queued || []).indexOf(urls[i]) >= 0 ? 'wait' : 'now');
      }
    }
    return s;
  }

  function drawCore(s) {
    var signature = s.kind + '|' + s.word + '|' + (s.mini || '');
    if (el.core.dataset.now === signature) return;
    el.core.dataset.now = signature;
    var picture = s.kind === 'eq' ? h('div', { class: 'ab-eq' }, [0, 1, 2, 3, 4, 5, 6].slice(0, s.mini ? 5 : 7).map(function () { return h('i'); }))
      : s.kind === 'radar' ? h('div', { class: 'ab-radar' })
        : h('div', { class: 'ab-big ' + s.kind }, icon(s.kind));
    el.core.replaceChildren(picture, h('p', { class: 'ab-word', text: s.word }), s.mini ? h('p', { class: 'ab-mini', text: s.mini }) : document.createTextNode(''));
  }
  // a long chapter gets one small arc for each part: made, being made, waiting at NotebookLM, or not asked for yet
  function drawParts(parts) {
    var signature = parts ? parts.join() : '';
    if (el.parts.getAttribute('data-now') === signature) return;
    el.parts.setAttribute('data-now', signature);
    el.parts.replaceChildren();
    if (!parts) return;
    var total = parts.length, radius = 103, each = 360 / total, gap = Math.min(3.5, each / 5);
    function at(angle) { var a = angle * Math.PI / 180; return (180 + radius * Math.sin(a)).toFixed(1) + ' ' + (180 - radius * Math.cos(a)).toFixed(1); }
    for (var i = 0; i < total; i++) {
      el.parts.appendChild(svg('path', { d: 'M ' + at(i * each + gap) + ' A ' + radius + ' ' + radius + ' 0 0 1 ' + at((i + 1) * each - gap), 'class': 'ab-part ' + parts[i] }));
    }
  }

  // A move to another chapter, or to another state, is seen to happen. Only size, position and see-through change, so nothing else shifts.
  function move(node, frames, time, delay) { if (node.animate) node.animate(frames, { duration: time, delay: delay || 0, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }); }
  function come(node, from, delay) { move(node, [{ opacity: 0, transform: from }, { opacity: 1, transform: 'none' }], 420, delay); }
  function animateStage(s) {
    var now = { chapter: s.chapter ? s.chapter.id : '', state: [s.kind, s.word, s.step, s.mini || ''].join('|'), at: s.chapter ? s.list.indexOf(s.chapter) : -1 };
    var was = el.last; el.last = now;
    if (!was || reducedMotion() || (was.chapter === now.chapter && was.state === now.state)) return;
    if (was.chapter !== now.chapter) {                          // another chapter: it slides in from its side, and the ring fills stop by stop
      var side = now.at < was.at ? -1 : 1;
      [el.name, el.where, el.actions].forEach(function (node, i) { come(node, 'translateX(' + side * 40 + 'px)', 60 + i * 50); });
      come(el.core, 'scale(.6)');
      el.nodes.forEach(function (node, i) { come(node, 'scale(.3)', i * 70); });
      move(el.parts, [{ opacity: 0 }, { opacity: 1 }], 420, 150);
    } else {                                                    // the same chapter, a new state: the middle changes over and its stop swells
      come(el.core, 'scale(.7)');
      come(el.where, 'translateY(8px)', 60);
      var node = el.nodes[Math.min(s.step, 3)];
      if (node) move(node, [{ transform: 'scale(1)' }, { transform: 'scale(1.4)', offset: .45 }, { transform: 'scale(1)' }], 560);
    }
  }

  // Under the ring: a dot for each of the first three in hand. Picking one shows that chapter on the ring.
  function drawDots(s) {
    var list = s.chapter ? s.list.slice(0, 3) : [];
    var ids = list.map(function (c) { return c.id; }).join(',');
    if (el.pager.dataset.now !== ids) {
      el.pager.dataset.now = ids;
      el.pager.replaceChildren.apply(el.pager, list.map(function (c) { return h('button', { type: 'button', 'data-do': 'pick', 'data-id': c.id, 'data-tip': c.title }); }));
    }
    Array.prototype.forEach.call(el.pager.children, function (b) {
      var c = site.byId[b.getAttribute('data-id')]; if (!c) return;
      classed(b, stateOf(c)); set(b, 'aria-pressed', String(c === s.chapter));
      set(b, 'aria-label', c.title + '. ' + WORDS[stateOf(c)] + '.');
    });
  }

  function drawStage() {
    if (!auto) {
      var screen = view.finding && !view.trying ? 'finding' : 'setup';
      if (!el.form || !el.form.isConnected || el.form.getAttribute('data-screen') !== screen) {
        if (el.form) el.form.remove();
        el.form = screen === 'finding' ? findingScreen() : setupScreen(); el.stage.appendChild(el.form);
      }
      if (screen === 'setup') {
        put(el.error, view.error); shown(el.error, Boolean(view.error));
        Array.prototype.forEach.call(el.form.querySelectorAll('button'), function (b) { b.disabled = view.trying; });
      }
      shown(el.show, false);
      return;
    }
    if (el.form) { el.form.remove(); el.form = null; el.last = { chapter: null, state: '', at: -1 }; }
    shown(el.show, true);
    if (!site) return;
    var s = scene();
    el.nodes.forEach(function (node, i) { classed(node, 'ab-node ab-n' + i + (i < s.step ? ' past' : i === s.step ? (s.stop ? ' stop' : ' current') : '')); });
    var around = 2 * Math.PI * 140;
    set(el.arc, 'stroke-dasharray', (around * Math.max(0, Math.min(s.step, 4)) / 4).toFixed(1) + ' ' + around.toFixed(1));
    set(el.arc, 'data-empty', s.step > 0 ? null : 'true');
    shown(el.comet, Boolean(s.running && s.chapter && !s.stop));
    drawParts(s.parts);
    drawCore(s);
    put(el.name, s.title);
    var where = s.where.filter(Boolean), signature = where.join('|');
    if (el.where.dataset.now !== signature) { el.where.dataset.now = signature; el.where.replaceChildren.apply(el.where, where.map(function (w) { return h('span', { text: w }); })); }

    drawDots(s);
    shown(el.act, Boolean(s.action));
    if (s.action) {
      var asked = retrying(s.chapter.id);
      picture(el.act, 'again', asked ? 'Asked…' : s.action); el.act.classList.toggle('turning', asked);
      el.act.disabled = asked || Boolean(view.asking && view.asking.chapter); set(el.act, 'data-id', s.chapter.id);
    }
    shown(el.open, Boolean(s.link && s.link.url));
    if (s.link && s.link.url) { set(el.open, 'href', s.link.url); picture(el.open, 'out', s.link.label); }
    animateStage(s);
  }

  /* ------------------------------------------------------------------ the library: shelves (list), covers (tiles), or one open book */
  function count(book) { return book.chapters.filter(function (c) { return c.link; }).length + '/' + book.chapters.length; }
  function height(chapter) { return Math.round(24 + 34 * Math.min(1, Math.sqrt(chapter.words / 20000))); }
  function cell(chapter, numbered) {
    var node = h('button', { type: 'button', class: 'ab-cell', 'data-do': 'chapter', 'data-id': chapter.id }, numbered ? h('span', { text: chapter.num || '•' }) : null);
    node.style.setProperty('--h', height(chapter));
    el.cells.push({ node: node, chapter: chapter });
    return node;
  }
  function shelf(book, index, per, width) {
    var rows = [];
    for (var i = 0; i < book.chapters.length; i += per) {
      var row = h('div', { class: 'ab-spines' }, book.chapters.slice(i, i + per).map(function (c) { return cell(c); }));
      row.style.setProperty('--per', per); row.style.setProperty('--w', width + 'px');
      rows.push(row);
    }
    var tally = h('div', { class: 'ab-count' }); el.counts.push({ node: tally, book: book });
    return h('div', { class: 'ab-shelf' },
      index == null ? null : h('button', { type: 'button', class: 'ab-book', 'data-do': 'book', 'data-book': index, text: book.name }),
      h('div', { class: 'ab-rows' }, rows), index == null ? null : tally);
  }
  function tile(book, index) {
    var mark = h('span', { class: 'ab-mark' }), tally = h('span', { class: 'ab-bc' });
    var node = h('button', { type: 'button', class: 'ab-bk', 'data-do': 'book', 'data-book': index }, h('span', { class: 'ab-bn', text: book.name }), ' ', tally, mark);
    el.covers.push({ node: node, book: book, mark: mark, tally: tally });
    return node;
  }
  function fill(mode, small) {
    el.cells = []; el.covers = []; el.counts = [];
    classed(el.shelves, 'ab-shelves ' + mode + (small ? ' small' : ''));
    var kids;
    if (mode === 'list') kids = site.books.map(function (b, i) { return shelf(b, i, 35, 17); });
    else if (mode === 'tiles') kids = [h('div', { class: 'ab-wall' }, site.books.map(tile))];
    else {
      var book = site.books[view.book], tally = h('span', { class: 'ab-count' });
      el.counts.push({ node: tally, book: book });
      kids = [h('div', { class: 'ab-crumb' }, tool('button', { class: 'ab-back', 'data-do': 'back' }, 'back', 'All books'), h('b', { text: book.name }), tally),
        small ? h('div', { class: 'ab-nums' }, book.chapters.map(function (c) { return cell(c, true); })) : shelf(book, null, 28, 21)];
    }
    el.shelves.replaceChildren.apply(el.shelves, kids);
  }
  function drawLibrary() {
    shown(el.lib, Boolean(auto));          // until the automation is connected the view is its sign-in, with nothing about the audiobooks
    if (!auto) {
      if (el.shelves.firstChild) { hideFloating(); el.shelves.replaceChildren(); el.shelves.dataset.now = ''; el.cells = []; el.covers = []; el.counts = []; el.total.textContent = ''; el.of.textContent = ''; }
      return;
    }
    if (!site) { put(el.of, 'Reading your website…'); return; }
    if (view.book !== null && !site.books[view.book]) view.book = null;
    var mode = view.book !== null ? 'one' : view.layout, small = touch();
    var signature = mode + '|' + view.book + '|' + small + '|' + site.books.map(function (b) { return b.name + ':' + b.chapters.map(function (c) { return c.id + '.' + c.words; }).join(); }).join(';');
    if (el.shelves.dataset.now !== signature) {                   // built only when the shape changes, so scrolling and animations are left alone
      el.shelves.dataset.now = signature;
      // Side by side, the library is centred: so that the count and the view switch stay put, the other views take the list's height.
      var tall = 0;
      el.shelves.style.height = '';
      if (mode !== 'list' && window.innerWidth >= 1000) { fill('list', small); tall = parseFloat(window.getComputedStyle(el.shelves).height) || 0; }
      fill(mode, small);
      if (tall) el.shelves.style.height = Math.max(tall, 200) + 'px';
      el.shelves.scrollTop = 0;
    }
    // A finished chapter has the website read afresh, which makes new chapter and book objects: the shelves are pointed at those.
    el.cells.forEach(function (it) { it.chapter = site.byId[it.chapter.id]; });
    el.counts.concat(el.covers).forEach(function (it) { it.book = site.byId[it.book.chapters[0].id].book; });
    var line = upNext();
    el.cells.forEach(function (it) {
      var state = stateOf(it.chapter);
      var asked = retrying(it.chapter.id), at = line.indexOf(it.chapter);
      classed(it.node, 'ab-cell ' + state + (at >= 0 ? ' next' : '') + (asked ? ' asked' : ''));
      set(it.node, 'aria-label', it.chapter.book.name + ', chapter ' + it.chapter.num + ': ' + it.chapter.title + '. ' + WORDS[state] + (at >= 0 ? ', up next' : '') + (asked ? ', asked again' : '') + '.');
    });
    el.counts.forEach(function (it) { put(it.node, count(it.book)); });
    el.covers.forEach(function (it) {
      var states = it.book.chapters.map(stateOf), have = it.book.chapters.filter(function (c) { return c.link; }).length;
      var kind = states.indexOf('stopped') >= 0 ? 'stuck' : states.indexOf('making') >= 0 || states.indexOf('inline') >= 0 || states.indexOf('queued') >= 0 ? 'busy' : have === it.book.chapters.length ? 'full' : '';
      classed(it.node, 'ab-bk ' + kind);
      it.node.style.setProperty('--p', Math.round(100 * have / it.book.chapters.length) + '%');
      put(it.tally, count(it.book));
      set(it.node, 'aria-label', it.book.name + ': ' + count(it.book) + ' chapters complete' + (kind === 'busy' ? ', being worked on' : kind === 'stuck' ? ', needs you' : ''));
      if (it.mark.dataset.now !== kind) {
        it.mark.dataset.now = kind;
        it.mark.replaceChildren.apply(it.mark, kind === 'busy' ? [h('span', { class: 'ab-eq' }, h('i'), h('i'), h('i'))] : kind === 'stuck' ? [icon('alert')] : kind === 'full' ? [icon('check')] : []);
      }
    });
    var have = site.chapters.filter(function (c) { return c.link; }).length;
    put(el.total, String(have)); put(el.of, 'of ' + site.chapters.length + ' ');
    set(el.list, 'aria-pressed', String(view.layout === 'list')); set(el.tiles, 'aria-pressed', String(view.layout === 'tiles'));
    var finding = Boolean((view.asking && view.asking.file === FIND) || (activeRun() && fileOf(activeRun().path) === FIND));
    el.lib.classList.toggle('looking', finding && !(view.retry && retrying(view.retry.id)));

    var used = {}; site.chapters.forEach(function (c) { used[stateOf(c)] = true; });
    var keys = [['done', 'Completed'], ['making', 'In Progress']];
    if (used.stopped) keys.push(['stopped', 'Needs you']);
    keys.push(['waiting', 'Queued']);
    if (used.redo) keys.push(['redo', 'To redo']);
    var legend = keys.map(function (k) { return k[0]; }).join();
    if (el.legend.dataset.now !== legend) { el.legend.dataset.now = legend; el.legend.replaceChildren.apply(el.legend, keys.map(function (k) { return h('span', {}, h('i', { class: k[0] }), k[1]); })); }
    // covers do not show these two; they keep their room, so nothing moves
    keys.forEach(function (k, i) { el.legend.children[i].classList.toggle('off', mode === 'tiles' && /^(waiting|redo)$/.test(k[0])); });
  }

  /* ------------------------------------------------------------------ hover label, small card, message */
  function place(box, target) {
    var r = target.getBoundingClientRect(), w = box.offsetWidth, tall = box.offsetHeight;
    box.style.left = Math.round(Math.min(window.innerWidth - w - 8, Math.max(8, r.left + r.width / 2 - w / 2))) + 'px';
    box.style.top = Math.round(r.top - tall - 12 > 8 ? r.top - tall - 12 : r.bottom + 12) + 'px';
  }
  function says(state) { return state === 'done' ? '' : state === 'redo' ? 'To be made again' : WORDS[state]; }     // audio shows as a play button, not in words
  function hideTip() { if (el) shown(el.tip, false); }
  function hideCard() { if (el && !el.card.hidden) { shown(el.card, false); hideTip(); } }
  function showTip(target) {
    if (touch()) return;
    var node = target.closest && target.closest('.ab-cell,[data-tip]'); if (!node || (!el.card.hidden && !el.card.contains(node))) return;
    if (node.classList.contains('ab-cell')) {
      var c = site.byId[node.getAttribute('data-id')];
      var line = [c.num ? 'Chapter ' + c.num : '', says(stateOf(c))].filter(Boolean).join(' · ');
      el.tip.replaceChildren(h('b', { text: c.title }), line ? h('span', { text: line }) : document.createTextNode(''));
    } else el.tip.replaceChildren(document.createTextNode(node.getAttribute('data-tip')));
    shown(el.tip, true); place(el.tip, node);
  }
  function showCard(node) {
    var c = site.byId[node.getAttribute('data-id')], state = stateOf(c), job = jobs()[c.id], actions = [];
    hideTip();
    // audio on the site plays on the chapter's own page; a video that is not linked there yet can only be opened on YouTube
    if (c.link) actions.push(tool('a', { class: 'ab-tool ab-listen', href: 'read.html?chapter=' + encodeURIComponent(c.id), target: '_blank', rel: 'noopener', 'data-do': 'listen', 'data-id': c.id, 'aria-label': 'Play: ' + c.title }, 'play', 'Play'));
    var video = job && (state === 'stopped' || !c.link) ? youTube(job.link) : '';
    if (video) actions.push(tool('a', { class: 'ab-tool ab-go', href: video, target: '_blank', rel: 'noopener noreferrer' }, 'out', 'Open the video'));
    else if (auto && state === 'waiting') actions.push(tool('button', { class: 'ab-tool ab-go', 'data-do': 'make', 'data-id': c.id }, 'first', 'Make next'));
    else if (auto && (state === 'stopped' || state === 'resting')) actions.push(tool('button', { class: 'ab-tool ab-go', 'data-do': 'make', 'data-id': c.id }, 'again', 'Try again'));
    var words = h('div', { class: 'ab-card-words' }, h('b', { text: c.title }), h('span', { text: c.book.name + (c.num ? ' · Chapter ' + c.num : '') }), says(state) ? h('span', { text: says(state) }) : document.createTextNode(''));
    el.card.replaceChildren(words, h('div', { class: 'ab-card-actions' }, actions));
    shown(el.card, true);
    el.card.classList.toggle('sheet', window.innerWidth < 600);
    if (el.card.classList.contains('sheet')) { el.card.style.left = ''; el.card.style.top = ''; } else place(el.card, node);
    var spot = node.getBoundingClientRect(); anchor = { node: node, top: spot.top, left: spot.left };
    if (job && ORDER[state] !== undefined) { view.pick = c.id; drawStage(); }
  }
  function toast(message) {
    if (!el) return;
    put(el.toast, message); shown(el.toast, true);
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { shown(el.toast, false); }, 5000);
  }

  function onClick(e) {
    if (e.target === el.dlg) {                                                           // a click on the dimmed page around the pop-up closes it
      var r = el.dlg.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close();
      return;
    }
    var node = e.target.closest('[data-do]'), what = node && node.getAttribute('data-do');
    if (!e.target.closest('.ab-card') && what !== 'chapter') hideCard();
    // on a phone or tablet the spines are too thin to tap one by one: tapping a shelf opens its book
    if (!what || what === 'chapter') {
      var row = view.book === null && touch() && e.target.closest('.ab-shelf');
      if (row) { var title = row.querySelector('.ab-book'); view.book = Number(title.getAttribute('data-book')); hideFloating(); drawLibrary(); return; }
    }
    if (!what) return;
    if (what === 'close') close();
    else if (what === 'list' || what === 'tiles') { view.layout = what; view.book = null; saveLayout(what); hideFloating(); drawLibrary(); }
    else if (what === 'book') { view.book = Number(node.getAttribute('data-book')); hideTip(); drawLibrary(); var back = el.shelves.querySelector('.ab-back'); if (back) back.focus({ preventScroll: true }); }
    else if (what === 'back') { view.book = null; drawLibrary(); }
    else if (what === 'chapter') showCard(node);
    else if (what === 'pick') { view.pick = node.getAttribute('data-id'); drawStage(); }
    else if (what === 'listen') leaveNote(node.getAttribute('data-id'));       // the link itself opens the page
    else if (what === 'act' || what === 'make') { hideCard(); ask(FIND, node.getAttribute('data-id')); }
    else if (what === 'look') lookNow();
    else if (what === 'find') find(true);
    else if (what === 'timer') toast(node.getAttribute('data-tip'));
    else if (what === 'health') {
      if (auto.failure && !view.note && !heldRun() && !host.practice && /^https:\/\/github\.com\//.test(auto.failure.url)) window.open(auto.failure.url, '_blank', 'noopener,noreferrer');
      else toast(node.getAttribute('data-tip'));
    }
  }

  /* ------------------------------------------------------------------ opening and closing */
  function particles(into) { if (window.FieldParticles && window.FieldParticles.host) window.FieldParticles.host(into); }
  // grows out of the round button; only size and see-through are animated, which stays smooth even on a phone
  function motion(opening) {
    if (reducedMotion() || !el.dlg.animate) return null;
    var f = el.fab.getBoundingClientRect(), d = el.dlg.getBoundingClientRect();
    el.dlg.style.transformOrigin = Math.round(f.left + f.width / 2 - d.left) + 'px ' + Math.round(f.top + f.height / 2 - d.top) + 'px';
    var small = { opacity: 0, transform: 'scale(.9)' }, whole = { opacity: 1, transform: 'scale(1)' };
    el.dlg.classList.toggle('closing', !opening);
    return el.dlg.animate(opening ? [small, whole] : [whole, small], { duration: opening ? 300 : 190, easing: opening ? 'cubic-bezier(.2,.8,.2,1)' : 'cubic-bezier(.4,0,1,1)', fill: opening ? 'none' : 'forwards' });
  }
  function open() {
    if (el.dlg.open) return;
    view.book = null; view.pick = null; view.layout = savedLayout(); el.last = null;      // opening has its own movement
    el.dlg.classList.remove('closing');
    el.dlg.showModal();
    var root = document.documentElement;
    root.classList.toggle('ab-gutter', window.innerWidth > root.clientWidth);      // keeps the scrollbar's room, if there is a scrollbar
    root.classList.add('ab-open');
    update();
    // the field is taken once the view has grown, so nothing behind it changes meanwhile
    var grown = motion(true), take = function () { if (el && el.dlg.open && !el.closing) particles(el.dlg); };
    if (grown) grown.onfinish = take; else take();
    el.dlg.focus({ preventScroll: true });
    el.body.scrollTop = 0; el.shelves.scrollTop = 0;
    var mine = generation;
    // a fresh reading of the website and the automation; then, if nothing is running, a look is started
    loadSite().then(function () { if (mine === generation) update(); }, function (e) { if (mine === generation) toast(explain(e)); });
    if (auto) refresh().then(function () { if (mine === generation && isOpen()) maybeLook(); });
    else find();                          // looked for again each time, in case the key was changed meanwhile
  }
  function close() {
    if (!el.dlg.open || el.closing) return;
    hideFloating();
    var going = motion(false);
    if (!going) { el.dlg.close(); return; }
    el.closing = true;
    var parts = el;
    going.onfinish = function () { parts.closing = false; parts.dlg.close(); going.cancel(); };
  }
  function closed() {
    document.documentElement.classList.remove('ab-open', 'ab-gutter');
    particles(null);
    if (!el) return;
    shown(el.toast, false);
    el.fab.focus({ preventScroll: true });
    schedule();
  }

  /* ------------------------------------------------------------------ what the Admin page calls */
  function attach(handed) {
    if (host) { host = handed; return; }
    host = handed;
    view = { layout: savedLayout(), book: null, pick: null, asking: null, retry: null, finding: false, trying: false, note: '', error: '' };
    build();
    var mine = generation;
    find();
  }
  function detach() {
    if (!host) return;
    generation++;
    clearTimeout(timer); clearTimeout(toastTimer); inFlight = null;
    if (el) { if (el.dlg.open) el.dlg.close(); particles(null); el.dlg.remove(); el.fab.remove(); el = null; }
    document.documentElement.classList.remove('ab-open', 'ab-gutter'); document.body.classList.remove('has-audiobooks');
    host = null; repo = ''; branch = ''; repoUrl = ''; site = null; auto = null;
  }

  document.addEventListener('visibilitychange', function () { if (document.hidden) { clearTimeout(timer); } else if (auto) refresh(); });
  window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (!isOpen()) return;
      hideFloating();
      if (el.shelves.style.height) el.shelves.dataset.now = '';      // measured for the old size
      drawLibrary();
    }, 150);
  }, { passive: true });

  // The Admin page has just published: the automation is asked to look now, so that a new chapter does not wait for its next
  // search. Left alone when that search is switched off on GitHub, which pauses the automation.
  function published() {
    if (!auto || auto.workflows[FIND] !== 'active') return;
    view.asking = null;                  // a look already on its way may have read the website before this publish
    loadSite().then(update, function () { /* read again when the view next opens */ });
    ask(FIND);
  }

  window.FieldAudiobooks = { attach: attach, detach: detach, published: published };
})();
