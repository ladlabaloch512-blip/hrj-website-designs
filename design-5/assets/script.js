document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded',function(){
 var b=document.querySelector('.burger'),d=document.querySelector('.drawer');
 if(b&&d){b.addEventListener('click',function(){var o=d.classList.toggle('open');b.setAttribute('aria-expanded',o);b.classList.toggle('open',o);});}
 var f=document.getElementById('contact-form');
 if(f){f.addEventListener('submit',function(e){e.preventDefault();
  var n=document.getElementById('f-name').value.trim(),p=document.getElementById('f-phone').value.trim(),m=document.getElementById('f-msg').value.trim();
  var text='Assalamualaikum, my name is '+n+'. My phone number is '+p+'. '+m;
  var note=document.getElementById('form-note'); if(note){note.classList.add('show');}
  window.open('https://wa.me/923165997388?text='+encodeURIComponent(text),'_blank');
 });}
 /* scroll reveal */
 var els=document.querySelectorAll('.reveal,.rv,.rv-l,.rv-r,.rv-z');
 if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(entries){
   entries.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in-view');io.unobserve(en.target);}});
  },{threshold:.01,rootMargin:'0px 0px 80px 0px'});
  els.forEach(function(el){io.observe(el);});
 }else{els.forEach(function(el){el.classList.add('in-view');});}
 /* FAQ accordion */
 document.querySelectorAll('.faq-q').forEach(function(q){
  q.addEventListener('click',function(){
   var item=q.parentElement,open=item.classList.contains('open');
   item.parentElement.querySelectorAll('.faq-item.open').forEach(function(o){
    o.classList.remove('open');o.querySelector('.faq-q').setAttribute('aria-expanded','false');
    o.querySelector('.faq-a').style.maxHeight='0px';});
   if(!open){item.classList.add('open');q.setAttribute('aria-expanded','true');
    var a=item.querySelector('.faq-a');a.style.maxHeight=a.scrollHeight+'px';}
  });
 });
 /* header on scroll + back to top + parallax */
 var header=document.querySelector('header');
 var topBtn=document.createElement('button');
 topBtn.className='to-top';topBtn.type='button';topBtn.setAttribute('aria-label','Back to top');
 topBtn.innerHTML='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 4l8 8-2.4 2.4L12 8.8l-5.6 5.6L4 12z" fill="currentColor"/></svg>';
 document.body.appendChild(topBtn);
 topBtn.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
 var px=document.querySelectorAll('[data-parallax]');
 var ticking=false;
 function onScroll(){
  var y=window.scrollY||0;
  if(header){header.classList.toggle('scrolled',y>40);}
  els.forEach(function(el){if(!el.classList.contains('in-view')&&el.getBoundingClientRect().top<window.innerHeight+80){el.classList.add('in-view');}});
  topBtn.classList.toggle('show',y>600);
  px.forEach(function(el){
   var r=el.parentElement.getBoundingClientRect();
   var off=(r.top+r.height/2-window.innerHeight/2)*parseFloat(el.getAttribute('data-parallax')||'0.08');
   off=Math.max(-32,Math.min(32,off));
   el.style.transform='translateY('+off.toFixed(1)+'px)';
  });
  ticking=false;
 }
 window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll);}},{passive:true});
 onScroll();
});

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
