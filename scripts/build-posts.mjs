// Writes src/generated/posts.json, the published writing the home page lists.
// Hugo decides what is published (drafts and future posts are left out), so
// the home page and the /writing/ build never disagree.
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";

const csv = execFileSync("hugo", ["list", "published", "-s", "writings"], { encoding: "utf8" });

// Hugo quotes a field only when it holds a comma, a quote or a newline.
function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n") { row.push(field); rows.push(row); row = []; field = ""; }
    else if (c !== "\r") field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}

const [header, ...rows] = parseCsv(csv);
const col = Object.fromEntries(header.map((name, i) => [name, i]));
const posts = rows
  .filter((r) => r[col.kind] === "page" && r[col.section] === "posts")
  .map((r) => ({
    title: r[col.title],
    date: r[col.date].slice(0, 10),
    // Root-relative, so the list works in local preview as well as production.
    url: new URL(r[col.permalink]).pathname,
  }))
  .sort((a, b) => b.date.localeCompare(a.date));

mkdirSync("src/generated", { recursive: true });
writeFileSync("src/generated/posts.json", JSON.stringify(posts, null, 2) + "\n");
console.log(`Listed ${posts.length} posts for the home page`);
