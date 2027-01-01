/* A pretend audiobook automation, for the Admin page's "Practice mode" and for tests/audiobooks.js.
   It speaks just enough of the GitHub REST API of the automation repository for assets/js/audiobooks.js.
   Everything lives in memory; nothing real is touched. Not part of the published site (tests/ is left out of the deploy).

   FakeAutomation.create({ books: books.json text, audio: audio-links.js text, readAudio, owner, repo, key, speed, empty })
     .handle(method, url, headers, bodyText) -> { status, body }
   A started run is queued, then working, then finished, a few seconds apart ("speed" milliseconds each). */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FakeAutomation = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  var HOUR = 3600000;

  function create(opts) {
    var owner = opts.owner || 'practice', repo = opts.repo || 'automation', speed = opts.speed || 3000;
    var base = '/repos/' + owner + '/' + repo;
    var audio = opts.readAudio(opts.audio), chapters = [];
    (function walk(node) {
      if (!node || typeof node !== 'object') return;
      if (node.id && node.file && node.kind !== 'full-book') chapters.push({ id: node.id, title: node.title, words: node.words || 0, link: audio[node.id] });
      Object.keys(node).forEach(function (k) { walk(node[k]); });
    })(JSON.parse(opts.books));
    var bare = chapters.filter(function (c) { return !c.link; });
    var longs = chapters.filter(function (c) { return c.link && c.words > 12000; });
    function iso(offset) { return new Date(Date.now() + (offset || 0)).toISOString(); }

    var jobs = {};
    if (!opts.empty) {
      if (bare[0]) jobs[bare[0].id] = { status: 'generating', backlog: true, when: 'now', total: 1, notebooks: ['n1'], ready: [], askedAt: iso(-HOUR / 6), lookFrom: iso(HOUR / 3) };
      if (bare[1]) jobs[bare[1].id] = { status: 'generating', stopped: 'no audio a day after asking', stoppedAt: iso(-72 * HOUR), retries: 3, total: 1, notebooks: ['n2'] };
      if (longs[0]) jobs[longs[0].id] = { status: 'generating', backlog: true, when: 'later', total: 7, notebooks: ['a', 'b', 'c', 'd'], ready: ['a', 'b'], replaces: longs[0].link, askedAt: iso(-2 * HOUR), lookFrom: iso(2 * HOUR) };
    }
    var newest = chapters.filter(function (c) { return c.link; })[0];
    if (newest && !opts.empty) jobs[newest.id] = { status: 'done', link: newest.link, askedAt: iso(-6 * HOUR) };
    var listed = { done: {}, left: {}, redo: {} };
    chapters.forEach(function (c) { listed[c.link ? 'done' : 'left'][c.id] = c.title; });
    longs.forEach(function (c) { listed.redo[c.id] = c.link; });
    var workflows = { 'check.yml': 'active', 'find-chapters.yml': 'active' };
    var runs = [], nextId = 100, log = [];
    function addRun(file, chapter, done) {
      var run = { id: ++nextId, file: file, chapter: chapter || '', started: Date.now(), created_at: iso(done ? -40 * 60000 : 0), status: done ? 'completed' : 'queued', conclusion: done ? 'success' : null };
      runs.unshift(run); return run;
    }
    addRun('check.yml', '', true);

    // what a finished run leaves behind
    function apply(run) {
      if (run.file === 'find-chapters.yml') {
        if (!run.chapter) return;
        var job = jobs[run.chapter];
        if (job) { delete job.stopped; delete job.stoppedAt; delete job.retries; delete job.lookFrom; job.status = 'wanted'; job.notebooks = []; job.ready = []; }
        else jobs[run.chapter] = { status: 'wanted' };
        if (workflows['check.yml'] !== 'active') workflows['check.yml'] = 'active';
        addRun('check.yml');
        return;
      }
      Object.keys(jobs).forEach(function (id) {
        var j = jobs[id]; if (j.stopped || j.status === 'done') return;
        if (j.status === 'wanted') { j.status = 'generating'; j.when = 'now'; j.total = j.total || 1; j.notebooks = ['x']; j.ready = []; j.askedAt = iso(); j.lookFrom = iso(HOUR / 2); }
        else if (j.status === 'generating' && (j.ready || []).length < (j.total || 1)) j.ready = (j.ready || []).concat('r' + (j.ready || []).length);
        else if (j.status === 'generating') { j.status = 'uploaded'; j.link = 'https://youtu.be/PRACTICE_01'; }
      });
    }
    function advance() {
      runs.slice().reverse().forEach(function (run) {
        if (run.status === 'completed') return;
        var age = Date.now() - run.started;
        if (age >= speed * 3) { run.status = 'completed'; run.conclusion = 'success'; apply(run); }
        else run.status = age >= speed ? 'in_progress' : 'queued';
      });
    }
    function json(status, value) { return { status: status, body: value === undefined ? '' : JSON.stringify(value) }; }
    var CRONS = { 'check.yml': '37 * * * *', 'find-chapters.yml': '53 */6 * * *' };

    var api = { jobs: jobs, runs: runs, workflows: workflows, log: log, listed: listed, repo: owner + '/' + repo };
    api.handle = function (method, url, headers, bodyText) {
      var u = new URL(url, 'https://api.github.com'), p = u.pathname, m;
      var body = bodyText ? JSON.parse(bodyText) : null;
      log.push({ method: method, path: p, body: body, auth: (headers || {}).authorization || '' });
      if (opts.key && (headers || {}).authorization !== 'Bearer ' + opts.key) return json(401, { message: 'Bad credentials' });
      if (p !== base && p.indexOf(base + '/') !== 0) return json(404, { message: 'Not Found' });
      var rest = p.slice(base.length);
      advance();
      if (rest === '' && method === 'GET') return json(200, { full_name: owner + '/' + repo, default_branch: 'main', private: true, html_url: 'https://github.com/' + owner + '/' + repo });
      if (rest === '/contents/jobs.json') return json(200, jobs);
      if (rest === '/contents/chapters.json') return json(200, listed);
      if ((m = /^\/contents\/\.github\/workflows\/(.+)$/.exec(rest)) && CRONS[m[1]]) return { status: 200, body: "on:\n  schedule:\n    - cron: '" + CRONS[m[1]] + "'\n" };
      if (rest === '/actions/runs' && method === 'GET') {
        return json(200, { workflow_runs: runs.map(function (r) { return { id: r.id, path: '.github/workflows/' + r.file, status: r.status, conclusion: r.conclusion, created_at: r.created_at, html_url: 'https://github.com/' + owner + '/' + repo + '/actions/runs/' + r.id }; }) });
      }
      if (/^\/actions\/runs\/\d+\/jobs$/.test(rest)) return json(200, { jobs: [{ steps: [{ name: 'Check the secrets are there', conclusion: 'success' }, { name: 'Move each chapter on', conclusion: 'failure' }] }] });
      if (rest === '/actions/workflows' && method === 'GET') return json(200, { workflows: Object.keys(workflows).map(function (f) { return { path: '.github/workflows/' + f, state: workflows[f] }; }) });
      if ((m = /^\/actions\/workflows\/([^/]+)\/enable$/.exec(rest)) && method === 'PUT') { workflows[m[1]] = 'active'; return { status: 204, body: '' }; }
      if ((m = /^\/actions\/workflows\/([^/]+)\/dispatches$/.exec(rest)) && method === 'POST') {
        if (workflows[m[1]] !== 'active') return json(422, { message: 'Cannot trigger a workflow_dispatch on a disabled workflow' });
        addRun(m[1], body && body.inputs && body.inputs.chapter);
        return { status: 204, body: '' };
      }
      return json(404, { message: 'Not Found (the practice automation does not know ' + method + ' ' + p + ')' });
    };
    return api;
  }
  return { create: create };
});
