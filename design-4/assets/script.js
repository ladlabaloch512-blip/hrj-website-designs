// HRJ Design 4 - Warm Hope
(function () {
  var burger = document.querySelector('.burger');
  var nav = document.querySelector('nav.main');
  if (burger && nav) {
    burger.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('f-name').value.trim();
      var phone = document.getElementById('f-phone').value.trim();
      var message = document.getElementById('f-message').value.trim();
      var text = 'Assalam o Alaikum, my name is ' + name + '. My phone number is ' + phone + '. ' + message;
      var url = 'https://wa.me/923165997388?text=' + encodeURIComponent(text);
      var note = document.getElementById('form-note');
      if (note) {
        note.textContent = 'Thank you, ' + name + '. WhatsApp is opening with your message ready to send to 0316-5997388.';
        note.classList.add('show');
      }
      window.open(url, '_blank');
    });
  }
})();

// EXPANSION: reveal animations, accordion, header on scroll, back to top, parallax
(function () {
  document.documentElement.classList.add('js');

  // auto reveal targets on existing sections and cards
  var auto = document.querySelectorAll(
    '.about-card,.branch-card,.city-card,.big-branch,.phone-card,.form-card,' +
    '.talk-card,.talk-band,.cta-band,.sec-title,.left-title,.slogan-caps,.oval,' +
    '.about-split > div,.strip figure,.slogan-big'
  );
  auto.forEach(function (el, i) {
    if (!el.classList.contains('rv') && !el.classList.contains('rise')) {
      el.classList.add('rv');
      if (i % 3 === 1) el.classList.add('rv-left');
      if (i % 3 === 2) el.classList.add('rv-right');
    }
  });
  // stagger siblings inside grids
  document.querySelectorAll('.steps-grid,.split-grid,.gallery-grid,.branch-grid,.faq').forEach(function (grid) {
    Array.prototype.forEach.call(grid.children, function (child, i) {
      child.style.transitionDelay = (i * 0.12) + 's';
    });
  });

  var targets = document.querySelectorAll('.rv,.rise');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0, rootMargin: '0px 0px 90px 0px' });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('in'); });
  }

  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    var panel = item.querySelector('.faq-a');
    if (!btn || !panel) return;
    btn.addEventListener('click', function () {
      var open = item.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      panel.style.maxHeight = open ? panel.scrollHeight + 'px' : '0px';
    });
  });

  // header shrink/shadow + back to top
  var header = document.querySelector('header');
  var topBtn = document.createElement('button');
  topBtn.className = 'back-top';
  topBtn.type = 'button';
  topBtn.setAttribute('aria-label', 'Back to top');
  topBtn.innerHTML = '&#8593;';
  document.body.appendChild(topBtn);
  topBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // parallax layers
  var layers = document.querySelectorAll('[data-parallax]');
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || 0;
    // reveal sweep: anything at or above the fold line shows, even on fast scroll
    document.querySelectorAll('.rv:not(.in),.rise:not(.in)').forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight * 1.05) el.classList.add('in');
    });
    if (header) header.classList.toggle('scrolled', y > 40);
    topBtn.classList.toggle('show', y > 600);
    layers.forEach(function (layer) {
      var r = layer.parentElement.getBoundingClientRect();
      var progress = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
      layer.style.transform = 'translateY(' + (progress * -46) + 'px)';
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
})();

/* Airbnb-style header: hide on scroll down, reveal on scroll up */
(function () {
  var header = document.querySelector('header');
  if (!header) return;
  var lastY = window.scrollY || 0, ticking = false;
  function menuOpen() {
    return !!document.querySelector('.drawer.open, nav.main.open, .burger[aria-expanded="true"]');
  }
  function update() {
    ticking = false;
    var y = Math.max(0, window.scrollY || 0);
    if (menuOpen() || y <= 120) {
      header.classList.remove('header-hidden');
    } else if (y > lastY + 6) {
      header.classList.add('header-hidden');
    } else if (y < lastY - 6) {
      header.classList.remove('header-hidden');
    }
    if (Math.abs(y - lastY) > 6 || y <= 120) lastY = y;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }, { passive: true });
  var burger = document.querySelector('.burger');
  if (burger) burger.addEventListener('click', function () {
    header.classList.remove('header-hidden');
  });
})();
