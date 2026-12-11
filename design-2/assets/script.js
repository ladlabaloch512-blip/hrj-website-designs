document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded',function(){
  var burger=document.querySelector('.burger');
  var drawer=document.querySelector('.drawer');
  if(burger&&drawer){
    burger.addEventListener('click',function(){
      var open=drawer.classList.toggle('open');
      var hdr=document.querySelector('header');
      if(open&&hdr){hdr.classList.remove('header-hidden');}
      burger.setAttribute('aria-expanded',open?'true':'false');
    });
    drawer.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){drawer.classList.remove('open');});
    });
  }
  /* scroll reveal */
  var targets=document.querySelectorAll('.reveal,.rv,.rv-l,.rv-r,.rv-z');
  if('IntersectionObserver' in window){
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}
      });
    },{threshold:0.01,rootMargin:'0px 0px -4% 0px'});
    targets.forEach(function(el){io.observe(el);});
  }else{
    targets.forEach(function(el){el.classList.add('in');});
  }
  /* header shrink + back to top + parallax */
  var header=document.querySelector('header');
  var toTop=document.createElement('button');
  toTop.id='to-top';toTop.type='button';toTop.setAttribute('aria-label','Back to top');
  toTop.innerHTML='&#8593;';
  document.body.appendChild(toTop);
  toTop.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'});});
  var pxEls=document.querySelectorAll('[data-parallax]');
  var ticking=false,lastY=window.scrollY||0;
  function onScroll(){
    var y=window.scrollY||0;
    if(header){
      header.classList.toggle('scrolled',y>40);
      var drawerOpen=drawer&&drawer.classList.contains('open');
      if(y<=160||drawerOpen){header.classList.remove('header-hidden');}
      else if(y>lastY+4){header.classList.add('header-hidden');}
      else if(y<lastY-4){header.classList.remove('header-hidden');}
    }
    lastY=y;
    toTop.classList.toggle('show',y>700);
    pxEls.forEach(function(el){
      var r=el.parentElement.getBoundingClientRect();
      var off=(r.top+r.height/2-window.innerHeight/2)*-0.06;
      el.style.transform='translateY('+off.toFixed(1)+'px)';
    });
    ticking=false;
  }
  window.addEventListener('scroll',function(){
    if(!ticking){ticking=true;requestAnimationFrame(onScroll);}
  },{passive:true});
  onScroll();
  /* faq accordion */
  document.querySelectorAll('.faq-item').forEach(function(item){
    var q=item.querySelector('.faq-q'),a=item.querySelector('.faq-a');
    if(!q||!a){return;}
    q.addEventListener('click',function(){
      var open=item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function(o){
        o.classList.remove('open');
        o.querySelector('.faq-a').style.maxHeight='0px';
        o.querySelector('.faq-q').setAttribute('aria-expanded','false');
      });
      if(!open){
        item.classList.add('open');
        a.style.maxHeight=a.scrollHeight+'px';
        q.setAttribute('aria-expanded','true');
      }
    });
  });
  var form=document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var name=document.getElementById('f-name').value.trim();
      var phone=document.getElementById('f-phone').value.trim();
      var msg=document.getElementById('f-message').value.trim();
      var text='Assalam o Alaikum, my name is '+name+'. My phone number is '+phone+'. '+msg;
      var note=document.getElementById('form-note');
      if(note){note.style.display='block';}
      window.open('https://wa.me/923165997388?text='+encodeURIComponent(text),'_blank');
    });
  }
});
