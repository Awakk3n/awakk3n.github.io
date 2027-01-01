# The Admin page

Publishes Markdown files from the browser into this repository. Only topics created here can be changed; the original books cannot.

## Signing in
Use a fine-grained GitHub token: **Contents: read and write**, **Actions: read**, for this repository. The browser's password manager may save it.

For [Audiobooks](#audiobooks), the same token also needs the automation's repository, with **Actions: read and write**. GitHub applies a token's permissions to every repository it covers, so that token can then also change the automation's files.

## What you can do
Create a topic, edit its details, upload files (split at `#`, `##` or not at all), rename, reorder, merge, preview, attach YouTube links, delete sections or a topic, publish, watch the build, and undo the latest publish.

## Opening it
Clicking **Admin** opens it as a layer over the current page: no reload, the address bar shows `admin.html`, and Esc, the close button or the browser's Back button return you. If audio has been played on that page, or Google Analytics is running on it, Admin loads as a separate page instead, so those scripts cannot reach the token box. Analytics runs for every visitor of the live site, so to get the layer there, open any page once with `?analytics=off`. Leaving Admin signs you out.

## Audiobooks
Once signed in, the round headphones button (bottom right) opens a full-page view. Its ring is plain at rest, turns while something is made, and is whole when something needs you (red, with a dot) or every chapter is complete. There is no second sign-in. The view finds the automation by itself: among the private repositories your token reaches, the one with a `jobs.json`. Its name is not stored here.

If the token does not reach it, the view shows nothing about any audiobook, only the steps: open [your GitHub tokens](https://github.com/settings/personal-access-tokens), add the automation repository to the token you sign in with, set **Contents** and **Actions** to read and write, save, and press **Check again** (or type the repository's name). If GitHub will not let you change the token, make a new one the same way and sign in with it.

It shows what is being made now, what needs you, and every chapter as **Complete**, **In Progress**, **Queued** or **To redo**, as a list of shelves or as tiles. Under the ring is a dot for each of the first three chapters in hand: filled while it is made, hollow while it waits. Pick one to see it on the ring. A long chapter also has one arc for each part inside the ring: filled once it is made, lit while it is in hand, plain until it is asked for. The older chapter NotebookLM is given next has a dashed outline on its shelf. Buttons are pictures; resting the pointer on one names it. A chapter's small card can:
- **Play**: opens the chapter's page in a new tab, scrolls to the video and starts it. A browser may hold the sound until the player is tapped.
- **Make next**, **Try again**, or **Open the video** when it is not on the site yet.

Publishing from the Admin page starts the automation's search at once, so a new chapter does not wait. Opening the view starts a look only when one would achieve something and nothing has run in the last 15 minutes. **Make next**, **Try again** and refresh start one on request. Switching the automation's search workflow off on GitHub stops the view starting anything by itself. A run that GitHub has still not started after 15 minutes, with nothing else going on, is not waited for: the key button says so and refresh starts another. A dot on a top button means something is wrong there.

The only things the view does to the automation are switching one of its two workflows on and starting it. It never sees the token: it asks GitHub through the Admin page. The browser remembers only list or tiles, and, for a minute, which chapter Play was pressed on.

## Safety rules
- The token stays in memory: never in storage, the URL, the page or a commit.
- It is sent only to `api.github.com`; the page's security policy blocks other addresses.
- Uploaded text is shown as text only, never as HTML.
- One commit per publish, never forced. If the branch moved, nothing is published.
- Section ids are never reused.

## Practice mode
On `localhost` only, the sign-in pop-up offers a pretend GitHub, with a pretend audiobook automation. Nothing leaves the page.

Code: `assets/js/admin.js` (screens and GitHub), `assets/js/import-core.js` (splitting, matching, ids), `assets/js/preview.js`, `assets/css/admin.css`; the Audiobooks view is `assets/js/audiobooks.js` and `assets/css/audiobooks.css`.
