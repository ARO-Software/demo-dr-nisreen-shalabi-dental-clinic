/* عيادة الدكتورة نسرين الشلبي — main.js
   No trackers, no storage. Clinic time is always Asia/Amman. */
(function () {
  'use strict';

  var TZ = 'Asia/Amman';
  var OPEN = 9, CLOSE = 17;               // ٩:٠٠ ص – ٥:٠٠ م، سبعة أيام
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── clinic-local time ─────────────────────────── */
  function ammanNow() {
    try {
      var parts = new Intl.DateTimeFormat('en-US', {
        timeZone: TZ, weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false
      }).formatToParts(new Date());
      var out = {};
      parts.forEach(function (p) { out[p.type] = p.value; });
      var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      var h = parseInt(out.hour, 10);
      return { day: days[out.weekday], hour: h === 24 ? 0 : h, minute: parseInt(out.minute, 10) };
    } catch (e) {
      var d = new Date();
      return { day: d.getDay(), hour: d.getHours(), minute: d.getMinutes() };
    }
  }

  function toArabicDigits(s) {
    return String(s).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[+d]; });
  }

  /* ── open / closed chip ────────────────────────── */
  var chip = document.getElementById('statusChip');
  var chipTxt = document.getElementById('statusTxt');

  function paintStatus() {
    if (!chip || !chipTxt) return;
    var t = ammanNow();
    var isOpen = t.hour >= OPEN && t.hour < CLOSE;
    chip.classList.toggle('is-closed', !isOpen);
    chipTxt.textContent = isOpen
      ? 'مفتوحون الآن · حتى ٥:٠٠ مساءً'
      : 'مغلقون الآن · نفتح ٩:٠٠ صباحاً';
    chip.hidden = false;
  }
  paintStatus();
  setInterval(paintStatus, 60000);

  /* ── today's row in the hours card ─────────────── */
  var todayIdx = ammanNow().day;
  var dayRow = document.querySelector('#days li[data-d="' + todayIdx + '"]');
  if (dayRow) {
    dayRow.classList.add('is-today');
    dayRow.setAttribute('aria-current', 'date');
  }

  /* ── footer year ───────────────────────────────── */
  var yr = document.getElementById('yr');
  if (yr) {
    try {
      yr.textContent = toArabicDigits(
        new Intl.DateTimeFormat('en-US', { timeZone: TZ, year: 'numeric' }).format(new Date())
      );
    } catch (e) { /* keep the static fallback */ }
  }

  /* ── sticky header condense ────────────────────── */
  var header = document.getElementById('header');
  var fab = document.querySelector('.fab');
  var ticking = false;

  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle('is-stuck', y > 16);
    if (fab) fab.classList.toggle('is-on', y > 520);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ── scroll reveal ─────────────────────────────── */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  // stagger the service grid
  document.querySelectorAll('.svc__card').forEach(function (card, i) {
    card.style.setProperty('--d', (i % 4) * 70 + 'ms');
  });

  function showAll() { reveals.forEach(function (el) { el.classList.add('is-in'); }); }

  if (reduce || !('IntersectionObserver' in window)) {
    showAll();
    var dialCard = document.querySelector('.dial-card');
    if (dialCard) dialCard.classList.add('is-in');
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ── nav: highlight the section you're reading ─── */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ── smooth anchor scroll that clears the header ─ */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id === '#' || id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var offset = header ? header.offsetHeight + 12 : 0;
      var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top: Math.max(top, 0), behavior: reduce ? 'auto' : 'smooth' });
      if (history.replaceState) history.replaceState(null, '', id);
    });
  });
})();
