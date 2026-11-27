import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { basename, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { countWords, escapeHtml, parseDocument, renderMarkdown } from "./lib/markdown.mjs";

const rootDir = fileURLToPath(new URL("../", import.meta.url));
const contentDir = join(rootDir, "content");
const assetsDir = join(rootDir, "assets");
const distDir = join(rootDir, "dist");

function readCollection(name) {
  const directory = join(contentDir, name);
  const files = readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .sort();

  return files
    .map((file) => {
      const source = readFileSync(join(directory, file), "utf8");
      const parsed = parseDocument(source);
      if (!parsed.frontmatter.title) {
        throw new Error(`${name}/${file} is missing a title in its front matter.`);
      }
      return {
        slug: basename(file, ".md"),
        file: `${name}/${file}`,
        frontmatter: parsed.frontmatter,
        body: parsed.body,
        source,
        words: countWords(parsed.body),
      };
    })
    .sort((a, b) => {
      const orderA = a.frontmatter.order ?? 999;
      const orderB = b.frontmatter.order ?? 999;
      return orderA - orderB || a.frontmatter.title.localeCompare(b.frontmatter.title);
    });
}

function siteHeader(prefix, active) {
  const current = (name) => (active === name ? ' aria-current="page"' : "");
  return `<header class="site-header no-print">
  <a class="brand" href="${prefix}index.html">
    <span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="brand-copy"><strong>Practice Room</strong><small>Printables by Asdale Dynamics</small></span>
  </a>
  <nav class="site-nav" aria-label="Main navigation">
    <a href="${prefix}index.html#printables"${current("printables")}>Printables</a>
    <a href="${prefix}index.html#guides"${current("guides")}>Guides</a>
    <a href="${prefix}guides/home-printing-guide.html">Printing help</a>
  </nav>
</header>`;
}

function siteFooter(prefix) {
  return `<footer class="site-footer no-print">
  <p><strong>Free Music Practice Printables Kit</strong> · made for beginners by <a href="https://dylanasdale.github.io">Asdale Dynamics, LLC</a>.</p>
  <p>Original exercises and layouts. No copyrighted music. <a href="${prefix}LICENSE">MIT License</a>.</p>
</footer>`;
}

function shell({ title, description, prefix, bodyClass, content }) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}">
  <link rel="icon" href="${prefix}assets/favicon.svg" type="image/svg+xml">
  <link rel="stylesheet" href="${prefix}assets/site.css">
  <link rel="stylesheet" href="${prefix}assets/print.css" media="print">
</head>
<body class="${bodyClass}">
  <a class="skip-link" href="#main">Skip to content</a>
  ${content}
</body>
</html>
`;
}

function rewriteMarkdownLinks(html) {
  return html.replace(/href="([^"]+?)\.md(#[^"]*)?"/g, 'href="$1.html$2"');
}

function guidePage(doc, html, headings, printables) {
  const toc = headings
    .filter((heading) => heading.level === 2)
    .map(
      (heading) =>
        `<li class="toc-level-${heading.level}"><a href="#${heading.id}">${escapeHtml(heading.text)}</a></li>`,
    )
    .join("\n");

  const printableLinks = printables
    .map(
      (printable) =>
        `<li><a href="../printables/${printable.slug}.html">${escapeHtml(printable.frontmatter.title)}</a></li>`,
    )
    .join("\n");

  const content = `${siteHeader("../", "guides")}
<main id="main" class="guide-shell">
  <div class="guide-intro">
    <p class="eyebrow">Beginner guide · ${doc.words.toLocaleString("en-US")} words</p>
    <h1>${escapeHtml(doc.frontmatter.title)}</h1>
    <p class="guide-summary">${escapeHtml(doc.frontmatter.summary || "")}</p>
    <p class="guide-back"><a href="../index.html">← All printables and guides</a></p>
  </div>
  <div class="guide-layout">
    <aside class="guide-sidebar no-print">
      <nav class="toc" aria-label="On this page">
        <p class="toc-title">On this page</p>
        <ol>${toc}</ol>
      </nav>
      <div class="sidebar-card">
        <p class="sidebar-title">Printables in this kit</p>
        <ul>${printableLinks}</ul>
      </div>
    </aside>
    <article class="prose">
${rewriteMarkdownLinks(html)}
    </article>
  </div>
</main>
${siteFooter("../")}`;

  return shell({
    title: `${doc.frontmatter.title} · Free Music Practice Printables Kit`,
    description: doc.frontmatter.summary || "A plain-English beginner music practice guide.",
    prefix: "../",
    bodyClass: "guide-page",
    content,
  });
}

function printablePage(doc, html, allPrintables) {
  const index = allPrintables.findIndex((item) => item.slug === doc.slug);
  const previous = index > 0 ? allPrintables[index - 1] : null;
  const next = index >= 0 && index < allPrintables.length - 1 ? allPrintables[index + 1] : null;
  const nav = [
    previous
      ? `<a class="pager-link" href="${previous.slug}.html"><span>Previous</span> ${escapeHtml(previous.frontmatter.title)}</a>`
      : "<span></span>",
    next
      ? `<a class="pager-link pager-next" href="${next.slug}.html"><span>Next</span> ${escapeHtml(next.frontmatter.title)}</a>`
      : "<span></span>",
  ].join("\n");

  const content = `<div class="screen-bar no-print">
  <a class="screen-back" href="../index.html">← All printables</a>
  <div class="screen-actions">
    <span class="screen-note">Letter paper · print at 100%</span>
    <button class="print-button" type="button" onclick="window.print()">Print this page</button>
  </div>
</div>
<main id="main" class="printable-shell">
  <article class="sheet">
    <header class="sheet-header">
      <div>
        <p class="sheet-kicker">${escapeHtml(doc.frontmatter.kicker || "Practice printable")}</p>
        <h1>${escapeHtml(doc.frontmatter.title)}</h1>
      </div>
      <div class="name-line" aria-label="Student name and date fields">
        <span>Name</span>
        <span>Date</span>
      </div>
    </header>
    <p class="sheet-summary">${escapeHtml(doc.frontmatter.summary || "")}</p>
    <div class="sheet-body">
${html}
    </div>
    <footer class="sheet-footer">
      <span>Free Music Practice Printables Kit</span>
      <span>Asdale Dynamics, LLC · free to copy for personal or classroom use</span>
    </footer>
  </article>
  <nav class="printable-pager no-print" aria-label="Printable pages">
    ${nav}
    <p class="pager-tip">Tip: use your browser's Print command, choose Letter paper, and keep scale at 100%.</p>
  </nav>
</main>
${siteFooter("../")}`;

  return shell({
    title: `${doc.frontmatter.title} · Free Music Practice Printables Kit`,
    description: doc.frontmatter.summary || "A free print-ready beginner music practice page.",
    prefix: "../",
    bodyClass: "printable-page",
    content,
  });
}

function hubPage(printables, guides) {
  const printableCards = printables
    .map(
      (doc, index) => `<article class="card printable-card">
  <div class="card-top">
    <span class="card-number">${String(index + 1).padStart(2, "0")}</span>
    <span class="card-kind">${escapeHtml(doc.frontmatter.kicker || "Printable")}</span>
  </div>
  <h3><a href="printables/${doc.slug}.html">${escapeHtml(doc.frontmatter.title)}</a></h3>
  <p>${escapeHtml(doc.frontmatter.summary || "")}</p>
  <p class="card-meta">${escapeHtml(doc.frontmatter.pages || "1–2 pages")} · print-ready</p>
  <a class="card-link" href="printables/${doc.slug}.html">Open printable <span aria-hidden="true">→</span></a>
</article>`,
    )
    .join("\n");

  const guideCards = guides
    .map(
      (doc) => `<article class="card guide-card">
  <div class="card-top">
    <span class="card-kind">Plain-English guide</span>
    <span class="card-meta">${doc.words.toLocaleString("en-US")} words</span>
  </div>
  <h3><a href="guides/${doc.slug}.html">${escapeHtml(doc.frontmatter.title)}</a></h3>
  <p>${escapeHtml(doc.frontmatter.summary || "")}</p>
  <a class="card-link" href="guides/${doc.slug}.html">Read the guide <span aria-hidden="true">→</span></a>
</article>`,
    )
    .join("\n");

  const content = `${siteHeader("", "home")}
<main id="main">
  <section class="hero">
    <div class="hero-copy">
      <p class="eyebrow">Free · local-first · beginner-friendly</p>
      <h1>Practice room tools that stay on paper.</h1>
      <p class="hero-lede">Practice logs, scale and chord trackers, sight-reading drills, metronome routines, and recital checklists for beginners — ready to print and use with a pencil.</p>
      <div class="hero-actions">
        <a class="button" href="#printables">Browse the printables</a>
        <a class="button button-secondary" href="guides/home-printing-guide.html">Read the printing guide</a>
      </div>
      <ul class="hero-notes">
        <li>No account, app, or email</li>
        <li>Original drills, no copyrighted music</li>
        <li>Made for Letter paper and home printers</li>
      </ul>
    </div>
    <div class="hero-art" aria-hidden="true">
      <div class="paper-stack">
        <div class="paper paper-back"></div>
        <div class="paper paper-front">
          <p>Today's focus</p>
          <div class="fake-line wide"></div>
          <div class="fake-line"></div>
          <div class="fake-table">
            <span></span><span></span><span></span>
            <span></span><span></span><span></span>
            <span></span><span></span><span></span>
            <span></span><span></span><span></span>
          </div>
          <div class="fake-keys"><i></i><i></i><i></i><i></i><i></i></div>
        </div>
      </div>
    </div>
  </section>

  <section class="start-strip" aria-label="How to start">
    <div><span>1</span><p><strong>Pick one page.</strong> Start with the daily practice log or weekly planner.</p></div>
    <div><span>2</span><p><strong>Print at 100%.</strong> Letter paper, single-sided, black ink is fine.</p></div>
    <div><span>3</span><p><strong>Write during practice.</strong> One useful note beats a perfect record.</p></div>
  </section>

  <section id="printables" class="section-block">
    <div class="section-heading">
      <p class="eyebrow">The printables</p>
      <h2>Eight printable tools for the work between lessons</h2>
      <p>Open a page, print it, and keep it in your music folder. Each printable includes plain-English instructions and enough blank space to write.</p>
    </div>
    <div class="card-grid">
${printableCards}
    </div>
  </section>

  <section id="guides" class="section-block guides-block">
    <div class="section-heading">
      <p class="eyebrow">The guides</p>
      <h2>Short on jargon. Long on useful detail.</h2>
      <p>Three complete beginner guides explain how to practice, how to print at home, and how to build a calm sight-reading and metronome habit.</p>
    </div>
    <div class="guide-grid">
${guideCards}
    </div>
  </section>

  <section class="principles">
    <div>
      <h2>Built for a quiet, low-distraction practice space</h2>
      <p>Phones are useful, but they are also full of notifications. This kit keeps the plan on paper so your eyes and hands stay with the instrument. Everything works offline after you open the files.</p>
    </div>
    <ul>
      <li><strong>Plain English:</strong> instructions are written for a first-year player, not a conservatory student.</li>
      <li><strong>Original material:</strong> every drill, tracker, and layout was written for this kit.</li>
      <li><strong>Printer-aware:</strong> generous margins, readable type, and no full-page ink backgrounds.</li>
      <li><strong>Local-first:</strong> no analytics, no sign-up, no data collection.</li>
    </ul>
  </section>
</main>
${siteFooter("")}`;

  return shell({
    title: "Free Music Practice Printables Kit · Asdale Dynamics, LLC",
    description:
      "Free print-ready practice logs, scale and chord trackers, sight-reading drills, metronome routines, and recital checklists for beginner musicians.",
    prefix: "",
    bodyClass: "hub-page",
    content,
  });
}

export function build() {
  const printables = readCollection("printables");
  const guides = readCollection("guides");

  if (printables.length < 6) {
    throw new Error("Expected at least six printables.");
  }
  if (guides.length < 3) {
    throw new Error("Expected at least three guides.");
  }

  rmSync(distDir, { recursive: true, force: true });
  mkdirSync(join(distDir, "printables"), { recursive: true });
  mkdirSync(join(distDir, "guides"), { recursive: true });
  cpSync(assetsDir, join(distDir, "assets"), { recursive: true });
  cpSync(join(rootDir, "LICENSE"), join(distDir, "LICENSE"));

  const generated = [];

  for (const doc of printables) {
    const rendered = renderMarkdown(doc.body);
    const html = printablePage(doc, rewriteMarkdownLinks(rendered.html), printables);
    const file = join("printables", `${doc.slug}.html`);
    writeFileSync(join(distDir, file), html);
    generated.push(file);
  }

  for (const doc of guides) {
    const rendered = renderMarkdown(doc.body);
    const html = guidePage(doc, rendered.html, rendered.headings, printables);
    const file = join("guides", `${doc.slug}.html`);
    writeFileSync(join(distDir, file), html);
    generated.push(file);
  }

  writeFileSync(join(distDir, "index.html"), hubPage(printables, guides));
  generated.push("index.html");

  const manifest = {
    printables: printables.map((doc) => ({
      slug: doc.slug,
      title: doc.frontmatter.title,
      words: doc.words,
      file: `printables/${doc.slug}.html`,
    })),
    guides: guides.map((doc) => ({
      slug: doc.slug,
      title: doc.frontmatter.title,
      words: doc.words,
      file: `guides/${doc.slug}.html`,
    })),
    guideWordTotal: guides.reduce((total, doc) => total + doc.words, 0),
    generated,
  };
  writeFileSync(join(distDir, "build-manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);

  return manifest;
}

const isMain = process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url;
if (isMain) {
  const manifest = build();
  console.log(
    `Built ${manifest.printables.length} printables and ${manifest.guides.length} guides (${manifest.guideWordTotal.toLocaleString("en-US")} guide words) in dist/.`,
  );
}
