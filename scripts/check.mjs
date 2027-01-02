// Looks for what breaks this page without an error message: a text missing in one language, a Bulgarian text changed in one of
// its two places, a file or a section that is not there, type too small to read. Needs Node and nothing else:
//   node scripts/check.mjs
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildEn, loadInputs, SITE } from './build-en.mjs';
import { buildPages } from './build-pages.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (name) => readFileSync(join(root, name), 'utf8');
const { html, i18n: { bg, en }, META } = loadInputs();
const app = read('app.js');
const css = read('styles.css');
const notFound = read('404.html');
const withoutComments = (doc) => doc.replace(/<!--[\s\S]*?-->/g, '');
const page = withoutComments(html);

const problems = [];
const say = (text) => problems.push(text);
const plain = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&nbsp;/g, '\u00a0').replace(/&amp;/g, '&');
const spaced = (s) => String(s).replace(/\u00a0/g, ' ');

// 1. both languages have the same texts
for (const key of Object.keys(bg)) if (!(key in en)) say(`${key}: no English text`);
for (const key of Object.keys(en)) if (!(key in bg)) say(`${key}: no Bulgarian text`);
for (const [name, texts] of [['Bulgarian', bg], ['English', en]]) {
  for (const [key, text] of Object.entries(texts)) {
    if (!text.trim()) say(`${key}: the ${name} text is empty`);
    // Plain sentences: no dots or arrows between fragments, no em dash, no emoji.
    if (/[·•→—]|\p{Extended_Pictographic}/u.test(text.replace(/[©®™]/g, ''))) say(`${key}: the ${name} text has a dot, an arrow, an em dash or an emoji (readme.md, "How it is written")`);
  }
}

// 2. every text of the page exists, and the Bulgarian one is the same in index.html and in i18n.js
const used = new Set();
for (const [, , key, text] of page.matchAll(/<([a-z0-9]+)\b[^>]*\sdata-i="([^"]+)"[^>]*>([^<]*)</g)) {
  used.add(key);
  if (!(key in bg)) say(`${key}: used in index.html, not in i18n.js`);
  else if (plain(text) !== bg[key]) say(`${key}: index.html says "${plain(text)}", i18n.js says "${bg[key]}"`);
}
for (const [tag, pairs] of page.matchAll(/<[^>]*\sdata-ia="([^"]+)"[^>]*>/g)) {
  for (const pair of pairs.split(' ')) {
    if (!/^[a-z-]+:[\w.]+$/.test(pair)) { say(`malformed data-ia pair ${pair}`); continue; }
    const [attribute, key] = pair.split(':');
    used.add(key);
    const value = tag.match(new RegExp(`\\s${attribute}="([^"]*)"`));
    if (!(key in bg)) say(`${key}: used in index.html, not in i18n.js`);
    else if (!value || plain(value[1]) !== bg[key]) say(`${key}: the ${attribute} in index.html is not the text in i18n.js`);
  }
}
for (const key of Object.keys(bg)) if (!used.has(key)) say(`${key}: in i18n.js, used nowhere`);

// 3. what the page points at is there
const ids = new Set();
for (const [, id] of page.matchAll(/\sid="([^"]+)"/g)) {
  if (ids.has(id)) say(`#${id}: duplicate id`);
  ids.add(id);
}
for (const [, id] of page.matchAll(/aria-controls="([^"]+)"/g)) if (!ids.has(id)) say(`#${id}: missing target for aria-controls`);
for (const [, id] of page.matchAll(/href="#([^"]+)"/g)) if (!ids.has(id)) say(`#${id}: a link leads to a section that is not there`);
const moved = app.match(/var MOVED = \{([\s\S]*?)\};/)?.[1] ?? '';
for (const [, old, id] of moved.matchAll(/(\w+): '(\w+)'/g)) if (!ids.has(id)) say(`#${old}: an old link leads to #${id}, which is not there`);

// The pictures of the app differ by language: their paths are texts of i18n.js.
const files = new Set(['assets/img/share-3.jpg']);
for (const [, file] of page.matchAll(/(?:src|srcset|href)="([^"#?:]+)"/g)) files.add(file);
for (const [, file] of css.matchAll(/url\('([^']+)'\)/g)) files.add(file);
for (const [, file] of notFound.matchAll(/(?:src="|href="|url\(')\/(assets\/[^'"]+)/g)) files.add(file);
for (const [language, texts] of [['bg', bg], ['en', en]]) {
  for (const [key, value] of Object.entries(texts)) {
    if (!value.startsWith('assets/')) continue;
    files.add(value);
    if (!value.endsWith(`-${language}.webp`)) say(`${key}: a picture of the other language`);
  }
}
for (const file of files) {
  if (['/', '/en/'].includes(file)) continue;
  if (!existsSync(join(root, file))) say(`${file}: the file is not there`);
}
for (const folder of ['assets/fonts', 'assets/img', 'assets/img/app']) {
  for (const entry of readdirSync(join(root, folder), { withFileTypes: true })) {
    if (entry.isFile() && entry.name !== 'OFL.txt' && !files.has(`${folder}/${entry.name}`)) say(`${folder}/${entry.name}: no page uses this file`);
  }
}

// 4. type stays readable: nothing below 13px
for (const [rule, value, unit] of css.matchAll(/font(?:-size)?:[^;}]*?(\d*\.?\d+)(rem|px)/g)) {
  if (Number(value) * (unit === 'rem' ? 16 : 1) < 13) say(`styles.css: "${rule}" is below 13px`);
}

// 5. Two static pages, one per language: / (Bulgarian) and /en/ (English). Each carries its language, metadata and structured
//    data in its HTML without JavaScript, links to the other with real links, and en/index.html is what build-en.mjs makes.
const enHtml = existsSync(join(root, 'en', 'index.html')) ? read('en/index.html') : '';
if (enHtml !== buildEn(html, en, META.en)) say('en/index.html is not what scripts/build-en.mjs makes from index.html (run: node scripts/build-en.mjs)');

for (const [name, doc, code, locale, otherLocale, texts] of [
  ['index.html', html, 'bg', 'bg_BG', 'en_US', bg],
  ['en/index.html', enHtml, 'en', 'en_US', 'bg_BG', en],
]) {
  const clean = withoutComments(doc);
  const found = (re) => plain((clean.match(re) || [])[1] || '');
  const address = SITE + (code === 'bg' ? '/' : '/en/');
  const { title, desc } = META[code];
  for (const [what, re, want] of [
    ['<html lang>', /<html lang="([^"]+)">/, code],
    ['the title', /<title>([^<]*)</, title],
    ['the description', /<meta name="description" content="([^"]*)"/, desc],
    ['the canonical address', /<link rel="canonical" href="([^"]*)">/, address],
    ['og:url', /<meta property="og:url" content="([^"]*)"/, address],
    ['og:title', /<meta property="og:title" content="([^"]*)"/, title],
    ['og:description', /<meta property="og:description" content="([^"]*)"/, desc],
    ['og:locale', /<meta property="og:locale" content="([^"]*)"/, locale],
    ['og:locale:alternate', /<meta property="og:locale:alternate" content="([^"]*)"/, otherLocale],
    ['og:image:alt', /<meta property="og:image:alt" content="([^"]*)"/, title],
    ['hreflang bg', /hreflang="bg" href="(https[^"]*)">/, `${SITE}/`],
    ['hreflang en', /hreflang="en" href="(https[^"]*)">/, `${SITE}/en/`],
    ['hreflang x-default', /hreflang="x-default" href="(https[^"]*)">/, `${SITE}/`],
  ]) {
    if (found(re) !== want) say(`${name}: ${what} is "${found(re)}", not "${want}"`);
  }
  if ((clean.match(/rel="canonical"/g) || []).length !== 1) say(`${name}: expected exactly one canonical link`);

  const data = JSON.parse((clean.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1] || '{}');
  const part = (type) => (data['@graph'] || []).find((node) => node['@type'] === type) || {};
  if (part('SoftwareApplication').description !== desc) say(`${name}: the structured product description is not the page's`);
  const questions = part('FAQPage').mainEntity || [];
  const asked = Object.keys(texts).filter((key) => /^faq\.q\d+$/.test(key));
  if (questions.length !== asked.length) say(`${name}: the structured data has ${questions.length} questions, the page has ${asked.length}`);
  questions.forEach((question, i) => {
    if (question.name !== spaced(texts[`faq.q${i + 1}`]) || question.acceptedAnswer.text !== spaced(texts[`faq.a${i + 1}`])) say(`${name}: question ${i + 1} of the structured data is not the one on the page`);
  });

  for (const [, links] of clean.matchAll(/<div class="lang"[^>]*>([\s\S]*?)<\/div>/g)) {
    if (!links.includes('href="/"') || !links.includes('href="/en/"')) say(`${name}: a language switcher is not real links to / and /en/`);
    const current = [...links.matchAll(/<a [^>]*href="([^"]*)"[^>]*aria-current="true"/g)].map(([, href]) => href).join(' ');
    if (current !== (code === 'en' ? '/en/' : '/')) say(`${name}: the language switcher marks "${current}" as the current language`);
  }
  if (/<script src="[^"]*i18n\.js"/.test(clean)) say(`${name}: loads i18n.js, which the page does not need`);
  if (/navigator\.language|localStorage/.test(clean + app)) say(`${name}: decides the language from the browser`);
  if (code === 'en') for (const [, path] of clean.matchAll(/\s(?:src|href|srcset)="(assets\/[^"]*)"/g)) say(`${name}: the relative path ${path} would break under /en/`);
}
if (!/html:not\(\.sym-boot\) \.right \.lang\{display:flex\}/.test(css)) say('styles.css must keep a language switcher visible without JavaScript, on phones too');

// 6. the sitemap and the redirect of old links agree with the two addresses
const sitemap = read('sitemap.xml');
if (!sitemap.includes(`<loc>${SITE}/</loc>`) || !sitemap.includes(`<loc>${SITE}/en/</loc>`)) say('sitemap.xml does not list both / and /en/');
if (!sitemap.includes(`hreflang="en" href="${SITE}/en/"`)) say('sitemap.xml hreflang="en" does not point at /en/');
if (/\?lang=/.test(sitemap + notFound)) say('sitemap.xml or 404.html still uses ?lang=');
if (!/^\/\s+lang=en\s+\/en\/\s+301\s*$/m.test(read('_redirects'))) say('_redirects has no "/ lang=en /en/ 301" rule (query parameter in its own matcher field)');

// 7. The inner pages (scripts/pages/): each on disk is what build-pages.mjs makes, and what it points at is there. Their two
//    languages come from one template, so a text missing in one of them already stops the build.
const inner = buildPages();
const pageFiles = new Map([['/', html], ['/en/', enHtml], ...inner.map(({ path, html: doc }) => ['/' + path.replace('index.html', ''), doc])]);
const idsOf = (doc) => [...withoutComments(doc).matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
const titles = new Set();
const innerCss = read('pages.css');
for (const { path, slug, lang, html: doc } of inner) {
  if (!existsSync(join(root, path)) || read(path) !== doc) say(`${path} is not what scripts/build-pages.mjs makes (run: node scripts/build-pages.mjs)`);
  const own = idsOf(doc);
  for (const id of own) if (own.indexOf(id) !== own.lastIndexOf(id)) say(`${path}: #${id} is there twice`);
  for (const [, href] of doc.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    if (/^(https:|mailto:)/.test(href)) continue;
    const [address, id] = href.split('#');
    if (address && !address.startsWith('/')) say(`${path}: ${href} must start with /`);
    else if (address && address.endsWith('/') ? !pageFiles.has(address) : address && !existsSync(join(root, address))) say(`${path}: ${href} is not there`);
    else if (id && !idsOf(address ? pageFiles.get(address) : doc).includes(id)) say(`${path}: ${href} leads to a section that is not there`);
    if (address.endsWith('/') && lang === 'en' && !address.startsWith('/en/') && address !== `/${slug}/`) say(`${path}: ${href} leaves the English pages`);
  }
  const words = plain(withoutComments(doc).replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, '\n'));
  const sign = words.replace(/[©®™]/g, '').match(/.*(?:[·•→—]|\p{Extended_Pictographic}).*/u);
  if (sign) say(`${path}: a dot, an arrow, an em dash or an emoji in "${sign[0].trim()}"`);
  if (lang === 'en' && /[а-я]/i.test(words)) say(`${path}: Bulgarian letters on the English page: "${words.match(/.*[а-я].*/i)[0].trim()}"`);
  const title = doc.match(/<title>([^<]*)</)[1];
  if (titles.has(title)) say(`${path}: another page has the title "${title}"`);
  titles.add(title);
  const desc = plain(doc.match(/<meta name="description" content="([^"]*)"/)[1]);
  if (desc.length > 170) say(`${path}: the description is ${desc.length} characters, a search engine cuts it`);
  if ((doc.match(/<h1/g) || []).length !== 1) say(`${path}: expected one h1`);
  if (!sitemap.includes(`<loc>${SITE}/${path.replace('index.html', '')}</loc>`)) say(`sitemap.xml does not list /${path.replace('index.html', '')}`);
}
for (const [rule, value, unit] of innerCss.matchAll(/font(?:-size)?:[^;}]*?(\d*\.?\d+)(rem|px)/g)) {
  if (Number(value) * (unit === 'rem' ? 16 : 1) < 13) say(`pages.css: "${rule}" is below 13px`);
}

if (problems.length) {
  console.error(problems.map((text) => `- ${text}`).join('\n'));
  console.error(`\n${problems.length} to fix.`);
  process.exit(1);
}
console.log(`Everything matches: ${Object.keys(bg).length} texts in two languages, ${ids.size} sections and targets, ${files.size - 2} files, ${inner.length} inner pages.`);
