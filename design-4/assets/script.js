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
