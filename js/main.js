// Main JS: mobile nav, smooth scroll, reveal-on-scroll, subtle parallax
(function(){
  'use strict'

  document.addEventListener('DOMContentLoaded',function(){
    // Mobile nav toggle
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('nav-menu');
    toggle && toggle.addEventListener('click', function(){
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('show');
    });

    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(a=>{
      a.addEventListener('click', function(e){
        const href = this.getAttribute('href');
        if(href.length>1){
          e.preventDefault();
          document.querySelector(href).scrollIntoView({behavior:'smooth',block:'start'});
          if(nav.classList.contains('show')){nav.classList.remove('show');toggle.setAttribute('aria-expanded','false')}
        }
      });
    });

    // Reveal on scroll
    const observer = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){
          entry.target.classList.add('visible');
        }
      });
    },{threshold:0.12});

    document.querySelectorAll('.section-head, .menu-col, .quote, .visit, .order-ctas').forEach(el=>{
      el.classList.add('reveal'); observer.observe(el);
    });

    // Parallax hero media
    const hero = document.querySelector('.hero');
    const heroMedia = document.querySelector('.hero-media');
    if(hero){
      window.addEventListener('scroll', ()=>{
        const scrolled = window.scrollY;
        const offset = Math.min(scrolled * 0.15, 80);
        heroMedia.style.transform = `translateY(${offset}px) scale(1.03)`;
      }, {passive:true});
    }

    // Lazy-load images (simple)
    document.querySelectorAll('img').forEach(img=>{
      if(!img.complete){
        img.addEventListener('load', ()=>{img.style.opacity=1});
      }
    });
  });
})();