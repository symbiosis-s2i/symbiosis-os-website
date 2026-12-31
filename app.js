/* Symbiosis OS landing page: language, menu, and the three small things that move. No libraries. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

  /* ---------- language ---------- */

  var META = {
    bg: {
      title: 'Symbiosis OS - AI платформа за видео, продажби и клиенти | Sell 2 Inspire',
      desc: 'Видео с AI, кампанийни страници, клиенти, оферти, проекти и финанси в една система. Водещите AI модели са вградени, без отделни абонаменти.'
    },
    en: {
      title: 'Symbiosis OS - AI platform for video, sales and clients | Sell 2 Inspire',
      desc: 'AI video, campaign pages, clients, proposals, projects and finances in one system. The leading AI models are built in, with no separate subscriptions.'
    }
  };

  var lang = 'bg';
  var requested = lang;
  var canonical = document.querySelector('link[rel="canonical"]');
  var hasLanguages = !!(window.I18N && window.I18N.bg && window.I18N.en);

  // remember: false when the page picked the language itself (from the browser's language), so a guess is never
  // stored as if the visitor had chosen it. A click on BG or EN, or ?lang= in the address, is a choice.
  function swap(next, remember) {
    var dict = hasLanguages && window.I18N[next];
    lang = next;
    document.documentElement.lang = next;

    if (dict) {
      // textContent, not innerHTML: the dictionary is content, and none of these strings carry markup.
      each(document.querySelectorAll('[data-i]'), function (el) {
        var v = dict[el.getAttribute('data-i')];
        if (typeof v === 'string' && el.textContent !== v) el.textContent = v;
      });
      // Alt texts, labels and the pictures of the app, which differ by language: "attribute:key" pairs.
      each(document.querySelectorAll('[data-ia]'), function (el) {
        each(el.getAttribute('data-ia').split(' '), function (pair) {
          var spec = pair.split(':');
          var v = dict[spec[1]];
          if (typeof v === 'string' && el.getAttribute(spec[0]) !== v) el.setAttribute(spec[0], v);
        });
      });
    }

    var meta = META[next];
    var set = function (selector, value) {
      var el = document.querySelector(selector);
      if (el) el.setAttribute('content', value);
    };
    document.title = meta.title;
    set('meta[name="description"]', meta.desc);
    set('meta[property="og:title"]', meta.title);
    set('meta[property="og:description"]', meta.desc);
    set('meta[property="og:locale"]', next === 'en' ? 'en_US' : 'bg_BG');
    set('meta[property="og:locale:alternate"]', next === 'en' ? 'bg_BG' : 'en_US');
    set('meta[property="og:image:alt"]', meta.title);
    if (canonical) {
      canonical.href = 'https://symbiosis.sell2inspire.agency/' + (next === 'en' ? '?lang=en' : '');
      set('meta[property="og:url"]', canonical.href);
    }

    // The structured data (index.html) repeats the questions and answers: they follow the language on the screen.
    var ld = document.querySelector('script[type="application/ld+json"]');
    if (ld && dict) {
      try {
        var data = JSON.parse(ld.textContent);
        data['@graph'].forEach(function (part) {
          if (part['@type'] === 'SoftwareApplication') part.description = meta.desc;
          if (part['@type'] === 'FAQPage') part.mainEntity.forEach(function (question, i) {
            question.name = dict['faq.q' + (i + 1)];
            question.acceptedAnswer.text = dict['faq.a' + (i + 1)];
          });
        });
        ld.textContent = JSON.stringify(data);
      } catch (e) { /* a page without readable structured data still works */ }
    }

    each(document.querySelectorAll('[data-lang]'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === next ? 'true' : 'false');
    });

    if (remember !== false) {
      try { localStorage.setItem('sym-lang', next); } catch (e) { /* private mode */ }
    }
  }

  function choose(next) {
    requested = next;
    // The address says which language is on the screen, so a link copied from here opens in the same one.
    try {
      var here = new URL(location.href);
      here.searchParams.set('lang', next);
      history.replaceState(history.state, '', here.href);
    } catch (e) { /* opened from a file, or an old browser */ }
    // A second click may arrive before the first transition's update runs.
    var apply = function () {
      if (next !== requested) return;
      swap(next);
      fit();
      if (!reduceMotion) draw();
    };
    if (next !== lang && !reduceMotion && document.startViewTransition) document.startViewTransition(apply);
    else apply();
  }

  each(document.querySelectorAll('[data-lang]'), function (b) {
    b.addEventListener('click', function () { choose(b.getAttribute('data-lang')); });
  });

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

  var MOVED = { synema: 'faces', cinema: 'faces', aisearch: 'search', day: 'story', ai: 'story', platform: 'inside', features: 'inside',
    more: 'inside', modules: 'inside', process: 'start', compare: 'ten' };

  function followOldAnchor() {
    var id = MOVED[location.hash.slice(1)];
    if (typeof id !== 'string') return;
    history.replaceState(history.state, '', '#' + id);
    document.getElementById(id).scrollIntoView();
  }

  /* ---------- start ---------- */

  // The opening language is decided by the script at the top of index.html (so the page never flashes the wrong one):
  // ?lang= in the address, then the visitor's last choice, then the browser's language.
  var initial = hasLanguages && window.__symLang === 'en' ? 'en' : 'bg';
  requested = initial;
  if (!hasLanguages) each(document.querySelectorAll('.lang'), function (group) { group.hidden = true; });
  swap(initial, hasLanguages && !window.__symLangAuto);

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
