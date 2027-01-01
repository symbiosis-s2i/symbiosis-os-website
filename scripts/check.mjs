// Looks for what breaks this page without an error message: a text missing in one language, a Bulgarian text changed in one of
// its two places, a file or a section that is not there. Needs Node and nothing else:  node scripts/check.mjs
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildEn, SITE } from './build-en.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (name) => readFileSync(join(root, name), 'utf8');
const html = read('index.html');
const app = read('app.js');
const css = read('styles.css');
const page = html.replace(/<!--[\s\S]*?-->/g, '');

const box = {};
new Function('window', read('i18n.js'))(box);
new Function('window', app.match(/var META = \{[\s\S]*?\n {2}\};/)[0] + '\nwindow.META = META;')(box);
const { bg, en } = box.I18N;
const { META } = box;

const problems = [];
const say = (text) => problems.push(text);
const plain = (s) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&');

// 1. both languages have the same texts
for (const key of Object.keys(bg)) if (!(key in en)) say(`${key}: no English text`);
for (const key of Object.keys(en)) if (!(key in bg)) say(`${key}: no Bulgarian text`);
for (const [name, texts] of [['Bulgarian', bg], ['English', en]]) {
  for (const [key, text] of Object.entries(texts)) if (!String(text).trim()) say(`${key}: the ${name} text is empty`);
}

// 2. every text of the page exists, and the Bulgarian one is the same in index.html and in i18n.js
const used = new Set([...app.matchAll(/'([a-z][\w]*(?:\.[\w]+)+)'/g)].map((m) => m[1]).filter((key) => key in bg));
for (const [, , key, text] of page.matchAll(/<([a-z0-9]+)\b[^>]*\sdata-i="([^"]+)"[^>]*>([^<]*)</g)) {
  used.add(key);
  if (!(key in bg)) say(`${key}: used in index.html, not in i18n.js`);
  else if (plain(text) !== bg[key]) say(`${key}: index.html says "${plain(text)}", i18n.js says "${bg[key]}"`);
}
for (const [tag, pairs] of page.matchAll(/<[^>]*\sdata-ia="([^"]+)"[^>]*>/g)) {
  for (const [attribute, key] of pairs.split(' ').map((pair) => pair.split(':'))) {
    used.add(key);
    const value = tag.match(new RegExp(`\\s${attribute}="([^"]*)"`));
    if (!(key in bg)) say(`${key}: used in index.html, not in i18n.js`);
    else if (!value || plain(value[1]) !== bg[key]) say(`${key}: the ${attribute} in index.html is not the text in i18n.js`);
  }
}
for (const key of Object.keys(bg)) if (!used.has(key)) say(`${key}: in i18n.js, used nowhere`);

// 3. the title, the description and the structured data say what the page says
const head = (re) => plain((page.match(re) || [])[1] || '');
if (head(/<title>([^<]*)</) !== META.bg.title) say('the title in index.html is not META.bg.title in app.js');
if (head(/<meta name="description" content="([^"]*)"/) !== META.bg.desc) say('the description in index.html is not META.bg.desc in app.js');
if (head(/<meta property="og:title" content="([^"]*)"/) !== META.bg.title) say('og:title is not META.bg.title in app.js');
if (head(/<meta property="og:description" content="([^"]*)"/) !== META.bg.desc) say('og:description is not META.bg.desc in app.js');
const data = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
const questions = data['@graph'].find((part) => part['@type'] === 'FAQPage').mainEntity;
const asked = Object.keys(bg).filter((key) => /^faq\.q\d+$/.test(key));
if (questions.length !== asked.length) say(`the structured data has ${questions.length} questions, the page has ${asked.length}`);
questions.forEach((question, i) => {
  if (question.name !== bg[`faq.q${i + 1}`] || question.acceptedAnswer.text !== bg[`faq.a${i + 1}`]) say(`faq.q${i + 1}: the structured data in index.html is not the text in i18n.js`);
});

// 4. what the page points at is there
const ids = new Set([...page.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
for (const [, id] of page.matchAll(/href="#([^"]+)"/g)) if (!ids.has(id)) say(`#${id}: a link leads to a section that is not there`);
// The pictures of the app differ by language: their paths are texts of i18n.js.
const pictures = [...Object.values(bg), ...Object.values(en)].filter((text) => String(text).startsWith('assets/'));
const files = [...[...page.matchAll(/(?:src|srcset|href)="([^"#?:]+)"/g), ...css.matchAll(/url\('([^']+)'\)/g)].map((m) => m[1]), ...pictures];
for (const file of new Set(files)) if (!file.startsWith('data:') && !existsSync(join(root, file))) say(`${file}: the file is not there`);

// 5. the serif files hold only the letters in their ranges (styles.css)
const ranges = [...css.matchAll(/font-family: 'Playfair Display';[\s\S]*?unicode-range: ([^;]+);/g)].flatMap((m) => m[1].split(','))
  .map((range) => range.trim().slice(2).split('-').map((n) => parseInt(n, 16)));
for (const [, key] of page.matchAll(/class="serif" data-i="([^"]+)"/g)) {
  for (const texts of [bg, en]) {
    const missing = [...new Set(texts[key])].filter((c) => !ranges.some(([from, to = from]) => c.codePointAt(0) >= from && c.codePointAt(0) <= to));
    if (missing.length) say(`${key}: the serif has no "${missing.join('')}" (readme.md, "The serif")`);
  }
}

// 6. two static pages, one per language: / (Bulgarian) and /en/ (English). Each carries its own metadata and language
//    without JavaScript, links to the other, and en/index.html is what scripts/build-en.mjs makes from index.html.
const plainHtml = (s) => plain(s);
if (!existsSync(join(root, 'en', 'index.html'))) say('en/index.html is missing (run: node scripts/build-en.mjs)');
const enHtml = existsSync(join(root, 'en', 'index.html')) ? readFileSync(join(root, 'en', 'index.html'), 'utf8') : '';
if (enHtml && enHtml !== buildEn(html, en, META.en)) say('en/index.html is not what scripts/build-en.mjs makes from index.html (run: node scripts/build-en.mjs)');

for (const [name, doc, code, langLocale, otherLocale, otherPath, texts] of [
  ['index.html', html, 'bg', 'bg_BG', 'en_US', '/en/', bg],
  ['en/index.html', enHtml, 'en', 'en_US', 'bg_BG', '/', en],
]) {
  if (!doc) continue;
  const head = (re) => plainHtml((doc.replace(/<!--[\s\S]*?-->/g, '').match(re) || [])[1] || '');
  const canonicalHref = head(/<link rel="canonical" href="([^"]*)">/);
  const wantCanonical = SITE + (code === 'bg' ? '/' : '/en/');
  if (head(/<html lang="([^"]+)">/) !== code) say(`${name}: <html lang> is not ${code}`);
  if (head(/<title>([^<]*)</) !== META[code].title) say(`${name}: title is not META.${code}.title`);
  if (head(/<meta name="description" content="([^"]*)"/) !== META[code].desc) say(`${name}: description is not META.${code}.desc`);
  if (canonicalHref !== wantCanonical) say(`${name}: canonical is ${canonicalHref}, want ${wantCanonical}`);
  if ((doc.match(/rel="canonical"/g) || []).length !== 1) say(`${name}: expected exactly one canonical link`);
  if (head(/<meta property="og:url" content="([^"]*)"/) !== wantCanonical) say(`${name}: og:url does not equal its canonical`);
  if (head(/<meta property="og:title" content="([^"]*)"/) !== META[code].title) say(`${name}: og:title is not its title`);
  if (head(/<meta property="og:description" content="([^"]*)"/) !== META[code].desc) say(`${name}: og:description is not its description`);
  if (head(/<meta property="og:locale" content="([^"]*)"/) !== langLocale) say(`${name}: og:locale is not ${langLocale}`);
  if (head(/<meta property="og:locale:alternate" content="([^"]*)"/) !== otherLocale) say(`${name}: og:locale:alternate is not ${otherLocale}`);
  if (head(/<meta property="og:image:alt" content="([^"]*)"/) !== META[code].imageAlt) say(`${name}: og:image:alt is not META.${code}.imageAlt`);
  for (const [hl, path] of [['bg', '/'], ['en', '/en/'], ['x-default', '/']]) {
    const found = head(new RegExp(`<link rel="alternate" hreflang="${hl}" href="([^"]*)">`));
    if (found !== SITE + path) say(`${name}: hreflang ${hl} points at ${found}, want ${SITE + path}`);
  }
  const ld2 = JSON.parse((doc.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/) || [])[1] || '{}');
  const appNode = (ld2['@graph'] || []).find((p) => p['@type'] === 'SoftwareApplication') || {};
  if (appNode.description !== META[code].desc) say(`${name}: JSON-LD SoftwareApplication description is not in ${code}`);
  const faq = (ld2['@graph'] || []).find((p) => p['@type'] === 'FAQPage') || { mainEntity: [] };
  (faq.mainEntity || []).forEach((q, i) => {
    if (q.name !== texts[`faq.q${i + 1}`] || q.acceptedAnswer.text !== texts[`faq.a${i + 1}`]) say(`${name}: FAQ ${i + 1} in JSON-LD is not in ${code}`);
  });
  for (const m of doc.matchAll(/<div class="lang"[^>]*>([\s\S]*?)<\/div>/g)) {
    if (!m[1].includes('href="/"') || !m[1].includes('href="/en/"')) say(`${name}: a language switcher is not real links to / and /en/`);
  }
  if (/\sdata-lang="/.test(doc)) say(`${name}: still has a button-based language switch (data-lang)`);
  if (/navigator\.language|__symLang/.test(doc)) say(`${name}: still decides language from the browser`);
  if (!/\.right \.lang\{display:flex\}/.test(doc)) say(`${name}: noscript style must keep a language switcher visible on phones without JavaScript`);
  for (const m of doc.matchAll(/\s(?:src|href)="(assets\/[^"]*)"/g)) {
    if (code === 'en') say(`${name}: relative asset path ${m[1]} would break under /en/`);
  }
}
if (/localStorage\.getItem\('sym-lang'\)|navigator\.languages/.test(app)) say('app.js still picks a language from storage or browser language');

// sitemap and old-link redirects agree with the two addresses
const sitemap = read('sitemap.xml');
if (!sitemap.includes('<loc>' + SITE + '/</loc>') || !sitemap.includes('<loc>' + SITE + '/en/</loc>')) say('sitemap.xml does not list both / and /en/');
if (!sitemap.includes('hreflang="en" href="' + SITE + '/en/"')) say('sitemap.xml hreflang="en" does not point at /en/');
if (sitemap.includes('?lang=en')) say('sitemap.xml still lists ?lang=en');
const redirects = read('_redirects');
if (!/^\/?\?lang=en\s+\/en\/\s+301$/m.test(redirects)) say('_redirects has no /?lang=en -> /en/ 301 rule');

if (problems.length) {
  console.error(problems.map((text) => `- ${text}`).join('\n'));
  console.error(`\n${problems.length} to fix.`);
  process.exit(1);
}
console.log(`Everything matches: ${Object.keys(bg).length} texts in two languages, ${ids.size} sections and targets, ${new Set(files).size} files.`);
