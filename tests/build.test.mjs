import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, extname, join, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { build } from "../scripts/build.mjs";
import { parseDocument } from "../scripts/lib/markdown.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = join(root, "dist");
const manifest = build();

function read(...parts) {
  return readFileSync(join(root, ...parts), "utf8");
}

function walk(directory) {
  const ignored = new Set([".git", "node_modules", ".preview"]);
  const files = [];
  for (const entry of readdirSync(directory)) {
    if (ignored.has(entry)) {
      continue;
    }
    const full = join(directory, entry);
    if (statSync(full).isDirectory()) {
      files.push(...walk(full));
    } else {
      files.push(full);
    }
  }
  return files;
}

function localReferenceProblem(sourceFile, reference) {
  if (/^(?:https?:|mailto:|tel:|data:|javascript:)/i.test(reference)) {
    return null;
  }

  const [pathPart, hash = ""] = reference.split("#");
  let target = pathPart ? resolve(dirname(sourceFile), pathPart) : sourceFile;

  if (!existsSync(target)) {
    return `missing ${reference} from ${sourceFile}`;
  }
  if (statSync(target).isDirectory()) {
    target = join(target, "index.html");
    if (!existsSync(target)) {
      return `missing directory index for ${reference} from ${sourceFile}`;
    }
  }

  if (hash && extname(target) === ".html") {
    const html = readFileSync(target, "utf8");
    if (!new RegExp(`\\bid="${hash.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}"`).test(html)) {
      return `missing anchor #${hash} in ${target} referenced by ${sourceFile}`;
    }
  }

  return null;
}

test("idea.md has the required decision lines and a build verdict", () => {
  const idea = read("idea.md");
  const labels = ["Problem", "Who", "Today", "Alternatives", "Why this wins"];

  for (const label of labels) {
    const match = idea.match(new RegExp(`^${label}: (.+)$`, "m"));
    assert.ok(match, `idea.md is missing the ${label} line`);
    assert.ok(match[1].trim().length > 40, `${label} needs concrete detail`);
  }

  assert.match(idea, /^VERDICT: BUILD$/m);
});

test("LICENSE is MIT and uses the exact required copyright line", () => {
  const license = read("LICENSE");

  assert.match(license, /^MIT License$/m);
  assert.ok(license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"));
  assert.match(license, /Permission is hereby granted, free of charge/);
});

test("README explains the kit, shows copy-paste usage, and credits the company", () => {
  const readme = read("README.md");
  const usage = readme.match(/## Usage\n([\s\S]*?)(?=\n## |\n$)/);

  assert.ok(usage, "README needs a Usage section");
  assert.match(usage[1], /npm test/);
  assert.match(usage[1], /npm run build/);
  assert.match(usage[1], /npm run serve/);
  assert.match(usage[1], /http:\/\/localhost:4173/);
  assert.match(readme, /Asdale Dynamics, LLC/);
  assert.match(readme, /Copyright \(c\) 2026 Asdale Dynamics, LLC/);
  assert.match(readme, /MIT License/);
  assert.ok(readme.length > 3000, "README should explain the project in useful detail");
});

test("the build contains eight printables and three substantial guides", () => {
  assert.equal(manifest.printables.length, 8);
  assert.equal(manifest.guides.length, 3);
  assert.ok(manifest.guideWordTotal >= 9000);
  for (const guide of manifest.guides) {
    assert.ok(guide.words >= 3000, `${guide.title} has only ${guide.words} words`);
  }

  const required = [
    "practice-log",
    "scale-tracker",
    "chord-tracker",
    "sight-reading-drills",
    "metronome-routines",
    "recital-checklist",
  ];
  for (const slug of required) {
    assert.ok(
      manifest.printables.some((printable) => printable.slug === slug),
      `missing required printable: ${slug}`,
    );
  }
});

test("printable page counts match the planned page totals", () => {
  const expected = {
    "practice-log": 1,
    "weekly-practice-planner": 2,
    "scale-tracker": 2,
    "chord-tracker": 2,
    "sight-reading-drills": 2,
    "metronome-routines": 2,
    "recital-checklist": 2,
    "technique-warm-up-log": 2,
  };

  for (const [slug, pages] of Object.entries(expected)) {
    const file = join(root, "content", "printables", `${slug}.md`);
    const parsed = parseDocument(readFileSync(file, "utf8"));
    assert.equal(parsed.frontmatter.pages, `${pages} page${pages === 1 ? "" : "s"}`);
  }
});

test("every source document has a usable title and summary", () => {
  for (const file of [
    ...walk(join(root, "content", "guides")).filter((path) => path.endsWith(".md")),
    ...walk(join(root, "content", "printables")).filter((path) => path.endsWith(".md")),
  ]) {
    const parsed = parseDocument(readFileSync(file, "utf8"));
    assert.ok(parsed.frontmatter.title, `${file} needs a title`);
    assert.ok(parsed.frontmatter.summary, `${file} needs a summary`);
    assert.ok(parsed.body.trim().length > 400, `${file} needs real content`);
  }
});

test("all local links in generated HTML resolve, including anchors", () => {
  const htmlFiles = walk(dist).filter((file) => file.endsWith(".html"));
  assert.ok(htmlFiles.length >= 12, "expected the hub plus content pages");

  const problems = [];
  for (const file of htmlFiles) {
    const html = readFileSync(file, "utf8");
    for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const problem = localReferenceProblem(file, match[1]);
      if (problem) {
        problems.push(problem);
      }
    }
  }

  assert.deepEqual(problems, []);
});

test("all local links in Markdown guides and printables resolve", () => {
  const markdownFiles = [
    ...walk(join(root, "content")).filter((file) => file.endsWith(".md")),
    join(root, "README.md"),
  ];
  const problems = [];

  for (const file of markdownFiles) {
    const source = readFileSync(file, "utf8");
    for (const match of source.matchAll(/\[[^\]]+\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      const problem = localReferenceProblem(file, match[1]);
      if (problem) {
        problems.push(problem);
      }
    }
  }

  assert.deepEqual(problems, []);
});

test("the generated HTML pages link the print stylesheet and carry print controls", () => {
  const printCss = read("assets", "print.css");
  assert.match(printCss, /@page\s*\{/);
  assert.match(printCss, /size:\s*Letter/);
  assert.match(printCss, /@media print/);
  assert.match(printCss, /page-break-inside/);
  assert.match(printCss, /break-inside/);
  assert.match(printCss, /break-before:\s*page/);
  assert.match(printCss, /\.no-print/);

  for (const printable of manifest.printables) {
    const html = readFileSync(join(dist, printable.file), "utf8");
    assert.match(html, /assets\/print\.css" media="print"/);
    assert.match(html, /Print this page/);
    assert.match(html, /window\.print\(\)/);
    assert.match(html, /sheet-footer/);
    assert.match(html, /Asdale Dynamics, LLC/);
    assert.match(html, /How to use/);
  }

  for (const guide of manifest.guides) {
    const html = readFileSync(join(dist, guide.file), "utf8");
    assert.match(html, /class="prose"/);
    assert.match(html, /class="toc"/);
    assert.match(html, /class="guide-summary"/);
    assert.match(html, /assets\/print\.css" media="print"/);
  }
});

test("the hub links every printable and guide and includes the main sections", () => {
  const hub = read("dist", "index.html");

  for (const printable of manifest.printables) {
    assert.ok(hub.includes(`printables/${printable.slug}.html`), `hub misses ${printable.slug}`);
  }
  for (const guide of manifest.guides) {
    assert.ok(hub.includes(`guides/${guide.slug}.html`), `hub misses ${guide.slug}`);
  }
  assert.match(hub, /id="printables"/);
  assert.match(hub, /id="guides"/);
  assert.match(hub, /Asdale Dynamics, LLC/);
});

test("the generated pages do not depend on remote scripts, styles, or images", () => {
  for (const file of walk(dist).filter((path) => path.endsWith(".html"))) {
    const html = readFileSync(file, "utf8");
    for (const match of html.matchAll(/(?:src|href)="(https?:[^"]+\.(?:js|css|png|jpe?g|gif|svg|webp)[^"]*)"/gi)) {
      assert.fail(`remote asset ${match[1]} in ${file}`);
    }
  }
});

test("the project contains no stub markers in user-facing content", () => {
  const markers = ["TO" + "DO", "TB" + "D", "lorem" + " ipsum", "coming" + " soon", "place" + "holder"];
  const files = [
    ...walk(join(root, "content")),
    ...walk(dist),
    join(root, "README.md"),
    join(root, "STATUS.md"),
  ].filter((file) => /\.(?:md|html|css|json)$/.test(file));

  for (const file of files) {
    const text = readFileSync(file, "utf8").toLowerCase();
    for (const marker of markers) {
      assert.ok(!text.includes(marker.toLowerCase()), `${file} contains a stub marker`);
    }
  }
});

test("printables are original and the project does not ship music files", () => {
  const combined = walk(join(root, "content")).map((file) => readFileSync(file, "utf8")).join("\n");
  assert.match(combined, /original/i);
  assert.match(combined, /No copyrighted music|not excerpts from songs|does not include copyrighted/i);

  const musicFiles = walk(root).filter((file) => /\.(?:mid|midi|mp3|wav|m4a|musicxml|mxl|pdf)$/i.test(file));
  assert.deepEqual(musicFiles, []);
});

test("STATUS.md records what was built, verification, and known gaps", () => {
  const status = read("STATUS.md");
  assert.match(status, /## What was built/i);
  assert.match(status, /## How to run/i);
  assert.match(status, /## Verification/i);
  assert.match(status, /## Known gaps/i);
});

test("no GitHub Actions workflows are included", () => {
  assert.equal(existsSync(join(root, ".github", "workflows")), false);
});

test("no private keys or obvious API tokens are stored in the project", () => {
  const files = walk(root).filter((file) => {
    if (file.includes(`${join(root, ".git")}`)) {
      return false;
    }
    return /\.(?:md|html|css|js|mjs|json|txt|yml|yaml)$/.test(file);
  });
  const combined = files.map((file) => readFileSync(file, "utf8")).join("\n");

  assert.doesNotMatch(combined, /-----BEGIN [A-Z ]*PRIVATE KEY-----/);
  assert.doesNotMatch(combined, /\bsk-[A-Za-z0-9]{20,}/);
  assert.doesNotMatch(combined, /\bAKIA[0-9A-Z]{16}\b/);
});
