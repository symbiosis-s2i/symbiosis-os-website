// What the four inner pages share: the head, the header with its menu, the last call and the footer. The words that the home
// page has too (menu, buttons, footer, answers) come from i18n.js through `home(key)`, so they can never say something else there.

export const APP = 'https://symbiosis-os.sell2inspire.agency';

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/\u00a0/g, '&nbsp;');

// A Bulgarian word of one letter does not stay at the end of a line.
export const keepShort = (s) => s.replace(/(^|[\s(„])([авиксуоАВИКСУО]) /g, '$1$2\u00a0');

const out = (href) => `href="${href}" target="_blank" rel="noopener"`;

export function links({ home }) {
  return {
    ask: `<a class="btn" ${out(APP + '/request-access')}>${home('cta.primary')}</a>`,
    demo: `<a class="btn ghost" ${out(APP + '/demo/try')}>${home('n.cta.demo')}</a>`,
  };
}

/** The last call of a page: one sentence of its own, and the page that follows. */
export function ending(tools, title, text, next) {
  const { t, at } = tools;
  return `
<section class="end">
  <div class="wrap">
    <div class="thread"></div>
    <img src="/assets/img/symbiosis-mark.webp" alt="" width="72" height="72" loading="lazy">
    <h2>${title}</h2>
    <p class="lead">${text}</p>
    <div class="cta">${links(tools).ask}${links(tools).demo}</div>
    <p class="hint">${t('Следваща страница:', 'Next page:')} <a href="${at(next.slug)}">${next.name}</a></p>
  </div>
</section>`;
}

export function shell({ lang, site, page, pages, t, home, at, body }) {
  const bgAt = `${site}/${page.slug}/`;
  const enAt = `${site}/en/${page.slug}/`;
  const here = lang === 'bg' ? bgAt : enAt;
  const title = `${page.title} | Symbiosis OS`;
  const menu = pages.map((one) => `<a href="${at(one.slug)}"${one.slug === page.slug ? ' aria-current="page"' : ''}>${one.name}</a>`);
  const switcher = `<div class="lang" role="group" aria-label="${home('aria.language')}">`
    + `<a class="lang-link" href="/${page.slug}/" hreflang="bg" lang="bg" aria-label="${home('aria.bg')}"${lang === 'bg' ? ' aria-current="true"' : ''}>BG</a>`
    + `<a class="lang-link" href="/en/${page.slug}/" hreflang="en" lang="en" aria-label="${home('aria.en')}"${lang === 'en' ? ' aria-current="true"' : ''}>EN</a></div>`;
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.title,
    description: page.desc,
    url: here,
    inLanguage: lang,
    isPartOf: { '@id': `${site}/#site` },
    about: { '@id': `${site}/#app` },
  };

  return `<!DOCTYPE html>
<!-- Made by scripts/build-pages.mjs from scripts/pages/${page.slug}.mjs. Do not edit by hand. -->
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${page.desc}">
<link rel="canonical" href="${here}">
<link rel="alternate" hreflang="bg" href="${bgAt}">
<link rel="alternate" hreflang="en" href="${enAt}">
<link rel="alternate" hreflang="x-default" href="${bgAt}">
<meta property="og:type" content="website">
<meta property="og:url" content="${here}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${page.desc}">
<meta property="og:site_name" content="Symbiosis OS">
<meta property="og:locale" content="${lang === 'bg' ? 'bg_BG' : 'en_US'}">
<meta property="og:locale:alternate" content="${lang === 'bg' ? 'en_US' : 'bg_BG'}">
<meta property="og:image" content="${site}/assets/img/share-3.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0a0b14">
<link rel="icon" type="image/png" sizes="64x64" href="/assets/img/favicon-64.png">
<link rel="apple-touch-icon" sizes="180x180" href="/assets/img/apple-touch-icon.png">
<link rel="preload" as="font" type="font/woff2" href="/assets/fonts/manrope-lat-2.woff2" crossorigin>
<link rel="stylesheet" href="/styles.css">
<link rel="stylesheet" href="/pages.css">
<script>document.documentElement.classList.add('sym-boot')</script>
<script type="application/ld+json">
${JSON.stringify(data, (key, value) => (typeof value === 'string' ? value.replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&amp;/g, '&') : value), 1)}
</script>
</head>
<body>
<a class="skip" href="#top">${home('a11y.skip')}</a>

<header>
  <div class="wrap">
    <a class="brand" href="${at('')}"><img src="/assets/img/symbiosis-mark.webp" alt="" width="28" height="28">Symbiosis OS</a>
    <span class="by">${home('n.by')}</span>
    <nav aria-label="${home('aria.primary')}">
      ${menu.join('\n      ')}
    </nav>
    <div class="right">
      ${switcher}
      <a class="btn ghost small login" ${out(APP + '/auth')}>${home('nav.login')}</a>
      <a class="btn small ask" ${out(APP + '/request-access')}>${home('cta.primary')}</a>
      <button type="button" class="btn ghost small menu" aria-expanded="false" aria-controls="menu">${home('aria.menu')}</button>
    </div>
  </div>
  <div id="menu" class="panel" hidden>
    <div class="wrap">
      <a href="${at('')}">${t('Начало', 'Home')}</a>
      ${menu.join('\n      ')}
      <a class="btn" ${out(APP + '/request-access')}>${home('cta.primary')}</a>
      <a ${out(APP + '/demo/try')}>${home('n.cta.demo')}</a>
      <a ${out(APP + '/auth')}>${home('nav.login')}</a>
      ${switcher}
    </div>
  </div>
</header>

<main id="top" tabindex="-1">
${body}
</main>

<footer>
  <div class="wrap">
    <p>${home('foot.by')}</p>
    <a class="mail" href="mailto:office@sell2inspire.agency">office@sell2inspire.agency</a>
    <nav class="links" aria-label="${home('aria.legal')}">
      <a ${out(APP + '/privacy')}>${home('foot.privacy')}</a>
      <a ${out(APP + '/terms')}>${home('foot.terms')}</a>
      <a ${out(APP + '/dpa')}>${home('foot.dpa')}</a>
      <a ${out(APP + '/dmca')}>${home('foot.report')}</a>
    </nav>
    <label class="moves" hidden><input type="checkbox" checked autocomplete="off"><span>${home('foot.moves')}</span></label>
  </div>
</footer>

<script src="/app.js"></script>
<script>
if (!document.documentElement.classList.contains('sym-ready')) document.documentElement.classList.remove('sym-boot');
</script>
</body>
</html>
`;
}
