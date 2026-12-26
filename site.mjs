import {
  mkdirSync,
  copyFileSync,
  writeFileSync,
  cpSync,
  readFileSync,
} from "node:fs";
export function start() {
  mkdirSync("dist", { recursive: true });
  cpSync("public", "dist", { recursive: true });
  const names = ["@fontsource-variable/manrope", "@fontsource/ibm-plex-mono"];
  for (const [i, n] of names.entries()) {
    copyFileSync(
      "node_modules/" +
        n +
        "/files/" +
        [
          "manrope-latin-wght-normal.woff2",
          "ibm-plex-mono-latin-500-normal.woff2",
        ][i],
      "dist/" + ["sans", "mono"][i] + ".woff2",
    );
    copyFileSync(
      "node_modules/" + n + "/LICENSE",
      "dist/" + ["manrope", "plex"][i] + "-license.txt",
    );
  }
}
export function page(path, html) {
  mkdirSync("dist/" + path, { recursive: true });
  writeFileSync("dist/" + path + "index.html", html);
}
export function finish(origin, urls) {
  writeFileSync(
    "dist/sitemap.xml",
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      urls
        .map((x) => "<url><loc>" + origin + "/" + x + "</loc></url>")
        .join("") +
      "</urlset>",
  );
  writeFileSync(
    "dist/robots.txt",
    "User-agent: *\nAllow: /\nSitemap: " + origin + "/sitemap.xml\n",
  );
  writeFileSync(
    "dist/404.html",
    '<!doctype html><meta charset="utf-8"><title>404 · SpliterLight</title><h1>404</h1><a href="/">Back to SpliterLight ↗</a>',
  );
}
export function head(title, desc, origin, path, zh) {
  return `<!doctype html><html lang="${zh ? "zh-CN" : "en"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="${desc}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:type" content="website"><meta property="og:url" content="${origin}/${zh ? "zh/" : ""}${path}"><link rel="icon" href="/logo.svg"><link rel="stylesheet" href="/style.css"><link rel="canonical" href="${origin}/${zh ? "zh/" : ""}${path}"><link rel="alternate" hreflang="en" href="${origin}/${path}"><link rel="alternate" hreflang="zh-CN" href="${origin}/zh/${path}"><script defer src="/theme.js"></script></head>`;
}
