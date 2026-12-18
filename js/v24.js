/* v24「白昼」 · 交互 */
(function () {
  'use strict';

  /* 裸域跳 www */
  (function () {
    if (location.hostname === 'cdswgg.cn') {
      location.replace(location.protocol + '//www.cdswgg.cn' + location.pathname + location.search + location.hash);
    }
  })();

  function q(s, r) { return (r || document).querySelector(s); }
  function qa(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  /* ---------------- 首页幻灯 ---------------- */
  var hero = q('.hero');
  if (hero) {
    var slides = qa('.hs', hero);
    var picks = qa('.hlist button', hero);
    var segs = qa('.segs i', hero);
    var cnt = q('.cnt', hero);
    var i = 0, timer = null, wait = 6600;

    var pad = function (n) { return n < 10 ? '0' + n : '' + n; };

    function paint(n) {
      i = (n + slides.length) % slides.length;
      slides.forEach(function (s, k) { s.classList.toggle('on', k === i); });
      picks.forEach(function (b, k) { b.classList.toggle('on', k === i); });
      segs.forEach(function (s, k) {
        s.classList.remove('on');
        if (k === i) { void s.offsetWidth; s.classList.add('on'); }
      });
      if (cnt) cnt.textContent = pad(i + 1) + ' / ' + pad(slides.length);
    }

    function play() { stop(); timer = setInterval(function () { paint(i + 1); }, wait); }
    function stop() { if (timer) { clearInterval(timer); timer = null; } }

    picks.forEach(function (b, k) { b.addEventListener('click', function () { paint(k); play(); }); });
    segs.forEach(function (s, k) { s.addEventListener('click', function () { paint(k); play(); }); });
    var prev = q('.arw .prev', hero), next = q('.arw .next', hero);
    if (prev) prev.addEventListener('click', function () { paint(i - 1); play(); });
    if (next) next.addEventListener('click', function () { paint(i + 1); play(); });

    hero.addEventListener('mouseenter', stop);
    hero.addEventListener('mouseleave', play);

    var sx = 0, sy = 0;
    hero.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; stop(); }, { passive: true });
    hero.addEventListener('touchend', function (e) {
      var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy)) paint(i + (dx < 0 ? 1 : -1));
      play();
    }, { passive: true });

    paint(0);
    play();
  }

  /* ---------------- 栏目页幻灯 ---------------- */
  qa('.phead').forEach(function (ph) {
    var slides = qa('.slide', ph);
    if (slides.length < 2) return;
    var dots = qa('.slide-dots i', ph);
    var k = 0, t = null;

    function go(n) {
      k = (n + slides.length) % slides.length;
      slides.forEach(function (s, x) { s.classList.toggle('on', x === k); });
      dots.forEach(function (d, x) { d.classList.toggle('on', x === k); });
    }
    function auto() { if (t) clearInterval(t); t = setInterval(function () { go(k + 1); }, 6200); }

    dots.forEach(function (d, x) { d.addEventListener('click', function () { go(x); auto(); }); });
    var p = q('.pPrev', ph), n2 = q('.pNext', ph);
    if (p) p.addEventListener('click', function () { go(k - 1); auto(); });
    if (n2) n2.addEventListener('click', function () { go(k + 1); auto(); });
    ph.addEventListener('mouseenter', function () { if (t) clearInterval(t); });
    ph.addEventListener('mouseleave', auto);
    auto();
  });

  /* ---------------- 看图 ---------------- */
  var lb = q('#lb');
  if (lb) {
    var img = q('img', lb);
    qa('.gal3 img, .grid8 img, .cgrid img, .crow img').forEach(function (im) {
      im.addEventListener('click', function () {
        img.src = im.src;
        img.alt = im.alt;
        lb.classList.add('on');
      });
    });
    lb.addEventListener('click', function () { lb.classList.remove('on'); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') lb.classList.remove('on'); });
  }
})();
