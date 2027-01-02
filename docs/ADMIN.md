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
Once signed in, the round headphones button (bottom right) opens a full-page dashboard for the audiobook automation, which lives in a private repository and is documented there. There is no second sign-in: it finds that repository among the private ones your token reaches, and its name is not stored here. If the token does not reach it, the view shows nothing about any audiobook, only the steps to add it.

It never sees the token (it asks GitHub through the Admin page), and the only things it does there are switching a workflow on and starting it.

## Safety rules
- The token stays in memory: never in storage, the URL, the page or a commit.
- It is sent only to `api.github.com`; the page's security policy blocks other addresses.
- Uploaded text is shown as text only, never as HTML.
- One commit per publish, never forced. If the branch moved, nothing is published.
- Section ids are never reused.

## Practice mode
On `localhost` only, the sign-in pop-up offers a pretend GitHub, with a pretend audiobook automation. Nothing leaves the page.

Code: `assets/js/admin.js` (screens and GitHub), `assets/js/import-core.js` (splitting, matching, ids), `assets/js/preview.js`, `assets/css/admin.css`; the Audiobooks view is `assets/js/audiobooks.js` and `assets/css/audiobooks.css`.
