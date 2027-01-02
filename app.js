/* Symbiosis OS website: the menu, the line of the story, the ten threads, the ground with the symbol, the list of
   industries and the old links. No libraries. The inner pages load it too; what a page does not have is left out.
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
  var steps = document.querySelectorAll('.story .step'); // the inner pages have a story only on /start/

  function draw() {
    var box = story.getBoundingClientRect();
    var mark = window.innerHeight * 0.62;
    story.style.setProperty('--p', Math.min(1, Math.max(0, (mark - box.top) / box.height)).toFixed(4));
    each(steps, function (step) { step.classList.toggle('on', step.getBoundingClientRect().top < mark); });
  }

  if (reduceMotion) {
    each(steps, function (step) { step.classList.add('on'); });
  } else if (story) {
    var waiting = false;
    var later = function () {
      if (waiting) return;
      waiting = true;
      requestAnimationFrame(function () { waiting = false; draw(); });
    };
    window.addEventListener('scroll', later, { passive: true });
    window.addEventListener('resize', later);
  }

  /* ---------- ten threads into the logo ---------- */

  // The markup holds the finished picture, and it stays like that without this part. Here the threads are drawn again in real
  // pixels, grow from left to right as the section comes up, and carry lights to the logo for as long as the page is scrolled,
  // up or down.
  function startThreads() {
    var box = document.querySelector('.ten');
    var svg = box.querySelector('svg');
    var lines = Array.prototype.slice.call(svg.querySelectorAll('path'));
    var START = [0, .62, .24, .86, .38, .1, .74, .48, .92, .3]; // where each light begins, so that they do not run in a row
    var LIGHT = 54;
    var threads = [];
    var ahead = 0;    // how far the page has been scrolled
    var at = 0;       // how far the lights have come: they follow and slow down
    var last = window.pageYOffset;
    var running = false;

    lines.forEach(function (line, i) {
      var track = line.cloneNode(false);
      var light = line.cloneNode(false);
      track.setAttribute('class', 'track');
      light.setAttribute('class', 'light');
      svg.insertBefore(track, lines[0]);
      svg.appendChild(light);
      threads.push({ track: track, line: line, light: light, start: START[i % START.length] });
    });
    each(svg.querySelectorAll('path'), function (path) { path.removeAttribute('vector-effect'); });

    function measure() {
      var w = svg.clientWidth;
      var h = svg.clientHeight;
      if (!w || !h) return;
      svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      each(svg.querySelectorAll('linearGradient'), function (fill) { fill.setAttribute('x2', w); });
      threads.forEach(function (thread, i) {
        var y = (i + .5) * h / threads.length;
        var d = 'M0 ' + y + 'C' + w / 2 + ' ' + y + ' ' + w / 2 + ' ' + h / 2 + ' ' + w + ' ' + h / 2;
        thread.track.setAttribute('d', d);
        thread.line.setAttribute('d', d);
        thread.light.setAttribute('d', d);
        thread.length = thread.line.getTotalLength();
        thread.line.style.strokeDasharray = thread.length + ' ' + thread.length;
        thread.period = Math.max(LIGHT * 3, thread.length / 2);
        thread.light.style.strokeDasharray = LIGHT + ' ' + (thread.period - LIGHT);
      });
      paint();
    }

    function paint() {
      var place = svg.getBoundingClientRect();
      var tall = window.innerHeight;
      if (place.bottom < -80 || place.top > tall + 80) return;
      // Begins when the first names are on the screen, ends when the logo is a little under the middle
      var done = (tall * .88 - place.top) / (tall * .24 + place.height * .5);
      var arrived = 0;
      threads.forEach(function (thread, i) {
        var own = Math.min(1, Math.max(0, done * 1.45 - i * .05));
        own = 1 - (1 - own) * (1 - own);
        arrived += own;
        thread.line.style.strokeDashoffset = (thread.length * (1 - own)).toFixed(1);
        thread.light.style.opacity = Math.max(0, own * 4 - 3).toFixed(2);
        thread.light.style.strokeDashoffset = (-(at + thread.start * thread.period) % thread.period).toFixed(1);
      });
      box.style.setProperty('--arrived', (arrived / threads.length).toFixed(3));
    }

    function step() {
      at += (ahead - at) * .14;
      paint();
      running = ahead - at > .4;
      if (running) requestAnimationFrame(step);
    }

    window.addEventListener('scroll', function () {
      var now = window.pageYOffset;
      ahead += Math.min(400, Math.abs(now - last)) * .8;
      last = now;
      if (!running) { running = true; requestAnimationFrame(step); }
    }, { passive: true });
    window.addEventListener('resize', measure);
    measure();
  }

  /* ---------- the ground: the two halves of the symbol ---------- */

  // The symbol of the logo is two equal parts turned towards each other, with a diamond between them. Here each part is a
  // bundle of fine lines, taller than the screen. At the top of the page the parts are far from each other, and they have
  // become the whole symbol when the page ends. A light goes slowly along the lines. The footer has the switch that stops it.
  function startGround() {
    var canvas = document.createElement('canvas');
    var pen = canvas.getContext && canvas.getContext('2d');
    if (!pen) return;
    canvas.className = 'ground';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(canvas, document.body.firstChild);

    // The outer and the inner edge of the upper part, corner by corner, from symbiosis-glyph.svg; the other part is the same, turned
    var OUTER = [[.44, -.97], [-.48, -.97], [-1.15, -.36], [-1.15, -.1], [-.73, .46]];
    var INNER = [[.02, -.55], [-.26, -.55], [-.64, -.2], [-.64, .04], [-.32, .46]];
    var LINES = 9;
    var DIAMOND = 4;
    // Where the two parts stand along the page: [how far down the page, upper part x and y, lower part x and y], in screens from the middle
    var WAY = [
      [0, -.30, .30, .34, -.22],
      [.2, -.40, -.16, .40, .30],
      [.45, .30, -.34, -.34, .34],
      [.72, -.26, -.22, .30, .24],
      [1, 0, 0, 0, 0]
    ];
    var wide = 0;
    var tall = 0;
    var size = 0;
    var far = 1;
    var where = null;   // the place on the page the parts have reached, they follow the scroll softly
    var clock = 0;
    var before = 0;
    var frame = 0;
    var moving = !reduceMotion;

    function measure() {
      var sharp = Math.min(2, window.devicePixelRatio || 1);
      wide = canvas.clientWidth;
      tall = canvas.clientHeight;
      canvas.width = Math.round(wide * sharp);
      canvas.height = Math.round(tall * sharp);
      pen.setTransform(sharp, 0, 0, sharp, 0, 0);
      size = Math.max(Math.min(wide, tall * 1.5) * .42, tall * .36);
      far = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      paint();
    }

    function place(down) {
      var i = 1;
      while (i < WAY.length - 1 && down > WAY[i][0]) i++;
      var a = WAY[i - 1];
      var b = WAY[i];
      var t = Math.min(1, Math.max(0, (down - a[0]) / (b[0] - a[0])));
      t = t * t * (3 - 2 * t);
      return [1, 2, 3, 4].map(function (k) { return a[k] + (b[k] - a[k]) * t; });
    }

    // One line of a part, corner by corner: t goes from its outer edge (0) to its inner edge (1)
    function corners(t, x, y, turn) {
      return OUTER.map(function (outer, c) {
        return [x + turn * size * (outer[0] + (INNER[c][0] - outer[0]) * t),
                y + turn * size * (outer[1] + (INNER[c][1] - outer[1]) * t)];
      });
    }

    // Draws the line side by side, so that it can fade out towards both its ends instead of stopping there in a row with the others
    function draw(line, paintOf, ends, dash, offset) {
      var done = 0;
      pen.setLineDash(dash);
      for (var c = 1; c < line.length; c++) {
        var a = line[c - 1];
        var b = line[c];
        var tip = c === 1 ? a : c === line.length - 1 ? b : null;
        if (tip) {
          var other = tip === a ? b : a;
          var fade = pen.createLinearGradient(tip[0], tip[1], other[0], other[1]);
          fade.addColorStop(0, 'rgba(' + ends + ',0)');
          fade.addColorStop(1, 'rgba(' + ends + ',1)');
          pen.strokeStyle = fade;
        } else {
          pen.strokeStyle = paintOf;
        }
        pen.lineDashOffset = offset + done;
        pen.beginPath();
        pen.moveTo(a[0], a[1]);
        pen.lineTo(b[0], b[1]);
        pen.stroke();
        done += Math.sqrt((b[0] - a[0]) * (b[0] - a[0]) + (b[1] - a[1]) * (b[1] - a[1]));
      }
    }

    function part(x, y, turn) {
      var run = size * 3.1;
      var light = size * .62;
      var from = turn > 0 ? '115,122,252' : '0,180,224';
      var to = turn > 0 ? '0,180,224' : '115,122,252';
      var tint = pen.createLinearGradient(x - size, y - size, x + size, y + size);
      tint.addColorStop(0, 'rgb(' + from + ')');
      tint.addColorStop(1, 'rgb(' + to + ')');
      for (var i = 0; i < LINES; i++) {
        // The lines breathe: the space between them moves from one edge to the other and back
        var t = i / (LINES - 1);
        t += Math.sin(clock * .32 + t * Math.PI * 2) * .035 * Math.sin(t * Math.PI);
        var line = corners(t, x, y, turn);
        pen.globalAlpha = .12;
        draw(line, '#aab4ff', '170,180,255', [], 0);
        pen.globalAlpha = .5;
        draw(line, tint, from, [light, run], -((clock * size * .11 + i * size * .09 + (turn > 0 ? 0 : run * .45)) % (run + light)));
      }
    }

    function paint() {
      if (where === null) where = reduceMotion ? 0 : window.pageYOffset / far;
      var p = place(Math.min(1, Math.max(0, where)));
      var mx = wide / 2;
      var my = tall / 2;
      pen.clearRect(0, 0, wide, tall);
      pen.lineWidth = 1;
      part(mx + p[0] * wide, my + p[1] * tall, 1);
      part(mx + p[2] * wide, my + p[3] * tall, -1);
      // The diamond stands between the two parts, and shows as they come close
      var near = Math.max(0, 1 - (Math.abs(p[0] - p[2]) + Math.abs(p[1] - p[3])) * 1.6);
      if (near > 0) {
        var dx = mx + (p[0] + p[2]) / 2 * wide;
        var dy = my + (p[1] + p[3]) / 2 * tall;
        pen.setLineDash([]);
        pen.strokeStyle = '#aab4ff';
        pen.globalAlpha = .18 * near;
        for (var i = 1; i <= DIAMOND; i++) {
          var r = size * .33 * i / DIAMOND;
          pen.beginPath();
          pen.moveTo(dx + r, dy);
          pen.lineTo(dx, dy - r);
          pen.lineTo(dx - r, dy);
          pen.lineTo(dx, dy + r);
          pen.closePath();
          pen.stroke();
        }
      }
      pen.globalAlpha = 1;
    }

    // About 30 pictures a second are enough for something this slow, and nothing is drawn in a tab nobody looks at
    function step(now) {
      frame = requestAnimationFrame(step);
      var passed = now - before;
      if (passed < 30) return;
      before = now;
      passed = Math.min(passed, 100) / 1000;
      clock += passed;
      where += (window.pageYOffset / far - where) * (1 - Math.exp(-passed * 5));
      paint();
    }
    function run() {
      cancelAnimationFrame(frame);
      if (moving && !document.hidden) frame = requestAnimationFrame(step);
    }

    var toggle = document.querySelector('.moves');
    if (!reduceMotion) {
      toggle.hidden = false;
      toggle.querySelector('input').addEventListener('change', function (e) { moving = e.target.checked; run(); });
      document.addEventListener('visibilitychange', run);
    }
    window.addEventListener('resize', measure);
    // Opened answers and late pictures make the page longer
    if (window.ResizeObserver) new ResizeObserver(function () {
      far = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    }).observe(document.body);
    measure();
    run();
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
    var answer = document.getElementById('ai');
    if (location.hash === '#ai' && answer) {
      answer.open = true;
      return;
    }
    var id = MOVED[location.hash.slice(1)];
    if (typeof id !== 'string' || !document.getElementById(id)) return;
    location.replace('#' + id);
  }

  /* ---------- start ---------- */

  document.documentElement.classList.add('sym-boot', 'sym-ready');

  startGround();
  if (!reduceMotion && document.querySelector('.ten')) startThreads();

  followOldAnchor();
  window.addEventListener('hashchange', followOldAnchor);
  // From now on a link glides to its place. Before the page has loaded, a shared link such as /#faq opens there at once.
  var glide = function () { setTimeout(function () { document.documentElement.classList.add('sym-glide'); }, 0); };
  if (document.readyState === 'complete') glide();
  else window.addEventListener('load', glide);
  if (!reduceMotion && story) {
    draw();
    if (document.fonts) document.fonts.ready.then(draw);
  }
})();
