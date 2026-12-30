/* THE PRODUCT FIELD — import logic (no UI, no network, no dependencies).
   Used by the admin page (in the browser) and by tests/import-core.test.js (in Node).

   The flow:
     1. splitMarkdown(text, {level, fileName, glossary})  -> draft sections + warnings + anything not published
     2. the person edits the drafts: renameDraft, mergeDrafts, excludeDraft, or reorders the array
     3. planImport(state, request)                        -> what will be added / replaced / removed, and the exact file changes
     4. applyOps(files, plan.ops)                         -> the files as they will be after the commit (tests use this)

   Rules this file enforces (see the tests):
   - Text is never dropped silently. Everything in a file ends up in a section or in `unpublished`, and a check proves it.
   - Section ids (book-N-ch-NN) are permanent: matched by heading on re-upload, never renumbered, never reused (topic.nextSection).
   - Only topics created by the admin (managed: true) can be changed freely. In the original three books only the order of chapters
     and their audio links can change (planOriginalEdit); nothing in them can be added, renamed, rewritten or deleted.
   - Audio: a filled link adds or replaces; an empty one changes nothing.
   Nothing here touches the network or the disk: it takes files in and gives files out. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.FieldImport = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var ACCENTS = ['mint', 'blue', 'amber'];
  var MAX_SECTION_ID = 99;                      // ids are book-N-ch-NN: two digits
  var RECHECKED = { 'unknown-term': 1, 'broken-chapter-link': 1, 'broken-book-link': 1, 'broken-resource-link': 1, 'broken-glossary-link': 1, 'old-book3-id': 1 };
  var AUDIO_PATH = 'assets/data/audio-links.js';
  var GLOSSARY_PATH = 'resources/04_glossary.md';
  var BOOKS_PATH = 'books.json';
  var RETIRED_PATH = 'retired-topics.json';       // numbers of deleted topics: never handed out again

  /* ------------------------------------------------------------------ small helpers */
  function eol(text) { return String(text == null ? '' : text).replace(/^\ufeff/, '').replace(/\r\n?/g, '\n'); }
  function pad2(n) { return String(n).padStart(2, '0'); }
  function clone(value) { return JSON.parse(JSON.stringify(value)); }
  function slugify(value) { return String(value).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').replace(/-+/g, '-'); }

  // The word rule for new topics: whitespace-separated pieces that contain at least one letter or digit.
  // (The old books' numbers came from an unknown tool and cannot be reproduced exactly; they are not recalculated.)
  function countWords(text) {
    var n = 0, parts = String(text || '').split(/\s+/);
    for (var i = 0; i < parts.length; i++) if (/[\p{L}\p{N}]/u.test(parts[i])) n++;
    return n;
  }

  // Heading text without Markdown decoration, for titles and for matching.
  function plainText(raw) {
    return String(raw || '')
      .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
      .replace(/\[\[([a-z0-9][a-z0-9-]*)\]\]/gi, function (m, slug) { return slug.replace(/-/g, ' '); })
      .replace(/<((?:https?|mailto):[^>\s]+)>/gi, '$1')       // an autolink <https://…> keeps its address; any other <word> is TEXT: the site shows it literally (the builder has html off), so every word stays
      .replace(/`+/g, '').replace(/\*+/g, '').replace(/(^|\s)_+|_+(\s|$)/g, '$1$2')
      .replace(/\\([\\`*_{}\[\]()#+\-.!])/g, '$1').replace(/\s+/g, ' ').trim();
  }

  // The key two headings are compared by: case, punctuation and a leading "Chapter 3:" / "3." are ignored,
  // so renumbering a heading does not make it look like a different section.
  function headingKey(raw) {
    var s = plainText(raw).normalize('NFKC').toLowerCase(), full = s.replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    s = s.replace(/^(?:chapter|part|section|unit|lesson)\s+(?:\d+|[ivxlc]+)\s*[:.\-–—]?\s*/, '').replace(/^\d+(?:\.\d+)*[.):\-–—]?\s+/, '')
      .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    return s || full;
  }

  // sourceHeadings of sections that had no heading of their own; their title came from the file name
  var SYNTHETIC_HEADINGS = { '(whole file)': 1, '(opening text)': 1, '(untitled heading)': 1 };

  function humanize(fileName) {
    var stem = String(fileName || '').replace(/^.*[\\/]/, '').replace(/\.[A-Za-z0-9]+$/, '').replace(/^\d+[-_. ]+/, '').replace(/[-_]+/g, ' ').trim();
    return stem ? stem.charAt(0).toUpperCase() + stem.slice(1) : 'Untitled';
  }

  /* ------------------------------------------------------------------ reading the structure of a Markdown file */
  // Finds headings and fenced code, so that a "# comment" inside a code block is never mistaken for a heading.
  function scan(lines) {
    var headings = [], fenced = new Array(lines.length), inFence = false, fchar = '', flen = 0, i, m, line;
    for (i = 0; i < lines.length; i++) {
      fenced[i] = false; line = lines[i];
      if (inFence) {
        fenced[i] = true;
        m = /^ {0,3}(`{3,}|~{3,})[ \t]*$/.exec(line);
        if (m && m[1].charAt(0) === fchar && m[1].length >= flen) inFence = false;
        continue;
      }
      m = /^ {0,3}(`{3,}|~{3,})(.*)$/.exec(line);
      if (m && !(m[1].charAt(0) === '`' && m[2].indexOf('`') >= 0)) { inFence = true; fchar = m[1].charAt(0); flen = m[1].length; fenced[i] = true; continue; }
      m = /^ {0,3}(#{1,6})(?=[ \t]|$)(.*)$/.exec(line);
      if (m) {
        var text = m[2].replace(/[ \t]+#+[ \t]*$/, '').trim();
        if (/^#+$/.test(text)) text = '';
        headings.push({ line: i, endLine: i, level: m[1].length, text: text, setext: false });
        continue;
      }
      // a one-line paragraph underlined with === or --- is a heading too
      if (i + 1 < lines.length && /\S/.test(line) && !/^ {4}/.test(line) && !/^\s*(?:[>|<]|[-*+][ \t]|\d+[.)][ \t])/.test(line) &&
          /^ {0,3}(?:=+|-+)[ \t]*$/.test(lines[i + 1]) && (i === 0 || !/\S/.test(lines[i - 1]) || /^ {0,3}#{1,6}(?:[ \t]|$)/.test(lines[i - 1]))) {
        headings.push({ line: i, endLine: i + 1, level: lines[i + 1].trim().charAt(0) === '=' ? 1 : 2, text: line.trim(), setext: true });
        i++;
      }
    }
    return { headings: headings, fenced: fenced };
  }

  // Moves every heading in `text` by `delta` levels (negative = up). Setext headings become "#" headings. Returns {text, capped}.
  function shiftHeadings(text, delta) {
    if (!delta) return { text: text, capped: 0 };
    var lines = text.split('\n'), info = scan(lines), capped = 0, out = [], byLine = {};
    info.headings.forEach(function (h) { byLine[h.line] = h; });
    for (var i = 0; i < lines.length; i++) {
      var h = byLine[i];
      if (!h) { out.push(lines[i]); continue; }
      var level = h.level + delta;
      if (level > 6) { level = 6; capped++; }
      if (level < 1) level = 1;
      out.push(new Array(level + 1).join('#') + (h.text ? ' ' + h.text : ''));
      i = h.endLine;
    }
    return { text: out.join('\n'), capped: capped };
  }

  function frontMatter(text) {
    var m = /^---[ \t]*\n[\s\S]*?\n---[ \t]*(?:\n|$)/.exec(text);
    return m ? { front: m[0], body: text.slice(m[0].length), lines: m[0].split('\n').length - 1 } : { front: '', body: text, lines: 0 };
  }

  function trimBlank(lines) {
    var a = 0, b = lines.length;
    while (a < b && !/\S/.test(lines[a])) a++;
    while (b > a && !/\S/.test(lines[b - 1])) b--;
    return lines.slice(a, b);
  }

  // Glossary terms written as [[slug]] outside code (the same rule as build_site_data.py).
  function termsIn(text) {
    var lines = text.split('\n'), info = scan(lines), found = {}, order = [];
    lines.forEach(function (line, i) {
      if (info.fenced[i]) return;
      var plain = line.replace(/(`+)(.+?)\1/g, ' '), re = /\[\[([a-z0-9][a-z0-9-]*)\]\]/gi, m;
      while ((m = re.exec(plain))) if (!found[m[1]]) { found[m[1]] = true; order.push(m[1]); }
    });
    return order;
  }

  function glossarySlugs(markdown) {
    var out = {}, re = /^###\s+`?\[\[([a-z0-9-]+)\]\]`?\s+[—–-]\s+/gm, m;
    while ((m = re.exec(eol(markdown)))) out[m[1]] = true;
    return out;
  }

  // Traces of pasted chat/tool output that do not belong in a book. Reported, never removed.
  function leftovers(lines, fenced, offset) {
    var out = [];
    lines.forEach(function (line, i) {
      if (fenced[i]) return;
      var found = [];
      if (/^\s*-e(?:\s|$)/.test(line)) found.push(['echo-e', 'a line starts with "-e" (a shell "echo -e" leftover; a heading after it will not be seen as a heading)']);
      if (/\\(?:newpage|pagebreak|clearpage)\b/.test(line)) found.push(['newpage', 'contains a LaTeX page break (\\newpage), which shows as plain text']);
      if (/\bchunk\s*#?\d+/i.test(line) || /^\W*chunk\b/i.test(line)) found.push(['chunk', 'looks like a "chunk" note from splitting text across chat messages']);
      if (/\b(?:say|type|reply(?:\s+with)?|respond(?:\s+with)?|send|write|enter)\s+["'“‘`]*continue\b/i.test(line) || /\bcontinued\s+in\s+(?:the\s+)?next\s+(?:message|reply|response|part|chunk)\b/i.test(line) || /\bcontinue\s+in\s+(?:the\s+)?next\s+(?:message|reply|response|chunk)\b/i.test(line)) found.push(['say-continue', 'looks like a "say continue" note left from a chat']);
      found.forEach(function (f) { out.push({ code: f[0], line: offset + i + 1, message: 'Line ' + (offset + i + 1) + ': ' + f[1] + ' — "' + line.trim().slice(0, 70) + '"' }); });
    });
    return out;
  }

  // [label]: url definitions are file-wide; a section that uses one must carry it along when the file is split.
  function refDefinitions(lines, fenced) {
    var defs = {}, order = [];
    lines.forEach(function (line, i) {
      if (fenced[i]) return;
      var m = /^ {0,3}\[([^\]\n]+)\]:[ \t]*\S.*$/.exec(line);
      if (m) { var k = m[1].replace(/\s+/g, ' ').trim().toLowerCase(); if (!defs[k]) { defs[k] = line.trim(); order.push(k); } }
    });
    return { map: defs, order: order };
  }

  function usedRefLabels(bodyLines, fenced, defs) {
    var used = {}, order = [];
    bodyLines.forEach(function (line, i) {
      if (fenced[i] || /^ {0,3}\[[^\]\n]+\]:/.test(line)) return;
      var plain = line.replace(/(`+)(.+?)\1/g, ' '), m, re = /\[([^\]\n]*)\]\[([^\]\n]*)\]|\[([^\]\n]+)\](?![(\[:])/g;
      while ((m = re.exec(plain))) {
        var label = m[3] !== undefined ? m[3] : (m[2] || m[1]);
        label = label.replace(/\s+/g, ' ').trim().toLowerCase();
        if (defs.map[label] && !used[label]) { used[label] = true; order.push(label); }
      }
    });
    return order;
  }

  /* ------------------------------------------------------------------ the publish checks (what tests/check-links.js would reject)
     Anything found here BLOCKS the import: publishing it would make the site build fail (and the deploy would not run). */
  function resourceIdsFrom(text) {
    var ids = {}, re = /"id":\s*"([a-z-]+)"/g, m;
    while ((m = re.exec(String(text || '')))) ids[m[1]] = true;
    return ids;
  }

  // ctx: { chapterIds, bookIds, resourceIds|null, glossary|null }  (each an object used as a set)
  function buildContext(books, files) {
    var chapterIds = {}, bookIds = {};
    books.forEach(function (b) { bookIds[String(b.id)] = true; (b.chapters || []).forEach(function (c) { chapterIds[c.id] = true; }); });
    files = files || {};
    return {
      chapterIds: chapterIds, bookIds: bookIds,
      resourceIds: files['assets/data/resource-data.js'] != null ? resourceIdsFrom(files['assets/data/resource-data.js']) : null,
      glossary: files[GLOSSARY_PATH] != null ? glossarySlugs(files[GLOSSARY_PATH]) : null
    };
  }

  // Returns [{code, message, refs}] for one piece of Markdown.
  function publishProblems(md, ctx) {
    var out = [], text = eol(md), m, seen = {};
    function add(code, key, message, refs) { if (!seen[code + key]) { seen[code + key] = true; out.push({ code: code, message: message, refs: refs }); } }
    var re = /read\.html\?chapter=([A-Za-z0-9_-]+)/g;
    while ((m = re.exec(text))) if (!ctx.chapterIds[m[1]]) add('broken-chapter-link', m[1], 'links to the chapter "' + m[1] + '", which does not exist', [m[1]]);
    re = /book\.html\?b=(\d+)/g;
    while ((m = re.exec(text))) if (!ctx.bookIds[m[1]]) add('broken-book-link', m[1], 'links to book ' + m[1] + ', which does not exist', [m[1]]);
    if (ctx.resourceIds) {
      re = /resource\.html\?resource=([a-z-]+)/g;
      while ((m = re.exec(text))) if (!ctx.resourceIds[m[1]]) add('broken-resource-link', m[1], 'links to the resource "' + m[1] + '", which does not exist', [m[1]]);
    }
    if (ctx.glossary) {
      re = /resource\.html\?resource=glossary#term-([A-Za-z0-9_%-]+)/g;
      while ((m = re.exec(text))) if (!ctx.glossary[m[1]]) add('broken-glossary-link', m[1], 'links to the glossary term "' + m[1] + '", which does not exist', [m[1]]);
      termsIn(text).forEach(function (t) { if (!ctx.glossary[t]) add('unknown-term', t, 'uses the glossary term [[' + t + ']], which is not in resources/04_glossary.md', [t]); });
    }
    if (/book-3-c\d/.test(text)) add('old-book3-id', '', 'contains an old-style Book 3 id ("book-3-cNN"); the site\'s link check rejects those', []);
    return out;
  }

  /* ------------------------------------------------------------------ drafts */
  function composeMd(rawTitle, body, defs) {
    var md = '# ' + rawTitle + '\n' + (body ? '\n' + body + '\n' : '');
    if (defs && defs.length) md += '\n' + defs.join('\n') + '\n';
    return md;
  }

  function makeDraft(key, rawTitle, body, extra) {
    var d = {
      key: key, rawTitle: rawTitle, title: plainText(rawTitle) || 'Untitled', body: body,
      sourceHeadings: [extra.sourceHeading], defs: extra.defs || [], injected: extra.injected || 0,
      level: extra.level, startLine: extra.startLine, endLine: extra.endLine, warnings: extra.warnings || [], excluded: false
    };
    return finishDraft(d);
  }

  function finishDraft(d) {
    d.md = composeMd(d.rawTitle, d.body, d.defs);
    d.words = countWords(d.rawTitle + '\n' + d.body);
    d.sourceKeys = d.sourceHeadings.map(headingKey);
    return d;
  }

  /* ------------------------------------------------------------------ 1. splitting */
  function splitMarkdown(input, opts) {
    opts = opts || {};
    // level 0 = do not split (the whole file is one section); 1 = split at #; 2 = split at ##
    var level = opts.level === 0 ? 0 : opts.level === 2 ? 2 : 1, fileName = opts.fileName || '';
    var text = eol(input), fm = frontMatter(text), lines = fm.body.split('\n'), info = scan(lines);
    var result = { fileName: fileName, level: level, sections: [], unpublished: [], warnings: [], stats: {} };
    var warn = function (code, message, extra) { var w = { code: code, message: message }; for (var k in extra || {}) w[k] = extra[k]; result.warnings.push(w); return w; };

    if (fm.front) result.unpublished.push({ kind: 'front-matter', line: 1, text: fm.front.replace(/\n$/, ''), words: countWords(fm.front) });
    var inputWords = countWords(fm.body);
    var bounds = level === 0 ? [] : info.headings.filter(function (h) { return h.level <= level; });
    if (!bounds.length && level !== 0) {
      warn('no-headings', info.headings.length
        ? 'No "' + (level === 1 ? '#' : '##') + '" headings found, so the whole file is one section. ' + (level === 1 ? 'Try splitting at ##.' : '')
        : 'No headings found, so the whole file is one section.');
    }

    var defs = refDefinitions(lines, info.fenced), idx = 0, copied = 0;
    function addSection(rawTitle, bodyLines, secLevel, sourceHeading, startIdx, endIdx, injected) {
      var body = trimBlank(bodyLines).join('\n'), shift = Math.max(0, secLevel - 1);
      var shifted = shiftHeadings(body, -shift);
      // links like [text][label] need their [label]: url line, which may live in another section of the file
      var bl = bodyLines, fenceInfo = scan(bl), used = usedRefLabels(bl, fenceInfo.fenced, defs);
      var own = {}; bl.forEach(function (l, i) { var m = /^ {0,3}\[([^\]\n]+)\]:/.exec(l); if (m && !fenceInfo.fenced[i]) own[m[1].replace(/\s+/g, ' ').trim().toLowerCase()] = true; });
      var extraDefs = used.filter(function (k) { return !own[k]; }).map(function (k) { return defs.map[k]; });
      copied += extraDefs.length;
      var d = makeDraft('s' + (++idx), rawTitle, shifted.text, {
        sourceHeading: sourceHeading, level: secLevel, startLine: fm.lines + startIdx + 1, endLine: fm.lines + endIdx, defs: extraDefs, injected: injected
      });
      var section = d.key;
      leftovers(lines.slice(startIdx, endIdx), info.fenced.slice(startIdx, endIdx), fm.lines + startIdx).forEach(function (l) {
        d.warnings.push(l); warn(l.code, l.message, { section: section, line: l.line });
      });
      if (!countWords(body)) warn('empty-section', 'The section "' + d.title + '" (line ' + d.startLine + ') has a heading but no text.', { section: section, line: d.startLine });
      if (extraDefs.length) warn('copied-links', 'The section "' + d.title + '" uses ' + extraDefs.length + ' link definition(s) written elsewhere in the file; they were copied into it.', { section: section });
      result.sections.push(d);
    }

    var first = bounds.length ? bounds[0].line : lines.length;
    var opening = lines.slice(0, first);
    if (level === 0) {
      // One chapter. The first # heading is its title (else the file name); every other heading stays, as a sub-heading.
      var h1s = info.headings.filter(function (h) { return h.level === 1; }), title1 = h1s[0], wholeLines = lines, wholeTitle, wholeInjected = 0;
      if (title1) {
        var before = lines.slice(0, title1.line), after = lines.slice(title1.endLine + 1);
        while (before.length && !/\S/.test(before[before.length - 1]) && after.length && !/\S/.test(after[0])) after.shift();      // no double blank line where the title was
        wholeLines = before.concat(after); wholeTitle = title1.text;
      }
      if (!wholeTitle) { wholeTitle = humanize(fileName); wholeInjected = countWords(wholeTitle); }
      if (h1s.length > 1) {                                  // more than one # heading: the others move down a level, so only the title is a #
        var demoted = shiftHeadings(wholeLines.join('\n'), 1); wholeLines = demoted.text.split('\n');
        if (demoted.capped) warn('headings-capped', 'Some headings were already at level 6 and could not move down; they were kept at level 6.');
      }
      addSection(wholeTitle, wholeLines, 1, '(whole file)', 0, lines.length, wholeInjected);
    } else if (!bounds.length) {
      var t = humanize(fileName);
      addSection(t, lines, 1, '(whole file)', 0, lines.length, countWords(t));
    } else {
      if (/\S/.test(opening.join('\n'))) {
        var title = humanize(fileName), preBody = opening.slice();
        addSection(title, preBody, 1, '(opening text)', 0, first, countWords(title));
      }
      bounds.forEach(function (h, i) {
        var from = h.endLine + 1, to = i + 1 < bounds.length ? bounds[i + 1].line : lines.length, body = lines.slice(from, to);
        var headingText = h.text, hasBody = /\S/.test(body.join('\n'));
        if (!hasBody && h.level < level) {                      // e.g. "# Part One" directly above a "## Chapter": nothing to publish, but never silent
          result.unpublished.push({ kind: 'heading-only', line: fm.lines + h.line + 1, text: lines[h.line] + (h.setext ? '\n' + lines[h.endLine] : ''), words: countWords(headingText) });
          warn('skipped-heading', 'The heading "' + plainText(headingText) + '" (line ' + (fm.lines + h.line + 1) + ') has no text of its own, so it is not a section. It is listed under "not published".');
          return;
        }
        addSection(headingText || humanize(fileName), body, h.level, headingText || '(untitled heading)', h.line, to, headingText ? 0 : countWords(humanize(fileName)));
      });
    }

    var total = 0;
    result.sections.forEach(function (d) { total += d.words - d.injected; });
    result.unpublished.forEach(function (u) { if (u.kind !== 'front-matter') total += u.words; });
    result.stats = { sections: result.sections.length, inputWords: inputWords, accountedWords: total, copiedDefinitions: copied };
    if (total !== inputWords) warn('words-lost', 'Word check failed: the file has ' + inputWords + ' words but the sections and the "not published" list hold ' + total + '. Nothing should be published from this split.', { blocking: true });
    if (fm.front) warn('front-matter', 'The file starts with a metadata block (' + fm.lines + ' lines). It is not published; it is listed under "not published".');
    if (result.sections.length > MAX_SECTION_ID) warn('too-many-sections', 'This split makes ' + result.sections.length + ' sections; a topic can hold at most ' + MAX_SECTION_ID + ' section ids. Split at a higher level or merge sections.', { blocking: true });
    if (opts.glossary) checkTerms(result, opts.glossary);
    if (opts.context) result.sections.forEach(function (d) {
      publishProblems(d.md, opts.context).forEach(function (pr) {
        if (pr.code === 'unknown-term' && opts.glossary) return;            // already reported by checkTerms
        result.warnings.push({ code: pr.code, section: d.key, blocking: true, message: 'The section "' + d.title + '" ' + pr.message + '. Publishing is blocked until this is fixed.' });
      });
    });
    var seen = {};
    result.sections.forEach(function (d) { var k = headingKey(d.rawTitle); if (seen[k]) warn('duplicate-title', 'Two sections are called "' + d.title + '".', { section: d.key }); seen[k] = true; });
    return result;
  }

  function checkTerms(result, glossary) {
    var known = glossary && typeof glossary === 'object' && !Array.isArray(glossary) ? glossary : (function (a) { var o = {}; (a || []).forEach(function (s) { o[s] = true; }); return o; })(glossary);
    result.warnings = result.warnings.filter(function (w) { return w.code !== 'unknown-term'; });
    result.sections.forEach(function (d) {
      var missing = termsIn(d.md).filter(function (t) { return !known[t]; });
      if (missing.length) result.warnings.push({ code: 'unknown-term', section: d.key, terms: missing, blocking: true,
        message: 'The section "' + d.title + '" uses glossary term(s) not in the glossary: ' + missing.map(function (t) { return '[[' + t + ']]'; }).join(', ') + '. Publishing is blocked: the site build\'s link check would fail. Add the term(s) to resources/04_glossary.md or remove them.' });
    });
    return result;
  }

  /* ------------------------------------------------------------------ 2. editing drafts */
  function renameDraft(draft, title) {
    var raw = String(title || '').trim();
    if (!raw) throw new Error('A section needs a title.');
    var d = clone(draft); d.rawTitle = raw; d.title = plainText(raw) || raw; d.titleEdited = true;
    if (d.injected) d.injected = 0;           // a person-written title replaces the made-up one
    return finishDraft(d);
  }

  function excludeDraft(draft, excluded) { var d = clone(draft); d.excluded = excluded !== false; return d; }

  // Joins drafts (in the order given) into one. The first title is kept; each later title becomes a "##" heading inside it,
  // and that section's own headings move one level down, so no text and no heading is lost.
  function mergeDrafts(drafts, title) {
    if (!drafts || drafts.length < 2) throw new Error('Merging needs at least two sections.');
    var first = clone(drafts[0]), body = first.body, capped = 0, defs = first.defs.slice();
    for (var i = 1; i < drafts.length; i++) {
      var d = drafts[i], sh = shiftHeadings(d.body, 1);
      capped += sh.capped;
      body += (body ? '\n\n' : '') + '## ' + d.rawTitle + (sh.text ? '\n\n' + sh.text : '');
      d.defs.forEach(function (x) { if (defs.indexOf(x) < 0) defs.push(x); });
      first.sourceHeadings = first.sourceHeadings.concat(d.sourceHeadings);
      first.injected += d.injected;
      first.warnings = first.warnings.concat(d.warnings);
      first.endLine = Math.max(first.endLine, d.endLine);
    }
    first.body = body; first.defs = defs;
    if (title) { first.rawTitle = String(title).trim(); first.title = plainText(first.rawTitle) || first.rawTitle; first.injected = 0; first.titleEdited = true; }
    first.merged = drafts.map(function (d) { return d.key; });
    first.parts = drafts.reduce(function (all, d) { return all.concat(d.parts || [d.key]); }, []);      // the original split keys, so a merge can be undone even after merging merged sections
    first.mergeCapped = capped;
    return finishDraft(first);
  }

  /* ------------------------------------------------------------------ topics */
  // retired-topics.json: {"retired": [4, 7]}. A deleted topic's number is never used again.
  function readRetired(text) {
    if (text == null) return [];
    try { var o = JSON.parse(String(text)), a = Array.isArray(o) ? o : (o && o.retired) || []; return a.map(Number).filter(function (x) { return x > 0 && isFinite(x); }); } catch (e) { return []; }
  }
  function serializeRetired(ids) {
    var u = {}; ids.forEach(function (x) { u[Number(x)] = true; });
    return JSON.stringify({ retired: Object.keys(u).map(Number).sort(function (a, b) { return a - b; }) }, null, 2) + '\n';
  }

  function createTopic(books, info, retired) {
    var title = String((info && info.title) || '').trim(), errors = [];
    if (!title) errors.push('A topic needs a title.');
    if (title.length > 120) errors.push('The title is longer than 120 characters.');
    var tagline = String((info && info.tagline) || '').trim(), description = String((info && info.description) || '').trim();
    if (errors.length) return { ok: false, errors: errors };
    var next = Math.max(books.reduce(function (m, b) { return Math.max(m, Number(b.id) || 0); }, 0), (retired || []).reduce(function (m, x) { return Math.max(m, x); }, 0)) + 1;
    var topic = { id: next, slug: 'book-' + next, title: title, subtitle: tagline, description: description, tagline: tagline,
      accent: ACCENTS[(next - 1) % ACCENTS.length], managed: true, nextSection: 1, sources: {}, chapters: [] };
    var all = clone(books); all.push(topic);
    return { ok: true, topic: topic, books: all };      // no file changes here on purpose: a topic is only ever published together with its first file (planNewTopic)
  }

  function serializeBooks(books) { return JSON.stringify(books, null, 2) + '\n'; }

  /* ------------------------------------------------------------------ audio-links.js */
  function parseYouTube(url) {
    var u; try { u = new URL(String(url).trim()); } catch (e) { return null; }
    if (u.protocol !== 'https:' && u.protocol !== 'http:') return null;
    var host = u.hostname.toLowerCase().replace(/^(?:www|m|music)\./, ''), id = '';
    if (host === 'youtu.be') id = u.pathname.split('/').filter(Boolean)[0] || '';
    else if (host === 'youtube.com') {
      id = u.searchParams.get('v') || '';
      if (!id) { var m = u.pathname.match(/\/(?:shorts|embed|live)\/([^/?]+)/); id = m ? m[1] : ''; }
    }
    return /^[A-Za-z0-9_-]{6,20}$/.test(id) ? { id: id, url: String(url).trim() } : null;
  }

  function readAudio(text) {
    var map = {}, re = /^window\.FIELD_AUDIO_LINKS\["([^"]+)"\]\s*=\s*"([^"]*)";[ \t]*$/gm, m;
    while ((m = re.exec(eol(text)))) map[m[1]] = m[2];
    return map;
  }

  // Edits the audio file as text so the comments and every other line stay exactly as they are.
  function updateAudioLinks(text, change) {
    var crlf = /\r\n/.test(text), lines = eol(text).split('\n'), set = change.set || {}, remove = change.remove || [];
    var lineRe = /^window\.FIELD_AUDIO_LINKS\["([^"]+)"\]\s*=\s*"[^"]*";[ \t]*$/, last = -1, done = {}, out = [];
    lines.forEach(function (line, i) { if (lineRe.test(line)) last = i; });
    lines.forEach(function (line, i) {
      var m = lineRe.exec(line);
      if (m && remove.indexOf(m[1]) >= 0) { if (i === last) last = out.length - 1; return; }       // drop the line
      if (m && Object.prototype.hasOwnProperty.call(set, m[1])) { out.push('window.FIELD_AUDIO_LINKS[' + JSON.stringify(m[1]) + '] = ' + JSON.stringify(set[m[1]]) + ';'); done[m[1]] = true; }
      else out.push(line);
      if (i === last) last = out.length - 1;
    });
    var fresh = Object.keys(set).filter(function (id) { return !done[id]; }).map(function (id) {
      return 'window.FIELD_AUDIO_LINKS[' + JSON.stringify(id) + '] = ' + JSON.stringify(set[id]) + ';';
    });
    if (fresh.length) {
      if (last < 0) { while (out.length && out[out.length - 1] === '') out.pop(); out.push.apply(out, fresh); out.push(''); }
      else out.splice.apply(out, [last + 1, 0].concat(fresh));
    }
    var result = out.join('\n');
    return crlf ? result.replace(/\n/g, '\r\n') : result;
  }

  /* ------------------------------------------------------------------ 3. planning an import */
  function fileSlug(title) {
    var s = slugify(plainText(title));
    if (s.length > 60) s = s.slice(0, 60).replace(/-[^-]*$/, '') || s.slice(0, 60);
    return s || 'section';
  }

  function sectionNumber(id) { var m = /-ch-(\d{2})$/.exec(id); return m ? Number(m[1]) : 0; }

  /* Request:
       { topicId, sources: [{ name, level, drafts, replaces?, map?, audio? }], removeSources?: [name], audio?: {sectionId: url}, order?: [sectionId] }
     State:
       { books, files?: {path: text}, paths?: [existing file paths] }   files needs assets/data/audio-links.js when audio changes,
       resources/04_glossary.md for the glossary check, and a section's .md to tell "replaced" from "unchanged". */
  function planImport(state, req) {
    var plan = { ok: true, topicId: req.topicId, blocked: [], warnings: [], books: null, ops: [], sources: [],
      report: { added: [], replaced: [], unchanged: [], removed: [], excluded: [], unpublished: [], audio: { added: [], replaced: [], removed: [] }, order: [], renamed: [], reordered: false } };
    function block(msg) { plan.ok = false; plan.blocked.push(msg); }
    var files = state.files || {}, paths = state.paths ? state.paths.slice() : null;
    var hasPath = function (p) { return paths ? paths.indexOf(p) >= 0 : false; };

    var books = clone(state.books), topic = books.filter(function (b) { return String(b.id) === String(req.topicId); })[0];
    if (!topic) { block('There is no topic with id ' + req.topicId + '.'); return plan; }
    if (!topic.managed) { block('"' + topic.title + '" was not created with the admin page, so it cannot be changed here.'); return plan; }

    plan.report.details = [];
    if (req.topicEdit) {                                 // title, tagline, description (ids, numbers and files are not touched)
      var ed = req.topicEdit, pick = function (k) { return ed[k] == null ? String(topic[k] || '') : String(ed[k]).trim(); };
      var nt = pick('title'), ntag = ed.tagline == null ? String(topic.tagline || '') : String(ed.tagline).trim(), ndesc = pick('description');
      if (!nt) block('A topic needs a title.'); else if (nt.length > 120) block('The title is longer than 120 characters.');
      else {
        [['title', nt], ['tagline', ntag], ['description', ndesc]].forEach(function (p) {
          var from = String(topic[p[0]] || ''); if (from !== p[1]) plan.report.details.push({ field: p[0], from: from, to: p[1] });
        });
        topic.title = nt; topic.tagline = ntag; topic.subtitle = ntag; topic.description = ndesc;
      }
    }
    var regular = topic.chapters.filter(function (c) { return c.kind !== 'full-book'; });
    var oldById = {}, oldOrder = regular.map(function (c) { return c.id; }); regular.forEach(function (c) { oldById[c.id] = c; });
    var meta = topic.sources || (topic.sources = {});
    var nextNum = Math.max(Number(topic.nextSection) || 1, regular.reduce(function (m, c) { return Math.max(m, sectionNumber(c.id)); }, 0) + 1);
    var glossary = state.glossary || (files[GLOSSARY_PATH] ? glossarySlugs(files[GLOSSARY_PATH]) : null);

    var removedIds = [], writes = {}, deletes = [], audioSet = {}, draftIds = {}, changedIds = {};
    var seenNames = {};

    var sources = req.sources || [];
    // Which existing file does each upload replace?  undefined/null = the file with the same name (if any); '' = none, it is a new file.
    var existingFiles = {}; regular.forEach(function (c) { existingFiles[c.sourceFile] = true; });
    Object.keys(meta).forEach(function (n) { if (meta[n] && (meta[n].excluded || []).length) existingFiles[n] = true; });   // a file with every section deleted
    function resolveReplaces(src) { var n = String(src.name || '').trim(); return src.replaces == null ? n : String(src.replaces); }
    var claimed = {};
    sources.forEach(function (src) { var r = resolveReplaces(src); if (r) claimed[r] = (claimed[r] || 0) + 1; });
    sources.forEach(function (src) {
      var n = String(src.name || '').trim(), r = resolveReplaces(src);
      if (r && claimed[r] > 1) block('More than one upload replaces "' + r + '". Each existing file can be replaced by one upload only.');
      if (r && r !== n && !existingFiles[r]) block('"' + n + '" was set to replace "' + r + '", but this topic has no file with that name.');
      if (r !== n && existingFiles[n] && !claimed[n]) block('This topic already has a file called "' + n + '". Choose it under "Replaces", or rename your file.');
    });
    sources.forEach(function (src) {
      var name = String(src.name || '').trim();
      if (!name || /[\\/]/.test(name)) { block('A file name is missing or contains a folder path: "' + name + '".'); return; }
      if (seenNames[name]) { block('The file "' + name + '" appears twice in this import.'); return; }
      seenNames[name] = true;
      var replaces = resolveReplaces(src);
      var old = replaces ? regular.filter(function (c) { return c.sourceFile === replaces; }) : [];
      var srcOut = { name: name, replaces: replaces, drafts: {} }; plan.sources.push(srcOut);
      var drafts = (src.drafts || []);
      var active = drafts.filter(function (d) { return !d.excluded; });
      drafts.filter(function (d) { return d.excluded; }).forEach(function (d) { srcOut.drafts[d.key] = { status: 'excluded' }; plan.report.excluded.push({ source: name, title: d.title, words: d.words }); });
      (src.unpublished || []).forEach(function (u) { plan.report.unpublished.push({ source: name, kind: u.kind, line: u.line, text: u.text, words: u.words }); });
      (src.warnings || []).forEach(function (w) {
        if (RECHECKED[w.code]) return;                                   // recomputed below against the final state of the whole site
        plan.warnings.push(Object.assign({ source: name }, w)); if (w.blocking) block(name + ': ' + w.message);
      });

      // --- match drafts to the file's existing sections: manual overrides first, then by heading, in order
      var matched = {}, used = {};
      active.forEach(function (d) {
        var id = src.map && src.map[d.key];
        if (!id) return;
        var o = old.filter(function (c) { return c.id === id; })[0];
        if (!o) { block('"' + d.title + '" was told to replace ' + id + ', which is not a section of ' + replaces + '.'); return; }
        if (used[o.id]) { block(o.id + ' was chosen for two different sections.'); return; }
        matched[d.key] = o; used[o.id] = true;
      });
      active.forEach(function (d) {
        if (matched[d.key]) return;
        for (var i = 0; i < old.length; i++) {
          var o = old[i]; if (used[o.id]) continue;
          var okeys = (o.sourceHeadings || [o.title]).map(headingKey);
          if (d.sourceKeys.some(function (k) { return okeys.indexOf(k) >= 0; })) { matched[d.key] = o; used[o.id] = true; return; }
        }
      });

      // --- ids and records
      var seq = [];
      active.forEach(function (d) {
        if (!d.md || !/^# /.test(d.md)) { block('The section "' + d.title + '" has no "# title" line; use the rename tool instead of editing it by hand.'); return; }
        var o = matched[d.key], id, file, status;
        if (o) { id = o.id; file = o.file; }
        else {
          var n = nextNum++;
          if (n > MAX_SECTION_ID) { block('This topic would need section id ' + n + '. Ids run 01 to ' + MAX_SECTION_ID + ' and a removed section\'s id is never reused. Merge sections or start a new topic.'); return; }
          id = 'book-' + topic.id + '-ch-' + pad2(n);
          file = 'chapters/b' + topic.id + '-' + pad2(n) + '-' + fileSlug(d.title) + '.md';
        }
        var rec = { id: id, num: 0, label: '', title: d.title, file: file, words: d.words, readUrl: 'read.html?chapter=' + id,
          contentFile: file.replace(/\.md$/, '.content.js'), sourceFile: name, sourceHeadings: d.sourceHeadings.slice(), titleEdited: !!d.titleEdited };
        var oldText = o && files[o.file] != null ? eol(files[o.file]) : null;
        var sameText = oldText !== null && oldText.trim() === d.md.trim();
        var info = { id: id, title: d.title, source: name, words: d.words, file: file };
        if (!o) { plan.report.added.push(info); writes[file] = d.md; srcOut.drafts[d.key] = { status: 'added', id: id }; }
        else if (sameText && o.title === d.title) { plan.report.unchanged.push(info); srcOut.drafts[d.key] = { status: 'unchanged', id: id }; }
        else { info.was = o.title; info.verified = oldText !== null; plan.report.replaced.push(info); srcOut.drafts[d.key] = { status: 'replaced', id: id, was: o.title }; if (!sameText) writes[file] = d.md; }
        if (!o || !sameText) writes[file] = d.md;
        draftIds[d.key] = id; changedIds[id] = true;
        seq.push(rec);
        if (d.mergeCapped) plan.warnings.push({ code: 'merge-capped', source: name, message: 'Merging pushed some headings in "' + d.title + '" below level 6; they were kept at level 6.' });
        var url = src.audio && src.audio[d.key];
        if (url != null && String(url).trim()) audioSet[id] = String(url).trim();
      });
      var ex = (src.audio || {});
      drafts.filter(function (d) { return d.excluded && ex[d.key] && String(ex[d.key]).trim(); }).forEach(function (d) {
        plan.warnings.push({ code: 'audio-ignored', source: name, message: 'An audio link was given for "' + d.title + '", which is excluded, so it was ignored.' });
      });

      // --- old sections with no match are removed
      var gone = old.filter(function (o) { return !used[o.id]; });
      gone.forEach(function (o) { removedIds.push(o.id); plan.report.removed.push({ id: o.id, title: o.title, source: replaces, words: o.words }); });

      // --- put the file's sections where its old sections were (or at the end, for a new file)
      var firstOld = -1;
      regular.forEach(function (c, i) { if (firstOld < 0 && c.sourceFile === replaces) firstOld = i; });
      var rest = regular.filter(function (c) { return c.sourceFile !== replaces; });
      var at = firstOld < 0 ? rest.length : regular.slice(0, firstOld).filter(function (c) { return c.sourceFile !== replaces; }).length;
      if (firstOld < 0 || src.useFileOrder) regular = rest.slice(0, at).concat(seq, rest.slice(at));     // a new file, or "follow this file's order"
      else {
        // otherwise the order on the site is kept: sections that are already there stay in their places; a new section goes right
        // after the section that comes before it in the file (or just before the first one that was already there)
        var recById = {}, matchedIds = {}; seq.forEach(function (r) { recById[r.id] = r; if (oldById[r.id]) matchedIds[r.id] = true; });
        var out = regular.filter(function (c) { return c.sourceFile !== replaces || recById[c.id]; }).map(function (c) { return recById[c.id] || c; });
        var keptBefore = regular.slice(0, firstOld).filter(function (c) { return c.sourceFile !== replaces || recById[c.id]; }).length;
        var idxOf = function (id) { for (var q = 0; q < out.length; q++) if (out[q].id === id) return q; return -1; };
        var prevId = null, firstMatched = seq.filter(function (r) { return matchedIds[r.id]; })[0];
        seq.forEach(function (r) {
          if (idxOf(r.id) >= 0) { prevId = r.id; return; }
          var pos = prevId ? idxOf(prevId) + 1 : firstMatched ? idxOf(firstMatched.id) : keptBefore;
          out.splice(pos, 0, r); prevId = r.id;
        });
        regular = out;
      }
      if (replaces !== name) delete meta[replaces];
      meta[name] = { level: src.level === 2 ? 2 : src.level === 0 ? 0 : 1, excluded: drafts.filter(function (d) { return d.excluded; }).reduce(function (all, d) { return all.concat(d.sourceHeadings); }, []) };
    });

    (req.removeSources || []).forEach(function (name) {
      var gone = regular.filter(function (c) { return c.sourceFile === name; });
      if (!gone.length && meta[name] && (meta[name].excluded || []).length) { /* forgetting a file whose sections were all deleted: nothing to remove, the memory goes */ }
      else if (!gone.length) { plan.warnings.push({ code: 'nothing-to-remove', message: 'No sections came from "' + name + '".' }); }
      gone.forEach(function (o) { removedIds.push(o.id); plan.report.removed.push({ id: o.id, title: o.title, source: name, words: o.words }); });
      regular = regular.filter(function (c) { return c.sourceFile !== name; });
      delete meta[name];
    });

    // --- sections deleted without re-uploading: gone now, and remembered as "left out" so a re-upload keeps them gone
    (req.deleteSections || []).forEach(function (id) {
      var c = regular.filter(function (x) { return x.id === id; })[0];
      if (!c) { block('There is no section ' + id + ' to delete.'); return; }
      if (sources.some(function (sr) { var r = resolveReplaces(sr); return r === c.sourceFile || String(sr.name || '').trim() === c.sourceFile; })) {
        block('"' + c.title + '" cannot be deleted in the same publish that uploads its file (' + c.sourceFile + '). Publish one, then the other.'); return;
      }
      removedIds.push(id); plan.report.removed.push({ id: id, title: c.title, source: c.sourceFile, words: c.words });
      regular = regular.filter(function (x) { return x.id !== id; });
      var m = meta[c.sourceFile] || (meta[c.sourceFile] = { level: 1, excluded: [] });
      m.excluded = (m.excluded || []).concat(c.sourceHeadings && c.sourceHeadings.length ? c.sourceHeadings : [c.title]);
    });

    // --- renamed sections: the title changes now, and is remembered (titleEdited) so a re-upload keeps it
    var renamed = [];
    Object.keys(req.rename || {}).forEach(function (id) {
      var c = regular.filter(function (x) { return x.id === id; })[0], raw = String(req.rename[id] == null ? '' : req.rename[id]).trim();
      if (!c) { if (removedIds.indexOf(id) < 0) block('There is no section ' + id + ' to rename.'); return; }
      if (!raw) { block('A section needs a title ("' + c.title + '" was left empty).'); return; }
      if (raw.length > 200) { block('The title of "' + c.title + '" is longer than 200 characters.'); return; }
      var title = plainText(raw) || raw;
      if (raw === c.title) return;
      if (sources.some(function (sr) { return resolveReplaces(sr) === c.sourceFile || String(sr.name || '').trim() === c.sourceFile; })) {
        block('"' + c.title + '" cannot be renamed in the same publish that uploads its file (' + c.sourceFile + '). Publish one, then the other; a rename is kept when the file is uploaded again.'); return;
      }
      var text = files[c.file] != null ? eol(files[c.file]) : null;
      if (text === null) { block('The text of "' + c.title + '" (' + c.file + ') could not be read, so it cannot be renamed.'); return; }
      if (!/^# /.test(text)) { block('"' + c.title + '" does not start with a "# title" line, so it cannot be renamed here.'); return; }
      writes[c.file] = text.replace(/^# .*/, function () { return '# ' + raw.replace(/\s+/g, ' '); });
      renamed.push({ id: id, from: c.title, to: title });
      c.title = title; c.titleEdited = true; changedIds[id] = true;
    });
    plan.report.renamed = renamed;

    // --- reordered sections: the listed ones swap places among the places they already occupy (a section not listed stays where it is)
    if (req.reorder && req.reorder.length) {
      var want = req.reorder.slice(), seenIds = {};
      want.forEach(function (id) { if (!oldById[id]) block('There is no section ' + id + ' to move.'); if (seenIds[id]) block(id + ' is listed twice in the new order.'); seenIds[id] = true; });
      var live = want.filter(function (id) { return regular.some(function (c) { return c.id === id; }); });
      var slots = []; regular.forEach(function (c, i) { if (seenIds[c.id]) slots.push(i); });
      var before = regular.map(function (c) { return c.id; }), byIdNow = {}; regular.forEach(function (c) { byIdNow[c.id] = c; });
      var next = regular.slice(); slots.forEach(function (slot, k) { next[slot] = byIdNow[live[k]]; });
      regular = next;
      plan.report.reordered = before.filter(function (id) { return seenIds[id]; }).join() !== regular.map(function (c) { return c.id; }).filter(function (id) { return seenIds[id]; }).join();
    }

    // --- optional explicit order of the whole topic
    if (req.order) {
      var ids = regular.map(function (c) { return c.id; }), want = req.order.slice();
      if (want.length !== ids.length || want.some(function (id) { return ids.indexOf(id) < 0; }) || new Set(want).size !== want.length) block('The requested order must list every section of the topic exactly once.');
      else { var byId = {}; regular.forEach(function (c) { byId[c.id] = c; }); regular = want.map(function (id) { return byId[id]; }); }
    }

    // --- numbers by position; ids never change
    regular.forEach(function (c, i) { c.num = i + 1; c.label = pad2(i + 1); });
    plan.report.order = regular.map(function (c) { return { id: c.id, label: c.label, title: c.title }; });
    // did the sections that were already there change places relative to each other? (a move, or a file's own order being followed)
    var nowIds = regular.map(function (c) { return c.id; });
    plan.report.reordered = oldOrder.filter(function (id) { return nowIds.indexOf(id) >= 0; }).join() !== nowIds.filter(function (id) { return oldOrder.indexOf(id) >= 0; }).join();

    // --- removed sections: their files go, and so does their audio
    removedIds.forEach(function (id) {
      var o = oldById[id]; if (!o) return;
      if (hasPath(o.file) || !paths) deletes.push(o.file);
      if (hasPath(o.contentFile)) deletes.push(o.contentFile);
    });

    // --- the complete-book entry (build_site_data.py composes its text from the sections)
    var N = topic.id, fullId = 'book-' + N + '-full-book', fullPath = 'chapters/b' + N + '-00-complete-book.md', fullContent = 'chapters/b' + N + '-00-complete-book.content.js';
    var entry = null;
    if (regular.length) {
      entry = { id: fullId, num: 0, label: 'BOOK', title: 'Complete Book — ' + topic.title, file: fullPath,
        words: regular.reduce(function (s, c) { return s + c.words; }, 0), readUrl: 'read.html?chapter=' + fullId, kind: 'full-book', contentFile: fullContent };
    } else if (paths) {                                           // no sections left: the complete book and its generated pieces go too
      paths.forEach(function (p) { if (p.indexOf('chapters/b' + N + '-00-complete-book.') === 0) deletes.push(p); });
    }
    if (!regular.length && removedIds.length) plan.warnings.push({ code: 'topic-empty', message: 'This leaves the topic "' + topic.title + '" with no sections. It stays on the site as an empty topic until you add a file.' });
    topic.chapters = (entry ? [entry] : []).concat(regular);
    topic.nextSection = nextNum;
    var lastId = regular.reduce(function (m, c) { return Math.max(m, sectionNumber(c.id)); }, 0);
    if (nextNum > MAX_SECTION_ID + 1 || lastId > MAX_SECTION_ID) block('A topic can hold at most ' + MAX_SECTION_ID + ' section ids.');

    // --- audio: a filled box adds or replaces, an empty one changes nothing
    Object.keys(req.audio || {}).forEach(function (id) {
      var u = req.audio[id];
      if (u != null && String(u).trim()) { if (!oldById[id] && !draftIds[id]) block('Audio was given for ' + id + ', which is not a section of this topic.'); else audioSet[id] = String(u).trim(); }
    });
    var audioText = files[AUDIO_PATH];
    var currentAudio = audioText != null ? readAudio(audioText) : {};
    var finalIds = {}; regular.forEach(function (c) { finalIds[c.id] = true; });
    var toSet = {};
    Object.keys(audioSet).forEach(function (id) {
      var yt = parseYouTube(audioSet[id]);
      var title = (regular.filter(function (c) { return c.id === id; })[0] || {}).title || id;
      if (!yt) { block('The audio link for "' + title + '" is not a YouTube link: ' + audioSet[id]); return; }
      if (!finalIds[id]) return;
      if (currentAudio[id] === yt.url) return;                      // already that link: nothing to do
      (currentAudio[id] ? plan.report.audio.replaced : plan.report.audio.added).push({ id: id, title: title, url: yt.url });
      toSet[id] = yt.url;
    });
    var toRemove = removedIds.filter(function (id) { return currentAudio[id] !== undefined; });
    (req.removeAudio || []).forEach(function (id) {
      if (!finalIds[id]) { if (removedIds.indexOf(id) < 0) block('There is no section ' + id + ' to take a link from.'); return; }
      if (audioSet[id]) { block('The audio link of "' + (oldById[id] || {}).title + '" was both replaced and removed. Choose one.'); return; }
      if (currentAudio[id] === undefined) { plan.warnings.push({ code: 'no-link-to-remove', message: 'The section "' + (oldById[id] || {}).title + '" has no audio link to remove.' }); return; }
      if (toRemove.indexOf(id) < 0) toRemove.push(id);
    });
    toRemove.forEach(function (id) { plan.report.audio.removed.push({ id: id, title: (oldById[id] || {}).title || id, url: currentAudio[id] }); });
    if (Object.keys(toSet).length || toRemove.length) {
      if (audioText == null) block('assets/data/audio-links.js is needed to change audio links but was not provided.');
      else writes[AUDIO_PATH] = updateAudioLinks(audioText, { set: toSet, remove: toRemove });
    }

    // --- the publish checks, against the site as it will be after this import
    var ctx = buildContext(books, files);
    if (!ctx.glossary && glossary) ctx.glossary = glossary;
    var changed = changedIds;
    sources.forEach(function (src) {
      (src.drafts || []).forEach(function (d) {
        if (d.excluded) return;
        publishProblems(d.md, ctx).forEach(function (pr) { block('"' + d.title + '" (' + src.name + ') ' + pr.message + '. Fix it or exclude the section; publishing it would make the site build fail.'); });
      });
    });
    if (!ctx.glossary) plan.warnings.push({ code: 'unchecked-terms', message: 'The glossary was not available, so [[terms]] were not checked.' });
    if (!ctx.resourceIds) plan.warnings.push({ code: 'unchecked-resources', message: 'assets/data/resource-data.js was not available, so links to resource pages were not checked.' });
    // sections that are NOT part of this import must not be left with a broken link (for instance to a section removed now)
    var unchecked = 0;
    books.forEach(function (b) {
      if (!b.managed) return;
      b.chapters.forEach(function (c) {
        if (c.kind === 'full-book' || changed[c.id]) return;
        var text = files[c.file];
        if (text == null) { unchecked++; return; }
        publishProblems(text, ctx).forEach(function (pr) { block('The existing section "' + c.title + '" (' + c.id + ') ' + pr.message + ' after this import. Re-upload that section\'s file, or keep the section it points to.'); });
      });
    });
    if (unchecked) plan.warnings.push({ code: 'unchecked-sections', message: unchecked + ' existing section(s) were not provided, so links inside them to sections removed by this import could not be checked.' });
    var titles = {}; regular.forEach(function (c) { var k = headingKey(c.title); (titles[k] = titles[k] || []).push(c.title); });
    Object.keys(titles).forEach(function (k) { if (titles[k].length > 1) plan.warnings.push({ code: 'duplicate-title', message: 'Two sections of this topic are called "' + titles[k][0] + '".' }); });

    if (!plan.ok) return plan;

    plan.books = books;
    var ops = [];
    Object.keys(writes).sort().forEach(function (p) { ops.push({ path: p, content: writes[p] }); });
    deletes.filter(function (p, i, a) { return a.indexOf(p) === i && !writes[p]; }).sort().forEach(function (p) { ops.push({ path: p, delete: true }); });
    ops.push({ path: BOOKS_PATH, content: serializeBooks(books) });
    plan.ops = ops;
    return plan;
  }

  // The files as they will be once the plan is committed.
  function applyOps(files, ops) {
    var out = Object.assign({}, files);
    ops.forEach(function (op) { if (op.delete) delete out[op.path]; else out[op.path] = op.content; });
    return out;
  }

  /* ------------------------------------------------------------------ 4. helpers for the admin page */
  // Which split level fits this file? (the person can always change it)
  function suggestLevel(input) {
    var lines = frontMatter(eol(input)).body.split('\n'), c1 = 0, c2 = 0;
    scan(lines).headings.forEach(function (h) { if (h.level === 1) c1++; else if (h.level === 2) c2++; });
    if (c1 >= 3 || (c1 >= 2 && c2 < 4)) return 1;
    return c2 >= 2 ? 2 : 1;
  }

  // The files of a topic that uploads can replace, in the order the topic shows them.
  function topicFiles(topic) {
    var out = [], seen = {};
    ((topic && topic.chapters) || []).forEach(function (c) {
      if (c.kind === 'full-book' || !c.sourceFile) return;
      if (!seen[c.sourceFile]) { seen[c.sourceFile] = { name: c.sourceFile, level: (function (lv) { return lv == null ? 1 : lv; })(((topic.sources || {})[c.sourceFile] || {}).level), sections: 0, words: 0 }; out.push(seen[c.sourceFile]); }
      seen[c.sourceFile].sections++; seen[c.sourceFile].words += c.words || 0;
    });
    // a file whose sections were all deleted is still known: uploading it again must keep them deleted (or let the person bring some back)
    var meta = (topic && topic.sources) || {};
    Object.keys(meta).forEach(function (name) {
      if (seen[name] || !meta[name] || !(meta[name].excluded || []).length) return;
      seen[name] = { name: name, level: meta[name].level == null ? 1 : meta[name].level, sections: 0, words: 0, emptied: true, leftOut: meta[name].excluded.length }; out.push(seen[name]);
    });
    return out;
  }

  // Guess which existing file an upload replaces: the same name, else the file whose headings overlap most.
  function suggestReplaces(topic, fileName, drafts) {
    var files = topicFiles(topic);
    if (files.some(function (f) { return f.name === fileName; })) return { replaces: fileName, how: 'name' };
    // a made-up heading ('(whole file)') is the same for every file, so such sections are compared by title instead
    var keys = {}; (drafts || []).forEach(function (d) { (d.sourceKeys || []).forEach(function (k, i) { keys[SYNTHETIC_HEADINGS[d.sourceHeadings[i]] ? headingKey(d.title) : k] = true; }); });
    var mine = Object.keys(keys), best = null;
    files.forEach(function (f) {
      var theirs = {};
      topic.chapters.forEach(function (c) { if (c.sourceFile === f.name) (c.sourceHeadings || [c.title]).forEach(function (h) { theirs[SYNTHETIC_HEADINGS[h] ? headingKey(c.title) : headingKey(h)] = true; }); });
      var their = Object.keys(theirs), hits = mine.filter(function (k) { return theirs[k]; }).length, score = hits / Math.max(mine.length, their.length, 1);
      if (hits && score >= 0.5 && (!best || score > best.score)) best = { replaces: f.name, how: 'headings', score: score };
    });
    return best || { replaces: '', how: 'new' };
  }

  // Re-applies what the person decided the last time this file was imported: merged sections, renamed titles, removed sections.
  // Returns the drafts (file order; a merged section sits where its first part is) and a list of notes to show.
  function rememberedEdits(topic, oldName, split) {
    var drafts = split.sections.slice(), notes = [];
    if (!topic || !topic.managed || !oldName) return { drafts: drafts, notes: notes };
    var old = (topic.chapters || []).filter(function (c) { return c.kind !== 'full-book' && c.sourceFile === oldName; });
    var used = {}, excludedKeys = {};
    ((topic.sources || {})[oldName] || {}).excluded && topic.sources[oldName].excluded.forEach(function (h) { var k = headingKey(h); excludedKeys[k] = (excludedKeys[k] || 0) + 1; });
    old.forEach(function (o) {
      var heads = o.sourceHeadings && o.sourceHeadings.length ? o.sourceHeadings : [o.title], found = [];
      heads.forEach(function (h) {
        var k = headingKey(h), d = drafts.filter(function (x) { return !used[x.key] && !x.merged && x.sourceKeys.indexOf(k) >= 0; })[0];
        if (d) { used[d.key] = true; found.push(d); }
      });
      if (!found.length) return;
      // what the title would be if nobody had renamed it: the heading, or (for the made-up headings) the file's name
      var special = SYNTHETIC_HEADINGS[heads[0]] === 1, dflt = special ? humanize(oldName) : plainText(heads[0]);
      var legacy = dflt.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();      // titles saved before <tags> were kept in titles
      // sections saved by this version say whether the person changed the title; older ones are judged by comparing
      var renamed = o.titleEdited === undefined ? (o.title !== dflt && o.title !== legacy) : !!o.titleEdited;
      var result;
      if (found.length >= 2) {
        result = mergeDrafts(found, renamed ? o.title : undefined);
        var at = drafts.indexOf(found[0]);
        drafts = drafts.filter(function (x) { return found.indexOf(x) < 0 || x === found[0]; });
        drafts[drafts.indexOf(found[0])] = result;
        notes.push({ kind: 'merge', title: result.title, parts: found.map(function (d) { return d.title; }) });
        if (found.length < heads.length) notes.push({ kind: 'merge-partial', title: result.title, message: 'You had merged ' + heads.length + ' sections into "' + o.title + '"; only ' + found.length + ' of those headings are still in the file.' });
      } else {
        if (heads.length > 1) notes.push({ kind: 'merge-partial', title: o.title, message: 'You had merged ' + heads.length + ' sections into "' + o.title + '"; only one of those headings is still in the file, so nothing is merged now.' });
        else if (renamed && o.title !== found[0].title) {
          result = renameDraft(found[0], o.title);
          drafts[drafts.indexOf(found[0])] = result;
          notes.push({ kind: 'rename', from: found[0].title, to: o.title });
        }
      }
    });
    drafts.forEach(function (d, i) {
      if (used[d.key] || d.merged || d.sourceKeys.length !== 1) return;
      var k = d.sourceKeys[0];
      if (excludedKeys[k] > 0) { excludedKeys[k]--; drafts[i] = excludeDraft(d, true); notes.push({ kind: 'exclude', title: d.title }); }
    });
    return { drafts: drafts, notes: notes };
  }

  /* ------------------------------------------------------------------ 5a. delete a topic made with the admin page */
  function emptyReport() { return { added: [], replaced: [], unchanged: [], removed: [], excluded: [], unpublished: [], audio: { added: [], replaced: [], removed: [] }, order: [], details: [], renamed: [], reordered: false }; }

  function planDeleteTopic(state, topicId) {
    var plan = { ok: true, kind: 'delete-topic', topicId: topicId, blocked: [], warnings: [], books: null, ops: [], sources: [], report: emptyReport(), topic: null, fileCount: 0 };
    function block(m) { plan.ok = false; plan.blocked.push(m); }
    var files = state.files || {}, books = clone(state.books), topic = books.filter(function (b) { return String(b.id) === String(topicId); })[0];
    if (!topic) { block('There is no topic with id ' + topicId + '.'); return plan; }
    if (!topic.managed) { block('"' + topic.title + '" is one of the original books. It was not created with the admin page and can never be deleted here.'); return plan; }
    plan.topic = { id: topic.id, title: topic.title };
    var N = topic.id, regular = topic.chapters.filter(function (c) { return c.kind !== 'full-book'; }), gone = {};
    regular.forEach(function (c) { plan.report.removed.push({ id: c.id, title: c.title, source: c.sourceFile, words: c.words }); });
    topic.chapters.forEach(function (c) { gone[c.file] = true; if (c.contentFile) gone[c.contentFile] = true; });
    (state.paths || []).forEach(function (p) { if (p.indexOf('chapters/b' + N + '-') === 0) gone[p] = true; });
    var ops = [];
    Object.keys(gone).filter(function (p) { return !state.paths || state.paths.indexOf(p) >= 0; }).sort().forEach(function (p) { ops.push({ path: p, delete: true }); });
    plan.fileCount = ops.length;
    var after = books.filter(function (b) { return b !== topic; });
    // audio links of its sections go too
    var audioText = files[AUDIO_PATH], current = audioText != null ? readAudio(audioText) : {}, links = regular.map(function (c) { return c.id; }).filter(function (id) { return current[id] !== undefined; });
    links.forEach(function (id) { plan.report.audio.removed.push({ id: id, title: (regular.filter(function (c) { return c.id === id; })[0] || {}).title || id, url: current[id] }); });
    if (links.length) ops.push({ path: AUDIO_PATH, content: updateAudioLinks(audioText, { remove: links }) });
    // other topics must not be left with a link into this one
    var ctx = buildContext(after, files), unchecked = 0;
    after.forEach(function (b) {
      if (!b.managed) return;
      b.chapters.forEach(function (c) {
        if (c.kind === 'full-book') return;
        var text = files[c.file]; if (text == null) { unchecked++; return; }
        publishProblems(text, ctx).forEach(function (pr) { if (pr.code === 'broken-chapter-link' || pr.code === 'broken-book-link') block('The section "' + c.title + '" of "' + b.title + '" links into "' + topic.title + '" and would break. Remove that link first.'); });
      });
    });
    if (unchecked) plan.warnings.push({ code: 'unchecked-sections', message: unchecked + ' section(s) of other topics were not provided, so links from them into this topic could not be checked.' });
    if (!plan.ok) return plan;
    var retired = readRetired(files[RETIRED_PATH]); retired.push(N);
    ops.push({ path: BOOKS_PATH, content: serializeBooks(after) }, { path: RETIRED_PATH, content: serializeRetired(retired) });
    plan.books = after; plan.ops = ops; plan.retired = readRetired(serializeRetired(retired));
    return plan;
  }

  /* ------------------------------------------------------------------ 5b. undo the latest admin publish */
  // A publish made by the admin page ends with this line; an undo ends with the other one (and cannot itself be undone).
  function isAdminPublish(message) { return /(?:^|\n)Published from the admin page\.\s*$/.test(String(message || '')); }
  function isAdminUndo(message) { return /(?:^|\n)Undone from the admin page\.\s*$/.test(String(message || '')); }

  // input: { head: {message, parents:[sha], books, retired, audio?}, prev: {books, retired, audio?} }   (retired and audio = the text of
  // retired-topics.json and audio-links.js, or null)
  // The undo commit is the PREVIOUS commit's files, except books.json and retired-topics.json, which are patched so that no topic number
  // and no section number is ever given out twice.
  function planUndo(input) {
    var plan = { ok: true, kind: 'undo', blocked: [], warnings: [], books: null, ops: [], report: { topicsAdded: [], topicsRemoved: [], sectionsAdded: [], sectionsRemoved: [], renamed: [], details: [], order: [], audio: [] } };
    function block(m) { plan.ok = false; plan.blocked.push(m); }
    var head = input.head, prev = input.prev;
    if (isAdminUndo(head.message)) block('The latest commit is already an undo. It cannot be undone again here. Upload the file again instead.');
    else if (!isAdminPublish(head.message)) block('The latest commit on the branch was not made by the admin page, so there is nothing here to undo. (Only the very latest admin publish can be undone.)');
    if (head.parents.length !== 1) block('The latest commit is a merge, which cannot be undone here.');
    if (!plan.ok) return plan;
    var A = clone(head.books), B = clone(prev.books);
    function byId(books) { var m = {}; books.forEach(function (b) { m[b.id] = b; }); return m; }
    var ha = byId(A), pb = byId(B);
    // the admin page can move chapters of the original books and do nothing else to them, so that is the only difference accepted
    function unordered(books) { return JSON.stringify(books.filter(function (b) { return !b.managed; }).map(function (b) { return Object.assign({}, b, { chapters: b.chapters.slice().sort(function (x, y) { return x.id < y.id ? -1 : x.id > y.id ? 1 : 0; }) }); })); }
    if (unordered(A) !== unordered(B)) { block('The original books differ between the two commits. Refusing to undo.'); return plan; }
    var retired = readRetired(head.retired).concat(readRetired(prev.retired));
    A.forEach(function (b) { if (b.managed && !pb[b.id]) { plan.report.topicsAdded.push({ id: b.id, title: b.title }); retired.push(b.id); } });
    B.forEach(function (b) {
      if (!b.managed) return;
      var a = ha[b.id];
      if (!a) { plan.report.topicsRemoved.push({ id: b.id, title: b.title }); return; }
      b.nextSection = Math.max(Number(b.nextSection) || 1, Number(a.nextSection) || 1);       // section numbers already given out stay used
      var inB = {}, inA = {}; b.chapters.forEach(function (c) { inB[c.id] = c; }); a.chapters.forEach(function (c) { inA[c.id] = c; });
      a.chapters.forEach(function (c) { if (c.kind !== 'full-book' && !inB[c.id]) plan.report.sectionsAdded.push({ id: c.id, title: c.title, topic: a.title }); else if (c.kind !== 'full-book' && inB[c.id].title !== c.title) plan.report.renamed.push({ id: c.id, from: c.title, to: inB[c.id].title }); });
      b.chapters.forEach(function (c) { if (c.kind !== 'full-book' && !inA[c.id]) plan.report.sectionsRemoved.push({ id: c.id, title: c.title, topic: b.title }); });
      ['title', 'tagline', 'description'].forEach(function (k) { if (String(a[k] || '') !== String(b[k] || '')) plan.report.details.push({ topic: b.title, field: k, from: a[k] || '', to: b[k] || '' }); });
    });
    function chapterIds(b) { return b.chapters.filter(function (c) { return c.kind !== 'full-book'; }).map(function (c) { return c.id; }); }
    var titleOf = {};
    B.concat(A).forEach(function (b) { b.chapters.forEach(function (c) { titleOf[c.id] = c.title; }); });
    B.forEach(function (b) {
      if (!ha[b.id]) return;
      var was = chapterIds(b), now = chapterIds(ha[b.id]);
      if (was.filter(function (id) { return now.indexOf(id) >= 0; }).join() !== now.filter(function (id) { return was.indexOf(id) >= 0; }).join()) plan.report.order.push({ id: b.id, title: b.title });
    });
    var linksWas = readAudio(prev.audio || ''), linksNow = readAudio(head.audio || '');
    Object.keys(Object.assign({}, linksWas, linksNow)).forEach(function (id) { if (linksWas[id] !== linksNow[id]) plan.report.audio.push({ id: id, title: titleOf[id] || id, to: linksWas[id] || '' }); });
    var present = {}; B.forEach(function (b) { present[b.id] = true; });
    retired = retired.filter(function (id) { return !present[id]; });
    plan.books = B; plan.retired = readRetired(serializeRetired(retired));
    plan.ops.push({ path: BOOKS_PATH, content: serializeBooks(B) });
    if (plan.retired.length || head.retired != null || prev.retired != null) plan.ops.push({ path: RETIRED_PATH, content: serializeRetired(plan.retired) });
    return plan;
  }

  /* ------------------------------------------------------------------ 6. the original books: order of chapters and audio links */
  // Their text refers to chapters by number ("5.1", "PART 5", "C04"), so a chapter keeps its id, number and text when it moves; only its
  // place in the list changes. The hand-made complete book is not touched. Request: { topicId, reorder?: [id], audio?: {id: url}, removeAudio?: [id] }
  function planOriginalEdit(state, req) {
    var plan = { ok: true, kind: 'original', topicId: req.topicId, blocked: [], warnings: [], books: null, ops: [], sources: [], report: emptyReport() };
    function block(m) { plan.ok = false; plan.blocked.push(m); }
    var books = clone(state.books), book = books.filter(function (b) { return String(b.id) === String(req.topicId); })[0];
    if (!book) { block('There is no topic with id ' + req.topicId + '.'); return plan; }
    if (book.managed) { block('"' + book.title + '" is not one of the original books.'); return plan; }
    var other = Object.keys(req).filter(function (k) { return req[k] !== undefined && ['topicId', 'reorder', 'audio', 'removeAudio'].indexOf(k) < 0; });
    if (other.length) { block('In an original book only the order of chapters and their audio links can be changed.'); return plan; }

    var byId = {}, before = [];
    book.chapters.forEach(function (c) { if (c.kind !== 'full-book') { byId[c.id] = c; before.push(c.id); } });
    function known(id) { return Object.prototype.hasOwnProperty.call(byId, id); }

    // the listed chapters swap places among the places they already occupy
    var want = req.reorder || [], seen = {};
    want.forEach(function (id) { if (!known(id)) block('There is no chapter ' + id + ' to move.'); if (seen[id]) block(id + ' is listed twice in the new order.'); seen[id] = true; });
    if (!plan.ok) return plan;
    var next = 0;
    book.chapters = book.chapters.map(function (c) { return seen[c.id] ? byId[want[next++]] : c; });
    var after = book.chapters.filter(function (c) { return c.kind !== 'full-book'; });
    plan.report.reordered = before.join() !== after.map(function (c) { return c.id; }).join();
    plan.report.order = after.map(function (c) { return { id: c.id, label: c.label, title: c.title }; });

    var audioText = (state.files || {})[AUDIO_PATH], current = audioText != null ? readAudio(audioText) : {}, set = {}, remove = [];
    Object.keys(req.audio || {}).forEach(function (id) {
      var u = String(req.audio[id] == null ? '' : req.audio[id]).trim();
      if (!u) return;                                                     // an empty box changes nothing
      if (!known(id)) { block('Audio was given for ' + id + ', which is not a chapter of this book.'); return; }
      var yt = parseYouTube(u);
      if (!yt) { block('The audio link for "' + byId[id].title + '" is not a YouTube link: ' + u); return; }
      if (current[id] === yt.url) return;
      (current[id] ? plan.report.audio.replaced : plan.report.audio.added).push({ id: id, title: byId[id].title, url: yt.url });
      set[id] = yt.url;
    });
    (req.removeAudio || []).forEach(function (id) {
      if (!known(id)) { block('There is no chapter ' + id + ' to take a link from.'); return; }
      if (set[id]) { block('The audio link of "' + byId[id].title + '" was both replaced and removed. Choose one.'); return; }
      if (current[id] === undefined) { plan.warnings.push({ code: 'no-link-to-remove', message: 'The chapter "' + byId[id].title + '" has no audio link to remove.' }); return; }
      remove.push(id); plan.report.audio.removed.push({ id: id, title: byId[id].title, url: current[id] });
    });
    var audioChanged = Object.keys(set).length || remove.length;
    if (audioChanged && audioText == null) block('assets/data/audio-links.js is needed to change audio links but was not provided.');
    if (!plan.ok) return plan;

    plan.books = books;
    if (audioChanged) plan.ops.push({ path: AUDIO_PATH, content: updateAudioLinks(audioText, { set: set, remove: remove }) });
    if (plan.report.reordered) plan.ops.push({ path: BOOKS_PATH, content: serializeBooks(books) });
    return plan;
  }

  /* ------------------------------------------------------------------ 5. a new topic together with its first file */
  // createTopic + planImport as ONE plan. A topic is never published empty: if no section would be added, the plan is blocked.
  function planNewTopic(state, info, sources, extra) {
    var ct = createTopic(state.books, info, readRetired((state.files || {})[RETIRED_PATH]));
    if (!ct.ok) return { ok: false, topicId: null, blocked: ct.errors, warnings: [], books: null, ops: [], sources: [], newTopic: true, report: null };
    var st = Object.assign({}, state, { books: ct.books });
    var plan = planImport(st, Object.assign({ topicId: ct.topic.id, sources: sources || [] }, extra || {}));
    plan.newTopic = true; plan.topic = ct.topic;
    if (!plan.report.added.length) {
      plan.ok = false; plan.books = null; plan.ops = [];
      plan.blocked.push('A new topic must be published together with its first file. Add a file that makes at least one section.');
    }
    return plan;
  }

  return {
    MAX_SECTION_ID: MAX_SECTION_ID,
    planOriginalEdit: planOriginalEdit, planDeleteTopic: planDeleteTopic, planUndo: planUndo, isAdminPublish: isAdminPublish, isAdminUndo: isAdminUndo, readRetired: readRetired, serializeRetired: serializeRetired, RETIRED_PATH: RETIRED_PATH,
    suggestLevel: suggestLevel, topicFiles: topicFiles, suggestReplaces: suggestReplaces, rememberedEdits: rememberedEdits, planNewTopic: planNewTopic,
    splitMarkdown: splitMarkdown, renameDraft: renameDraft, excludeDraft: excludeDraft, mergeDrafts: mergeDrafts,
    checkTerms: checkTerms, glossarySlugs: glossarySlugs,
    createTopic: createTopic, planImport: planImport, applyOps: applyOps, serializeBooks: serializeBooks,
    updateAudioLinks: updateAudioLinks, readAudio: readAudio, parseYouTube: parseYouTube,
    buildContext: buildContext, publishProblems: publishProblems,
    countWords: countWords, headingKey: headingKey, plainText: plainText, scan: scan, termsIn: termsIn
  };
});
