# Status

Last verified: November 27, 2026.

## What was built

A complete, local-first beginner music practice kit with:

- **Eight print-ready printables:** daily practice log, weekly practice planner, scale tracker, chord tracker, sight-reading drills, metronome routines, recital checklist, and technique warm-up log. The set covers 15 printed pages, with page breaks placed before major sections so tables do not split across pages.
- **Three long-form guides:** a calm-practice guide, a home-printing guide, and a sight-reading and metronome guide. Each guide has more than 3,000 words; the combined guide total is 10,082 words.
- **A static HTML hub** with a visual index, quick-start steps, printing notes, and links to every page.
- **A zero-dependency build pipeline** using Node.js built-ins only. Markdown front matter, tables, task lists, and links are rendered into print-aware HTML.
- **A small local preview server** with content types and path-traversal protection.
- **Twenty-six offline automated tests** covering the build, word counts, required files, local links and anchors, print styles, the server, absence of remote assets, and absence of obvious secrets.
- **Original exercises and layouts.** No copyrighted music, lyrics, scanned method-book pages, audio files, or remote assets are included.
- **MIT License** with the required copyright line for Asdale Dynamics, LLC.

The built site in `dist/` is committed so the pages can be opened without running a build. Running `npm run build` regenerates it.

## How to run

Node.js 20 or newer is recommended. There are no npm dependencies, so `npm install` is not needed.

```bash
# Run all offline tests
npm test

# Rebuild the static site into dist/
npm run build

# Preview at http://localhost:4173
npm run serve
```

Open `dist/index.html` directly to read the built pages without a server.

To print, open a printable in the browser, click **Print this page**, choose US Letter or A4, portrait, 100% scale, and turn off browser headers and footers. Full instructions are in the [home printing guide](content/guides/home-printing-guide.md).

## Verification

- `npm test`: 26 tests passed, 0 failed. The suite uses Node's built-in test runner and does not need network access.
- `npm run build`: built 8 printables and 3 guides, with 10,082 total guide words.
- Guide word counts: 3,425 / 3,386 / 3,271. Every guide exceeds the 3,000-word threshold.
- Local link audit: every relative `href` and `src` in the built HTML resolves, including navigation anchors, print stylesheets, the license, and the favicon. Markdown source links also resolve.
- Print audit with headless Google Chrome at US Letter and 100% scale: the daily practice log is 1 page; the other seven printables are 2 pages, matching their stated page counts. Section breaks start on fresh pages where needed.
- Local server audit: the hub, a printable, and a guide returned HTTP 200; missing files return 404 and encoded traversal attempts return 403 in the test suite.
- Visual audit: desktop hub, long-form guide, printable screen view, mobile printable view, and print-to-PDF layouts were checked with headless Chrome.
- Content audit: no remote scripts, styles, fonts, or images; no music files; no GitHub Actions workflows; no private keys or obvious API tokens in text files.

Re-run verification with:

```bash
npm test
npm run build
```

## Known gaps

- The sight-reading drills focus on C major and simple rhythms. Other keys are covered through the scale and chord trackers and the guides, not through separate drill pages for every key.
- The kit is paper-first. It has no audio playback, interactive scoring, microphone input, or progress dashboard.
- Layouts are optimized for US Letter. A4 works with the browser's fit-to-page setting, but a dedicated A4 stylesheet is not included.
- Print page counts were verified in Chrome at 100% scale on Letter paper. Other browsers or non-default scaling can change pagination.
- Visual print checks are manual; the automated suite verifies structure, links, content thresholds, and the server, not pixel-level rendering.
- The material is a beginner practice system, not a graded curriculum or a substitute for a teacher. It intentionally stays small enough to finish and use.
