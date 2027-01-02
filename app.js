/* Symbiosis OS landing page: the menu, the line of the story, the list of industries and the old links. No libraries.
   The page is complete without this file: the head adds "sym-boot", and the last script of the page takes it back when this
   one did not finish. */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };
  var onChange = function (query, fn) {
    if (query.addEventListener) query.addEventListener('change', fn);
    else query.addListener(fn);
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
  // The widths are those of styles.css, in em like there, so a larger text size changes both at once.
  var wholeMenu = window.matchMedia('(min-width: 73.8125em)');
  onChange(wholeMenu, function () { if (wholeMenu.matches) setMenu(false, true); });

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

  /* ---------- for whom ---------- */

  var kinds = document.querySelectorAll('.kinds li');
  var beside = window.matchMedia('(min-width: 56.3125em)');

  function show(kind, open) {
    kind.classList.toggle('on', open);
    kind.querySelector('button').setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  function showOnly(kind) { each(kinds, function (other) { show(other, other === kind); }); }

  // Beside the list there is room for one text. Under its name each text opens and closes by itself, so nothing above it moves.
  each(kinds, function (kind) {
    kind.querySelector('button').addEventListener('click', function () {
      if (beside.matches) showOnly(kind);
      else show(kind, !kind.classList.contains('on'));
    });
  });
  onChange(beside, function () { if (beside.matches) showOnly(document.querySelector('.kinds .on') || kinds[0]); });

  /* ---------- links shared before the page was redrawn ---------- */

  var MOVED = { synema: 'faces', cinema: 'faces', aisearch: 'search', platform: 'ten', compare: 'ten', stats: 'ten',
    features: 'inside', more: 'inside', modules: 'inside', process: 'start' };

  function followOldAnchor() {
    if (location.hash === '#ai') {
      document.getElementById('ai').open = true;
      return;
    }
    var id = MOVED[location.hash.slice(1)];
    if (typeof id !== 'string') return;
    location.replace('#' + id);
  }

  /* ---------- start ---------- */

  document.documentElement.classList.add('sym-boot', 'sym-ready');

  followOldAnchor();
  window.addEventListener('hashchange', followOldAnchor);
  // From now on a link glides to its place. Before the page has loaded, a shared link such as /#faq opens there at once.
  var glide = function () { setTimeout(function () { document.documentElement.classList.add('sym-glide'); }, 0); };
  if (document.readyState === 'complete') glide();
  else window.addEventListener('load', glide);
  if (!reduceMotion) {
    draw();
    if (document.fonts) document.fonts.ready.then(draw);
  }
})();
