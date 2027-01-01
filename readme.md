# Symbiosis landing page

Static site for `symbiosis.sell2inspire.agency`. No build step, no framework, no runtime dependency: the files in this
folder are the site.

```
python3 -m http.server 8901      # then open http://localhost:8901
node scripts/check.mjs           # before every commit
```

The check needs only Node. It finds what breaks this page without an error message: a text missing in one language, a
Bulgarian text changed in one of its two places, structured data that says something else than the page, a link to a
section or a file that is not there, a letter the serif does not have.

## Files

| Path | What it is |
|---|---|
| `index.html` | The Bulgarian page at `/`, in Bulgarian in the markup |
| `en/index.html` | The English page at `/en/`, made by `scripts/build-en.mjs` from `index.html` and `i18n.js` |
| `_redirects` | Netlify: `/?lang=en` goes to `/en/` (301, `lang=en` as its own matcher field) |
| `styles.css` | Fonts, colours, layout, breakpoints and the motion |
| `app.js` | Language, menu, the hero's video line, the line of the story, the industry buttons |
| `i18n.js` | Bulgarian and English: every `data-i` (text) and `data-ia` (attribute) of the markup |
| `404.html` | What the server shows for an address that does not exist |
| `robots.txt`, `sitemap.xml` | For search engines: both languages |
| `_headers` | Security and cache headers. Netlify reads it; another server needs the same lines in its own settings |
| `assets/fonts/` | woff2, Latin and Cyrillic: Manrope, Unbounded and JetBrains Mono (the app's own fonts), and the serif |
| `assets/img/` | 3 portraits, the mark, the icons, and `share-2.jpg` (1200 x 630, shown when a link is shared) |
| `assets/img/app/` | Screens of the app, each in Bulgarian and English and for desktop and phone |

## Language

Two static addresses, one language each, readable with JavaScript off: `/` is Bulgarian (`index.html`) and `/en/` is
English (`en/index.html`). Neither redirects by browser language. The language switcher is real links to `/` and `/en/`,
visible on desktop and phone with or without JavaScript, so it needs no script. Both pages carry matching `hreflang="bg"`
(`/`), `hreflang="en"` (`/en/`) and `hreflang="x-default"` (`/`) links.

`en/index.html` is made from `index.html` and the English texts in `i18n.js` (titles and descriptions from `META` in
`app.js`): `node scripts/build-en.mjs`. `scripts/check.mjs` fails when it differs from that output, or when metadata,
canonical, alternates, JSON-LD or switcher links disagree. Old `/?lang=en` links go to `/en/` by the 301 rule in `_redirects`
(in `_redirects` a query parameter is its own matcher field: `/  lang=en  /en/  301`). Plain `python3 -m http.server` does not
read `_redirects`, so on a local server without Netlify routing open `/en/` directly.

## Things worth knowing before editing

- **Text lives in two places.** Bulgarian is in `index.html` and in `i18n.js`; English only in `i18n.js`. The title and the
  description are also in `META` in `app.js`, and the questions also in the structured data at the top of `index.html`.
  `scripts/check.mjs` compares them. Never edit `en/index.html` by hand: run `node scripts/build-en.mjs`.
- **`data-ia` holds one or more `attribute:key` pairs**, separated by a space. The app's screens differ by language, so their
  `src`, `srcset` and (where it differs) `height` are texts in `i18n.js` too.
- **It looks like the app on purpose.** Colours, fonts and shapes are those of the app's dark theme (`:root` in `styles.css`):
  a flat ground, hairlines, one filled button style, sentence case, weights 400 and 500, nothing below 11px. No glow, no
  gradient text, no emoji, no decorative icons.
- **The hero is one picture.** The progress line of the video ends exactly at the dot "Гледано докрай" in the client's card.
  The first CSS grid row holds the portrait and the top of the record. The progress line and watched dot share
  its bottom edge, including without JavaScript. Check the join at 320px if you adjust the card or its dots.
- **The screens are real, the client is made up.** `assets/img/app/` are photographs of the app's demo with sample data; the
  chat, the signed offer and the task list are drawn in HTML. "Велур ООД" and Стоян Велев do not exist, and the section says
  so. When the app changes its look, take the screens again (1300 px wide for the widest, webp).
- **Everything is there without JavaScript.** All eight industry texts, the links of the header and the finished hero show;
  the fallback styles in `styles.css` also cover a failed script download.
- **Motion happens once.** The hero plays for five seconds and stops; the line of the story follows the scroll. With reduced
  motion both are simply finished. Do not add a loop: a page that moves by itself needs a button that stops it.
- **Links from before the redesign still work.** `MOVED` in `app.js` sends the old section names (`#synema`, `#features`,
  `#compare` ...) to the new ones. `#day` goes to the dashboard. `#ai` opens the answer about AI access.
- **A dash never starts a line.** The space before " – " is a non-breaking one (U+00A0).
- **The serif.** "Един организъм." and "Повече бизнес. Повече живот." are set in Playfair Display italic (`class="serif"`).
  The two `serif-*.woff2` files hold only the letters those texts need. A new text there needs its letters added to the
  files and to the `unicode-range` in `styles.css`; otherwise the word shows in two different fonts.
- **Numbers from research carry their source.** Each figure in the strip under the hero links to where it comes from. A
  figure without a source that can be opened does not go on the page.
- **A changed file in `assets/` gets a new name.** Browsers keep the old one for a day (`_headers`).
- **Phone controls.** Below 740px the names select the portraits, and the industry chooser expands the same list of
  buttons the desktop uses. Without JavaScript each industry has its own heading above the text. Keep the keys in sync.
- **Screen details.** Wrap each real app screen in a full-size link with a translated destination. When a browser can
  open a dialog, it enlarges the exact picture it already picked for that language and width. A regular link remains
  available without JavaScript. Keep the captions about the demo dates: these are separate examples.
- **Font weights.** The local WOFF2s keep their original character maps. The display face only needs 500 and the mono
  face only 400. Manrope covers 400 to 500. To regenerate, use fontTools varLib.instancer on the original Latin and
  Cyrillic files from the redesign, with wght=500, wght=400 and wght=400:400:500 respectively. Preserve the font
  notices, bump filenames, and update the 404 page and preloads as well as the stylesheet.
