(function () {
  var toggle = document.querySelector('.menu-toggle');
  var menu = document.getElementById('site-menu');
  if (!toggle || !menu) return;
  function open() {
    menu.hidden = false;
    requestAnimationFrame(function () { menu.classList.add('is-open'); });
    toggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    menu.querySelector('.site-menu__close').focus();
  }
  function close() {
    menu.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setTimeout(function () { menu.hidden = true; }, 250);
    toggle.focus();
  }
  toggle.addEventListener('click', open);
  menu.querySelectorAll('[data-menu-close]').forEach(function (el) { el.addEventListener('click', close); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) close(); });
})();

(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { io.observe(el); });
  }
  if (reduce) return;
  var hero = document.querySelector('.hero__img');
  var star = document.querySelector('.site-footer__star .star');
  var ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY;
      if (hero && y < window.innerHeight * 1.2) hero.style.transform = 'translateY(' + (y * 0.25) + 'px) scale(1.05)';
      if (star) star.style.rotate = (y * 0.15) + 'deg';
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

(function () {
  var galleries = document.querySelectorAll('[data-lightbox]');
  if (!galleries.length) return;
  var box = document.createElement('div');
  box.className = 'lightbox'; box.hidden = true;
  box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Photo viewer');
  box.innerHTML = '<button class="lightbox__prev" aria-label="Previous photo">&larr;</button><img alt=""><button class="lightbox__next" aria-label="Next photo">&rarr;</button><button class="lightbox__close" aria-label="Close">&times;</button><p class="lightbox__count"></p>';
  document.body.appendChild(box);
  var img = box.querySelector('img'), count = box.querySelector('.lightbox__count');
  var items = [], i = 0, last = null;
  function show(n) {
    i = (n + items.length) % items.length;
    img.src = items[i].href; img.alt = items[i].querySelector('img').alt;
    count.textContent = (i + 1) + ' / ' + items.length;
    var pre = new Image(); pre.src = items[(i + 1) % items.length].href;
  }
  function open(list, n) { items = list; last = document.activeElement; box.hidden = false; document.body.style.overflow = 'hidden'; show(n); box.querySelector('.lightbox__close').focus(); }
  function close() { box.hidden = true; document.body.style.overflow = ''; img.removeAttribute('src'); if (last) last.focus(); }
  galleries.forEach(function (g) {
    var list = Array.prototype.slice.call(g.querySelectorAll('a'));
    list.forEach(function (a, n) { a.addEventListener('click', function (e) { e.preventDefault(); open(list, n); }); });
  });
  box.querySelector('.lightbox__prev').addEventListener('click', function () { show(i - 1); });
  box.querySelector('.lightbox__next').addEventListener('click', function () { show(i + 1); });
  box.querySelector('.lightbox__close').addEventListener('click', close);
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (box.hidden) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
  var x0 = null;
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) { if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
})();

(function () {
  var grid = document.querySelector('.work-grid');
  if (!grid) return;
  var out = document.querySelector('.work__readout');
  var idle = out.textContent;
  function show(e) { var c = e.target.closest('a.work-grid__cell'); if (!c) return; out.textContent = c.dataset.label; out.classList.add('is-on'); }
  function hide() { out.textContent = idle; out.classList.remove('is-on'); }
  grid.addEventListener('mouseover', show);
  grid.addEventListener('focusin', show);
  grid.addEventListener('mouseleave', hide);
  grid.addEventListener('focusout', hide);
})();
