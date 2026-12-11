(function(){
  var burger=document.querySelector('.burger');
  var drawer=document.querySelector('.drawer');
  if(burger&&drawer){
    burger.addEventListener('click',function(){
      var open=drawer.classList.toggle('open');
      burger.setAttribute('aria-expanded',open?'true':'false');
    });
    drawer.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){drawer.classList.remove('open');burger.setAttribute('aria-expanded','false');});
    });
  }
  var form=document.querySelector('form.msg');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var name=form.querySelector('[name="name"]').value.trim();
      var phone=form.querySelector('[name="phone"]').value.trim();
      var msg=form.querySelector('[name="message"]').value.trim();
      var text='Assalam o Alaikum, my name is '+name+'. My phone number is '+phone+'. '+msg;
      var note=form.querySelector('.form-note');
      if(note){note.classList.add('show');}
      window.open('https://wa.me/923165997388?text='+encodeURIComponent(text),'_blank');
    });
  }
})();
