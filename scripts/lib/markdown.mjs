const FRONTMATTER_KEYS = new Set(["title", "summary", "kicker", "order", "audience", "pages", "guide"]);

export function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function parseDocument(source) {
  const normalized = String(source).replace(/\r\n?/g, "\n");
  const document = { frontmatter: {}, body: normalized };

  if (!normalized.startsWith("---\n")) {
    return document;
  }

  const end = normalized.indexOf("\n---", 4);
  if (end === -1) {
    return document;
  }

  const header = normalized.slice(4, end).split("\n");
  for (const line of header) {
    const colon = line.indexOf(":");
    if (colon === -1) {
      continue;
    }
    const key = line.slice(0, colon).trim();
    let value = line.slice(colon + 1).trim();
    if (!FRONTMATTER_KEYS.has(key)) {
      continue;
    }
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key === "order") {
      const parsed = Number.parseInt(value, 10);
      document.frontmatter[key] = Number.isFinite(parsed) ? parsed : 0;
    } else {
      document.frontmatter[key] = value;
    }
  }

  document.body = normalized.slice(end + 4).replace(/^\n+/, "");
  return document;
}

export function slugify(value) {
  return String(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "section";
}

function inlineFormat(value) {
  const escaped = escapeHtml(value);
  const pieces = escaped.split(/`([^`]+)`/);

  return pieces
    .map((piece, index) => {
      if (index % 2 === 1) {
        return `<code>${piece}</code>`;
      }

      let text = piece;
      text = text.replace(
        /\[([^\]]+)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g,
        (match, label, href, title) =>
          `<a href="${href}"${title ? ` title="${title}"` : ""}>${label}</a>`,
      );
      text = text.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
      text = text.replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, "$1<em>$2</em>");
      return text;
    })
    .join("");
}

function splitTableRow(row) {
  return row
    .trim()
    .replace(/^\|/, "")
    .replace(/\|$/, "")
    .split("|")
    .map((cell) => cell.trim());
}

function isTableSeparator(row) {
  const cells = splitTableRow(row);
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

function isTableStart(lines, index) {
  if (index + 1 >= lines.length) {
    return false;
  }
  return lines[index].includes("|") && isTableSeparator(lines[index + 1]);
}

function isListStart(line) {
  return /^\s*(?:[-*+]|\d+\.)\s+/.test(line);
}

function isHeading(line) {
  return /^#{1,4}\s+/.test(line);
}

function isFence(line) {
  return /^```/.test(line.trim());
}

function isRule(line) {
  return /^ {0,3}([-*_])(?:\s*\1){2,}\s*$/.test(line);
}

function isQuote(line) {
  return /^>\s?/.test(line);
}

function isRawHtml(line) {
  return /^\s*</.test(line);
}

function startsBlock(lines, index) {
  const line = lines[index];
  return (
    line.trim() === "" ||
    isHeading(line) ||
    isFence(line) ||
    isRule(line) ||
    isQuote(line) ||
    isRawHtml(line) ||
    isListStart(line) ||
    isTableStart(lines, index)
  );
}

function renderList(lines, startIndex, ordered) {
  const items = [];
  let index = startIndex;

  while (index < lines.length) {
    const match = lines[index].match(/^\s*(?:[-*+]|\d+\.)\s+(.*)$/);
    if (!match) {
      break;
    }

    let content = match[1].trim();
    index += 1;

    while (
      index < lines.length &&
      lines[index].trim() !== "" &&
      /^\s{2,}\S/.test(lines[index]) &&
      !isListStart(lines[index])
    ) {
      content += ` ${lines[index].trim()}`;
      index += 1;
    }

    const task = content.match(/^\[([ xX])\]\s+(.*)$/);
    if (task) {
      const checked = task[1].toLowerCase() === "x";
      items.push(
        `<li class="task${checked ? " task-done" : ""}"><span class="task-box" aria-hidden="true">${checked ? "✓" : ""}</span><span>${inlineFormat(task[2])}</span></li>`,
      );
    } else {
      items.push(`<li>${inlineFormat(content)}</li>`);
    }
  }

  const tag = ordered ? "ol" : "ul";
  return {
    html: `<${tag}>\n${items.join("\n")}\n</${tag}>`,
    nextIndex: index,
  };
}

function renderTable(lines, startIndex) {
  const header = splitTableRow(lines[startIndex]);
  const align = splitTableRow(lines[startIndex + 1]).map((cell) => {
    const left = cell.startsWith(":");
    const right = cell.endsWith(":");
    if (left && right) {
      return "center";
    }
    if (right) {
      return "right";
    }
    return "left";
  });

  let index = startIndex + 2;
  const rows = [];

  while (index < lines.length && lines[index].trim() !== "" && lines[index].includes("|")) {
    rows.push(splitTableRow(lines[index]));
    index += 1;
  }

  const headerCells = header
    .map((cell, cellIndex) => `<th scope="col" class="align-${align[cellIndex] || "left"}">${inlineFormat(cell)}</th>`)
    .join("");
  const bodyRows = rows
    .map((row) => {
      const cells = header.map((_, cellIndex) => row[cellIndex] || "");
      return `<tr>${cells
        .map((cell, cellIndex) => `<td class="align-${align[cellIndex] || "left"}">${inlineFormat(cell)}</td>`)
        .join("")}</tr>`;
    })
    .join("\n");

  return {
    html: `<div class="table-wrap">\n<table>\n<thead>\n<tr>${headerCells}</tr>\n</thead>\n<tbody>\n${bodyRows}\n</tbody>\n</table>\n</div>`,
    nextIndex: index,
  };
}

export function renderMarkdown(source) {
  const lines = String(source).replace(/\r\n?/g, "\n").split("\n");
  const html = [];
  const headings = [];
  const usedIds = new Map();
  let index = 0;

  while (index < lines.length) {
    const line = lines[index];

    if (line.trim() === "") {
      index += 1;
      continue;
    }

    if (isFence(line)) {
      const language = line.trim().slice(3).trim();
      const code = [];
      index += 1;
      while (index < lines.length && !isFence(lines[index])) {
        code.push(lines[index]);
        index += 1;
      }
      index += 1;
      html.push(
        `<pre><code${language ? ` class="language-${escapeHtml(language)}"` : ""}>${escapeHtml(code.join("\n"))}</code></pre>`,
      );
      continue;
    }

    if (isHeading(line)) {
      const match = line.match(/^(#{1,4})\s+(.*)$/);
      const level = match[1].length;
      const text = match[2].trim();
      const plain = text.replace(/[*`]/g, "");
      const base = slugify(plain);
      const count = (usedIds.get(base) || 0) + 1;
      usedIds.set(base, count);
      const id = count === 1 ? base : `${base}-${count}`;
      headings.push({ level, text: plain, id });
      html.push(`<h${level} id="${id}">${inlineFormat(text)}</h${level}>`);
      index += 1;
      continue;
    }

    if (isRule(line)) {
      html.push("<hr>");
      index += 1;
      continue;
    }

    if (isQuote(line)) {
      const quote = [];
      while (index < lines.length && isQuote(lines[index])) {
        quote.push(lines[index].replace(/^>\s?/, ""));
        index += 1;
      }
      html.push(`<blockquote><p>${inlineFormat(quote.join(" "))}</p></blockquote>`);
      continue;
    }

    if (isRawHtml(line)) {
      const raw = [];
      while (index < lines.length && lines[index].trim() !== "") {
        raw.push(lines[index]);
        index += 1;
      }
      html.push(raw.join("\n"));
      continue;
    }

    if (isTableStart(lines, index)) {
      const table = renderTable(lines, index);
      html.push(table.html);
      index = table.nextIndex;
      continue;
    }

    if (isListStart(line)) {
      const ordered = /^\s*\d+\./.test(line);
      const list = renderList(lines, index, ordered);
      html.push(list.html);
      index = list.nextIndex;
      continue;
    }

    const paragraph = [];
    while (index < lines.length && !startsBlock(lines, index)) {
      paragraph.push(lines[index].trim());
      index += 1;
    }
    if (paragraph.length > 0) {
      html.push(`<p>${inlineFormat(paragraph.join(" "))}</p>`);
    }
  }

  return { html: html.join("\n"), headings };
}

export function countWords(source) {
  const text = String(source)
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#>*_`|]/g, " ")
    .replace(/[^\p{L}\p{N}\s'’]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  return text ? text.split(" ").length : 0;
}
