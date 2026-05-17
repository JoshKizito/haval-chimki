/* =====================================================
   HAVAL — main.js
   ===================================================== */
document.addEventListener('DOMContentLoaded', () => {

  /* ── Swiper: M6 ── */
  const swiperM6 = new Swiper('#swiper-m6', {
    loop: false,
    speed: 480,
    effect: 'fade',
    fadeEffect: { crossFade: true },
    allowTouchMove: false,
  });

  /* ── Swiper: Dargo X ── */
  const swiperDargo = new Swiper('#swiper-dargo', {
    loop: false,
    speed: 480,
    effect: 'fade',
    fadeEffect: { crossFade: true },
    allowTouchMove: false,
  });

  /* ── Color pickers ── */
  function initPicker(wrapperId, swiper) {
    const dots = document.querySelectorAll(`#${wrapperId} .cdot`);
    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        dots.forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
        swiper.slideTo(parseInt(dot.dataset.slide, 10));
      });
    });
  }
  initPicker('cp-m6', swiperM6);
  initPicker('cp-dargo', swiperDargo);

  /* ── Countdown Timer with circular progress ── */
  const CIRCUMFERENCE = 2 * Math.PI * 40; // r=40 in SVG viewBox 90×90
  const endDate = new Date();
  endDate.setDate(endDate.getDate() + 8);
  endDate.setHours(8, 56, 28, 0);

  const rings = {
    days:  { el: document.getElementById('t-days'),  ring: document.getElementById('ring-days'),  max: 30 },
    hours: { el: document.getElementById('t-hours'), ring: document.getElementById('ring-hours'), max: 24 },
    mins:  { el: document.getElementById('t-mins'),  ring: document.getElementById('ring-mins'),  max: 60 },
    secs:  { el: document.getElementById('t-secs'),  ring: document.getElementById('ring-secs'),  max: 60 },
  };

  // Init dasharray on all rings
  Object.values(rings).forEach(r => {
    r.ring.style.strokeDasharray = CIRCUMFERENCE;
  });

  function pad(n) { return String(n).padStart(2, '0'); }

  function setRing(ring, val, max) {
    const pct = Math.max(0, Math.min(1, val / max));
    ring.style.strokeDashoffset = CIRCUMFERENCE * (1 - pct);
  }

  function tick() {
    const diff = endDate - Date.now();
    if (diff <= 0) {
      Object.values(rings).forEach(r => { r.el.textContent = '00'; setRing(r.ring, 0, r.max); });
      return;
    }
    const d = Math.floor(diff / 86400000);
    const h = Math.floor((diff % 86400000) / 3600000);
    const m = Math.floor((diff % 3600000) / 60000);
    const s = Math.floor((diff % 60000) / 1000);

    rings.days.el.textContent  = pad(d);
    rings.hours.el.textContent = pad(h);
    rings.mins.el.textContent  = pad(m);
    rings.secs.el.textContent  = pad(s);

    setRing(rings.days.ring,  d, rings.days.max);
    setRing(rings.hours.ring, h, rings.hours.max);
    setRing(rings.mins.ring,  m, rings.mins.max);
    setRing(rings.secs.ring,  s, rings.secs.max);
  }
  tick();
  setInterval(tick, 1000);

  /* ── Fancybox ── */
  $.fancybox.defaults.animationEffect = 'fade';
  $.fancybox.defaults.transitionEffect = 'fade';
  $('[data-fancybox]').fancybox({
    touch: false,
    toolbar: true,
    smallBtn: true,
    afterShow() {
      document.getElementById('pf-success').style.display = 'none';
      document.getElementById('pf-form').style.display    = 'flex';
    }
  });

  /* ── Popup submit ── */
  document.getElementById('popup-submit').addEventListener('click', () => {
    const name  = document.getElementById('f-name').value.trim();
    const phone = document.getElementById('f-phone').value.trim();
    if (!name || phone.length < 6) {
      alert('Пожалуйста, заполните все обязательные поля.');
      return;
    }
    document.getElementById('pf-form').style.display    = 'none';
    document.getElementById('pf-success').style.display = 'block';
    setTimeout(() => $.fancybox.close(), 3000);
  });

  /* ── Burger menu ── */
  const burger = document.getElementById('burger');
  const models = document.querySelector('.main-nav__models');
  burger.addEventListener('click', () => {
    models.classList.toggle('open');
    const open = models.classList.contains('open');
    const spans = burger.querySelectorAll('span');
    spans[0].style.transform = open ? 'translateY(7px) rotate(45deg)' : '';
    spans[1].style.opacity   = open ? '0' : '1';
    spans[2].style.transform = open ? 'translateY(-7px) rotate(-45deg)' : '';
  });
  models.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      models.classList.remove('open');
      burger.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = '1'; });
    });
  });

  /* ── Scroll fade-up ── */
  document.querySelectorAll('.cs-head, .car-showcase, .feat-grid, .timer-section__inner').forEach(el => {
    el.classList.add('fade-up');
  });
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.fade-up').forEach(el => io.observe(el));

});