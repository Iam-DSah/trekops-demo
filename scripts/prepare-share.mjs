// Turns the static export in /out into /share: a folder that works when hosted under any path
// (for example a claude.ai artifact or a sub-folder on a static host).
// Next.js writes absolute asset paths like /_next/...; this moves the assets to ./assets/
// (some hosts reserve names that start with "_") and rewrites the paths to match.
//
// Usage: npm run share   (runs `next build` first)
import { cpSync, existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUT = "out";
const SHARE = "share";
const ASSETS = "assets";
if (!existsSync(join(OUT, "index.html"))) throw new Error("Run `next build` first: out/index.html is missing.");

rmSync(SHARE, { recursive: true, force: true });
cpSync(join(OUT, "index.html"), join(SHARE, "index.html"));
// Only the chunks (and media, if any) are loaded by the page; build manifests aren't needed.
for (const dir of ["chunks", "media"]) {
  const from = join(OUT, "_next", "static", dir);
  if (existsSync(from)) cpSync(from, join(SHARE, ASSETS, "static", dir), { recursive: true });
}

const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

for (const file of walk(SHARE)) {
  let s = readFileSync(file, "utf8");
  const before = s;
  if (file.endsWith(".html")) {
    s = s.replace(/(?<![.\w])\/_next\//g, `./${ASSETS}/`);
    // Keep the search description right after <title>.
    const meta = s.match(/<meta name="claude:search" content="[^"]*"\s*\/?>/);
    if (meta) {
      s = s.replace(meta[0], "");
      s = s.replace("</title>", `</title>${meta[0]}`);
    }
  } else if (file.endsWith(".js")) {
    // Turbopack's chunk base path.
    s = s.replaceAll('"/_next/"', `"./${ASSETS}/"`);
  } else if (file.endsWith(".css")) {
    // CSS lives in assets/static/chunks/, so static media is one level up.
    s = s.replace(/url\((["']?)\/_next\/static\//g, "url($1../");
  }
  if (s !== before) writeFileSync(file, s);
}

const left = walk(SHARE).filter((f) => readFileSync(f, "utf8").includes("/_next/"));
if (left.length) console.warn("Still mentions /_next/:", left);
console.log(`share/ ready: ${walk(SHARE).length} files`);
