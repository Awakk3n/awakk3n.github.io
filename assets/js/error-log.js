/* Notes what breaks on a page, from the first script on, so analytics.js can report it. Nothing is sent from here.
   Only this site's own files count: browser extensions and YouTube have errors of their own. */
(function () {
  'use strict';
  var LIMIT = 5;                                          // per page: one fault in a scroll handler must not flood the reports
  var seen = Object.create(null), count = 0, pending = [], send = null;

  function own(text) { return String(text || '').indexOf(location.origin + '/') >= 0; }
  function note(description) {
    // no query strings or quoted text: either could hold something the reader typed
    description = String(description).replace(/\?[^\s:)]+/g, '').replace(/"[^"]*"/g, '"…"').slice(0, 100);
    if (/^ResizeObserver loop/.test(description)) return;       // the browser's harmless notice that a resize was handled a frame late
    if (count >= LIMIT || seen[description]) return;
    seen[description] = true; count++;
    if (send) send(description); else pending.push(description);
  }

  window.addEventListener('error', function (event) {
    var element = event.target;
    if (element && element !== window) {                  // a script, style sheet or picture that did not load
      var url = element.src || element.href;
      if (own(url)) note('failed to load ' + new URL(url).pathname);
    } else if (own(event.filename)) {
      note(event.message + ' @ ' + event.filename.split('/').pop().split('?')[0] + ':' + event.lineno);
    }
  }, true);
  window.addEventListener('unhandledrejection', function (event) {
    var reason = event.reason;
    if (reason && own(reason.stack)) note('unhandled: ' + reason.message);
  });

  window.FieldErrors = {
    note: note,                                           // for failures a page catches and shows itself
    sendWith: function (report) { send = report; pending.splice(0).forEach(report); }
  };
})();
