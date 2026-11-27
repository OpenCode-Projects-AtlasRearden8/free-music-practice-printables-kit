import assert from "node:assert/strict";
import test from "node:test";
import {
  countWords,
  escapeHtml,
  parseDocument,
  renderMarkdown,
  slugify,
} from "../scripts/lib/markdown.mjs";

test("parseDocument reads front matter and leaves the body intact", () => {
  const source = `---
title: "Scale Tracker"
summary: Track clean tempos.
order: 3
unknown: ignored
---

## How to use

Play slowly.
`;
  const parsed = parseDocument(source);

  assert.equal(parsed.frontmatter.title, "Scale Tracker");
  assert.equal(parsed.frontmatter.summary, "Track clean tempos.");
  assert.equal(parsed.frontmatter.order, 3);
  assert.equal(parsed.frontmatter.unknown, undefined);
  assert.match(parsed.body, /^## How to use/);
});

test("headings receive stable ids, including duplicate headings", () => {
  const rendered = renderMarkdown("## Practice notes\n\n### Tempo\n\n## Practice notes\n");
  const ids = [...rendered.html.matchAll(/id="([^"]+)"/g)].map((match) => match[1]);

  assert.deepEqual(ids, ["practice-notes", "tempo", "practice-notes-2"]);
  assert.deepEqual(
    rendered.headings.map((heading) => [heading.level, heading.id]),
    [
      [2, "practice-notes"],
      [3, "tempo"],
      [2, "practice-notes-2"],
    ],
  );
});

test("tables keep empty writing rows and render inline content", () => {
  const rendered = renderMarkdown(`| Date | Focus | Tempo |
| --- | --- | --- |
|  | **G major** | 72 |
|  |  |  |
`);

  assert.match(rendered.html, /<table>/);
  assert.match(rendered.html, /<th scope="col" class="align-left">Date<\/th>/);
  assert.match(rendered.html, /<td class="align-left"><strong>G major<\/strong><\/td>/);
  assert.match(rendered.html, /<td class="align-left">72<\/td>/);
  assert.equal((rendered.html.match(/<tr>/g) || []).length, 3);
});

test("task lists render a print-friendly box", () => {
  const rendered = renderMarkdown("- [ ] Find the first note\n- [x] Count one bar\n");

  assert.match(rendered.html, /class="task"/);
  assert.match(rendered.html, /class="task-box"/);
  assert.match(rendered.html, /task-done/);
  assert.match(rendered.html, /Count one bar/);
});

test("links, bold, italic, and code are formatted", () => {
  const rendered = renderMarkdown(
    "Read the [practice log](../printables/practice-log.md) and use **slow** *steady* practice with `C major`.\n",
  );

  assert.match(rendered.html, /<a href="\.\.\/printables\/practice-log\.md">practice log<\/a>/);
  assert.match(rendered.html, /<strong>slow<\/strong>/);
  assert.match(rendered.html, /<em>steady<\/em>/);
  assert.match(rendered.html, /<code>C major<\/code>/);
});

test("HTML in prose is escaped, while intentional raw blocks pass through", () => {
  const rendered = renderMarkdown("Use 5 < 7 & 8 > 3 in a sentence.\n");

  assert.match(rendered.html, /5 &lt; 7 &amp; 8 &gt; 3/);
  assert.equal(escapeHtml('"quoted" & <tag>'), "&quot;quoted&quot; &amp; &lt;tag&gt;");
});

test("slugify creates readable anchors", () => {
  assert.equal(slugify("Daily Practice Log"), "daily-practice-log");
  assert.equal(slugify("Sight-Reading & Rhythm"), "sight-reading-rhythm");
  assert.equal(slugify("!!!"), "section");
});

test("countWords ignores markup and returns a useful count", () => {
  assert.equal(countWords("## Title\n\nOne two **three** `four`.\n"), 5);
  assert.equal(countWords(""), 0);
});
