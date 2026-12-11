(function () {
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
