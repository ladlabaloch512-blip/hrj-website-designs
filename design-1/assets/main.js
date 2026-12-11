(function () {
  document.documentElement.classList.add('js');

  /* mobile drawer */
  var burger = document.querySelector('.burger');
  var drawer = document.querySelector('.drawer');
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      var open = drawer.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        drawer.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* scroll reveal, staggered via --d custom property */
  var revealEls = document.querySelectorAll('.reveal, .rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* header shrink on scroll + back to top */
  var header = document.querySelector('header');
  var toTop = document.createElement('button');
  toTop.className = 'to-top';
  toTop.setAttribute('aria-label', 'Back to top');
  toTop.innerHTML = '&#8593;';
  document.body.appendChild(toTop);
  toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* light parallax on marked artwork */
  var parallaxEls = document.querySelectorAll('[data-parallax]');
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('scrolled', y > 60);
    toTop.classList.toggle('show', y > 700);
    parallaxEls.forEach(function (el) {
      var rect = el.parentElement.getBoundingClientRect();
      var progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      var shift = (progress - 0.5) * parseFloat(el.getAttribute('data-parallax') || '60');
      var flip = el.classList.contains('right') ? ' scaleX(-1)' : '';
      el.style.transform = 'translateY(' + shift.toFixed(1) + 'px)' + flip;
    });
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; window.requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* FAQ accordion, smooth height */
  document.querySelectorAll('.faq-item').forEach(function (item) {
    var btn = item.querySelector('.faq-q');
    var panel = item.querySelector('.faq-a');
    if (!btn || !panel) return;
    btn.addEventListener('click', function () {
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (other) {
        other.classList.remove('open');
        other.querySelector('.faq-a').style.maxHeight = '0px';
        other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        panel.style.maxHeight = panel.scrollHeight + 'px';
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* contact form opens WhatsApp prefilled */
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('f-name').value.trim();
      var phone = document.getElementById('f-phone').value.trim();
      var message = document.getElementById('f-message').value.trim();
      var text = 'Assalam o Alaikum, my name is ' + name + '. My phone number is ' + phone + '. ' + message;
      var note = document.getElementById('form-note');
      if (note) note.classList.add('show');
      window.open('https://wa.me/923165997388?text=' + encodeURIComponent(text), '_blank');
    });
  }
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
