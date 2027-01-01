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
Kept only in the reader's browser (`localStorage`): theme, reading progress, bookmarks, notes, last chapter, text size, audio positions, practice scores. It does not sync between devices; Study desk can export and import it. The Admin page also remembers the Audiobooks list-or-tiles choice, and Play there leaves a one-time note (`field-listen`) that the chapter page reads and removes.

## Chapter audio
YouTube is not contacted until the reader presses Play, here or on the Admin page's Audiobooks view (a note under a minute old). The official player then appears in the page, at least 200×200 and never covered. Because of YouTube's rules there is no background or lock-screen listening; that would need self-hosted audio files.

## Analytics
`assets/js/analytics.js` loads Google Analytics 4 (`G-BZJ4KCRK45`) on every public page of `awakk3n.github.io`, with no consent banner. It does nothing on localhost, inside a frame, or on `admin.html` (which does not include it). Open any page with `?analytics=off` to leave your own browser out, and `?analytics=on` to count it again; the choice is stored as `field-analytics-off`. What is collected is described on the privacy page; keep it true when adding an event.

Own events are sent with `FieldSite.track(name, params)`, which does nothing when Analytics is not loaded:

| Event | When | Parameters |
|---|---|---|
| `read_progress` | a visit first scrolls 25%, 50% and 75% down a chapter | `chapter_id`, `book`, `percent_scrolled` |
| `chapter_complete` | a chapter becomes read | `chapter_id`, `book`, `method` (`scroll` or `button`) |
| `chapter_save` | Save is switched on | `chapter_id`, `book` |
| `share` | the link is shared or copied | `chapter_id`, `book`, `method` (`share_sheet` or `copy_link`) |
| `audio_play`, `audio_complete` | audio is started, or finishes | `chapter_id`, `book` |
| `practice_start` | a question's timer is first started | `question_id`, `question_type`, `difficulty` |
| `practice_complete` | an attempt is saved | the same, and `score` |
| `search` | typing settles in any search or filter box | `search_term`, `result_count` |
| `section_time` | the reader moves on from a chapter section, or leaves the page | `chapter_id`, `book`, `section_name`, `reading_seconds` |
| `section_jump` | a link to a place on the same page is followed | `section_name` |
| `resume_reading` | Resume is pressed | `chapter_id`, `book`, `percent_scrolled` |
| `text_size_change` | A− or A+ | `chapter_id`, `book`, `method` (`smaller` or `larger`) |
| `print_chapter` | a chapter is printed | `chapter_id`, `book` |
| `theme_change` | light or dark is chosen | `method` |
| `library_filter` | a volume or reference filter is chosen | `method` (what was chosen) |
| `random_chapter` | the random chapter button | `chapter_id` |
| `study_export`, `study_import` | study data is saved or loaded | none |
| `exception` | something on a page fails | `description`, `fatal` |

Section time counts only while the page is showing, was touched in the last two minutes and has chapter text 40% down the window; under five seconds is not reported. `assets/js/error-log.js` loads first on every public page and keeps failures from this site's own files (at most five per page, without query strings or quoted text) until `analytics.js` sends them. Links from the Share button carry `utm_source=share_button&utm_medium=referral`.

In GA4, `search_term`, `method` and `percent_scrolled` are built in. Register `chapter_id`, `book`, `question_id`, `question_type`, `difficulty`, `section_name` and `description` as event-scoped custom dimensions, and `score`, `result_count` and `reading_seconds` as custom metrics.

## Search Console
`index.html` carries the `google-site-verification` tag; removing it un-verifies the site. `scripts/package-site.js` writes `sitemap.xml` into the deployed site from the catalogue (chapters, volume pages, references; complete books are left out as duplicates). `robots.txt` points crawlers to it.

## Particle field
`particles.js` draws one canvas behind every page, plus the pointer glow. It starts after the page has loaded, lowers its detail on slow devices, and keeps each particle in place across resizes and theme changes. A full-page pop-up can borrow it (`FieldParticles.host`): the canvas and glow move inside, fit the pop-up, and behave as below a page's opening screen (very translucent, no taps), until it is handed back.
