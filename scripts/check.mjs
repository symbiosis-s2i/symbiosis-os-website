// Looks for what breaks this page without an error message: a text missing in one language, a Bulgarian text changed in one of
// its two places, a file or a section that is not there. Needs Node and nothing else:  node scripts/check.mjs
import { existsSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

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
const product = data['@graph'].find((part) => part['@type'] === 'SoftwareApplication');
if (product?.description !== META.bg.desc) say('the structured product description differs from the page');
const questions = data['@graph'].find((part) => part['@type'] === 'FAQPage').mainEntity;
const asked = Object.keys(bg).filter((key) => /^faq\.q\d+$/.test(key));
if (questions.length !== asked.length) say(`the structured data has ${questions.length} questions, the page has ${asked.length}`);
questions.forEach((question, i) => {
  if (question.name !== bg[`faq.q${i + 1}`] || question.acceptedAnswer.text !== bg[`faq.a${i + 1}`]) say(`faq.q${i + 1}: the structured data in index.html is not the text in i18n.js`);
});

// 4. what the page points at is there
const ids = new Set();
for (const [, id] of page.matchAll(/\sid="([^"]+)"/g)) {
  if (ids.has(id)) say(`#${id}: duplicate id`);
  ids.add(id);
}
for (const [, id] of page.matchAll(/aria-controls="([^"]+)"/g)) {
  if (!ids.has(id)) say(`#${id}: missing target for aria-controls`);
}
for (const [, file] of read('404.html').matchAll(/(?:src="|href="|url\(')\/(assets\/[^'"]+)/g)) {
  if (!existsSync(join(root, file))) say(`404.html: missing ${file}`);
}
for (const [, id] of page.matchAll(/href="#([^"]+)"/g)) if (!ids.has(id)) say(`#${id}: a link leads to a section that is not there`);
// The pictures of the app differ by language: their paths are texts of i18n.js.
const pictures = [...Object.values(bg), ...Object.values(en)].filter((text) => String(text).startsWith('assets/'));
const files = [...[...page.matchAll(/(?:src|srcset|href)="([^"#?:]+)"/g), ...css.matchAll(/url\('([^']+)'\)/g)].map((m) => m[1]), ...pictures];
for (const file of new Set(files)) if (!file.startsWith('data:') && !existsSync(join(root, file))) say(`${file}: the file is not there`);

// All the alternatives of a screen, including its no-script link, belong to the same language.
for (const [language, texts] of Object.entries(box.I18N)) {
  for (const [key, value] of Object.entries(texts)) {
    if (value.startsWith('assets/img/app/') && !value.endsWith(`-${language}.webp`)) {
      say(`${key}: wrong screenshot language for ${language}`);
    }
  }
}
for (const [, link, contents] of page.matchAll(/<a class="zoom[^"]*"[^>]+data-ia="href:([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)) {
  const image = contents.match(/<img [^>]+data-ia="[^"]*?src:([^ "]+)/)?.[1];
  if (link !== image) say(`${link}: full-size link does not match the screen (${image})`);
}

// 5. the serif files hold only the letters in their ranges (styles.css)
const ranges = [...css.matchAll(/font-family: 'Playfair Display';[\s\S]*?unicode-range: ([^;]+);/g)].flatMap((m) => m[1].split(','))
  .map((range) => range.trim().slice(2).split('-').map((n) => parseInt(n, 16)));
for (const [, key] of page.matchAll(/class="serif" data-i="([^"]+)"/g)) {
  for (const texts of [bg, en]) {
    const missing = [...new Set(texts[key])].filter((c) => !ranges.some(([from, to = from]) => c.codePointAt(0) >= from && c.codePointAt(0) <= to));
    if (missing.length) say(`${key}: the serif has no "${missing.join('')}" (readme.md, "The serif")`);
  }
}

if (problems.length) {
  console.error(problems.map((text) => `- ${text}`).join('\n'));
  console.error(`\n${problems.length} to fix.`);
  process.exit(1);
}
console.log(`Everything matches: ${Object.keys(bg).length} texts in two languages, ${ids.size} sections and targets, ${new Set(files).size} files.`);
