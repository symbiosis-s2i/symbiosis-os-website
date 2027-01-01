// Makes en/index.html from index.html and the English texts in i18n.js (metadata from META in app.js), so the two pages
// share one layout, section order and design and can never drift in what is on them. Run: node scripts/build-en.mjs
// scripts/check.mjs runs the same function in memory and fails when en/index.html on disk is not what this produces.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const SITE = 'https://symbiosis.sell2inspire.agency';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const rootAsset = (value, attr) => {
  if (attr === 'srcset') return value.split(',').map((part) => (part.trim().startsWith('assets/') ? '/' + part.trim() : part.trim())).join(', ');
  return value.startsWith('assets/') ? '/' + value : value;
};

export function buildEn(html, enTexts, metaEn) {
  let out = html;

  out = out.replace('<html lang="bg">', '<html lang="en">');
  out = out.replace(/<title>[^<]*<\/title>/, `<title>${esc(metaEn.title)}</title>`);
  out = out.replace(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(metaEn.desc)}">`);
  out = out.replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${SITE}/en/">`);
  out = out.replace(/<meta property="og:url" content="[^"]*">/, `<meta property="og:url" content="${SITE}/en/">`);
  out = out.replace(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(metaEn.title)}">`);
  out = out.replace(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(metaEn.desc)}">`);
  out = out.replace(/<meta property="og:locale" content="[^"]*">/, '<meta property="og:locale" content="en_US">');
  out = out.replace(/<meta property="og:locale:alternate" content="[^"]*">/, '<meta property="og:locale:alternate" content="bg_BG">');
  out = out.replace(/<meta property="og:image:alt" content="[^"]*">/, `<meta property="og:image:alt" content="${esc(metaEn.title)}">`);

  // Localized structured data: the app's description and the FAQ questions and answers.
  out = out.replace(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/, (whole, json) => {
    const data = JSON.parse(json);
    for (const part of data['@graph']) {
      if (part['@type'] === 'SoftwareApplication') part.description = metaEn.desc;
      if (part['@type'] === 'FAQPage') part.mainEntity.forEach((q, i) => {
        q.name = enTexts['faq.q' + (i + 1)];
        q.acceptedAnswer.text = enTexts['faq.a' + (i + 1)];
      });
    }
    return `<script type="application/ld+json">\n${JSON.stringify(data, null, 1)}\n</script>`;
  });

  // Every text and attribute from the English dictionary.
  out = out.replace(/(<([a-z0-9]+)\b[^>]*\sdata-i="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g, (whole, open, tag, key) => {
    if (!(key in enTexts)) throw new Error('missing English text for ' + key);
    return open + esc(enTexts[key]) + `</${tag}>`;
  });
  out = out.replace(/<[^>]*\sdata-ia="([^"]+)"[^>]*>/g, (tag, pairs) => {
    let next = tag;
    for (const pair of pairs.split(' ')) {
      const colon = pair.indexOf(':');
      if (colon < 1) continue;
      const attr = pair.slice(0, colon), key = pair.slice(colon + 1);
      if (!(key in enTexts)) throw new Error('missing English attribute text for ' + key);
      const value = esc(rootAsset(String(enTexts[key]), attr));
      const re = new RegExp(`\\s${attr}="[^"]*"`);
      if (re.test(next)) next = next.replace(re, ` ${attr}="${value}"`);
      else next = next.replace(/>$/, ` ${attr}="${value}">`);
    }
    return next;
  });

  // Assets on /en/ resolve from the site root, never from /en/assets/.
  out = out.replace(/\s(href|src|srcset)="(styles\.css|i18n\.js|app\.js|assets\/[^"]*)"/g, (whole, attr, value) =>
    ` ${attr}="${attr === 'srcset' ? rootAsset(value, 'srcset') : '/' + value}"`);
  out = out.replace(/href="\/\/+/g, 'href="/');

  // Real links for the language switcher (aria-label already localized by data-ia above); English is current on /en/.
  out = out.replace(/<a class="lang-link" href="\/\/+"([^>]*)>/g, (whole, attrs) => '<a class="lang-link" href="/"' + attrs.replace(/\saria-current="[^"]*"/g, '') + '>');
  out = out.replace(/<a class="lang-link" href="\/en\/"([^>]*)>/g, (whole, attrs) => '<a class="lang-link" href="/en/"' + attrs.replace(/\saria-current="[^"]*"/g, '') + ' aria-current="true">');

  return out;
}

export function loadInputs() {
  const html = readFileSync(join(root, 'index.html'), 'utf8');
  const app = readFileSync(join(root, 'app.js'), 'utf8');
  const box = {};
  new Function('window', readFileSync(join(root, 'i18n.js'), 'utf8'))(box);
  new Function('window', app.match(/var META = \{[\s\S]*?\n {2}\};/)[0] + '\nwindow.META = META;')(box);
  return { html, app, i18n: box.I18N, META: box.META };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const { html, i18n, META } = loadInputs();
  mkdirSync(join(root, 'en'), { recursive: true });
  writeFileSync(join(root, 'en', 'index.html'), buildEn(html, i18n.en, META.en));
  if (existsSync(join(root, 'en', 'index.html'))) console.log('wrote en/index.html');
}
