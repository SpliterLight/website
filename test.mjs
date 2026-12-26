import "./build.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
test("16 localized pages, metadata, links, switcher and contacts", () => {
  const map = readFileSync("dist/sitemap.xml", "utf8");
  const urls = [...map.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
  assert.equal(new Set(urls).size, 16);
  for (const url of urls) {
    const path = new URL(url).pathname,
      html = readFileSync("dist" + path + "index.html", "utf8");
    assert.ok(html.includes('rel="canonical" href="' + url + '"'));
    assert.ok(
      html.includes(
        'lang="' + (path.startsWith("/zh/") ? "zh-CN" : "en") + '"',
      ),
    );
    assert.equal((html.match(/<h1>/g) || []).length, 1);
    assert.ok(html.includes('name="description"'));
    for (const [, link] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g))
      assert.ok(
        existsSync("dist" + link + (link.endsWith("/") ? "index.html" : "")),
        link,
      );
    assert.doesNotMatch(html, /gmail\.com|spliterlight\.win/i);
  }
});
