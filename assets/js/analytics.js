/* Google Analytics 4, on the public pages of the live site only. The Admin page does not load it, and it never runs inside a frame (the sign-in pop-up
   there shows the previous page in one), so Google's script stays away from the GitHub token box.
   To leave your own visits out, open any page once with ?analytics=off (?analytics=on undoes it). The choice is kept per browser. */
(function () {
  'use strict';
  var ID = 'G-BZJ4KCRK45', OFF_KEY = 'field-analytics-off';
  var choice = new URLSearchParams(location.search).get('analytics'), off = choice === 'off';
  try {
    if (choice === 'off') localStorage.setItem(OFF_KEY, '1');
    if (choice === 'on') localStorage.removeItem(OFF_KEY);
    off = localStorage.getItem(OFF_KEY) === '1';
  } catch (error) { /* storage blocked: only this address's own choice applies */ }
  if (off || location.hostname !== 'awakk3n.github.io' || window.top !== window.self) return;   // local previews and tests are not counted

  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ID);
  // what broke on this page, noted by error-log.js: earlier failures first, then any later ones
  if (window.FieldErrors) window.FieldErrors.sendWith(function (description) { window.gtag('event', 'exception', { description: description, fatal: false }); });
  var tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(tag);
}());
