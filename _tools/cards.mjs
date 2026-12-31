// Draws the picture shown when a post is shared: static/img/cards/<slug>.png, 1200x630.
// Run after adding a post or changing a title (needs Playwright with Chromium):
//   node _tools/cards.mjs <folder with node_modules/playwright>
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const { chromium } = createRequire(path.resolve(process.argv[2] ?? root) + "/")("playwright");
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const dataUrl = (file, type) => `data:${type};base64,${fs.readFileSync(path.join(root, file)).toString("base64")}`;
const types = { ".jpg": "image/jpeg", ".png": "image/png", ".webp": "image/webp" };
const picture = (file) => dataUrl(file, types[path.extname(file)]);

// Screenshots full of text look broken when cropped: these cards show only the title.
const titleOnly = ["plutonium.jpg", "openredirs.png", "sagan.png", "sagan-home.webp", "kaputt-doom.webp", "kaputt-low.webp"];

const cards = fs.readdirSync(path.join(root, "_posts")).map((name) => {
  const text = fs.readFileSync(path.join(root, "_posts", name), "utf8");
  const image = text.match(/^image:\s*(\S+)/m)?.[1];
  const candidates = [image && `static/img/${image}`, text.match(/!\[[^\]]*\]\(\/(static\/img\/[^)]+)\)/)?.[1]];
  return {
    slug: name.replace(/^\d+-\d+-\d+-|\.md$/g, ""),
    title: text.match(/^title:\s*"(.*?)"\s*(?:#.*)?$/m)[1],
    image: candidates.find((file) => file && !titleOnly.includes(path.basename(file)) && fs.existsSync(path.join(root, file))),
  };
});
cards.push({ slug: "home", title: "Martín Obiols", image: "static/img/avatar.jpg" });

const font = dataUrl("static/fonts/source-serif-4-latin-wght-normal.woff2", "font/woff2");
const html = ({ slug, title, image }) => `<!DOCTYPE html><meta charset="utf-8"><style>
  @font-face { font-family: S; src: url(${font}); font-weight: 200 900; }
  body { margin: 0; width: 1200px; height: 630px; display: flex; background: #fff; color: #1a1a1a; font-family: S; }
  main { flex: 1; min-width: 0; display: flex; flex-direction: column; justify-content: space-between; padding: 72px; box-sizing: border-box; }
  h1 { margin: 0; font-size: ${title.length > 60 ? 54 : 66}px; line-height: 1.15; font-weight: 600; text-wrap: balance; }
  p { margin: 0; font-size: 30px; color: #5c5c5c; }
  img { width: 460px; height: 630px; object-fit: cover; }
</style><main><h1>${escape(title)}</h1><p>${slug === "home" ? "makensi.es" : "Martín Obiols, makensi.es"}</p></main>
${image ? `<img src="${picture(image)}">` : ""}`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
fs.mkdirSync(path.join(root, "static/img/cards"), { recursive: true });
for (const card of cards) {
  await page.setContent(html(card), { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(root, `static/img/cards/${card.slug}.png`) });
}
await browser.close();
console.log(`${cards.length} cards`);
