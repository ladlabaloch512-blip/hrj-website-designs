
document.addEventListener('DOMContentLoaded',function(){
 var b=document.querySelector('.burger'),d=document.querySelector('.drawer');
 if(b&&d){b.addEventListener('click',function(){var o=d.classList.toggle('open');b.setAttribute('aria-expanded',o);});}
 var f=document.getElementById('contact-form');
 if(f){f.addEventListener('submit',function(e){e.preventDefault();
  var n=document.getElementById('f-name').value.trim(),p=document.getElementById('f-phone').value.trim(),m=document.getElementById('f-msg').value.trim();
  var text='Assalamualaikum, my name is '+n+'. My phone number is '+p+'. '+m;
  var note=document.getElementById('form-note'); if(note){note.classList.add('show');}
  window.open('https://wa.me/923165997388?text='+encodeURIComponent(text),'_blank');
 });}
});
