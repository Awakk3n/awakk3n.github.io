/* THE PRODUCT FIELD — approximate chapter preview for the admin page.

   Turns Markdown into DOM the way the site's builder (markdown-it, html: false) does, close enough to judge a chapter before publishing.
   It is a small renderer of our own, not the builder, so it is only APPROXIMATE (tests/preview.js compares it with the builder's output).

   Safety rules (tests/admin-static.js checks them):
   - Everything is made with createElement / createTextNode. No innerHTML, no HTML parsing. Uploaded HTML is shown as plain text.
   - Links become inert <a> elements WITHOUT an href: nothing is clickable and nothing can navigate.
   - Images are never loaded: a text placeholder is shown instead.
   - No network, no storage, no eval. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FieldPreview = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: '\u00a0', copy: '\u00a9', reg: '\u00ae', trade: '\u2122', mdash: '\u2014', ndash: '\u2013', hellip: '\u2026',
    lsquo: '\u2018', rsquo: '\u2019', ldquo: '\u201c', rdquo: '\u201d', times: '\u00d7', rarr: '\u2192', larr: '\u2190', middot: '\u00b7', bull: '\u2022', deg: '\u00b0', euro: '\u20ac', pound: '\u00a3', yen: '\u00a5', laquo: '\u00ab', raquo: '\u00bb' };
  var PUNCT = /[!-\/:-@\[-`{-~]/;
  var UNI_PUNCT = /[\u2000-\u206f\u2e00-\u2e7f\u3000-\u303f\u00a1-\u00bf\u00d7\u00f7!-\/:-@\[-`{-~]/;

  function decodeEntities(s) {
    return s.replace(/&(#x[0-9a-f]{1,6}|#[0-9]{1,7}|[a-z][a-z0-9]{1,31});/gi, function (m, e) {
      if (e[0] === '#') {
        var cp = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
        if (!cp || cp > 0x10ffff || (cp >= 0xd800 && cp <= 0xdfff)) return '\ufffd';
        return String.fromCodePoint(cp);
      }
      return Object.prototype.hasOwnProperty.call(ENTITIES, e) ? ENTITIES[e] : m;
    });
  }
  function unescapeMd(s) { return decodeEntities(s.replace(/\\([!-\/:-@\[-`{-~])/g, '$1')); }
  function normLabel(s) { return s.trim().replace(/\s+/g, ' ').toLowerCase(); }

  /* ------------------------------------------------------------------ glossary links: [[term]] becomes a link, like the builder does */
  function glossaryLabels(md) {
    var labels = {}, re = /^###\s+`?\[\[([a-z0-9-]+)\]\]`?\s+[\u2014\u2013-]\s+(.+?)\s*$/gm, m;
    while ((m = re.exec(String(md || '')))) labels[m[1]] = m[2].trim();
    return labels;
  }
  function wikilinks(md, labels) {
    var sub = function (s) { return s.replace(/\[\[([a-z0-9][a-z0-9-]*)\]\]/gi, function (_, slug) { return '[' + ((labels || {})[slug] || slug.replace(/-/g, ' ')) + '](glossary-term:' + slug + ')'; }); };
    var lines = md.split('\n'), out = [], fenceChar = null, fenceLen = 0;
    lines.forEach(function (line) {
      var f = /^\s*(`{3,}|~{3,})/.exec(line);
      if (f) {
        if (!fenceChar) { fenceChar = f[1][0]; fenceLen = f[1].length; }
        else if (f[1][0] === fenceChar && f[1].length >= fenceLen) { fenceChar = null; fenceLen = 0; }
        out.push(line); return;
      }
      if (fenceChar) { out.push(line); return; }
      var res = '', cursor = 0, re = /(`+)(.+?)\1/g, m;
      while ((m = re.exec(line))) { res += sub(line.slice(cursor, m.index)) + m[0]; cursor = m.index + m[0].length; }
      out.push(res + sub(line.slice(cursor)));
    });
    return out.join('\n');
  }

  /* ------------------------------------------------------------------ blocks */
  var RE = {
    fence: /^( {0,3})(`{3,}|~{3,})[ \t]*(.*)$/,
    atx: /^ {0,3}(#{1,6})(?:[ \t]+(.*?))?[ \t]*$/,
    hr: /^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/,
    bullet: /^( {0,3})([-+*])(?:( +)(.*)|[ \t]*)$/,
    ordered: /^( {0,3})(\d{1,9})([.)])(?:( +)(.*)|[ \t]*)$/,
    quote: /^ {0,3}>/,
    setext: /^ {0,3}(=+|-+)[ \t]*$/,
    tableDelim: /^ {0,3}\|?[ \t]*:?-+:?[ \t]*(\|[ \t]*:?-+:?[ \t]*)*\|?[ \t]*$/,
    refdef: /^ {0,3}\[((?:[^\]\\]|\\.)+)\]:[ \t]*(<[^>]*>|\S+)(?:[ \t]+("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\((?:[^)\\]|\\.)*\)))?[ \t]*$/
  };
  function isBlank(l) { return !/\S/.test(l); }
  function indentOf(l) { var m = /^ */.exec(l); return m[0].length; }
  function expandTabs(l) {
    if (l.indexOf('\t') < 0) return l;
    var out = '', col = 0;
    for (var i = 0; i < l.length; i++) { var c = l[i]; if (c === '\t') { var n = 4 - (col % 4); out += ' '.repeat(n); col += n; } else { out += c; col++; } }
    return out;
  }
  function splitRow(line) {
    var s = line.trim(); if (s[0] === '|') s = s.slice(1);
    var cells = [], cur = '', i = 0;
    for (; i < s.length; i++) {
      var c = s[i];
      if (c === '\\' && i + 1 < s.length) { cur += c + s[++i]; continue; }
      if (c === '|') { cells.push(cur); cur = ''; continue; }
      cur += c;
    }
    cells.push(cur);
    if (cells.length > 1 && cells[cells.length - 1].trim() === '' && /\|\s*$/.test(s)) cells.pop();
    return cells.map(function (x) { return x.trim().replace(/\\\|/g, '|'); });
  }
  function startsTable(lines, i) {
    if (i + 1 >= lines.length || lines[i].indexOf('|') < 0 || indentOf(lines[i]) > 3) return false;
    var d = lines[i + 1]; if (!RE.tableDelim.test(d) || (d.indexOf('|') < 0 && d.indexOf('-') < 0)) return false;
    if (d.indexOf('|') < 0 && lines[i].indexOf('|') < 0) return false;
    return splitRow(lines[i]).length === splitRow(d).length;
  }
  function bulletMarker(l) { var m = RE.bullet.exec(l); return m ? m : null; }
  // can this line start a new block while a paragraph is open?
  function interrupts(lines, i) {
    var l = lines[i];
    if (isBlank(l)) return true;
    if (indentOf(l) > 3) return false;
    if (RE.fence.test(l) && !(RE.fence.exec(l)[2][0] === '`' && RE.fence.exec(l)[3].indexOf('`') >= 0)) return true;
    if (RE.atx.test(l) || RE.hr.test(l) || RE.quote.test(l)) return true;
    var b = RE.bullet.exec(l); if (b && b[4] !== undefined && b[4].trim() !== '') return true;
    var o = RE.ordered.exec(l); if (o && o[2] === '1' && o[5] !== undefined && o[5].trim() !== '') return true;
    if (startsTable(lines, i)) return true;
    return false;
  }

  function parseBlocks(lines, refs) {
    var blocks = [], i = 0, sawBlank = false;
    function mark() { if (sawBlank && blocks.length) blocks[blocks.length - 1].gapAfter = true; sawBlank = false; }

    while (i < lines.length) {
      var line = lines[i];
      if (isBlank(line)) { sawBlank = true; i++; continue; }
      mark();
      var ind = indentOf(line), m;

      if (ind >= 4) {                                                      // indented code
        var code = [];
        while (i < lines.length && (isBlank(lines[i]) || indentOf(lines[i]) >= 4)) { code.push(lines[i].slice(4)); i++; }
        while (code.length && isBlank(code[code.length - 1])) code.pop();
        blocks.push({ t: 'code', text: code.join('\n') + '\n', info: '' }); continue;
      }
      if ((m = RE.fence.exec(line)) && !(m[2][0] === '`' && m[3].indexOf('`') >= 0)) {   // fenced code
        var fch = m[2][0], flen = m[2].length, fin = m[1].length, info = m[3].trim().split(/\s+/)[0] || '', body = [];
        i++;
        while (i < lines.length) {
          var close = new RegExp('^ {0,3}' + (fch === '`' ? '`' : '~') + '{' + flen + ',}[ \\t]*$').test(lines[i]);
          if (close) { i++; break; }
          var cl = lines[i], strip = Math.min(fin, indentOf(cl)); body.push(cl.slice(strip)); i++;
        }
        blocks.push({ t: 'code', text: body.length ? body.join('\n') + '\n' : '', info: unescapeMd(info) }); continue;
      }
      if ((m = RE.atx.exec(line))) {                                       // # heading
        var txt = (m[2] || '').replace(/(^|[ \t]+)#+[ \t]*$/, '').trim();
        blocks.push({ t: 'h', level: m[1].length, text: txt }); i++; continue;
      }
      if (RE.hr.test(line)) { blocks.push({ t: 'hr' }); i++; continue; }
      if (RE.quote.test(line)) {                                           // blockquote
        var q = [];
        while (i < lines.length) {
          if (RE.quote.test(lines[i])) { q.push(lines[i].replace(/^ {0,3}> ?/, '')); i++; }
          else if (!isBlank(lines[i]) && q.length && !isBlank(q[q.length - 1]) && !interrupts(lines, i) && !RE.setext.test(lines[i])) { q.push(lines[i]); i++; }   // lazy continuation
          else break;
        }
        blocks.push({ t: 'quote', blocks: parseBlocks(q, refs) }); continue;
      }
      if (RE.bullet.test(line) || RE.ordered.test(line)) { var res = parseList(lines, i, refs); blocks.push(res.block); i = res.next; continue; }
      if (startsTable(lines, i)) {                                         // GFM table
        var head = splitRow(line), aligns = splitRow(lines[i + 1]).map(function (c) { return /^:-+:$/.test(c) ? 'center' : /^-+:$/.test(c) ? 'right' : /^:-+$/.test(c) ? 'left' : ''; }), rows = [];
        i += 2;
        while (i < lines.length && !isBlank(lines[i]) && !interrupts(lines, i) ) {
          var cells = splitRow(lines[i]); while (cells.length < head.length) cells.push(''); rows.push(cells.slice(0, head.length)); i++;
        }
        blocks.push({ t: 'table', head: head, aligns: aligns, rows: rows }); continue;
      }
      // paragraph (possibly a setext heading, possibly starting with link reference definitions)
      var para = [line.replace(/^ +/, '')]; i++;
      var setext = 0;
      while (i < lines.length) {
        if (RE.setext.test(lines[i]) && indentOf(lines[i]) <= 3) { setext = lines[i].trim()[0] === '=' ? 1 : 2; i++; break; }
        if (interrupts(lines, i)) break;
        para.push(lines[i].replace(/^ +/, '')); i++;
      }
      while (para.length && (m = RE.refdef.exec(para[0]))) {               // [label]: url "title"
        var key = normLabel(m[1]); if (!refs[key]) refs[key] = { href: unescapeMd(m[2].replace(/^<|>$/g, '')), title: m[3] ? unescapeMd(m[3].slice(1, -1)) : '' };
        para.shift();
      }
      if (!para.length) continue;
      var ptxt = para.join('\n').replace(/[ \t]+$/, '');
      if (setext) blocks.push({ t: 'h', level: setext, text: ptxt.replace(/\n/g, ' ').trim() });
      else blocks.push({ t: 'p', text: ptxt });
    }
    return blocks;
  }

  function parseList(lines, i, refs) {
    var first = RE.bullet.exec(lines[i]), ordered = !first, om = ordered ? RE.ordered.exec(lines[i]) : null;
    var kind = ordered ? om[3] : first[2], start = ordered ? parseInt(om[2], 10) : 1, items = [], loose = false, sawBlankBetween = false;
    while (i < lines.length) {
      var line = lines[i], mm = ordered ? RE.ordered.exec(line) : RE.bullet.exec(line);
      if (!mm || (ordered ? mm[3] !== kind : mm[2] !== kind) || RE.hr.test(line)) break;
      var markerEnd, rest;
      if (ordered) { markerEnd = mm[1].length + mm[2].length + 1; rest = mm[5] === undefined ? '' : mm[5]; var gap = mm[4] ? mm[4].length : 1; markerEnd += (rest === '' ? 1 : (gap > 4 ? 1 : gap)); if (gap > 4 && rest !== '') rest = ' '.repeat(gap - 1) + rest; }
      else { markerEnd = mm[1].length + 1; rest = mm[4] === undefined ? '' : mm[4]; var g2 = mm[3] ? mm[3].length : 1; markerEnd += (rest === '' ? 1 : (g2 > 4 ? 1 : g2)); if (g2 > 4 && rest !== '') rest = ' '.repeat(g2 - 1) + rest; }
      var content = [rest], j = i + 1, blankRun = 0, hadInnerBlank = false;
      while (j < lines.length) {
        var l = lines[j];
        if (isBlank(l)) { blankRun++; content.push(''); j++; continue; }
        if (indentOf(l) >= markerEnd) { if (blankRun) hadInnerBlank = true; blankRun = 0; content.push(l.slice(markerEnd)); j++; continue; }
        // not indented enough: lazy continuation of an open paragraph, else the item is over
        var prev = content[content.length - 1];
        if (!blankRun && prev !== undefined && !isBlank(prev) && !interrupts(lines, j) && !RE.setext.test(l) && indentOf(l) < markerEnd && !(RE.bullet.test(l) || RE.ordered.test(l))) { content.push(l.replace(/^ +/, '')); j++; continue; }
        break;
      }
      var trailingBlank = 0; while (content.length && isBlank(content[content.length - 1])) { content.pop(); trailingBlank++; }
      var blocksIn = parseBlocks(content, refs);
      if (blocksIn.slice(0, -1).some(function (x) { return x.gapAfter; })) loose = true;
      items.push({ blocks: blocksIn });
      i = j - trailingBlank;
      // a blank line followed by another item of this list makes it loose
      var k = i, blanks = 0; while (k < lines.length && isBlank(lines[k])) { k++; blanks++; }
      if (k < lines.length) {
        var nx = ordered ? RE.ordered.exec(lines[k]) : RE.bullet.exec(lines[k]);
        if (nx && (ordered ? nx[3] === kind : nx[2] === kind) && !RE.hr.test(lines[k]) && indentOf(lines[k]) < markerEnd) { if (blanks) loose = true; i = k; continue; }
      }
      i = k > i ? i : i; break;
    }
    // items that end with a blank line before a nested list etc. are covered above; the list is tight otherwise
    return { block: { t: 'list', ordered: ordered, start: start, tight: !loose, items: items }, next: i };
  }

  /* ------------------------------------------------------------------ inlines */
  function isWs(c) { return c === undefined || c === '' || /\s/.test(c); }
  function isPunct(c) { return c !== undefined && c !== '' && UNI_PUNCT.test(c); }

  function parseInline(text, refs) {
    var nodes = [], pos = 0, len = text.length, delims = [], brackets = [];
    function pushText(s) {
      if (!s) return; var last = nodes[nodes.length - 1];
      if (last && last.t === 'text' && !last.delim) last.s += s; else nodes.push({ t: 'text', s: s });
    }
    function parseDest(str, at) {                                           // after "(": destination and optional title, then ")"
      var p = at, m;
      while (/[ \t\n]/.test(str[p] || '')) p++;
      var href = '';
      if (str[p] === '<') { var e = str.indexOf('>', p); if (e < 0) return null; href = str.slice(p + 1, e); if (/\n/.test(href)) return null; p = e + 1; }
      else {
        var depth = 0, s0 = p;
        while (p < str.length) {
          var c = str[p];
          if (c === '\\' && p + 1 < str.length) { p += 2; continue; }
          if (/[ \t\n]/.test(c) || c < ' ') break;
          if (c === '(') depth++; else if (c === ')') { if (!depth) break; depth--; }
          p++;
        }
        if (depth) return null; href = str.slice(s0, p);
      }
      var title = '', ws = p; while (/[ \t\n]/.test(str[p] || '')) p++;
      if (p > ws && (m = /^("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\((?:[^()\\]|\\.)*\))/.exec(str.slice(p)))) { title = m[1].slice(1, -1); p += m[1].length; while (/[ \t\n]/.test(str[p] || '')) p++; }
      if (str[p] !== ')') return null;
      return { href: unescapeMd(href), title: unescapeMd(title), end: p + 1 };
    }
    function emphasis(stackBottom) {
      for (var ci = stackBottom; ci < delims.length; ci++) {
        var closer = delims[ci];
        if (!closer.active || !closer.canClose || closer.n <= 0) continue;
        var oi = ci - 1, found = null;
        for (; oi >= stackBottom; oi--) {
          var op = delims[oi];
          if (!op.active || !op.canOpen || op.ch !== closer.ch || op.n <= 0) continue;
          if ((closer.canOpen || op.canClose) && (op.orig + closer.orig) % 3 === 0 && !(op.orig % 3 === 0 && closer.orig % 3 === 0)) continue;
          found = op; break;
        }
        if (!found) { if (!closer.canOpen) closer.active = false; continue; }
        var use = closer.ch === '~' ? 2 : (found.n >= 2 && closer.n >= 2 ? 2 : 1);
        if (closer.ch === '~' && (found.n < 2 || closer.n < 2)) { continue; }
        var a = nodes.indexOf(found.node), b = nodes.indexOf(closer.node);
        var inner = nodes.splice(a + 1, b - a - 1);
        var wrap = { t: closer.ch === '~' ? 'del' : use === 2 ? 'strong' : 'em', kids: inner };
        found.n -= use; closer.n -= use;
        found.node.s = found.node.s.slice(0, found.n); closer.node.s = closer.node.s.slice(0, closer.n);
        nodes.splice(a + 1, 0, wrap);
        for (var d = oi + 1; d < ci; d++) delims[d].active = false;
        if (found.n <= 0) { var fi = nodes.indexOf(found.node); if (fi >= 0) nodes.splice(fi, 1); found.active = false; }
        if (closer.n <= 0) { var cidx = nodes.indexOf(closer.node); if (cidx >= 0) nodes.splice(cidx, 1); closer.active = false; }
        else ci--;
        if (closer.n <= 0) { /* move on */ }
      }
      delims.length = stackBottom;
    }

    while (pos < len) {
      var c = text[pos], m;
      if (c === '\\') {
        if (text[pos + 1] === '\n') { nodes.push({ t: 'br' }); pos += 2; while (text[pos] === ' ') pos++; continue; }
        if (pos + 1 < len && PUNCT.test(text[pos + 1])) { pushText(text[pos + 1]); pos += 2; continue; }
        pushText('\\'); pos++; continue;
      }
      if (c === '`') {
        var run = /^`+/.exec(text.slice(pos))[0], end = -1, scan = pos + run.length;
        while (scan < len) { var nx = text.indexOf(run, scan); if (nx < 0) break; var after = nx + run.length; if (text[nx - 1] !== '`' && text[after] !== '`') { end = nx; break; } scan = text[nx + run.length] === '`' ? nx + run.length + (/^`+/.exec(text.slice(nx + run.length))[0].length) : after; if (scan <= nx) scan = nx + 1; }
        if (end < 0) { pushText(run); pos += run.length; continue; }
        var inner = text.slice(pos + run.length, end).replace(/\n/g, ' ');
        if (/^ .* $/.test(inner) && /[^ ]/.test(inner)) inner = inner.slice(1, -1);
        nodes.push({ t: 'code', s: inner }); pos = end + run.length; continue;
      }
      if (c === '<') {
        if ((m = /^<([a-zA-Z][a-zA-Z0-9+.-]{1,31}:[^\s<>]*)>/.exec(text.slice(pos)))) { nodes.push({ t: 'link', href: m[1], title: '', kids: [{ t: 'text', s: m[1] }] }); pos += m[0].length; continue; }
        if ((m = /^<([a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*)>/.exec(text.slice(pos)))) { nodes.push({ t: 'link', href: 'mailto:' + m[1], title: '', kids: [{ t: 'text', s: m[1] }] }); pos += m[0].length; continue; }
        pushText('<'); pos++; continue;                                    // raw HTML is plain text, as in the builder
      }
      if (c === '&') {
        if ((m = /^&(#x[0-9a-f]{1,6}|#[0-9]{1,7}|[a-z][a-z0-9]{1,31});/i.exec(text.slice(pos)))) { var dec = decodeEntities(m[0]); pushText(dec); pos += m[0].length; continue; }
        pushText('&'); pos++; continue;
      }
      if (c === '\n') {
        var tail = nodes[nodes.length - 1];
        if (tail && tail.t === 'text' && / {2,}$/.test(tail.s)) { tail.s = tail.s.replace(/ +$/, ''); nodes.push({ t: 'br' }); }
        else { if (tail && tail.t === 'text') tail.s = tail.s.replace(/ +$/, ''); nodes.push({ t: 'soft' }); }
        pos++; while (text[pos] === ' ') pos++; continue;
      }
      if (c === '*' || c === '_' || c === '~') {
        var rl = (c === '*' ? /^\*+/ : c === '_' ? /^_+/ : /^~+/).exec(text.slice(pos))[0];
        if (c === '~' && rl.length !== 2) { pushText(rl); pos += rl.length; continue; }
        var before = text[pos - 1], afterCh = text[pos + rl.length];
        var wsB = isWs(before), wsA = isWs(afterCh), pB = isPunct(before), pA = isPunct(afterCh);
        var leftF = !wsA && (!pA || wsB || pB), rightF = !wsB && (!pB || wsA || pA);
        var canOpen = c === '_' ? leftF && (!rightF || pB) : leftF, canClose = c === '_' ? rightF && (!leftF || pA) : rightF;
        var node = { t: 'text', s: rl, delim: true }; nodes.push(node);
        delims.push({ ch: c, n: rl.length, orig: rl.length, canOpen: canOpen, canClose: canClose, node: node, active: true });
        pos += rl.length; continue;
      }
      if (c === '!' && text[pos + 1] === '[') { var inode = { t: 'text', s: '![', delim: true }; nodes.push(inode); brackets.push({ node: inode, image: true, delimIdx: delims.length, pos: pos + 2, active: true }); pos += 2; continue; }
      if (c === '[') { var bnode = { t: 'text', s: '[', delim: true }; nodes.push(bnode); brackets.push({ node: bnode, image: false, delimIdx: delims.length, pos: pos + 1, active: true }); pos++; continue; }
      if (c === ']') {
        var br = brackets.pop();
        if (!br) { pushText(']'); pos++; continue; }
        if (!br.active) { pushText(']'); pos++; continue; }
        var href = null, title = '', consumed = pos + 1, inlineMatch = null;
        if (text[pos + 1] === '(') inlineMatch = parseDest(text, pos + 2);
        if (inlineMatch) { href = inlineMatch.href; title = inlineMatch.title; consumed = inlineMatch.end; }
        else {
          var label = text.slice(br.pos, pos), refKey = null, rm;
          if ((rm = /^\[((?:[^\]\\]|\\.)*)\]/.exec(text.slice(pos + 1)))) { refKey = normLabel(rm[1]) || normLabel(label); if (refs[refKey]) consumed = pos + 1 + rm[0].length; else refKey = null; }
          else if (refs[normLabel(label)] && !/^\s*$/.test(label)) refKey = normLabel(label);
          if (refKey) { href = refs[refKey].href; title = refs[refKey].title; }
        }
        if (href === null) { pushText(']'); pos++; continue; }
        var bi = nodes.indexOf(br.node), kidsN = nodes.splice(bi + 1, nodes.length - bi - 1);
        nodes.splice(bi, 1);
        var outerNodes = nodes, outerDelims = delims;                       // emphasis inside the link text is settled on its own
        nodes = kidsN; delims = outerDelims.splice(br.delimIdx); emphasis(0);
        kidsN = nodes; nodes = outerNodes; delims = outerDelims;
        nodes.push({ t: br.image ? 'img' : 'link', href: href, title: title, kids: kidsN });
        if (!br.image) brackets.forEach(function (b) { if (!b.image) b.active = false; });
        pos = consumed; continue;
      }
      // plain run
      var stop = pos + 1; while (stop < len && '\\`<&\n*_~![]'.indexOf(text[stop]) < 0) stop++;
      pushText(text.slice(pos, stop)); pos = stop;
    }
    emphasis(0);
    return flatten(nodes);
  }
  function flatten(nodes) {
    var out = [];
    nodes.forEach(function (n) {
      if (n.kids) n.kids = flatten(n.kids);
      if (n.t === 'text') { if (!n.s) return; var last = out[out.length - 1]; if (last && last.t === 'text') { last.s += n.s; return; } out.push({ t: 'text', s: n.s }); return; }
      out.push(n);
    });
    return out;
  }

  /* ------------------------------------------------------------------ DOM */
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }
  function inlineTo(parent, nodes) {
    nodes.forEach(function (n) {
      var e;
      switch (n.t) {
        case 'text': parent.appendChild(document.createTextNode(n.s)); break;
        case 'soft': parent.appendChild(document.createTextNode('\n')); break;
        case 'br': parent.appendChild(el('br')); break;
        case 'code': e = el('code'); e.textContent = n.s; parent.appendChild(e); break;
        case 'em': case 'strong': e = el(n.t); inlineTo(e, n.kids); parent.appendChild(e); break;
        case 'del': e = el('s'); inlineTo(e, n.kids); parent.appendChild(e); break;
        case 'link':                                              // an <a> with no href: it looks like a link and does nothing
          e = el('a', 'preview-link'); e.title = n.href + (n.title ? ' — ' + n.title : ''); inlineTo(e, n.kids); parent.appendChild(e); break;
        case 'img':                                               // never loaded
          e = el('span', 'preview-image'); e.textContent = '[image' + (textOf(n.kids) ? ': ' + textOf(n.kids) : '') + ']'; e.title = n.href; parent.appendChild(e); break;
      }
    });
  }
  function textOf(nodes) { return (nodes || []).map(function (n) { return n.t === 'text' || n.t === 'code' ? n.s : n.t === 'soft' || n.t === 'br' ? ' ' : textOf(n.kids); }).join(''); }

  function blockTo(parent, b, ctx, tight) {
    var e;
    switch (b.t) {
      case 'h':
        if (b.level === 1 && ctx.dropFirstH1 && !ctx.droppedH1) { ctx.droppedH1 = true; return; }
        e = el('h' + b.level); inlineTo(e, parseInline(b.text, ctx.refs)); parent.appendChild(e); break;
      case 'p': if (tight) inlineTo(parent, parseInline(b.text, ctx.refs)); else { e = el('p'); inlineTo(e, parseInline(b.text, ctx.refs)); parent.appendChild(e); } break;
      case 'hr': parent.appendChild(el('hr')); break;
      case 'code': e = el('pre'); var code = el('code'); if (b.info) code.className = 'language-' + b.info; code.textContent = b.text; e.appendChild(code); parent.appendChild(e); break;
      case 'quote': e = el('blockquote'); b.blocks.forEach(function (x) { blockTo(e, x, ctx, false); }); parent.appendChild(e); break;
      case 'list':
        e = el(b.ordered ? 'ol' : 'ul'); if (b.ordered && b.start !== 1) e.setAttribute('start', String(b.start));
        b.items.forEach(function (it) { var li = el('li'); it.blocks.forEach(function (x, k) { blockTo(li, x, ctx, b.tight); if (b.tight && x.t === 'p' && it.blocks[k + 1]) li.appendChild(document.createTextNode('\n')); }); e.appendChild(li); });
        parent.appendChild(e); break;
      case 'table':
        e = el('table'); var thead = el('thead'), tr = el('tr'), tbody = el('tbody');
        b.head.forEach(function (c, k) { var th = el('th'); if (b.aligns[k]) th.style.textAlign = b.aligns[k]; inlineTo(th, parseInline(c, ctx.refs)); tr.appendChild(th); });
        thead.appendChild(tr); e.appendChild(thead);
        b.rows.forEach(function (r) { var row = el('tr'); r.forEach(function (c, k) { var td = el('td'); if (b.aligns[k]) td.style.textAlign = b.aligns[k]; inlineTo(td, parseInline(c, ctx.refs)); row.appendChild(td); }); tbody.appendChild(row); });
        if (b.rows.length) e.appendChild(tbody);
        parent.appendChild(e); break;
    }
  }

  // parse(markdown, {labels, dropFirstH1}) -> a document you can render in pieces
  function parse(md, opts) {
    opts = opts || {};
    var text = String(md == null ? '' : md).replace(/^\ufeff/, '').replace(/\r\n?/g, '\n');
    text = wikilinks(text, opts.labels || {});
    var lines = text.split('\n').map(expandTabs), refs = {};
    var blocks = parseBlocks(lines, refs);
    var title = null; blocks.forEach(function (b) { if (title === null && b.t === 'h' && b.level === 1) title = plain(b.text, refs); });
    return { blocks: blocks, refs: refs, title: title, ctx: { refs: refs, dropFirstH1: opts.dropFirstH1 !== false, droppedH1: false } };
  }
  function plain(t, refs) { return textOf(parseInline(t, refs)); }
  // render blocks [from, to) into container; returns the next index
  function renderInto(container, doc, from, to) {
    var end = Math.min(to == null ? doc.blocks.length : to, doc.blocks.length);
    if (from === 0) doc.ctx.droppedH1 = false;
    for (var i = from; i < end; i++) blockTo(container, doc.blocks[i], doc.ctx, false);
    return end;
  }
  function render(md, opts) { var doc = parse(md, opts), frag = document.createDocumentFragment(); renderInto(frag, doc, 0); return frag; }

  return { parse: parse, renderInto: renderInto, render: render, glossaryLabels: glossaryLabels, wikilinks: wikilinks };
});
