// Rasterizes the Gymward brand SVGs into the PNGs Expo needs.
// Usage: node render.mjs
import { Resvg } from "@resvg/resvg-js";
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const app = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../../app",
);
const images = path.join(app, "assets/images");
const wordmark = readFileSync(path.join(images, "wordmark.svg"));
// resvg-js treats mask-type:alpha as a luminance mask, dimming the stripes.
// Swap the mask for an equivalent clipPath (same path) at render time.
const iconW = Buffer.from(
  readFileSync(path.join(images, "icon-w.svg"), "utf8")
    .replace(
      /<mask\b[^>]*>/,
      (m) => `<clipPath id="${m.match(/id="([^"]+)"/)[1]}">`,
    )
    .replace("</mask>", "</clipPath>")
    .replace(/<clipPath([^>]*)>([\s\S]*?)<\/clipPath>/, (m) =>
      m.replace(/ fill="[^"]*"/g, ""),
    )
    .replace(/\bmask="url\(/, 'clip-path="url('),
);

const GROUND = "#0E0F0E";

// Render svg scaled to `width`; returns { png, w, h }.
function render(svg, width, background) {
  const r = new Resvg(svg, {
    fitTo: { mode: "width", value: width },
    ...(background ? { background } : {}),
  });
  const img = r.render();
  return { png: img.asPng(), w: img.width, h: img.height };
}

// Place the svg centred on a size x size canvas, W at `pct` of the width.
function onCanvas(svg, size, pct, background) {
  const inner = render(svg, Math.round(size * pct));
  const x = Math.round((size - inner.w) / 2);
  const y = Math.round((size - inner.h) / 2);
  const b64 = inner.png.toString("base64");
  const wrapper = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}"><image x="${x}" y="${y}" width="${inner.w}" height="${inner.h}" xlink:href="data:image/png;base64,${b64}"/></svg>`;
  return render(wrapper, size, background).png;
}

const out = (p, buf) => writeFileSync(path.join(app, p), buf);

out("assets/icon.png", onCanvas(iconW, 1024, 0.62, GROUND));
out("assets/adaptive-icon.png", onCanvas(iconW, 1024, 0.5));
out("assets/splash-icon.png", render(wordmark, 1200).png);
out("assets/favicon.png", onCanvas(iconW, 48, 0.7, GROUND));
out("assets/images/wordmark.png", render(wordmark, 1200).png);
out("assets/images/icon-w.png", render(iconW, 512).png);
console.log("done");
