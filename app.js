/* Symbiosis OS landing page: language, menu, and the three small things that move. No libraries. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

  /* ---------- language ---------- */

  // Each address has its language in its own HTML (/ Bulgarian, /en/ English). scripts/build-en.mjs makes en/index.html
  // from index.html and META below; scripts/check.mjs keeps them equal. Never switches by browser language.

var META = {
    bg: {
      title: 'Symbiosis OS - AI платформа за видео, продажби и клиенти | Sell 2 Inspire',
      desc: 'Видео с AI, кампанийни страници, клиенти, оферти, проекти и финанси в една система. Водещите AI модели са вградени, без отделни абонаменти.'
    },
    en: {
      title: 'Symbiosis OS - AI platform for video, sales and clients | Sell 2 Inspire',
      desc: 'AI video, campaign pages, clients, proposals, projects and finances in one system. The leading AI models are built in, with no separate subscriptions.'
    }
  };;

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
    each(document.querySelectorAll('.skip, main, footer'), function (part) {
      if ('inert' in part) part.inert = open;
      else part.style.visibility = open ? 'hidden' : '';
    });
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

  /* Use the actual phone or desktop image already on the page. A plain link works without dialog support. */
  var screen = document.getElementById('screen');
  if (screen.showModal) {
    var enlarged = screen.querySelector('img');
    var viewport = screen.querySelector('.screen-scroll');
    each(document.querySelectorAll('.zoom'), function (link) {
      link.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey || e.button !== 0) return;
        var image = link.querySelector('img');
        enlarged.src = image.currentSrc || image.src;
        enlarged.alt = image.alt;
        screen.showModal();
        e.preventDefault();
        document.body.style.overflow = 'hidden';
        viewport.scrollLeft = viewport.scrollTop = 0;
      });
    });
    screen.querySelector('button').addEventListener('click', function () { screen.close(); });
    screen.addEventListener('click', function (e) { if (e.target === screen) screen.close(); });
    screen.addEventListener('close', function () {
      document.body.style.overflow = '';
      enlarged.removeAttribute('src');
    });
  }

  /* ---------- portraits: names also work without a swipe ---------- */

  var faces = document.querySelector('.faces');
  var names = document.querySelectorAll('.face-nav button');
  each(names, function (button, i) {
    button.addEventListener('click', function () {
      var distance = faces.children[i].getBoundingClientRect().left - faces.getBoundingClientRect().left;
      faces.scrollLeft += distance;
    });
  });
  function markFace() {
    var left = faces.getBoundingClientRect().left;
    var nearest = 0, distance = Infinity;
    each(faces.children, function (face, i) {
      var gap = Math.abs(face.getBoundingClientRect().left - left);
      if (gap < distance) { distance = gap; nearest = i; }
    });
    if (faces.scrollLeft > 0 && faces.scrollLeft + faces.clientWidth >= faces.scrollWidth - 1) {
      nearest = names.length - 1;
    }
    each(names, function (button, i) {
      button.setAttribute('aria-pressed', i === nearest ? 'true' : 'false');
    });
  }
  faces.addEventListener('scroll', markFace, { passive: true });
  window.addEventListener('resize', markFace);

  /* ---------- industries: one set of choices, collapsed on a phone ---------- */

  var toggle = document.querySelector('.kind-toggle');
  var list = document.querySelector('.kinds');
  var kinds = list.querySelectorAll('button');
  function closeChoices() {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.focus();
  }
  toggle.addEventListener('click', function () {
    toggle.setAttribute('aria-expanded', toggle.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
  });
  list.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && toggle.offsetWidth) closeChoices();
  });
  each(kinds, function (button) {
    button.addEventListener('click', function () {
      var kind = button.getAttribute('data-kind');
      each(kinds, function (other) { other.setAttribute('aria-pressed', other === button ? 'true' : 'false'); });
      each(document.querySelectorAll('.kind'), function (text) { text.classList.toggle('on', text.getAttribute('data-kind') === kind); });
      var label = toggle.lastElementChild;
      label.setAttribute('data-i', button.getAttribute('data-i'));
      label.textContent = button.textContent;
      if (toggle.offsetWidth) closeChoices();
    });
  });

  /* ---------- links shared before the page was redrawn ---------- */

  var MOVED = { synema: 'faces', cinema: 'faces', aisearch: 'search', platform: 'ten', features: 'inside',
    more: 'inside', modules: 'inside', process: 'start', compare: 'ten' };

  function followOldAnchor() {
    if (location.hash === '#ai') {
      document.getElementById('ai').open = true;
      return;
    }
    var id = MOVED[location.hash.slice(1)];
    if (typeof id !== 'string') return;
    history.replaceState(history.state, '', '#' + id);
    document.getElementById(id).scrollIntoView();
  }

  /* ---------- start ---------- */

  // The page is already in its language: mark scripts working so the interactive header replaces the fallback.
  document.documentElement.classList.add('sym-boot');
  document.documentElement.classList.add('sym-ready');
  document.documentElement.removeAttribute('data-boot');

  followOldAnchor();
  window.addEventListener('hashchange', followOldAnchor);
  if (!reduceMotion) draw();
  if (!reduceMotion && document.fonts) document.fonts.ready.then(draw);
})();
