# How the site works

## Build
`scripts/build_site_data.py` turns the sources (`books.json`, `chapters/*.md`, `resources/*.md`) into files the browser can load: the catalogue, resource data, practice questions, the search index (all in `assets/data/`) and pre-rendered chapter HTML (`chapters/*.content.js`, long books split into parts). The same sources always give the same output.

## Pages
| Page | Script | Does |
|---|---|---|
| `index.html` | `home.js` | Volume list, chapter-title filter, saved list, continue reading |
| `book.html?b=N` | `book.js` | One volume's chapters and companion resources |
| `read.html?chapter=ID` | `reader.js`, `audio.js` | Chapter text in parts, outline, progress, notes, save / share / print / read |
| `resource.html?resource=ID` | `resource.js` | Reading guide, glossary, frameworks, interview bank with filters |
| `search.html` | `search.js` | Full-text search |
| `study.html` | `study.js` | Reading paths, timed practice, export / import of your data |

`app.js` is shared by all pages: header menu, theme, Back button, stored progress, and opening Admin.

Chapter ids look like `book-1-ch-03` and are permanent. Old Book 3 ids (`book-3-cNN`) are still accepted.

## Search
The index holds the entries and a word-to-entry map. The query is split into words, all words must match, title matches rank higher, and up to 80 results are shown. Nothing is sent anywhere.

## Stored data
Kept only in the reader's browser (`localStorage`): theme, reading progress, bookmarks, notes, last chapter, text size, audio positions, practice scores. It does not sync between devices; Study desk can export and import it.

## Chapter audio
YouTube is not contacted until the reader presses Play. The official player then appears in the page, at least 200×200 and never covered. Because of YouTube's rules there is no background or lock-screen listening; that would need self-hosted audio files.

## Analytics
`assets/js/analytics.js` loads Google Analytics 4 (`G-BZJ4KCRK45`) on every public page of `awakk3n.github.io`, with no consent banner. It does nothing on localhost, inside a frame, or on `admin.html` (which does not include it). Open any page with `?analytics=off` to leave your own browser out, and `?analytics=on` to count it again; the choice is stored as `field-analytics-off`. What is collected is described on the privacy page.

## Search Console
`index.html` carries the `google-site-verification` tag; removing it un-verifies the site. `scripts/package-site.js` writes `sitemap.xml` into the deployed site from the catalogue (chapters, volume pages, references; complete books are left out as duplicates). `robots.txt` points crawlers to it.

## Particle field
`particles.js` draws one canvas behind every page, plus the pointer glow. It starts after the page has loaded, lowers its detail on slow devices, and keeps each particle in place across resizes and theme changes.
