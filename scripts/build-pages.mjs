// Makes the four inner pages in both languages: /video/, /ai-search/, /features/, /start/ and the same under /en/. Each page is
// one file in scripts/pages/, with its Bulgarian and its English side by side: t('Български', 'English'). The home page has
// nothing to do with this. Run: node scripts/build-pages.mjs
// scripts/check.mjs runs the same function in memory and fails when a page on disk is not what this produces.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadInputs, SITE } from './build-en.mjs';
import { esc, keepShort, shell } from './pages/shell.mjs';
import video from './pages/video.mjs';
import aiSearch from './pages/ai-search.mjs';
import features from './pages/features.mjs';
import start from './pages/start.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
/** In the order of the menu. */
const PAGES = [video, aiSearch, features, start];

/** Every page as { path, slug, lang, html }. */
export function buildPages() {
  const { i18n } = loadInputs();
  const made = [];
  for (const lang of ['bg', 'en']) {
    const t = (bg, en) => {
      if (!bg || !en) throw new Error(`a text is missing in one language: ${bg || en}`);
      return esc(lang === 'bg' ? keepShort(bg) : en);
    };
    const home = (key) => {
      if (!(key in i18n[lang])) throw new Error(`i18n.js has no ${key}`);
      return esc(i18n[lang][key]);
    };
    const at = (slug) => (lang === 'bg' ? '/' : '/en/') + (slug ? `${slug}/` : '');
    const pages = PAGES.map((page) => ({ slug: page.slug, name: t(...page.name), title: t(...page.title), desc: t(...page.desc) }));
    PAGES.forEach((page, i) => {
      const tools = { lang, t, home, at, next: pages[(i + 1) % pages.length] };
      const html = shell({ ...tools, site: SITE, page: pages[i], pages, body: page.body(tools) });
      made.push({ path: `${lang === 'bg' ? '' : 'en/'}${page.slug}/index.html`, slug: page.slug, lang, html });
    });
  }
  return made;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  for (const { path, html } of buildPages()) {
    mkdirSync(dirname(join(root, path)), { recursive: true });
    writeFileSync(join(root, path), html);
    console.log(`wrote ${path}`);
  }
}
