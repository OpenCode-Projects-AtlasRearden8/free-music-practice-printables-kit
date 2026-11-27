# Free Music Practice Printables Kit

Print-ready practice pages for beginner piano and keyboard players: daily logs, weekly plans, scale and chord trackers, sight-reading drills, metronome routines, a recital checklist, and a technique warm-up log. The kit also includes three plain-English guides and a static HTML hub.

Everything is local-first. There is no account, no email form, no analytics, no app store, and no copyrighted music. Open the pages, print them, and use a pencil.

Built and maintained by **Asdale Dynamics, LLC**.

## What is inside

### Eight printables

| Printable | What it helps you do | Pages |
| --- | --- | --- |
| [Daily Practice Log](content/printables/practice-log.md) | Record the focus, tempo, one improvement, and the next step for each session | 1 |
| [Weekly Practice Planner](content/printables/weekly-practice-planner.md) | Choose three goals and plan a realistic week | 2 |
| [Scale Tracker](content/printables/scale-tracker.md) | Track major and minor scales by hand, octaves, clean tempo, and date | 2 |
| [Chord Tracker](content/printables/chord-tracker.md) | Practice triads, inversions, and common progressions | 2 |
| [Sight-Reading Drills](content/printables/sight-reading-drills.md) | Use ten original note and rhythm drills with a five-minute routine | 2 |
| [Metronome Routines](content/printables/metronome-routines.md) | Follow four short click routines and a tempo ladder | 2 |
| [Recital Checklist](content/printables/recital-checklist.md) | Prepare with an eight-week countdown and a day-of checklist | 2 |
| [Technique Warm-Up Log](content/printables/technique-warm-up-log.md) | Warm up in five minutes and log five-finger patterns, arpeggios, and cadences | 2 |

### Three full guides

| Guide | Length | What it covers |
| --- | --- | --- |
| [A Beginner's Guide to Calm, Useful Piano Practice](content/guides/beginner-practice-guide.md) | 3,400+ words | Session structure, one-focus practice, slow practice, hands separate, weekly plans, a four-week starter plan, and troubleshooting |
| [The Home Printing Guide for Practice Printables](content/guides/home-printing-guide.md) | 3,300+ words | Paper, printer settings, scale, grayscale, accessibility, binders, dry-erase reuse, library printing, and fixes for common problems |
| [Sight-Reading and Metronome Guide for Beginners](content/guides/sight-reading-metronome-guide.md) | 3,200+ words | The look-say-play loop, pre-flight scan, keeping going after mistakes, rhythm syllables, tempo ladders, subdivisions, and a four-week reading plan |

The printable HTML pages are generated into `dist/`. The Markdown files in `content/` are the source. You can read the Markdown directly or build the site.

## Who this is for

- Teen and adult beginners learning piano or keyboard at home.
- Self-taught players who want a simple record of what they practiced.
- Students who take a weekly lesson and practice alone between lessons.
- Teachers and parents who want a free, printer-friendly set of practice pages for beginners.
- Anyone who wants practice tools that work offline and do not require a phone.

The writing assumes you are new to practice planning. It does not assume you already know music theory, and it does not talk down to you.

## Usage

You need [Node.js](https://nodejs.org/) 20 or newer for the build, test, and local server commands. The generated `dist/` site can be opened directly in a browser without Node.js. There are no npm dependencies, so you do not need to run `npm install`.

Copy and paste these commands from the project folder:

```bash
# 1. Run the automated tests (offline, no dependencies)
npm test

# 2. Build the static site into dist/
npm run build

# 3. Start a local preview at http://localhost:4173
npm run serve
```

Then open <http://localhost:4173> in your browser. Stop the server with `Ctrl+C`.

If you only want to read the built pages, open `dist/index.html` directly. If you want to browse the Markdown source, start with [content/index.md](content/index.md).

### Print a page

1. Open `dist/index.html` or run `npm run serve`.
2. Choose a printable from the hub.
3. Click **Print this page**, or use `Ctrl+P` (`Command+P` on a Mac).
4. Choose US Letter or A4, portrait, and 100% scale.
5. Turn off browser headers and footers.
6. Choose black and white to save ink.
7. Print single-sided for pages you will write on.

The complete walkthrough, including troubleshooting, is in the [home printing guide](content/guides/home-printing-guide.md).

### Test the commands offline

The test suite uses only Node's built-in test runner and verifies:

- The build produces the hub, eight printables, and three guides.
- Every guide has at least 3,000 words.
- Local links in the generated HTML and in the Markdown source resolve.
- The print stylesheet includes page-size and page-break rules.
- The required license, README, and idea notes are present.
- The local server returns the hub and printable pages.

No network access is required.

## Project structure

```text
free-music-practice-printables-kit/
├── assets/                  # Screen and print CSS, favicon
├── content/
│   ├── guides/              # Three long-form beginner guides
│   ├── printables/          # Eight Markdown printable sources
│   └── index.md             # Source landing page
├── dist/                    # Generated static site (committed for easy use)
├── scripts/
│   ├── build.mjs            # Zero-dependency static site builder
│   ├── serve.mjs            # Local preview server
│   └── lib/markdown.mjs     # Small Markdown renderer for this kit
├── tests/                   # Offline Node test suites
├── idea.md                  # Problem, audience, alternatives, and build decision
├── LICENSE                  # MIT License
├── README.md
└── STATUS.md                # What was built, verification, and known gaps
```

## Edit or add a printable

Each printable is a Markdown file in `content/printables/` with a small front matter block:

```md
---
title: Daily Practice Log
kicker: Practice tracker
summary: One row per session. Record the focus, the tempo, and the next step.
pages: 1 page
order: 1
---

## How to use this page

...
```

The build reads the front matter (`title`, `kicker`, `summary`, `pages`, `order`), renders the Markdown body, and writes a print-ready HTML page. Markdown tables become blank writing rows; task lists become print-friendly checkboxes. Links ending in `.md` are rewritten to `.html` in the built site so the same relative paths work in source and in `dist/`.

To add a printable, create a new `.md` file in `content/printables/` with a unique title and an `order` number, then run `npm run build`. To add a guide, create a file in `content/guides/` with a `title` and `summary`. The build checks for at least six printables and three guides.

## Design and content notes

- **Original material:** every exercise, layout, and guide in this kit was written for it. No copyrighted music, lyrics, or scanned method-book pages are included.
- **Plain English:** instructions are written for a first-year player. Terms are explained the first time they appear.
- **Print-first:** the screen view is pleasant, but the print stylesheet removes shadows, colored panels, and navigation. The pages use black text, thin rules, and generous writing space.
- **Low-distraction:** the printables are designed to be used away from a screen. The local site has no scripts except the print button's browser call.
- **Accessible by default:** semantic headings, skip links, visible focus styles, high contrast, and a responsive layout. The printing guide includes large-print and low-vision suggestions.
- **Local-first:** no analytics, no accounts, no cookies, no remote fonts, and no third-party assets. The only external link is the Asdale Dynamics hub site in the footer.
- **No medical advice:** the kit is music education. It includes a simple note to stop and seek qualified help if playing causes pain.

## Scope and known limits

This is a beginner practice kit, not a graded method book, notation editor, or ear-training course. It does not include audio, interactive scoring, or a replacement for a teacher. The drills use C major and simple rhythms on purpose so a beginner can focus on the practice habit first. The [STATUS.md](STATUS.md) file records the verification results and remaining gaps.

## License and credit

Released under the [MIT License](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC.

Free Music Practice Printables Kit is built and maintained by **Asdale Dynamics, LLC**. You may print, copy, and share the pages for personal or classroom use. Keep the credit line on the page. Do not sell the printed pages as your own product.

If this kit helps your practice, the best next step is to open the [Daily Practice Log](content/printables/practice-log.md), print one copy, and write down tomorrow's first focus.
