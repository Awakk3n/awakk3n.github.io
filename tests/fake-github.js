/* A pretend GitHub, for trying the admin page without touching the real repository.
   It speaks just enough of the GitHub REST API for admin.html: repo, branch, git trees/commits/refs, file contents,
   and Actions runs/jobs. Everything lives in memory and is gone when the page is closed.

   Used in two places (this file is NOT part of the published site; tests/ is left out of the deploy):
     - the admin page's "Practice mode" on localhost  (loaded in the browser as  window.FakeGitHub)
     - tests/admin.js, which answers the page's requests to api.github.com from Node (module.exports)

   FakeGitHub.create({ owner, repo, branch, files: {path: text}, token, runs: { delayPolls, outcome } })
     .handle(method, url, headers, bodyText) -> { status, headers, body }      (body is a string)
   Knobs for rehearsing:  state.outcome = 'success' | 'build-fails' | 'deploy-fails';  state.raceBeforeNextPush() simulates someone else pushing. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FakeGitHub = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var hexCounter = 0;
  function sha(label) { hexCounter++; var h = (hexCounter * 2654435761 >>> 0).toString(16); return (label + h + '0000000000000000000000000000000000000000').replace(/[^0-9a-f]/g, 'a').slice(0, 40); }
  function json(status, obj, extra) { return { status: status, headers: Object.assign({ 'content-type': 'application/json; charset=utf-8' }, extra || {}), body: JSON.stringify(obj) }; }
  function text(status, body) { return { status: status, headers: { 'content-type': 'text/plain; charset=utf-8' }, body: body }; }

  function create(opts) {
    opts = opts || {};
    var owner = opts.owner || 'practice', repo = opts.repo || 'site', branch = opts.branch || 'main', token = opts.token || null;
    var blobs = {};                      // sha -> text
    var trees = {};                      // sha -> { path: {sha, mode} }   (flat: every file of that snapshot)
    var commits = {};                    // sha -> { tree, parents, message }
    var refs = {};                       // 'heads/main' -> sha
    var runs = [];                       // { id, head_sha, polls, outcome }
    var log = [];                        // every request, for tests: {method, path, body}
    var api = { outcome: opts.outcome || 'success', delayPolls: opts.delayPolls == null ? 1 : opts.delayPolls, pushAccess: opts.pushAccess !== false,
      actionsAccess: opts.actionsAccess !== false, protectedBranch: !!opts.protectedBranch, log: log, blobs: blobs, trees: trees, commits: commits, refs: refs, runs: runs, race: null };

    function putBlob(textValue) { var s = sha('b'); blobs[s] = textValue; return s; }
    var snapshot = {};
    Object.keys(opts.files || {}).forEach(function (p) { snapshot[p] = { sha: putBlob(opts.files[p]), mode: '100644' }; });
    var rootTree = sha('t'); trees[rootTree] = snapshot;
    var first = sha('c'); commits[first] = { tree: rootTree, parents: [], message: 'Initial snapshot' };
    refs['heads/' + branch] = first;

    api.head = function () { return refs['heads/' + branch]; };
    api.fileAt = function (commitSha, path) { var t = trees[commits[commitSha].tree][path]; return t ? blobs[t.sha] : undefined; };
    api.headFiles = function () { var out = {}, t = trees[commits[api.head()].tree]; Object.keys(t).forEach(function (p) { out[p] = blobs[t[p].sha]; }); return out; };
    // someone else pushes to the branch right before the next PATCH of the ref
    api.raceBeforeNextPush = function () { api.race = true; };
    api.pushOther = function () { pushOther(); };
    function pushOther() {
      var parent = commits[api.head()], t = Object.assign({}, trees[parent.tree]);
      t['elsewhere.txt'] = { sha: putBlob('someone else was here'), mode: '100644' };
      var ts = sha('t'); trees[ts] = t; var cs = sha('c'); commits[cs] = { tree: ts, parents: [api.head()], message: 'A change made elsewhere' }; refs['heads/' + branch] = cs;
    }

    function authFail(headers) {
      var h = headers || {}, auth = h.authorization || h.Authorization || '';
      if (token && auth !== 'Bearer ' + token && auth !== 'token ' + token) return json(401, { message: 'Bad credentials' });
      return null;
    }

    api.handle = function (method, url, headers, bodyText) {
      var u = new URL(url, 'https://api.github.com'), p = u.pathname, body = null;
      if (bodyText) { try { body = JSON.parse(bodyText); } catch (e) { return json(400, { message: 'Problems parsing JSON' }); } }
      log.push({ method: method, path: p + u.search, body: body, headers: headers || {} });
      var bad = authFail(headers); if (bad) return bad;
      var base = '/repos/' + owner + '/' + repo, m;
      // the repositories this key reaches: the Audiobooks view looks through them for the private automation
      if (p === '/user/repos' && method === 'GET') return json(200, [{ full_name: owner + '/' + repo }]);
      if (p !== base && p.indexOf(base + '/') !== 0) return json(404, { message: 'Not Found' });
      var rest = p.slice(base.length);

      if ((m = /^\/contents\/(.+)$/.exec(rest)) && method === 'GET') {
        var file = api.fileAt(api.head(), decodeURIComponent(m[1]));
        return file === undefined ? json(404, { message: 'Not Found' }) : text(200, file);
      }
      if (rest === '' && method === 'GET') return json(200, { full_name: owner + '/' + repo, default_branch: branch, private: false, permissions: { admin: false, push: api.pushAccess, pull: true }, html_url: 'https://github.com/' + owner + '/' + repo });
      if (/^\/git\/ref\/heads\/(.+)$/.test(rest) && method === 'GET') {
        var name = decodeURIComponent(/^\/git\/ref\/heads\/(.+)$/.exec(rest)[1]), s = refs['heads/' + name];
        return s ? json(200, { ref: 'refs/heads/' + name, object: { sha: s, type: 'commit' } }) : json(404, { message: 'Not Found' });
      }
      if ((m = /^\/git\/commits\/([0-9a-f]+)$/.exec(rest)) && method === 'GET') {
        var c = commits[m[1]]; return c ? json(200, { sha: m[1], tree: { sha: c.tree }, parents: c.parents.map(function (x) { return { sha: x }; }), message: c.message }) : json(404, { message: 'Not Found' });
      }
      if ((m = /^\/git\/trees\/([0-9a-f]+)$/.exec(rest)) && method === 'GET') {
        var t = trees[m[1]]; if (!t) return json(404, { message: 'Not Found' });
        return json(200, { sha: m[1], truncated: false, tree: Object.keys(t).sort().map(function (path) { return { path: path, mode: t[path].mode, type: 'blob', sha: t[path].sha, size: blobs[t[path].sha].length }; }) });
      }
      if ((m = /^\/git\/blobs\/([0-9a-f]+)$/.exec(rest)) && method === 'GET') {
        var b = blobs[m[1]]; if (b == null) return json(404, { message: 'Not Found' });
        if (/raw/.test((headers || {}).accept || (headers || {}).Accept || '')) return text(200, b);
        return json(200, { sha: m[1], encoding: 'utf-8', content: b });
      }
      if (rest === '/git/trees' && method === 'POST') {
        if (!api.pushAccess) return json(403, { message: 'Resource not accessible by personal access token' });
        var baseTree = trees[body.base_tree]; if (!baseTree) return json(422, { message: 'base_tree does not exist' });
        var nt = Object.assign({}, baseTree);
        for (var i = 0; i < (body.tree || []).length; i++) {
          var e = body.tree[i];
          if (e.sha === null) { if (!nt[e.path]) return json(422, { message: 'GitRPC::BadObjectState: cannot delete ' + e.path + ', it is not in the tree' }); delete nt[e.path]; }
          else if (typeof e.content === 'string') nt[e.path] = { sha: putBlob(e.content), mode: e.mode || '100644' };
          else if (e.sha) { if (blobs[e.sha] == null) return json(422, { message: 'blob ' + e.sha + ' does not exist' }); nt[e.path] = { sha: e.sha, mode: e.mode || '100644' }; }
          else return json(422, { message: 'tree entry needs content or sha' });
        }
        var ts = sha('t'); trees[ts] = nt; return json(201, { sha: ts });
      }
      if (rest === '/git/blobs' && method === 'POST') { if (!api.pushAccess) return json(403, { message: 'Resource not accessible by personal access token' }); return json(201, { sha: putBlob(String(body.content)) }); }
      if (rest === '/git/commits' && method === 'POST') {
        if (!api.pushAccess) return json(403, { message: 'Resource not accessible by personal access token' });
        if (!trees[body.tree]) return json(422, { message: 'Tree SHA does not exist' });
        var cs = sha('c'); commits[cs] = { tree: body.tree, parents: body.parents || [], message: body.message || '' }; return json(201, { sha: cs, html_url: 'https://github.com/' + owner + '/' + repo + '/commit/' + cs });
      }
      if ((m = /^\/git\/refs\/heads\/(.+)$/.exec(rest)) && method === 'PATCH') {
        if (!api.pushAccess) return json(403, { message: 'Resource not accessible by personal access token' });
        var rname = 'heads/' + decodeURIComponent(m[1]);
        if (api.race) { api.race = null; pushOther(); }
        if (!refs[rname]) return json(422, { message: 'Reference does not exist' });
        if (!commits[body.sha]) return json(422, { message: 'Object does not exist' });
        if (api.protectedBranch) return json(409, { message: 'Protected branch rule violated: changes must be made through a pull request' });
        // fast-forward check: the current head must be an ancestor of the new commit
        var cur = refs[rname], seen = {}, stack = [body.sha], ff = false;
        while (stack.length) { var x = stack.pop(); if (x === cur) { ff = true; break; } if (seen[x] || !commits[x]) continue; seen[x] = 1; stack = stack.concat(commits[x].parents); }
        if (!ff && !body.force) return json(422, { message: 'Update is not a fast forward' });
        refs[rname] = body.sha;
        runs.push({ id: 9000 + runs.length, head_sha: body.sha, polls: 0, outcome: api.outcome, created: new Date().toISOString() });
        return json(200, { ref: 'refs/' + rname, object: { sha: body.sha } });
      }
      if (rest === '/actions/runs' && method === 'GET') {
        if (!api.actionsAccess) return json(403, { message: 'Resource not accessible by personal access token' });
        var want = u.searchParams.get('head_sha'), list = runs.filter(function (r) { return !want || r.head_sha === want; }).map(runJson);
        return json(200, { total_count: list.length, workflow_runs: list });
      }
      if ((m = /^\/actions\/runs\/(\d+)\/jobs$/.exec(rest)) && method === 'GET') {
        var run = runs.filter(function (r) { return String(r.id) === m[1]; })[0]; if (!run) return json(404, { message: 'Not Found' });
        run.polls++;
        return json(200, { total_count: 2, jobs: jobsOf(run) });
      }
      if ((m = /^\/actions\/runs\/(\d+)$/.exec(rest)) && method === 'GET') {
        var r2 = runs.filter(function (r) { return String(r.id) === m[1]; })[0]; return r2 ? json(200, runJson(r2)) : json(404, { message: 'Not Found' });
      }
      return json(404, { message: 'Not Found (the practice GitHub does not know ' + method + ' ' + p + ')' });
    };

    function stage(run) {            // 0 = queued, 1 = building, 2 = deploying, 3 = finished
      var d = api.delayPolls; if (run.polls < d) return 0; if (run.polls < d * 2) return 1; if (run.polls < d * 3) return 2; return 3;
    }
    function jobsOf(run) {
      var st = stage(run), o = run.outcome, url = 'https://github.com/' + owner + '/' + repo + '/actions/runs/' + run.id;
      var build = st === 0 ? { status: 'queued', conclusion: null } : st === 1 ? { status: 'in_progress', conclusion: null } : { status: 'completed', conclusion: o === 'build-fails' ? 'failure' : 'success' };
      var deploy = (o === 'build-fails' && st >= 2) ? { status: 'completed', conclusion: 'skipped' } : st < 2 ? { status: 'queued', conclusion: null } : st === 2 ? { status: 'in_progress', conclusion: null } : { status: 'completed', conclusion: o === 'deploy-fails' ? 'failure' : 'success' };
      return [Object.assign({ id: run.id * 10 + 1, name: 'build', html_url: url }, build), Object.assign({ id: run.id * 10 + 2, name: 'deploy', html_url: url }, deploy)];
    }
    function runJson(run) {
      var st = stage(run), o = run.outcome, done = st === 3 || (o === 'build-fails' && st >= 2);
      return { id: run.id, name: 'Deploy to GitHub Pages', head_sha: run.head_sha, event: 'push', status: done ? 'completed' : st === 0 ? 'queued' : 'in_progress',
        conclusion: done ? (o === 'success' ? 'success' : 'failure') : null, html_url: 'https://github.com/' + owner + '/' + repo + '/actions/runs/' + run.id, created_at: run.created };
    }
    return api;
  }

  return { create: create };
});
