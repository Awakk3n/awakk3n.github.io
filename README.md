# The Product Field

A static product-management learning library, served by GitHub Pages at <https://awakk3n.github.io/>: handbooks read chapter by chapter, companion references, full-text search, study paths, timed interview practice and chapter audio. No server and no accounts. Google Analytics 4 counts visits on the live site (see [docs/MECHANISMS.md](docs/MECHANISMS.md#analytics)).

## Documentation

| File | What is in it |
|---|---|
| [docs/DESIGN.md](docs/DESIGN.md) | The design idea: look, colours, type, motion, accessibility |
| [docs/MECHANISMS.md](docs/MECHANISMS.md) | How the site works: build, reader, search, study desk, audio, particles, stored data |
| [docs/ADMIN.md](docs/ADMIN.md) | The Admin page: publishing topics from the browser and its safety rules |
| [docs/STRUCTURE.md](docs/STRUCTURE.md) | What lives in which folder |
| [docs/CHANGELOG.md](docs/CHANGELOG.md) | What changed, newest first |
| [tests/README.md](tests/README.md) | The regression checks and how to run them |

## Run it on your computer

```bash
pip install markdown-it-py==4.3.0
python scripts/build_site_data.py      # needed to see topics published from the Admin page
node tests/serve.js . 8080             # then open http://localhost:8080
```

The build rewrites files in `assets/data/` and `chapters/`. You do not need to commit them: the deploy builds its own.

## Publish

Merging into `main` publishes. `.github/workflows/deploy.yml` builds, checks links and the package, and only then deploys. If a step fails, the previous version stays online.

## Change content

- **From the browser:** the Admin page (topics created there).
- **By hand:** edit the Markdown in `chapters/` or `resources/`. A new chapter also needs an entry in `books.json` with a unique id.
- **Audio:** add a line to `assets/data/audio-links.js` using the chapter id:
  `window.FIELD_AUDIO_LINKS["book-1-ch-01"] = "https://www.youtube.com/watch?v=VIDEO_ID";`
  Use only videos you own or may embed.
