/* Static checks of the admin page (no browser, no dependencies), run in the deploy workflow before every build.
   They protect the promises the page makes: no token storage, no third-party code, no forcing, no HTML injection,
   a security policy in a <meta> tag, and no link to the page from anywhere on the public site.
   Run:  node tests/admin-static.js      (exits 1 on any failure) */
const fs = require('fs'), path = require('path');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');
let passed = 0; const failed = [];
function check(ok, msg) { console.log((ok ? 'PASS ' : 'FAIL ') + msg); if (ok) passed++; else failed.push(msg); }

const html = read('admin.html'), js = read('assets/js/admin.js'), css = read('assets/css/admin.css');
const strip = s => s.replace(/\/\*[\s\S]*?\*\//g, '').replace(/^\s*\/\/.*$/gm, '');          // comments may talk about what the code avoids
const code = strip(js);

// ---- the security policy
const meta = /<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]*)"/.exec(html);
check(!!meta, 'the page sets its security policy in a <meta http-equiv="Content-Security-Policy"> tag (GitHub Pages cannot send headers)');
const csp = meta ? meta[1] : '';
const dir = name => ((csp.split(';').map(x => x.trim()).filter(x => x.indexOf(name + ' ') === 0 || x === name)[0] || '').split(/\s+/).slice(1));
check(dir('default-src').join() === "'none'", "default-src is 'none'");
check(dir('frame-src').join() === "'self'", 'only this site\'s own pages can be framed (the background of the sign-in pop-up)');
check(dir('script-src').join() === "'self'", "scripts may only come from this site (no inline, no eval, nothing external)");
check(dir('connect-src').sort().join() === "'self',https://api.github.com", 'the page may only connect to this site and https://api.github.com');
check(!/unsafe-inline|unsafe-eval|\*|data:(?!.*img)/.test(csp.replace(/img-src[^;]*/, '')), 'the policy has no unsafe-inline, unsafe-eval or wildcard');
check(html.indexOf('Content-Security-Policy') < html.indexOf('<script'), 'the policy comes before any script in the page');
check(/<meta name="robots" content="[^"]*noindex/.test(html), 'the page asks search engines not to index it');

// ---- nothing third-party
const refs = []; html.replace(/\s(?:src|href)="([^"]+)"/g, (m, u) => { refs.push(u); });
check(refs.length > 0 && refs.every(u => !/^(?:[a-z]+:)?\/\//i.test(u)), 'admin.html loads only its own files: ' + refs.join(', '));
check((html.match(/<script\b/g) || []).length === (html.match(/<script\s+src="[^"]+"><\/script>/g) || []).length, 'there is no inline <script> in admin.html');
const hosts = new Set(); [html, js, css].forEach(t => t.replace(/https?:\/\/([A-Za-z0-9.-]+)/g, (m, h) => { hosts.add(h); }));
const allowed = ['api.github.com', 'github.com', 'youtu.be'];
check([...hosts].every(h => allowed.indexOf(h) >= 0), 'the only addresses mentioned are ' + allowed.join(', ') + (hosts.size ? ' (found: ' + [...hosts].join(', ') + ')' : ''));
check(!/@import|url\(\s*['"]?https?:/.test(css), 'the stylesheet imports nothing from outside');

// ---- the token
check(!/localStorage|sessionStorage|indexedDB|document\.cookie|caches\.|history\.(?:push|replace)State|location\.(?:hash|search)\s*=/.test(code), 'admin.js never writes anything to storage, cookies, history or the address bar (the token lives in a variable)');
check((code.match(/authorization/g) || []).length === 1 && /if \(token\) headers\.authorization = 'Bearer ' \+ token;/.test(code), 'the token is put in a request header in exactly one place');
check(/var API = 'https:\/\/api\.github\.com';/.test(code) && !/API\s*=\s*[^;]*(?:location|search|params)/.test(code), 'the API address is fixed: it cannot be changed from the URL');
check(!/console\.(?:log|info|debug|warn|error)/.test(code), 'nothing is written to the console (so nothing sensitive can end up there)');
const fetches = code.match(/\bfetch\(/g) || [];
check(fetches.length === 2, 'fetch is used in exactly two places (GitHub requests, and practice mode\'s same-site seed): ' + fetches.length);

// ---- never forcing, never HTML
check(!/force\s*:(?!\s*false\b)/.test(code), 'every ref update says force: false; nothing sets force to anything else');
check(/force: false/.test(code), 'the ref update does set force: false');
check(!/['"]DELETE['"]|\.\.\.\/refs\/heads/.test(code) && !/'PUT'/.test(code), 'no DELETE or PUT request is ever sent (no branch can be deleted)');
check(!/innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\s*\(|new Function|setTimeout\(\s*['"`]|srcdoc|javascript:/.test(code), 'text is only ever added with textContent/text nodes: no innerHTML, eval or document.write');

// ---- linked from the public site in exactly two places: first in the header, and in the footer
const pages = fs.readdirSync(root).filter(f => /\.html$/.test(f) && f !== 'admin.html');
const HEADER = /<nav class="nav-links" aria-label="Primary"><a class="header-utility" href="admin\.html">Admin<\/a><a class="header-utility[^"]*" href="search\.html"/;
const FOOTER = '<a href="admin.html">Admin</a><a href="#top" class="back-top">';
check(pages.length >= 8 && pages.every(f => HEADER.test(read(f))), 'every public page has "Admin" as the FIRST header link, before Search and Study desk (' + pages.length + ' pages checked)');
check(pages.every(f => { const t = read(f); const i = t.indexOf('<footer class="site-footer">'); return i > 0 && t.indexOf(FOOTER, i) > i; }), 'every public page has a small "Admin" link in its footer');
check(pages.every(f => (read(f).match(/href="admin\.html"/g) || []).length === 2), 'and those are the only two links to the admin page on each public page');
check(pages.every(f => !/admin/i.test(read(f).replace(/<meta[^>]*>/gi, '').split('href="admin.html"').join('').replace(/aria-label="[^"]*"/g, '').replace(/>Admin</g, '><'))), 'nothing else on a public page mentions the admin page');
const assets = ['js', 'data'].flatMap(d => fs.readdirSync(path.join(root, 'assets', d)).map(f => d + '/' + f)).filter(f => /\.js$/.test(f) && f !== 'js/admin.js');
// app.js is allowed only the lines that open the admin page as a layer (or note which page the Admin link was clicked on)
const noted = t => ['a[href="admin.html"]', "link.setAttribute('href', 'admin.html')", "adminFrame.src = 'admin.html#embed'", "window.location.href = 'admin.html'", "'', 'admin.html')"].reduce((s, x) => s.split(x).join(''), t);
check(assets.every(f => !/admin\.(html|js)|fake-github|fake-automation/.test(noted(read('assets/' + f)))), 'no other script refers to admin.html (apart from app.js noting the clicked page), admin.js or the practice fakes');
const data = ['books.json', 'scripts/build_site_data.py'].filter(f => fs.existsSync(path.join(root, f)));
check(data.every(f => !/admin\.html/.test(read(f))), 'the catalogue and the builder do not list admin.html as a page (no search index entry, no menu entry)');

// ---- the practice fake stays out of the deployed site
const pkg = read('scripts/package-site.js');
check(/'admin\.html'/.test(pkg), 'the package check insists that admin.html is in the deployed site');
check(/['"]tests['"]/.test(pkg), 'the package script leaves tests/ (and so the practice fake) out of the deployed site');
check(['tests/fake-github.js', 'tests/fake-automation.js'].every(f => js.indexOf(f) >= 0 && fs.existsSync(path.join(root, f))), 'practice mode loads the two fakes from tests/, and only on localhost');
check(/var LOCAL = \/\^\(localhost\|127\\\.0\\\.0\\\.1\|\\\[::1\\\]\)\$\/\.test\(location\.hostname\);/.test(code) && /LOCAL \? h\(/.test(code), 'the practice button exists only when the host is localhost');

// ---- the page is built from the site's own parts, and the extra scripts are ours and do nothing risky
const study = read('study.html'), grab = (t, re) => (re.exec(t) || [''])[0];
const hdr = t => grab(t, /<header class="topbar"[\s\S]*?<\/header>/).replace(/ aria-current="page"/g, ''), ftr = t => grab(t, /<footer class="site-footer">[\s\S]*?<\/footer>/);
check(hdr(html).length > 200 && hdr(html) === hdr(study), 'the header is the same as the Study desk page (logo, Admin / Search / Study desk menu, theme switch)');
check(ftr(html).length > 100 && ftr(html) === ftr(study), 'the footer is the same as the Study desk page');
check(/<a class="header-utility" href="admin\.html" aria-current="page">Admin<\/a>/.test(html), 'the Admin link in the header is marked as the current page');
check(/<section class="page-hero study-hero a-hero"><div class="page-hero-inner"><a class="backlink"[^>]*data-back[^>]*>[\s\S]*?<\/a><p class="section-kicker">[^<]*<\/p><h1>Admin<span class="period">\.<\/span><\/h1><p class="book-subtitle">[^<]*<\/p><div class="admin-session" id="session" hidden><\/div>/.test(html), 'the page hero is built like the other pages: Back, label, "Admin.", one line, then the session line with Log out');
check(/<footer class="site-footer"><div class="footer-brand">.*<\/div><nav class="footer-nav" aria-label="Footer"><a href="privacy.html">Privacy &amp; YouTube<\/a><a href="admin.html">Admin<\/a><a href="#top" class="back-top">/.test(html), 'the footer: logo and counts on the left; Privacy, Admin and Back to top together on the right');
check(/type: 'password'[^}]*autocomplete: 'current-password'/.test(code) && /name: 'username'[^}]*autocomplete: 'username'/.test(code) && /h\('form', \{ id: 'signin-form'/.test(code) && !/autocomplete: 'off'[^}]*type: 'password'|type: 'password'[^}]*autocomplete: 'off'/.test(code), 'sign-in is a normal form with a username-style field and a password field that allow the browser to save and fill the token');
check(!/PasswordCredential|navigator\.credentials/.test(code), 'the page never hands the token to anything itself (no Credential Management calls): only the browser\'s own password manager may keep it');
check(/h\('dialog', \{ class: 'admin-dialog', id: 'signin'/.test(code) && /showModal\(\)/.test(code) && /addEventListener\('cancel',[^;]*;\s*goBack\(\)/.test(code) && /id: 'signin-close'[^)]*onclick: goBack/.test(code), 'sign-in is a modal pop-up; its close button and the Esc key both do what Back does');
check(!/target = '_blank'/.test(code.replace(/h\('a', \{ href: url[^}]*\}/, '')) && /a\.target = '_top'/.test(code), 'links to other pages stay in this tab (from the layer they move the whole window)');
check(/window\.YT \|\| document\.querySelector\('script\[src\*="youtube\.com"\]'\)/.test(read('assets/js/app.js')), 'the layer is not used on a page where YouTube\'s script is running');
const scripts = []; html.replace(/<script\s+src="([^"]+)"/g, (m, u) => { scripts.push(u); });
check(scripts.join() === 'assets/js/theme-init.js,assets/js/particles.js,assets/data/library-data.js,assets/js/app.js,assets/js/import-core.js,assets/js/preview.js,assets/js/audiobooks.js,assets/js/admin.js', 'the page loads only these scripts, all from this site: ' + scripts.join(', '));
const stripped = strip(read('assets/js/preview.js'));
check(!/innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\s*\(|new Function|DOMParser|createContextualFragment|srcdoc|javascript:/.test(stripped), 'preview.js never builds HTML or runs text: it only creates elements and text nodes');
check(!/\bfetch\(|XMLHttpRequest|WebSocket|sendBeacon|localStorage|sessionStorage|indexedDB|document\.cookie|\.src\s*=|setAttribute\(\s*['"](?:href|src|srcdoc|style|on)/i.test(stripped), 'preview.js never touches the network or storage and never sets an href, src, style or handler');
check(!/setAttribute\(\s*['"]style|\.cssText|\bstyle\s*=\s*['"]/.test(code) && !/ style="/.test(html), 'admin.html and admin.js set no inline style attributes (the policy would refuse them)');
check(!/<img|<iframe|<link[^>]+(?:preconnect|dns-prefetch)/.test(html), 'admin.html loads no images, frames or remote hints');

// ---- the Audiobooks view: the private automation, reached with the same sign-in, under the same promises
const ab = read('assets/js/audiobooks.js'), abCss = read('assets/css/audiobooks.css');
const abCode = strip(ab).split("'http://www.w3.org/2000/svg'").join("''");            // the name of the SVG language, not an address anything connects to
const abHosts = new Set(); [abCode, abCss].forEach(t => t.replace(/https?:\\?\/\\?\/([A-Za-z0-9-]+(?:\\?\.[A-Za-z0-9-]+)+)/g, (m, h) => { abHosts.add(h.replace(/\\/g, '')); }));
check([...abHosts].every(h => allowed.indexOf(h) >= 0), 'audiobooks: the only addresses mentioned are ' + allowed.join(', ') + ' (found: ' + [...abHosts].join(', ') + ')');
check(!/@import|url\(\s*['"]?https?:/.test(abCss), 'audiobooks: the stylesheet imports nothing from outside');
check(!/sessionStorage|indexedDB|document\.cookie|caches\.|history\.(?:push|replace)State|location\.(?:hash|search)/.test(abCode), 'audiobooks: nothing in session storage, cookies, caches, history or the address bar');
check((abCode.match(/localStorage\.(?:get|set)Item\(VIEW_KEY\b/g) || []).length === 2 && (abCode.match(/localStorage\.setItem\(LISTEN_KEY, JSON\.stringify\(\{ id: id, at: Date\.now\(\) \}\)\)/g) || []).length === 1 && (abCode.match(/localStorage/g) || []).length === 3 && /var VIEW_KEY = 'field-audiobooks-view', LISTEN_KEY = 'field-listen';/.test(abCode), 'audiobooks: the only things kept in the browser are list or tiles, and a note of which chapter to play');
check(/readJSON\('field-listen', null\)/.test(read('assets/js/reader.js')) && /localStorage\.removeItem\('field-listen'\)/.test(read('assets/js/reader.js')), 'the chapter page uses that note once and throws it away');
check(!/authorization|Bearer|\btoken\b/i.test(abCode), 'audiobooks: this script never handles the key: no header and no token in it');
check(!/\bfetch\(|XMLHttpRequest|WebSocket|sendBeacon|EventSource/.test(abCode), 'audiobooks: it connects to nothing itself; GitHub is reached through the Admin page');
check(/send: api,/.test(code) && !/\btoken\b/.test((/view\.attach\(\{[\s\S]*?\}\);/.exec(code) || ['token'])[0]), 'audiobooks: admin.js hands over its request function, never the token');
check(!/console\.(?:log|info|debug|warn|error)/.test(abCode), 'audiobooks: nothing is written to the console');
check(!/['"](?:DELETE|PATCH)['"]/.test(abCode) && (abCode.match(/'PUT'/g) || []).length === 1 && (abCode.match(/'POST'/g) || []).length === 1 && /call\('PUT', base \+ '\/enable'\)/.test(abCode) && /call\('POST', base \+ '\/dispatches', body\)/.test(abCode), 'audiobooks: the only changes it can ask for are switching a workflow on and starting it');
check(!/innerHTML|outerHTML|insertAdjacentHTML|document\.write|\beval\s*\(|new Function|setTimeout\(\s*['"`]|srcdoc|javascript:/.test(abCode), 'audiobooks: text is only ever added with textContent and text nodes');
check(!/setAttribute\(\s*['"]style|\.cssText|\bstyle\s*=\s*['"]/.test(abCode), 'audiobooks: no inline style attributes (the policy would refuse them)');
// written so that the private repository is not named here either: every repository address is built from what GitHub answers
check([ab, js].every(t => !/\/repos\/[A-Za-z0-9_]/.test(t)) && [ab, abCss, js, html].every(t => !/Awakk3n\/(?!awakk3n\.github\.io)[A-Za-z0-9_]/i.test(t)), 'no other repository is named anywhere in the published page');

console.log('\n' + passed + ' passed, ' + failed.length + ' failed' + (failed.length ? ': ' + failed.join('; ') : ''));
process.exit(failed.length ? 1 : 0);
