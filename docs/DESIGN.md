# Design

## The idea
A **field guide**: calm, editorial and technical. Large tight headings ending in an accent full stop, small mono labels that number each section ("01 / TOPIC"), thin rules, square-edged cards, and a quiet living background. Reading comes first; decoration never sits on top of text or blocks a click.

## Page anatomy
Header (logo, one chevron that opens Admin, Search, Study desk, theme) → hero (back link, label, title, one line) → numbered sections → footer. Every page, the Admin page included, is built from these parts.

## Colour
Two separate token sets, not an inversion, in section 1 of `assets/css/site.css`.

| | Dark | Light |
|---|---|---|
| Page | neutral near-black `#060708` | warm paper `#eeece3` |
| Accent | mint `#82e0ca` | deep green `#006b59` |
| Second / third | blue, amber (mostly the particle field) | darker blue, rust |
| Pointer | soft mint glow | soft ink-dark shadow |

The theme follows the system setting until the reader switches it; the choice is then remembered. `assets/js/theme-init.js` applies it before first paint. Changing the dark page colour also means updating the `theme-color` value in that file, in `app.js` and in each HTML page.

## Type
Archivo (headings), Source Sans 3 (text), IBM Plex Mono (labels). Self-hosted, with fallback faces sized to match so text does not reflow when they load.

## Motion
- The particle field reveals a network only where light falls: under the pointer, on slow beams, and on a hovered volume.
- Controls keep their size when their label changes ("Read" / "Unread"), so nothing shifts.
- Opening Admin dims the page at once and fades the pop-up in; the page behind does not move.
- With "reduce motion" set, the field is a still image.

## Accessibility
WCAG 2.2 AA is checked by the tests in both themes: skip link first, visible focus, `/` focuses search, dialogs close with Esc, phone layouts with no sideways scrolling, print stylesheet.
