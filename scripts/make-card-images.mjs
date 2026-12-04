// Writes public/work/<slug>/card.webp (800px wide) from each case study's thumb or cover,
// so the work cards don't download the full-size 1600px images. Re-run after changing covers.
import sharp from "sharp";
import fs from "node:fs";

for (const file of fs.readdirSync("src/content/work").filter((f) => f.endsWith(".md"))) {
  const md = fs.readFileSync(`src/content/work/${file}`, "utf8");
  const src = (md.match(/^thumb:\s*"([^"]+)"/m) ?? md.match(/^cover:\s*"([^"]+)"/m))?.[1];
  if (!src) continue;
  const out = `public/work/${file.replace(/\.md$/, "")}/card.webp`;
  await sharp(`public${src}`).resize({ width: 800, withoutEnlargement: true }).webp({ quality: 78 }).toFile(out);
  console.log(out, fs.statSync(out).size, "bytes (was", fs.statSync(`public${src}`).size + ")");
}
