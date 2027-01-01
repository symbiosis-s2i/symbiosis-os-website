/* Symbiosis OS landing page: language, menu, and the three small things that move. No libraries. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

  /* ---------- language ---------- */

  // Each address has its language written into its HTML (/ Bulgarian, /en/ English, scripts/build-en.mjs makes en/index.html).
  // scripts/check.mjs keeps these metadata strings equal to what the two pages say.
  var META = {
    bg: {
      title: 'Symbiosis OS - AI платформа за видео, продажби и клиенти | Sell 2 Inspire',
      desc: 'Видео с AI, кампанийни страници, клиенти, оферти, проекти и финанси в една система. Водещите AI модели са вградени, без отделни абонаменти.',
      imageAlt: 'Symbiosis OS: съдържание, което носи клиенти, и система, която затваря сделките'
    },
    en: {
      title: 'Symbiosis OS - AI platform for video, sales and clients | Sell 2 Inspire',
      desc: 'AI video, campaign pages, clients, proposals, projects and finances in one system. The leading AI models are built in, with no separate subscriptions.',
      imageAlt: 'Symbiosis OS: Content that brings clients in. A system that closes the deals.'
    }
  };

  /* ---------- menu ---------- */

  var header = document.querySelector('header');
  var burger = header.querySelector('.btn.menu');
  var panel = document.getElementById('menu');

  // The panel covers the page under the header: what it covers is out of reach while it is open.
  function setMenu(open, leaving) {
    if (open === !panel.hidden) return;
    panel.hidden = !open;
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.style.overflow = open ? 'hidden' : '';
    each(document.querySelectorAll('.skip, main, footer'), function (part) { part.inert = open; });
    if (open) panel.querySelector('a').focus({ preventScroll: true });
    else if (!leaving) burger.focus({ preventScroll: true });
  }

  burger.addEventListener('click', function () { setMenu(panel.hidden); });
  panel.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false, true); });
  header.querySelector('.brand').addEventListener('click', function () { setMenu(false, true); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  var wide = window.matchMedia('(min-width: 1181px)');
  var onWide = function (m) { if (m.matches) setMenu(false, true); };
  if (wide.addEventListener) wide.addEventListener('change', onWide);
  else wide.addListener(onWide);

  /* ---------- the video whose progress line ends at "watched" ---------- */

  var join = document.querySelector('.join');
  var card = join.querySelector('.card');
  var seen = join.querySelector('.seen');

  // Places the client's card so that the dot of "watched to the end" sits on the end of the video's progress line.
  function fit() {
    var line = parseFloat(getComputedStyle(join).getPropertyValue('--bar'));
    var offset = 0;
    for (var el = seen; el && el !== card; el = el.offsetParent) offset += el.offsetTop;
    card.style.top = Math.max(0, line - offset - 9) + 'px';
    join.style.height = Math.max(join.querySelector('.clip').offsetHeight, card.offsetTop + card.offsetHeight) + 'px';
  }

  /* ---------- the line of the story ---------- */

  var story = document.querySelector('.story');
  var steps = story.querySelectorAll('.step');

  function draw() {
    var box = story.getBoundingClientRect();
    var mark = window.innerHeight * 0.62;
    story.style.setProperty('--p', Math.min(1, Math.max(0, (mark - box.top) / box.height)).toFixed(4));
    each(steps, function (step) { step.classList.toggle('on', step.getBoundingClientRect().top < mark); });
  }

  if (reduceMotion) {
    each(steps, function (step) { step.classList.add('on'); });
  } else {
    var waiting = false;
    var later = function () {
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(function () { waiting = false; draw(); });
    };
    window.addEventListener('scroll', later, { passive: true });
    window.addEventListener('resize', later);
  }

  /* ---------- industries: one text at a time ---------- */

  var kinds = document.querySelectorAll('.kinds button');
  each(kinds, function (button) {
    button.addEventListener('click', function () {
      var kind = button.getAttribute('data-kind');
      each(kinds, function (other) { other.setAttribute('aria-pressed', other === button ? 'true' : 'false'); });
      each(document.querySelectorAll('.kind'), function (text) { text.classList.toggle('on', text.getAttribute('data-kind') === kind); });
    });
  });

  /* ---------- links shared before the page was redrawn ---------- */

  var MOVED = { synema: 'faces', cinema: 'faces', aisearch: 'search', day: 'story', ai: 'story', platform: 'inside', features: 'inside',
    more: 'inside', modules: 'inside', process: 'start', compare: 'ten' };

  function followOldAnchor() {
    var id = MOVED[location.hash.slice(1)];
    if (!id) return;
    history.replaceState(history.state, '', '#' + id);
    document.getElementById(id).scrollIntoView();
  }

  /* ---------- start ---------- */

  // Text is in place: show the page.
  document.documentElement.classList.add('sym-ready');
  document.documentElement.removeAttribute('data-boot');

  followOldAnchor();
  window.addEventListener('hashchange', followOldAnchor);
  if (!reduceMotion) draw();
  fit();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  window.addEventListener('resize', fit);
})();
