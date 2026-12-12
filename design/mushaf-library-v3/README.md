# المصاحف المطبوعة — v3 (3D page turn)

WebGL reader built on three.js r128 (MIT, `three.min.js`).

- Realistic page curl: fold line + cylinder roll, drag from the page edge, flick, or use the arrows.
- Pages are painted on canvas from official KFGQPC text and fonts (Indo-Pak: Quran.com text + font).
- Tap an ayah to highlight it; the bottom sheet can copy it.
- Phone: one page at a time. Wide screen: an open two-page spread.

Build: `index.html` is generated from `index.tpl.html` by splicing `meta.part.js` into `/*META*/` and `cover.part.js` into `/*COVER*/`.
