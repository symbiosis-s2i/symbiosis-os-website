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
| `index.html` | The page. 22 sections, Bulgarian in the markup so it reads and indexes without JavaScript |
| `styles.css` | Webfaces, reset, keyframes, hover and focus states, breakpoints, and the arrival effects |
| `app.js` | Language, menu, reveal, scroll chrome, the dial, bars and slate, the button that stops the motion |
| `i18n.js` | Bulgarian and English: every `data-i` (text) and `data-ia` (attribute) of the markup |
| `404.html` | What the server shows for an address that does not exist |
| `robots.txt`, `sitemap.xml` | For search engines: both languages |
| `_headers` | Security and cache headers. Netlify reads it; another server needs the same lines in its own settings |
| `assets/fonts/` | Subset woff2: Inter and JetBrains Mono (variable, Latin and Cyrillic), the serif, a symbol face |
| `assets/img/` | 3 portraits, 2 marks, the icons, and `share.jpg` (1200 x 630, shown when a link is shared) |

## Language

Bulgarian is the markup default; `app.js` swaps to English. In order: `?lang=` in the address, the language the visitor
chose last time, then the browser's own language. The switch in the header writes `?lang=` into the address, so a copied
link opens in the same language.

Search engines read pages with an English browser. The script at the top of `index.html` gives them the plain address in
Bulgarian and `?lang=en` in English, each with its own canonical address, so both languages can be found.

## Things worth knowing before editing

- **Text lives in two places.** Bulgarian is in `index.html` and in `i18n.js`; English only in `i18n.js`. The title and the
  description are also in `META` in `app.js`, and the questions also in the structured data at the top of `index.html`.
  `scripts/check.mjs` compares them.
- **A dash never starts a line.** The space before " – " is a non-breaking one (U+00A0), and in headings also the one in
  "Symbiosis OS".
- **The serif.** The last line of the hero, the big statement ("Повече бизнес. Повече живот.") and the step number of the
  Synema slate are set in Playfair Display italic. The two `serif-*.woff2` files hold only the letters those texts need. A
  new text there needs its letters added to the files and to the `unicode-range` in `styles.css`; otherwise the word shows
  in two different fonts.
- **Numbers from research carry their source.** Each figure in "Какво показват изследванията" and "Защо това е важно" links
  to where it comes from. A figure without a source that can be opened does not go on the page.
- **Samples say that they are samples.** The dashboard and the chat are drawn, not real: their bars read "Примерни данни"
  and "Примерен разговор".
- **Inline styles beat class selectors.** The page was drawn in a tool without stylesheets and keeps its inline styles.
  Every hover rule in `styles.css` carries `!important` for that reason. If you add a hover state, follow the same pattern
  or it will silently do nothing.
- **`data-mob` and `data-wide`** say what a phone or a narrow window leaves out. They are media queries in `styles.css`; do
  not add a resize listener for them. The header is one line at every width, in both languages.
- **Effects are hooked by class, and armed by the script that releases them.** Anything that starts hidden or dimmed
  (`.sym-arm`, `.sym-step`, `.sym-chip`, `.sym-x`) gets its class from `app.js`, next to the observer that switches it on.
  Without JavaScript, or with reduced motion, nothing is armed and the page is complete. Do not hide something in
  `styles.css` alone.
- **Whatever moves by itself can be stopped.** A new loop goes through `initLoopGate` in `app.js` (it pauses outside the
  screen) and into the `.sym-still` rule in `styles.css` (the button under the portraits stops it).
- **Keep selectors cheap.** A rule whose last part is a bare tag, `*`, or a `:has()` is tried on every element each time
  anything restyles, and the reveal restyles cards on every frame. Give the element a class or a `data-` attribute and
  address that. Create pointer effects inside `@media (hover: hover)` rather than hiding them outside it.
- **The symbol face matters.** `✓ ✕ ◆ ◉ ✦ →` and the other geometric marks exist in neither Inter nor JetBrains Mono.
  Without `SymIcons` in the font stack, iOS and Android show several of them as colour emoji.
