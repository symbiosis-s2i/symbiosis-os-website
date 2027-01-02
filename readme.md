# Symbiosis landing page

Static site for `symbiosis.sell2inspire.agency`. Nothing is built on the server, no framework, no package: the files in this
folder are the site.

```
python3 -m http.server 8901      # then open http://localhost:8901
node scripts/build-en.mjs        # after every change of index.html or i18n.js
node scripts/build-pages.mjs     # after every change in scripts/pages/, or of a text in i18n.js that the inner pages share
node scripts/check.mjs           # before every commit
```

The scripts need only Node. The check finds what breaks this page without an error message: a text missing in one language, a
Bulgarian text changed in one of its two places, structured data that says something else than the page, a link to a
section or a file that is not there, a file that no page uses, type below 13px, an English page that was not made again, a
language switcher that marks the wrong language.

## Files

| Path | What it is |
|---|---|
| `index.html` | The Bulgarian page at `/`, with its texts in the markup |
| `en/index.html` | The English page at `/en/`, made by `scripts/build-en.mjs`. Never edited by hand |
| `video/`, `ai-search/`, `features/`, `start/` and the same under `en/` | The four inner pages, made by `scripts/build-pages.mjs`. Never edited by hand |
| `scripts/pages/` | What they are made from: one file for each page with its two languages side by side, and `shell.mjs` with the head, header and footer |
| `pages.css` | What only the inner pages need, on top of `styles.css` |
| `i18n.js` | Bulgarian and English: every `data-i` (text) and `data-ia` (attribute) of the markup, and `META` (title and description). Only the scripts read it, the pages do not load it |
| `styles.css` | Fonts, colours, layout, breakpoints, motion, high contrast, print |
| `app.js` | The menu, the line of the story, the list of industries, old links |
| `404.html` | What the server shows for an address that does not exist |
| `robots.txt`, `sitemap.xml` | For search engines: both languages |
| `_redirects` | Netlify: `/?lang=en` goes to `/en/` (301, `lang=en` as its own matcher field) |
| `_headers` | Security and cache headers. Netlify reads it; another server needs the same lines in its own settings |
| `assets/fonts/` | Unbounded and Manrope (the app's own fonts), Latin and Cyrillic, with their licence |
| `assets/img/` | 3 portraits, the mark and its symbol alone, the icons, and `share-3.jpg` (1200 x 630, shown when a link is shared) |
| `assets/img/app/` | The app's home screen, `home-<width>-<language>.webp`: the same screen photographed at four widths |

## The order of the page

1. The hero: what Symbiosis OS is, and one picture that shows it, a video that goes on as the client's record.
2. `#story`: one deal from the video to the money, in six steps with the same client.
3. `#faces`: the avatars that speak in such videos.
4. `#edit`: the other half of video, AI editing of the clips the visitor films, and the split between filmed and AI
   videos in a campaign. The sample campaign is drawn after the app's planner; the sentence in its chat is the planner's own
   suggestion. Say only what the editor and the planner do today.
5. `#day`: the app's home screen.
6. `#ten` and `#inside`: ten apps become one, and the whole list of what is included, each group marked with the logo's white symbol.
7. `#search`: the AI search audit. It is the last of the product sections on purpose: a visitor has to know what the
   platform is before a question about being found by AI means anything.
8. `#industries`, `#start`, `#faq`, `#contact`: for whom it is, how it starts, questions, the last call.

Each thing is said once, and the menu names the sections in this order. Before adding a section, check that no other one
answers the same question.

## The inner pages

Each goes deeper into one question and the home page stays short: `/video/` (the studio and the editor), `/ai-search/` (the audit
and the campaign pages), `/features/` (the whole list), `/start/` (the six steps and what is needed from the client). Their menu
names the four of them, the symbol leads home, and each ends with a link to the next one. The home page links to them from its footer.

- A text stands once, as `t('Български', 'English')`. The space after a Bulgarian word of one letter becomes a no-break space by itself.
- Words the home page has too (menu, buttons, footer, the days of the steps, answers) are read from `i18n.js` with `home('key')`.
- The list of `/features/` follows the app's own Guide (`src/config/guide.ts` there). When the app gains or loses something, change both.
- The example is the same as on the home page: the audit names Студио Север third in ChatGPT, and the page for the monthly package has
  46 visits and one new client.

## Language

Two static addresses, one language each, readable with JavaScript off: `/` is Bulgarian (`index.html`) and `/en/` is
English (`en/index.html`). Neither redirects by browser language. The language switcher is real links to `/` and `/en/`,
visible on desktop and phone with or without JavaScript. Both pages carry matching `hreflang="bg"` (`/`), `hreflang="en"`
(`/en/`) and `hreflang="x-default"` (`/`) links.

Old `/?lang=en` links go to `/en/` by the 301 rule in `_redirects` (there a query parameter is its own matcher field:
`/  lang=en  /en/  301`). Plain `python3 -m http.server` does not read `_redirects`, so on a local server open `/en/` directly.

## How it is written

- Plain sentences to the visitor. In Bulgarian the visitor is "вие" with a small letter; only the video's text, a letter to one
  person, says "Ви".
- No em dashes, no dots or arrows between fragments, no emoji, no words in capitals, no small label above a heading. The check
  refuses the signs.
- A sentence says what the app does today. No figures from research, no ratings, no "times faster".
- The example is one story: Велур ООД, Стоян Велев and Студио Север do not exist (the page says so), and their dates, sums and
  package are the same in every panel. Changing one means changing the others.
- A short word does not stay alone at the end of a line and a dash never starts one: `&nbsp;` in the markup, U+00A0 in `i18n.js`.

## How it looks

- **Like the app, on purpose.** Colours, fonts and shapes are those of the app's dark theme (`:root` in `styles.css`): a flat
  ground, hairlines, one filled button style, sentence case, weights 400 and 500, nothing below 13px. No glow, no gradient text,
  no decorative icons.
- **Two typefaces.** Unbounded for headings, Manrope for everything else, also for times and sums. No monospace for small labels
  and no serif for effect. Cyrillic shows in its Bulgarian forms because the page is marked `lang="bg"`.
- **No line moves when the fonts arrive.** "Unbounded stand-in" in `styles.css` is the system's font at the width of Unbounded.
- **The hero is one picture.** The progress line of the video ends exactly at the dot of the watched video in the client's
  record: both hang on the bottom edge of the first CSS grid row. Check the join at 320px after a change of the card or its dots.
- **The panels of the story are drawn in HTML** after the app's own screens, so that they stay sharp and readable on a phone.
  The home screen is a photograph of the app's demo. When the app changes its look, take it again in both languages at the four
  widths (344, 480, 720 and 960 px). The `<source media>` lines in `index.html` choose between them, so a phone shows the app
  as it is on a phone.
- **The hero plays once**, for under five seconds. The line of the story and the ten threads follow the scroll: the threads
  grow from the names to the logo and carry lights to it while the page is scrolled. With reduced motion they are all simply
  finished.
- **The ground is the symbol of the logo**, its two parts as bundles of fine lines with the diamond between them (`startGround`
  in `app.js`, a canvas; the corners are those of `symbiosis-glyph.svg`). The parts are far apart at the top and become the
  symbol at the end of the page. A light moves slowly along the lines, so the footer has the switch that stops it; with reduced
  motion it stands still. Keep it faint: it runs behind text. Add no other loop.

## On every screen

- Type and everything that holds type is in `rem`, breakpoints are in `em`: a visitor who enlarges the letters of the browser
  gets the layout that fits them.
- The steps down are 1180, 1023, 900, 700, 560, 359 and 319 px. The one at 319 is for the cover screens of folding phones and
  for a phone with large letters; the one at 263 for letters twice their size. Above 2200 px everything is drawn a little larger.
- **Everything is there without JavaScript**: all eight industry texts, the links of the header, the finished hero. The
  `html:not(.sym-boot)` rules also cover a script that failed to load.
- The last two blocks of `styles.css` are for Windows high contrast and for paper.
- After a change look at 280, 360, 820, 1024, 1440 and 1920 px in both languages, and once with the letters at 200%.

## Worth knowing before you change something

- **Bulgarian lives in two places**, `index.html` and `i18n.js`; the questions also in the structured data at the top of
  `index.html`. `scripts/check.mjs` compares them.
- **`data-ia` holds one or more `attribute:key` pairs**, separated by a space. The pictures of the home screen and the signature
  differ by language, so they are texts in `i18n.js` too.
- **Shared links open at once, links on the page glide.** `app.js` adds `sym-glide` to `<html>` after the page has loaded.
- **Links from before the redesign still work.** `MOVED` in `app.js` sends the old section names (`#synema`, `#features`,
  `#aisearch` ...) to the new ones. `#ai` opens the answer about AI access.
- **A changed file in `assets/` gets a new name.** Browsers keep the old one for a day (`_headers`).
- **Anna's portrait is small.** The file is 800 x 533 and a high-resolution laptop draws it at about 1060 x 816 pixels. A larger
  original (about 1600 px wide) would make it sharper; the other two are large enough.
- **The font files** hold only the weights the page uses: Unbounded 500, Manrope 400 to 500. A new weight needs new files
  (fontTools `varLib.instancer` on the originals), new names, and the same change in `404.html` and in the preloads of `index.html`.
