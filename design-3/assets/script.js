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

/* Expansion animations: reveals, accordion, header, parallax, back-to-top */
(function(){
  var revealEls=document.querySelectorAll('.reveal,.reveal2,.reveal3,.rv,.rv-l,.rv-r,.rv-z');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){en.target.classList.add('in-view');io.unobserve(en.target);}
      });
    },{threshold:0.04,rootMargin:'0px 0px 160px 0px'});
    revealEls.forEach(function(el){io.observe(el);});
  }else{
    revealEls.forEach(function(el){el.classList.add('in-view');});
  }
  /* FAQ accordion */
  document.querySelectorAll('.faq-item').forEach(function(item){
    var btn=item.querySelector('.faq-q');
    var panel=item.querySelector('.faq-a');
    if(!btn||!panel)return;
    btn.addEventListener('click',function(){
      var open=item.classList.toggle('open');
      btn.setAttribute('aria-expanded',open?'true':'false');
      panel.style.maxHeight=open?(panel.scrollHeight+'px'):'0px';
    });
  });
  /* header shrink + back-to-top + parallax, rAF throttled */
  var header=document.querySelector('header.site');
  var backTop=document.querySelector('.back-top');
  var parallaxEls=document.querySelectorAll('[data-parallax]');
  var ticking=false;
  function onScroll(){
    var y=window.scrollY||window.pageYOffset;
    if(header)header.classList.toggle('scrolled',y>40);
    if(backTop)backTop.classList.toggle('show',y>600);
    parallaxEls.forEach(function(el){
      var r=el.getBoundingClientRect();
      var offset=(r.top+r.height/2-window.innerHeight/2)*parseFloat(el.getAttribute('data-parallax')||'0.05');
      offset=Math.max(-42,Math.min(42,offset));
      if(!el.classList.contains('in-view'))return;
      el.style.transform='translateY('+(-offset).toFixed(1)+'px)';
    });
    ticking=false;
  }
  window.addEventListener('scroll',function(){
    if(!ticking){ticking=true;window.requestAnimationFrame(onScroll);}
  },{passive:true});
  onScroll();
  if(backTop){
    backTop.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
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
