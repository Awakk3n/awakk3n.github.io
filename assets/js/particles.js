/* THE PRODUCT FIELD — the particle field: "Reveal".

   A calm field of drifting points. The network exists only where light falls: under the cursor or finger, on three slow wandering beams,
   and on a volume whose row you hover (or whose page you are on).
   - HERO: full strength.  BODY: the same crisp field, very translucent, so it never competes with text (weaker still on chapter pages).
   - CURSOR: a small soft glow follows the pointer.
   - TAP / CLICK in the hero is random (create, push away, destroy) but weighted by the spot: empty space mostly creates, crowded space mostly
     destroys. Creating is a big bang at the spot: a white-hot flash cooling into colour, fragments flung out in uneven lobes, and new particles
     carried out on the blast. Destroying is a dying star: it swells and reddens, collapses, goes supernova, and may leave small dim remnants. Destroyed particles
     are regrown slowly at random places, so the load always settles on its own. A hard cap and a cap of links per particle keep it bounded.
   - CONTINUOUS: nothing restarts. Every particle has its own speed and character, random gusts pass through, wandering uses non-repeating
     noise, particles fade at the screen edge instead of popping, and theme changes / resizes / tab switches keep every particle in place.
   - prefers-reduced-motion: one still image, no loop, no taps.
   One fixed canvas behind every page (pointer-events: none: it never blocks a click, a selection or scrolling). It starts after the page has
   loaded, on an idle callback, and fades in.

   Public API: FieldParticles.setVolume(1..n; 4+ reuse the 3 hubs in turn) · .pulse(0..n) · .pause() · .resume() · .host(element) · .stats() */
(function () {
  'use strict';
  if (!window.HTMLCanvasElement) return;

  var root = document.documentElement, TAU = Math.PI * 2;
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  function clamp(n, a, b) { return Math.max(a, Math.min(b, n)); }
  function rng(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  var rnd = rng((Math.random() * 0x7fffffff) >>> 0);

  // seeded Perlin noise: smooth, non-repeating wandering
  var noise = (function () {
    var r = rng(7), p = new Uint8Array(512), a = [], i; for (i = 0; i < 256; i++) a.push(i); for (i = 255; i > 0; i--) { var j = Math.floor(r() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } for (i = 0; i < 512; i++) p[i] = a[i & 255];
    var f = function (t) { return t * t * t * (t * (t * 6 - 15) + 10); }, l = function (a, b, t) { return a + t * (b - a); }, g = function (h, x, y, z) { h &= 15; var u = h < 8 ? x : y, v = h < 4 ? y : (h === 12 || h === 14 ? x : z); return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); };
    return function (x, y, z) { var X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255; x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z); var u = f(x), v = f(y), w = f(z), A_ = p[X] + Y, AA = p[A_] + Z, AB = p[A_ + 1] + Z, B_ = p[X + 1] + Y, BA = p[B_] + Z, BB = p[B_ + 1] + Z;
      return l(l(l(g(p[AA], x, y, z), g(p[BA], x - 1, y, z), u), l(g(p[AB], x, y - 1, z), g(p[BB], x - 1, y - 1, z), u), v), l(l(g(p[AA + 1], x, y, z - 1), g(p[BA + 1], x - 1, y, z - 1), u), l(g(p[AB + 1], x, y - 1, z - 1), g(p[BB + 1], x - 1, y - 1, z - 1), u), v), w); };
  })();

  /* ---------------------------------------------------------------- state */
  var canvas = document.createElement('canvas'); canvas.className = 'field-canvas'; canvas.setAttribute('aria-hidden', 'true');
  var ctx = canvas.getContext('2d', { alpha: true }); if (!ctx) return;
  document.body.insertBefore(canvas, document.body.firstChild);
  // the small cursor glow of the site, in one clipped viewport-sized container (it can never widen the page or allow sideways panning)
  var lightsEl = document.createElement('div'), cursorEl = document.createElement('div');
  lightsEl.className = 'field-lights'; lightsEl.setAttribute('aria-hidden', 'true'); cursorEl.className = 'field-cursor'; lightsEl.appendChild(cursorEl); document.body.insertBefore(lightsEl, canvas);

  var pageKind = document.body.classList.contains('reader-body') ? 'reader' : 'other';
  var hero = document.querySelector('.hero, .page-hero, .reader-chapter-hero');
  var BODY = pageKind === 'reader' ? .04 : .06, HERO = .82;      // field strength: the hero (a touch below full) and the body (translucent)                 // strength of the field below the hero (translucent)
  var MAX_BORN = 90, MAX_DEG = 6, HARD_CAP = 560, INTERACTIVE = 'a, button, input, select, textarea, label, summary, kbd, [role="button"], [data-field-quiet]';
  var W = 1, H = 1, dpr = 1, t = 0, dark = true, rgb = ['130,224,202', '136,169,255', '243,189,117'], pts = [];
  var rv = new Float32Array(0), hw = new Float32Array(0), ef = new Float32Array(0), deg = new Uint8Array(0), nxt = new Int32Array(0), head = new Int32Array(0);
  var P = { x: -999, y: -999, gx: -999, gy: -999, active: false, touch: false, a: 0 };
  var scrollY = window.pageYOffset || 0, lastScroll = scrollY, heroBottom = 600, heroTop = 0, hubs = [{ x: 0, y: 0 }, { x: 0, y: 0 }, { x: 0, y: 0 }];
  var hoverGroup = -1, volumeFocus = -1, focusE = [0, 0, 0], flashes = [], sparks = [], pending = [], motes = [], bornNow = 0, forces = [], gusts = [], nextGust = 1500, taps = 0, lastTap = -1e9, lastBirth = 0, wantBase = 0, edgeCount = 0;
  var reduced = !!(motionQuery && motionQuery.matches), booted = false, destroyed = false, paused = false, raf = 0, last = 0, cost = 0, fps = 60;
  // while a pop-up borrows the field: where it came from, where the canvas now sits in the window, and a finger waiting to be a tap
  var home = null, from = { x: 0, y: 0 }, press = null;
  var BS = []; for (var q = 0; q < 18; q++) BS.push([]);
  var LT = [], nl = 0, PB = [], SB = [], SKB = [], SKH = [], SKSTEP = .045, skipFrame = false, nextLife = 4000, settling = false, stepN = 0, heroDoc = { top: 0, left: 0, w: 1, h: 1, at: -1e9 };
  for (q = 0; q < 48; q++) PB.push([]); for (q = 0; q < 12; q++) SB.push([]); for (q = 0; q < 24; q++) { SKB.push([]); SKH.push([]); }
  var HUBF = [[.66, .30], [.84, .68], [.95, .40]];

  function palette() {
    var cs = getComputedStyle(root); dark = root.dataset.theme !== 'light';
    rgb = ['--a1-rgb', '--a2-rgb', '--a3-rgb'].map(function (n, i) { var v = cs.getPropertyValue(n).trim(); return v ? v.replace(/\s+/g, '') : rgb[i]; });
  }
  function ink(a) { return dark ? 'rgba(190,210,222,' + a + ')' : 'rgba(23,42,37,' + a + ')'; }
  function col(i, a) { return 'rgba(' + rgb[i] + ',' + a + ')'; }
  var FX = .3;      // overall intensity of the creation / destruction effects (1 = full)
  function hot(i, a) { return dark ? 'rgba(204,226,236,' + a + ')' : col(i, a); }      // the pale ink of the theme (never pure white); on a light page the accent colour itself
  function wantCount() { var weak = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2; return Math.round(clamp(W * H / 4200, 110, 380) * (weak ? .7 : 1)); }
  // every particle has its own character: speed, how fast its path changes, jitter, and a private slice of the noise field
  var uid = 0, edges = new Map(), frameK = 1, SPEED = .72, maxLink = 0;     // SPEED: overall pace of the field
  function makePoint(fadeIn) { return { id: ++uid, x: rnd() * W, y: rnd() * H, vx: 0, vy: 0, r: .7 + rnd() * 1.3, g: Math.floor(rnd() * 3), fade: fadeIn ? 0 : 1, die: false, born: false, bornAt: 0, ttl: 0, spd: .55 + rnd() * 1.1, wob: .5 + rnd() * 1.6, zo: rnd() * 200, tw: .004 + rnd() * .012 }; }
  function ensure(n) { if (rv.length >= n) return; var m = Math.ceil(n * 1.5) + 64; rv = new Float32Array(m); hw = new Float32Array(m); ef = new Float32Array(m); deg = new Uint8Array(m); nxt = new Int32Array(m); }

  function size() {
    var ow = W, oh = H; dpr = Math.min(window.devicePixelRatio || 1, 1.5); W = canvas.clientWidth || window.innerWidth; H = canvas.clientHeight || window.innerHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (pts.length && ow > 1) for (var i = 0; i < pts.length; i++) { pts[i].x *= W / ow; pts[i].y *= H / oh; }          // keep every point where it was
    var base = pts.filter(function (p) { return !p.die && !p.born; }); wantBase = wantCount();
    for (i = base.length; i < wantBase; i++) pts.push(makePoint(pts.length > 0));
    for (i = wantBase; i < base.length; i++) base[i].die = true;
    ensure(pts.length);
  }
  function geometry(force) {
    if (home) { heroTop = 0; heroBottom = H; for (var h = 0; h < 3; h++) { hubs[h].x = HUBF[h][0] * W; hubs[h].y = HUBF[h][1] * H; } return; }      // in a pop-up there is no body below: all of it is hero
    if (!hero) { heroBottom = 0; return; }
    if (force || t - heroDoc.at > 1500) { var r = hero.getBoundingClientRect(), sy = window.pageYOffset || 0; heroDoc.top = r.top + sy; heroDoc.left = r.left; heroDoc.w = r.width; heroDoc.h = r.height; heroDoc.at = t; }
    heroTop = heroDoc.top - scrollY; heroBottom = heroTop + heroDoc.h;
    for (var i = 0; i < 3; i++) { hubs[i].x = heroDoc.left + HUBF[i][0] * heroDoc.w; hubs[i].y = heroTop + HUBF[i][1] * heroDoc.h; }
  }

  /* ----------------------------------------------------------- simulation */
  function step(dt) {
    var k = dt / 16.7, i, p, g, dS = scrollY - lastScroll; lastScroll = scrollY;
    P.a += ((P.active ? 1 : 0) - P.a) * (1 - Math.pow(P.active ? .88 : .94, k));
    if (P.gx < -500) { P.gx = P.x; P.gy = P.y; } P.gx += (P.x - P.gx) * (1 - Math.pow(.78, k)); P.gy += (P.y - P.gy) * (1 - Math.pow(.78, k));
    var active = hoverGroup >= 0 ? hoverGroup : volumeFocus;
    for (i = 0; i < 3; i++) focusE[i] += ((i === active ? (hoverGroup === i ? 1 : .6) : 0) - focusE[i]) * (1 - Math.pow(.9, k));
    for (i = flashes.length - 1; i >= 0; i--) { flashes[i].a *= Math.exp(-dt / 900); if (flashes[i].a < .02) flashes.splice(i, 1); }
    // random gusts: now and then a soft breath passes through a random part of the field
    if (t > nextGust) { var ga = rnd() * TAU; gusts.push({ x: rnd() * W, y: rnd() * H, dx: Math.cos(ga), dy: Math.sin(ga), R: 180 + rnd() * 220, s: .1 + rnd() * .22, a: 1 }); nextGust = t + 1500 + rnd() * 3500; }
    for (i = gusts.length - 1; i >= 0; i--) { gusts[i].a *= Math.exp(-dt / 1400); if (gusts[i].a < .05) gusts.splice(i, 1); }
    for (i = sparks.length - 1; i >= 0; i--) {
      var s = sparks[i]; s.age += dt; if (s.age >= s.life) { sparks.splice(i, 1); continue; }
      if (!s.flash) { var dr = Math.pow(s.dg || .94, k); s.vx *= dr; s.vy *= dr; s.x += s.vx * k; s.y += s.vy * k; }      // fragments fly out fast and brake hard; no gravity in space
    }
    for (i = pending.length - 1; i >= 0; i--) if (t >= pending[i].at) { bang(pending[i]); pending.splice(i, 1); }
    for (i = forces.length - 1; i >= 0; i--) { var Fc = forces[i]; if (t - Fc.t0 > Fc.dur) forces.splice(i, 1); else Fc.rf = frontR(Fc, (t - Fc.t0) / Fc.dur); }
    for (i = motes.length - 1; i >= 0; i--) { motes[i].age += dt; if (motes[i].age >= motes[i].dur || motes[i].p.die) motes.splice(i, 1); }
    stepN++; var baseAlive = 0, bn = 0;
    for (i = pts.length - 1; i >= 0; i--) {
      p = pts[i]; if (!p.die && !p.born) baseAlive++; if (p.born && !p.die) bn++;
      if (p.nc === undefined || ((i + stepN) & 1) === 0) {                                              // the drift target changes slowly: refresh it every other frame
        var ang = noise(p.x * .0015, p.y * .0015, t * .00003 * p.wob + p.zo) * TAU * 1.6, sp = (.1 + .09 * (noise(p.x * .003 + 9, p.y * .003, t * .00004 + p.zo) * .5 + .5)) * p.spd * SPEED;
        p.nc = Math.cos(ang) * sp; p.ns = Math.sin(ang) * sp * .8;
      }
      var steer = .016 * k * (p.drift > t ? 1 - clamp((p.drift - t) / 1000, 0, 1) : 1);                  // a pushed particle keeps its momentum (nothing to slow it down), then rejoins the field gently
      p.vx += (p.nc - p.vx) * steer + (rnd() - .5) * p.tw * k; p.vy += (p.ns - p.vy) * steer + (rnd() - .5) * p.tw * k;
      for (g = 0; g < gusts.length; g++) { var G = gusts[g], gx = p.x - G.x, gy = p.y - G.y, gd = gx * gx + gy * gy; if (gd < G.R * G.R) { var f = (1 - Math.sqrt(gd) / G.R) * G.s * G.a * .05 * k; p.vx += G.dx * f; p.vy += G.dy * f; } }
      p.x += p.vx * k; p.y += p.vy * k - dS * .16;
      if (p.x < -50) p.x += W + 100; else if (p.x > W + 50) p.x -= W + 100; if (p.y < -50) p.y += H + 100; else if (p.y > H + 50) p.y -= H + 100;
      for (g = 0; g < forces.length; g++) {                                                            // a wave passes through: the moment its front reaches a particle, that particle is shoved away from the spot
        var F = forces[g]; if (!F.s || p.fw === F.id) continue;
        var fx = p.x - F.x, fy = p.y - F.y, fd2 = fx * fx + fy * fy;
        if (fd2 < F.R2 && fd2 > 1) {
          var fd = Math.sqrt(fd2);
          if (fd <= frontAt(F, fx, fy, fd)) {
            var fk = 1 - fd / F.R; fk = fk * fk * F.s * (.85 + rnd() * .3);                               // quadratic falloff: close = a clear shove, far = a nudge
            p.vx += fx / fd * fk; p.vy += fy / fd * fk; p.drift = t + 500; p.fw = F.id;                   // briefly slower to steer back, so the push carries it away
          }
        }
      }
      if (p.drain) p.dn = Math.min(1, (p.dn || 0) + .02 * k);                                         // a donor gradually loses its glow
      if (p.hot) { var hf = Math.pow(.93, k); p.vx *= hf; p.vy *= hf; if (t - p.bornAt > 1400) p.hot = false; }          // freshly flung matter brakes hard as it cools
      if (p.boom) {                                                                                    // doomed: it trembles harder and harder, then blows apart
        var wind = clamp((t - p.boom0) / (p.boom - p.boom0), 0, 1), amp = (.05 + .5 * wind * wind) * k;
        p.x += (rnd() - .5) * 2 * amp; p.y += (rnd() - .5) * 2 * amp; p.vx *= Math.pow(.9, k); p.vy *= Math.pow(.9, k);
        if (t >= p.boom) { p.boom = 0; p.die = true; p.blast = true; explode(p); }
      }
      if (p.born && !p.die && t - p.bornAt > p.ttl) p.die = true;                     // tap-born particles live a while, then fade out
      p.fade += ((p.die ? 0 : 1) - p.fade) * (1 - Math.pow(p.blast ? .7 : (p.born && !p.die ? .93 : .97), k)); if (p.die && p.fade < .01) pts.splice(i, 1);
    }
    bornNow = bn;
    if (t > nextLife) { nextLife = t + 5000 + rnd() * 6000; lifeEvent(); }
    if (baseAlive < wantBase && t - lastBirth > 90 && pts.length < HARD_CAP) { pts.push(makePoint(true)); lastBirth = t; }   // regrow the normal population, slowly, at random places
  }

  // A tap is random (create / push away / destroy), but weighted by the spot, one consistent principle: the emptier the space, the more likely
  // it is to create (mostly); the more crowded, the more likely it destroys; pushing away sits in between and is always possible.
  function tap(x, y) {
    if (t - lastTap < 110) return; lastTap = t;
    taps++; flashes.push({ x: x, y: y, a: 1 }); if (flashes.length > 5) flashes.shift();
    var near = 0, R2 = 110 * 110;
    for (var i = 0; i < pts.length; i++) { var p = pts[i]; if (p.die || p.boom) continue; var dx = p.x - x, dy = p.y - y; if (dx * dx + dy * dy < R2) near++; }
    var crowd = clamp((near - 1) / 9, 0, 1);
    var pCreate = .04 + .8 * Math.pow(1 - crowd, 1.5) + .26 * crowd, pDestroy = (1 - pCreate) * (.1 + .4 * crowd), roll = rnd();      // crowded: ~35% destroy, ~35% repel, ~30% create
    if (roll < pDestroy) destroy(x, y, crowd); else if (roll < pDestroy + pCreate) summon(x, y); else scatter(x, y);
  }
  function destroy(x, y, crowd) {
    var radius = 170 + rnd() * 110, fraction = Math.min(.95, .3 + .4 * rnd() + .25 * crowd);
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i]; if (p.die || p.boom) continue; var d = Math.hypot(p.x - x, p.y - y);
      if (d < radius && rnd() < fraction * (1 - .5 * d / radius)) {
        p.boom0 = t; p.boom = t + 380 + (d / radius) * 420 + rnd() * 160;      // every doomed star starts to swell at once; they go supernova one after another, nearest first
      }
    }
  }
  // A star dies: it has swollen and reddened (red giant), collapsed, and now goes supernova: a white-hot flash, a warm glowing cloud, fine
  // debris thrown out fast that brakes hard, a pressure wave that nudges its neighbours, and, sometimes, small dim remnants left behind.
  function explode(p) {
    if (sparks.length > 520) return;
    var i, a, v, dx, dy, d, q;
    sparks.push({ x: p.x, y: p.y, vx: 0, vy: 0, age: 0, life: 380, g: p.g, flash: true, hot: true, r: 6 + p.r * 2, k: .5 });
    if (sparks.length < 280) sparks.push({ x: p.x, y: p.y, vx: 0, vy: 0, age: 0, life: 1100, g: 2, flash: true, r: 18 + p.r * 5, k: .11 });
    for (var n = 3 + Math.floor(rnd() * 3), j = 0; j < n; j++) {
      a = rnd() * TAU; v = .5 + Math.pow(rnd(), 1.5) * 3.2;
      sparks.push({ x: p.x, y: p.y, vx: Math.cos(a) * v + p.vx * .5, vy: Math.sin(a) * v + p.vy * .5, age: 0, life: 400 + rnd() * 500, g: rnd() < .55 ? 2 : p.g, flash: false, hot: true, dg: .93, r: .4 + rnd() * .4, k: .55 });
    }
    for (i = 0; i < pts.length; i++) {                                      // the pressure wave
      q = pts[i]; if (q === p || q.die || q.boom) continue; dx = q.x - p.x; dy = q.y - p.y; d = dx * dx + dy * dy;
      if (d < 8100 && d > 1) { d = Math.sqrt(d); var f = (1 - d / 90) * .3; q.vx += dx / d * f; q.vy += dy / d * f; }
    }
    if (!p.rem && bornNow < MAX_BORN && pts.length < HARD_CAP) {            // a dying star can leave a few small, dim remnants
      for (var kids = rnd() < .4 ? (rnd() < .2 ? 2 : 1) : 0, c = 0; c < kids; c++) {
        a = rnd() * TAU; v = .9 + rnd() * 1.8; q = makePoint(true);
        q.x = p.x; q.y = p.y; q.r = .35 + rnd() * .35; q.g = rnd() < .5 ? p.g : 2; q.born = true; q.rem = true; q.hot = true; q.bornAt = t; q.ttl = 7000 + rnd() * 7000;
        q.vx = Math.cos(a) * v; q.vy = Math.sin(a) * v; pts.push(q);
      }
    }
  }

  // Creation is a big bang: a point of light, then everything at once. A white-hot flash that cools into colour, a vast soft glow, fine
  // fragments thrown out in uneven lobes (fast, braking hard), slow dust that lingers, and the new particles are carried out on the blast
  // and slow down as they cool. Nothing nearby is used or consumed.
  function summon(x, y) {
    if (pending.length >= 3) return;
    var cand = [], donors = [], i, p, d, SOAK = 1000;
    for (i = 0; i < pts.length; i++) { p = pts[i]; if (p.die || p.boom || p.drain || p.rem) continue; d = Math.hypot(p.x - x, p.y - y); if (d > 40 && d < 240) cand.push(p); }
    if (cand.length >= 3) {                                                // in a crowd the bang is paid for by the neighbours: a few of them give up their energy
      for (var n = Math.min(cand.length, 4 + Math.floor(rnd() * 4)), k = 0; k < n; k++) {
        p = cand.splice(Math.floor(rnd() * cand.length), 1)[0]; p.drain = true; donors.push(p);
        motes.push({ p: p, tx: x, ty: y, age: 0, dur: SOAK * (.8 + rnd() * .2), cv: (rnd() - .5) * 50, g: p.g });
      }
    }
    pending.push({ x: x, y: y, t0: t, at: t + (donors.length ? SOAK : 190), g: taps % 3, donors: donors });
  }
  function bang(job) {
    for (var di = 0; di < job.donors.length; di++) { var dn = job.donors[di]; if (dn.die || dn.boom) continue; dn.boom0 = t + 1100 + rnd() * 1900; dn.boom = dn.boom0 + 650 + rnd() * 350; }      // the ones that gave their energy now die, one by one
    var x = job.x, y = job.y, g = job.g, i, j, p, a, v, d, mini = !!job.mini, ks = mini ? .6 : 1, lobes = [rnd() * TAU, rnd() * TAU, rnd() * TAU];
    function dir() { return rnd() < .6 ? lobes[Math.floor(rnd() * 3)] + (rnd() + rnd() + rnd() - 1.5) * .9 : rnd() * TAU; }       // matter does not leave evenly: it clumps
    sparks.push({ x: x, y: y, vx: 0, vy: 0, age: 0, life: 300, g: g, flash: true, hot: true, r: mini ? 10 : 22, k: ks });
    sparks.push({ x: x, y: y, vx: 0, vy: 0, age: 0, life: 1300, g: g, flash: true, r: mini ? 45 : 90, k: .22 * ks });
    for (i = mini ? 30 : 0; i < 42; i++) { a = dir(); v = (2.5 + Math.pow(rnd(), 1.7) * 13) * ks; sparks.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, age: 0, life: 450 + rnd() * 1000, g: rnd() < .6 ? g : Math.floor(rnd() * 3), flash: false, hot: true, dg: .915, r: .5 + rnd() * .8, k: ks }); }
    for (i = mini ? 14 : 0; i < 18; i++) { a = rnd() * TAU; v = .3 + rnd() * 2.2; sparks.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, age: 0, life: 1500 + rnd() * 1000, g: g, flash: false, dg: .965, r: .5, k: .45 }); }
    for (i = 0; i < pts.length; i++) {                                      // the blast wave moves what is already there, a little
      p = pts[i]; if (p.die || p.boom) continue; var dx = p.x - x, dy = p.y - y, d2 = dx * dx + dy * dy;
      if (d2 < 48400 && d2 > 1) { d = Math.sqrt(d2); var f = Math.pow(1 - d / 220, 1.5) * 1.8 * ks; p.vx += dx / d * f; p.vy += dy / d * f; }
    }
    var count = Math.min(mini ? 2 + Math.floor(rnd() * 2) : 9 + Math.floor(rnd() * 7), Math.max(0, HARD_CAP - pts.length)), born = pts.filter(function (q) { return q.born && !q.die; });
    for (j = 0; j < born.length - (MAX_BORN - count); j++) born[j].die = true;
    for (i = 0; i < count; i++) {
      a = dir(); v = (2.5 + Math.pow(rnd(), .8) * 7.5) * (mini ? .5 : 1); p = makePoint(true);
      p.x = x; p.y = y; p.g = rnd() < .6 ? g : Math.floor(rnd() * 3); p.born = true; p.hot = true; p.bornAt = t; p.ttl = 12000 + rnd() * 12000; p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v;
      pts.push(p);
    }
  }
  // Repel is a wave that flows out from the spot. Its front is irregular (not a circle) and it carries a push: as the front reaches a
  // particle that particle is shoved directly away, hard if it is close, barely if it is far. Nothing holds it there: the normal flow
  // steers it back into its own drift, so it drifts off and then rejoins the field. The wave dies out as it spreads.
  function scatter(x, y) {
    var radius = 150 + rnd() * 40;
    forces.push({ x: x, y: y, t0: t, dur: 1200, s: 1.9 + rnd() * .5, R: radius, R2: radius * radius, rf: 0, g: taps % 3, id: taps, sd: rnd() * 100 }); if (forces.length > 4) forces.shift();
  }
  function frontAt(F, dx, dy, d) { return F.rf * (1 + .1 * noise(dx / d * 1.3 + F.sd, dy / d * 1.3, F.sd * .37 + t * .0004)); }      // the wave front is uneven: some directions run ahead of others

  // Now and then, somewhere in the hero, a star dies or a small quiet bang gives birth to a few particles, so the field keeps living and its
  // count stays around the target (deaths are regrown by the normal population, births fade out by themselves).
  function lifeEvent() {
    if (settling || !(hero || home) || heroBottom < 120 || heroTop > H - 120) return;
    var y0 = Math.max(50, heroTop + 30), y1 = Math.min(H - 50, heroBottom - 30); if (y1 - y0 < 60) return;
    var alive = 0, cands = [], i, p;
    for (i = 0; i < pts.length; i++) { p = pts[i]; if (p.die || p.boom || p.drain) continue; alive++; if (p.fade > .8 && p.y > y0 && p.y < y1 && p.x > 40 && p.x < W - 40) cands.push(p); }
    if ((alive > wantBase + 4 || (alive >= wantBase - 4 && rnd() < .5)) && cands.length) { p = cands[Math.floor(rnd() * cands.length)]; p.boom0 = t; p.boom = t + 800 + rnd() * 500; }
    else if (pts.length < HARD_CAP - 12) bang({ x: 60 + rnd() * (W - 120), y: y0 + rnd() * (y1 - y0), g: Math.floor(rnd() * 3), donors: [], mini: true });
  }

  /* -------------------------------------------------------------- drawing */
  // Everything is drawn in a few batched paths (particles and links by colour and brightness level, sparks likewise) instead of one draw call each.
  function frontR(F, u) { var f = Math.min(1, u / .6); return F.R * 1.1 * (1 - Math.pow(1 - f, 1.7)); }      // where the leading edge of a repel force has reached
  function light(x, y, R, w) { if (w < .02) return; var o = LT[nl] || (LT[nl] = { x: 0, y: 0, R: 0, R2: 0, w: 0 }); o.x = x; o.y = y; o.R = R; o.R2 = R * R; o.w = w; nl++; }
  function flush(B, levels, step, mk, fill, lw) {
    for (var b = 0; b < B.length; b++) {
      var arr = B[b]; if (!arr.length) continue; var c = (b / levels) | 0, lv = b % levels, k;
      if (fill) { ctx.fillStyle = c === 3 ? ink((lv + .5) * step) : col(c, (lv + .5) * step); ctx.beginPath(); for (k = 0; k < arr.length; k += 3) { ctx.moveTo(arr[k] + arr[k + 2], arr[k + 1]); ctx.arc(arr[k], arr[k + 1], arr[k + 2], 0, TAU); } ctx.fill(); }
      else { ctx.strokeStyle = mk(c, (lv + .5) * step); ctx.lineWidth = lw; ctx.beginPath(); for (k = 0; k < arr.length; k += 4) { ctx.moveTo(arr[k], arr[k + 1]); ctx.lineTo(arr[k + 2], arr[k + 3]); } ctx.stroke(); }
      arr.length = 0;
    }
  }
  function render(still) {
    var n = pts.length, i, j, b, p; ensure(n); nl = 0;
    light(W * (.5 + .42 * noise(t * .00005, 1.5, 3)), H * (.45 + .32 * noise(t * .00006, 8.5, 5)), 360, .95);
    light(W * (.55 + .4 * noise(t * .00004, 4.5, 7)), H * (.5 + .34 * noise(t * .00006, 12.5, 2)), 320, .85);
    light(W * (.45 + .4 * noise(t * .00004, 6.5, 9)), H * (.4 + .3 * noise(t * .00005, 2.5, 4)), 300, .8);
    if (P.a > .02) light(P.gx, P.gy, P.touch ? 230 : 300, P.a);
    for (i = 0; i < 3; i++) light(hubs[i].x, hubs[i].y, 300, focusE[i]);
    for (i = 0; i < flashes.length; i++) light(flashes[i].x, flashes[i].y, 250, flashes[i].a);
    for (i = 0; i < n; i++) {
      p = pts[i]; var m = 0;
      for (j = 0; j < nl; j++) { var L = LT[j], lx = p.x - L.x, ly = p.y - L.y, ld = lx * lx + ly * ly; if (ld >= L.R2) continue; var lq = 1 - Math.sqrt(ld) / L.R, lv = lq * Math.sqrt(lq) * L.w; if (lv > m) m = lv; }
      for (j = 0; j < forces.length; j++) { var Fw = forces[j]; if (Fw.rf > 6 && Fw.t0 + Fw.dur > t) { var wx = p.x - Fw.x, wy = p.y - Fw.y, wd2 = Math.abs(Math.sqrt(wx * wx + wy * wy) - Fw.rf); if (wd2 < 45) { var wl = (1 - wd2 / 45) * .55 * Math.max(0, 1 - Fw.rf / (Fw.R * 1.1 + 1)); if (wl > m) m = wl; } } }      // the network glimmers where the wave passes
      rv[i] = m; hw[i] = home ? HERO : BODY + (HERO - BODY) * clamp((heroBottom - p.y) / 150, 0, 1);      // hero = HERO, body = translucent
      ef[i] = clamp(Math.min(p.x, W - p.x, p.y, H - p.y) / 70, 0, 1) * p.fade; deg[i] = 0;
    }
    // neighbour search on a grid, with a cap on links per particle: dense clusters stay legible and the cost stays bounded
    var C = 165, C2 = C * C, gain = dark ? 1.55 : 1.75, cols = Math.ceil(W / C) + 1, rows = Math.ceil(H / C) + 1, guard;
    if (head.length < cols * rows) head = new Int32Array(cols * rows); head.fill(-1, 0, cols * rows);
    for (i = 0; i < n; i++) { var cx = clamp(Math.floor(pts[i].x / C), 0, cols - 1), cy = clamp(Math.floor(pts[i].y / C), 0, rows - 1); nxt[i] = head[cy * cols + cx]; head[cy * cols + cx] = i; }
    for (b = 0; b < 18; b++) BS[b].length = 0; edgeCount = 0;
    // 1) collect every possible bond this frame; 2) bonds that already exist get the link slots first (so they do not flip on and off);
    // 3) every bond eases its brightness toward its target: in fairly slowly, out more slowly still, so bonds form and dissolve softly
    var cand = render.cand || (render.cand = []); cand.length = 0;
    for (i = 0; i < n; i++) {
      if (ef[i] < .02) continue; var pi = pts[i], ci = clamp(Math.floor(pi.x / C), 0, cols - 1), ri = clamp(Math.floor(pi.y / C), 0, rows - 1);
      for (var yy = Math.max(0, ri - 1); yy <= Math.min(rows - 1, ri + 1); yy++) for (var xx = Math.max(0, ci - 1); xx <= Math.min(cols - 1, ci + 1); xx++) {
        for (j = head[yy * cols + xx], guard = 0; j !== -1 && j !== undefined && guard < n; j = nxt[j], guard++) {          // the guard makes an endless loop impossible
          if (j <= i) continue; var dx = pi.x - pts[j].x, dy = pi.y - pts[j].y, d2 = dx * dx + dy * dy; if (d2 > C2) continue;
          var a = (1 - Math.sqrt(d2) / C) * (rv[i] + rv[j]) * .5 * gain * Math.min(ef[i], ef[j]) * (hw[i] + hw[j]) * .5; if (a < .02) continue;
          cand.push(i, j, a);
        }
      }
    }
    var e, key, pass, x;
    for (e of edges.values()) e.tg = 0;
    for (pass = 0; pass < 2; pass++) for (x = 0; x < cand.length; x += 3) {
      i = cand[x]; j = cand[x + 1]; if (deg[i] >= MAX_DEG || deg[j] >= MAX_DEG) continue;
      var A = pts[i], B = pts[j]; key = A.id < B.id ? A.id * 2097152 + B.id : B.id * 2097152 + A.id; e = edges.get(key);
      if ((pass === 0) !== !!e) continue;                                   // pass 0: existing bonds, pass 1: new ones
      if (!e) { e = { a: A, b: B, g: A.g, al: still ? cand[x + 2] : 0, tg: 0, key: key }; edges.set(key, e); }
      e.tg = cand[x + 2]; deg[i]++; deg[j]++;
    }
    var LIMIT = C * 1.1; maxLink = 0;
    for (e of edges.values()) {
      // A bond can never stretch: the moment its ends are too far apart (a particle wrapped around the screen edge, or they drifted apart) it is
      // dropped, and as it nears its limit it fades. Only the brightness eases, never the length.
      var ex = e.a.x - e.b.x, ey = e.a.y - e.b.y, ed = Math.sqrt(ex * ex + ey * ey);
      if (ed > LIMIT || (e.a.die && e.a.fade < .02) || (e.b.die && e.b.fade < .02)) { edges.delete(e.key); continue; }
      if (still) e.al = e.tg; else e.al += (e.tg - e.al) * (e.tg > e.al ? .07 : .035) * frameK;
      if (e.tg === 0 && e.al < .012) { edges.delete(e.key); continue; }
      var shown = e.al * (ed > C ? 1 - (ed - C) / (LIMIT - C) : 1); if (shown < .02) continue;
      if (ed > maxLink) maxLink = ed;
      BS[e.g * 6 + Math.min(5, Math.floor(shown * 6))].push(e); edgeCount++;
    }
    ctx.clearRect(0, 0, W, H); ctx.lineWidth = .9;
    for (b = 0; b < 18; b++) { var Ls = BS[b]; if (!Ls.length) continue; ctx.strokeStyle = col(Math.floor(b / 6), ((b % 6) + .5) / 6); ctx.beginPath(); for (var k = 0; k < Ls.length; k++) { ctx.moveTo(Ls[k].a.x, Ls[k].a.y); ctx.lineTo(Ls[k].b.x, Ls[k].b.y); } ctx.stroke(); }
    // particles: ordinary ones go into brightness buckets (drawn together); a dying star is drawn on its own
    for (i = 0; i < n; i++) {
      p = pts[i]; var r = rv[i], al = hw[i] * ef[i] * (1 - .5 * (p.dn || 0)); if (al < .02) continue;
      var wd = p.boom ? clamp((t - p.boom0) / (p.boom - p.boom0), 0, 1) : 0;
      if (wd) {                                                      // a dying star: swells and reddens, pulses faster, then collapses to a point
        var sw = Math.min(1, wd / .86), cl = wd > .86 ? (wd - .86) / .14 : 0, rad = p.r * (1 + 1.1 * sw) * (1 + .09 * sw * Math.sin(t * (.008 + .02 * sw))) * (1 - .7 * cl);
        ctx.fillStyle = col(2, .08 * FX * sw * Math.max(al, .5)); ctx.beginPath(); ctx.arc(p.x, p.y, rad * 2.6, 0, TAU); ctx.fill();
        ctx.fillStyle = cl > 0 ? hot(p.g, .45) : col(2, Math.min(1, (.3 + .5 * FX * sw) * Math.max(al, .55))); ctx.beginPath(); ctx.arc(p.x, p.y, rad, 0, TAU); ctx.fill();
      } else {
        var pc = r > .05 ? p.g : 3, pa = r > .05 ? Math.min(1, (.35 + r * .75) * al) : (dark ? .36 : .4) * al;
        PB[pc * 12 + Math.min(11, Math.floor(pa * 12))].push(p.x, p.y, p.r * (1 + r * .9));
      }
      var sv = p.vx * p.vx + p.vy * p.vy;
      if (sv > .5 && !p.die) { var ssp = Math.sqrt(sv), sa2 = .34 * Math.min(1, (ssp - .7) / 2.2) * Math.max(al, .3), tl = Math.min(5, 40 / ssp); SB[p.g * 4 + Math.min(3, Math.floor(sa2 / .09))].push(p.x, p.y, p.x - p.vx * tl, p.y - p.vy * tl); }      // a fast particle leaves a streak
    }
    flush(PB, 12, 1 / 12, null, true); flush(SB, 4, .09, col, false, .9);
    // the repel wave: a few trailing crests, each an uneven, broken band that brightens and fades along its length and dies out as it spreads
    ctx.lineCap = "round";
    for (i = 0; i < forces.length; i++) {
      var Fo = forces[i], fu = (t - Fo.t0) / Fo.dur; if (Fo.rf < 6 || fu >= 1) continue;
      var life = Math.pow(Math.max(0, 1 - Fo.rf / (Fo.R * 1.1 + 1)), 1.1) * Math.pow(1 - fu, .8);
      for (var cr = 0; cr < 3; cr++) {
        var cr0 = Fo.rf - cr * 20; if (cr0 < 8) break;
        var cA = life * (cr === 0 ? 1 : cr === 1 ? .5 : .22), prevX = 0, prevY = 0, SEG = 40;
        for (var sg = 0; sg <= SEG; sg++) {
          var th = sg / SEG * TAU, ux = Math.cos(th), uy = Math.sin(th), rr = cr0 * (1 + .1 * noise(ux * 1.3 + Fo.sd, uy * 1.3, Fo.sd * .37 + t * .0004) + .02 * Math.sin(th * 7 + t * .004 + cr)), px = Fo.x + ux * rr, py = Fo.y + uy * rr;
          if (sg > 0) {
            var am = .25 + .75 * Math.max(0, noise(ux * 2.1 + Fo.sd + 5, uy * 2.1, Fo.sd * .5 + cr * .7) * 1.6 + .3);      // brighter in some directions, nearly gone in others
            ctx.strokeStyle = col(Fo.g, Math.min(.16, .13 * cA * am)); ctx.lineWidth = 2.6 - cr * .6; ctx.beginPath(); ctx.moveTo(prevX, prevY); ctx.lineTo(px, py); ctx.stroke();
          }
          prevX = px; prevY = py;
        }
      }
    }
    ctx.lineCap = "butt";
    // light and debris from bangs and supernovae
    for (i = 0; i < sparks.length; i++) {
      var sk = sparks[i], su = sk.age / sk.life, sa = (1 - su) * (1 - su) * sk.k * FX;
      if (sk.flash) {
        var fr = sk.r * (.45 + su * 1.7);
        if (fr < 24) { ctx.fillStyle = sk.hot ? hot(sk.g, .7 * sa) : col(sk.g, .5 * sa); ctx.beginPath(); ctx.arc(sk.x, sk.y, fr, 0, TAU); ctx.fill(); }      // small flashes: a plain soft dot is enough
        else { var fg = ctx.createRadialGradient(sk.x, sk.y, 0, sk.x, sk.y, fr); fg.addColorStop(0, sk.hot ? hot(sk.g, .9 * sa) : col(sk.g, .6 * sa)); fg.addColorStop(.3, col(sk.g, .4 * sa)); fg.addColorStop(1, col(sk.g, 0)); ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(sk.x, sk.y, fr, 0, TAU); ctx.fill(); }
        continue;
      }
      var qa = Math.min(7, Math.floor(Math.min(1, sa * 1.1) / SKSTEP)); SKB[sk.g * 8 + qa].push(sk.x, sk.y, sk.x - sk.vx * 2.4, sk.y - sk.vy * 2.4);
      if (sk.hot && su < .4) { var qh = Math.min(7, Math.floor((1 - su / .4) * .9 * sk.k * FX / SKSTEP)); SKH[sk.g * 8 + qh].push(sk.x, sk.y, sk.x - sk.vx * 1.2, sk.y - sk.vy * 1.2); }      // pale head, cooling into colour
    }
    flush(SKB, 8, SKSTEP, col, false, .9); flush(SKH, 8, SKSTEP, hot, false, 1.2);
    for (i = 0; i < motes.length; i++) {                              // energy leaving the donors: faint threads that speed up as they flow in
      var mo = motes[i], mu = mo.age / mo.dur, e1 = mu * mu, e0 = Math.pow(Math.max(0, mu - .12), 2), dx0 = mo.tx - mo.p.x, dy0 = mo.ty - mo.p.y, ml = Math.sqrt(dx0 * dx0 + dy0 * dy0) || 1, o1 = Math.sin(Math.PI * e1) * mo.cv, o0 = Math.sin(Math.PI * e0) * mo.cv;
      ctx.strokeStyle = col(mo.g, Math.min(1, mu * 3) * .9 * FX); ctx.lineWidth = .9; ctx.beginPath();
      ctx.moveTo(mo.p.x + dx0 * e0 - dy0 / ml * o0, mo.p.y + dy0 * e0 + dx0 / ml * o0); ctx.lineTo(mo.p.x + dx0 * e1 - dy0 / ml * o1, mo.p.y + dy0 * e1 + dx0 / ml * o1); ctx.stroke();
    }
    // the instant before a bang: a point of light, intensifying
    for (i = 0; i < pending.length; i++) {
      var pj = pending[i], pu = clamp((t - pj.t0) / (pj.at - pj.t0), 0, 1), cg = ctx.createRadialGradient(pj.x, pj.y, 0, pj.x, pj.y, 16 + 10 * pu);
      cg.addColorStop(0, hot(pj.g, (.45 + .55 * pu) * FX)); cg.addColorStop(1, col(pj.g, 0)); ctx.fillStyle = cg; ctx.beginPath(); ctx.arc(pj.x, pj.y, 16 + 10 * pu, 0, TAU); ctx.fill();
    }
    ctx.lineWidth = .9;
    // the small cursor glow: a compositor layer (transform + opacity only)
    var R = Math.round(clamp(W * .19, 105, 190) * .9);
    if (cursorEl._r !== R) { cursorEl._r = R; cursorEl.style.width = cursorEl.style.height = R * 2 + 'px'; }
    cursorEl.style.opacity = (still ? 0 : P.a).toFixed(3); cursorEl.style.transform = 'translate3d(' + (P.gx + from.x - R).toFixed(1) + 'px,' + (P.gy + from.y - R).toFixed(1) + 'px,0)';
  }

  /* ----------------------------------------------------------------- loop */
  function tick(now) {
    raf = 0; if (destroyed || paused || document.hidden || reduced) return;
    // the hero is off screen and nothing is playing: the field is only a faint backdrop, so every other frame is skipped
    if (!home && (!hero || heroBottom < -60) && !sparks.length && !pending.length && !forces.length && !motes.length && (skipFrame = !skipFrame)) { raf = requestAnimationFrame(tick); return; }
    var dt = Math.min(now - (last || now), 50) || 16.7; last = now; t += dt; frameK = dt / 16.7;
    geometry(); var t0 = performance.now(); step(dt); render(false); cost += (performance.now() - t0 - cost) * .08; fps += (1000 / dt - fps) * .05;
    raf = requestAnimationFrame(tick);
  }
  function start() { if (booted && !raf && !paused && !reduced && !destroyed) { last = 0; raf = requestAnimationFrame(tick); } }
  function halt() { if (raf) cancelAnimationFrame(raf); raf = 0; last = 0; }
  function stillFrame() { if (!booted) return; sparks.length = pending.length = forces.length = motes.length = 0; for (var si = 0; si < pts.length; si++) { pts[si].drain = false; pts[si].dn = 0; } geometry(true); render(true); }
  function setStatus(label) { Array.prototype.forEach.call(document.querySelectorAll('[data-field-status]'), function (n) { n.textContent = label; }); }
  function settle() { settling = true; for (var i = 0; i < 240; i++) { t += 16.7; step(16.7); } settling = false; edges.clear(); nextLife = t + 3000; }

  /* ---------------------------------------------------------------- input */
  // where the pointer is on the field: the window's own coordinates, or the canvas's while a pop-up has it
  function point(e) {
    if (home) { var r = canvas.getBoundingClientRect(); from.x = r.left; from.y = r.top; } else from.x = from.y = 0;
    P.x = e.clientX - from.x; P.y = e.clientY - from.y; P.touch = e.pointerType === 'touch'; P.active = true;
  }
  window.addEventListener('pointermove', function (e) { if (!reduced) point(e); }, { passive: true });
  window.addEventListener('pointerdown', function (e) {
    if (reduced || !booted) return; point(e); if (P.touch) { P.gx = P.x; P.gy = P.y; }
    var inHero = home ? P.x >= 0 && P.x <= W && P.y >= 0 && P.y <= H : hero && e.clientY < heroBottom && e.clientY > heroTop;
    if (!inHero || (e.target.closest && e.target.closest(INTERACTIVE)) || (window.getSelection && String(window.getSelection()))) return;      // taps only in the hero: never while reading
    if (home && P.touch) press = { x: P.x, y: P.y };      // a swipe scrolls the pop-up: only a finger that stays put is a tap
    else tap(P.x, P.y);
  }, { passive: true });
  window.addEventListener('pointerup', function (e) {
    if (press && Math.abs(e.clientX - from.x - press.x) < 12 && Math.abs(e.clientY - from.y - press.y) < 12) tap(press.x, press.y);
    press = null; if (e.pointerType === 'touch') P.active = false;
  }, { passive: true });
  window.addEventListener('pointercancel', function () { press = null; P.active = false; }, { passive: true });
  document.documentElement.addEventListener('mouseleave', function () { P.active = false; });
  window.addEventListener('scroll', function () { scrollY = window.pageYOffset || 0; }, { passive: true });
  var resizeTimer = 0; window.addEventListener('resize', function () { clearTimeout(resizeTimer); resizeTimer = setTimeout(function () { if (!booted) return; size(); geometry(true); if (reduced) stillFrame(); }, 120); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) halt(); else start(); });
  function groupOf(target) { var el = target && target.closest ? target.closest('[data-field-focus]') : null, n = el ? Math.floor(Number(el.getAttribute('data-field-focus'))) : -1; return n >= 0 ? n % 3 : -1; }      // only 3 hubs exist: a 4th, 5th… topic reuses them in turn
  document.addEventListener('pointerover', function (e) { var g = groupOf(e.target); if (g !== hoverGroup) { hoverGroup = g; if (g >= 0) flashes.push({ x: hubs[g].x, y: hubs[g].y, a: .8 }); } }, { passive: true });
  document.addEventListener('focusin', function (e) { var g = groupOf(e.target); if (g >= 0) hoverGroup = g; });
  document.addEventListener('focusout', function (e) { if (groupOf(e.target) >= 0) hoverGroup = -1; });
  new MutationObserver(function () { palette(); if (reduced) stillFrame(); }).observe(root, { attributes: true, attributeFilter: ['data-theme'] });   // palette only: nothing restarts
  if (motionQuery) { var onMotion = function (e) { reduced = e.matches; setStatus(reduced ? 'STILL FIELD' : 'LIVE FIELD'); if (reduced) { halt(); settle(); stillFrame(); } else start(); }; if (motionQuery.addEventListener) motionQuery.addEventListener('change', onMotion); else if (motionQuery.addListener) motionQuery.addListener(onMotion); }
  window.addEventListener('pagehide', function (e) { if (e.persisted) halt(); else { destroyed = true; halt(); } });
  window.addEventListener('pageshow', function (e) { if (e.persisted) { scrollY = lastScroll = window.pageYOffset || 0; start(); } });

  /* ------------------------------------------------------------ boot + API */
  function boot() {
    if (booted || destroyed) return; booted = true; scrollY = lastScroll = window.pageYOffset || 0;
    palette(); size(); geometry(true); settle(); setStatus(reduced ? 'STILL FIELD' : 'LIVE FIELD');      // warmed up once, so the first frame is already mid-flight
    if (reduced) stillFrame(); else { render(false); start(); }
    requestAnimationFrame(function () { canvas.classList.add('is-live'); });
  }
  function scheduleBoot() { if (window.requestIdleCallback) window.requestIdleCallback(boot, { timeout: 1500 }); else setTimeout(boot, 150); }
  setStatus(reduced ? 'STILL FIELD' : 'LIVE FIELD');
  if (document.readyState === 'complete') scheduleBoot(); else window.addEventListener('load', scheduleBoot);

  window.FieldParticles = {
    setVolume: function (id) { volumeFocus = id >= 1 ? (Math.floor(id) - 1) % 3 : -1; },      // volumes beyond the third reuse the three hubs in turn
    pulse: function (g) { if (g >= 0) { g = Math.floor(g) % 3; flashes.push({ x: hubs[g].x, y: hubs[g].y, a: 1 }); } },
    pause: function () { paused = true; halt(); }, resume: function () { paused = false; start(); },
    // A full-screen pop-up borrows the field and the pointer's glow (a shadow on the light theme), and gives them back by calling this with nothing.
    // While borrowed, the field fits the pop-up and all of it behaves as the hero does: full strength, and it answers taps anywhere.
    host: function (into) {
      if (into) { if (!home) home = { parent: canvas.parentNode, next: canvas.nextSibling }; into.insertBefore(canvas, into.firstChild); into.insertBefore(lightsEl, canvas); }
      else if (home) { home.parent.insertBefore(canvas, home.next && home.next.parentNode === home.parent ? home.next : null); home.parent.insertBefore(lightsEl, canvas); home = null; }
      else return;
      press = null; from.x = from.y = 0; P.active = false; P.a = 0; P.gx = P.gy = -999;
      if (booted) { size(); geometry(true); }
      if (reduced) stillFrame();
    },
    stats: function () { var h = !!hero && heroBottom > 0 && heroTop < window.innerHeight; return { tier: 'full', particles: pts.length, links: edgeCount, maxLink: Math.round(maxLink), heroVisible: h, reduced: reduced, canvas: [canvas.width, canvas.height], costMs: +cost.toFixed(2), frameMs: +(1000 / Math.max(fps, 1)).toFixed(1), bursts: taps, focus: volumeFocus, hover: hoverGroup }; }
  };
})();
