# SpliterLight website

[English](https://splinterlight.win/) · [简体中文](https://splinterlight.win/zh/)

Static, bilingual Node.js site. Use Node 22, run `npm ci`, `npm test`, `npm run build` and `python3 -m http.server 8080 --directory dist --bind 127.0.0.1`. Pages serves dist. Each route has a localized canonical link and language alternatives. The theme setting stays in local storage.

Edit copy in build.mjs and optical geometry in art.mjs. Test both locales and the light and dark palettes. The brand mark in public/logo.svg uses a split diagonal with coral, mint and violet rays. Manrope and IBM Plex Mono are locally served with their licenses.
