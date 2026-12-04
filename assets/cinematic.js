(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const root=document.documentElement,button=document.querySelector('.motion-toggle');
 let paused=reduced.matches;
 const apply=()=>{root.classList.toggle('motion-paused',paused);button.setAttribute('aria-pressed',String(paused));button.textContent=paused?'Resume motion ▷':'Pause motion Ⅱ';};
 apply();button.addEventListener('click',()=>{paused=!paused;apply();});reduced.addEventListener('change',e=>{paused=e.matches;apply();});
 const progress=document.querySelector('.scroll-progress');let frame=false;
 const update=()=>{const d=root.scrollHeight-innerHeight;progress.style.transform=`scaleX(${d>0?scrollY/d:0})`;frame=false;};
 addEventListener('scroll',()=>{if(!frame){frame=true;requestAnimationFrame(update)}},{passive:true});addEventListener('resize',update);update();
 if('IntersectionObserver' in window && !reduced.matches){
  const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in-view');observer.unobserve(e.target)}}),{threshold:.08});
  document.querySelectorAll('.section-head,.about-copy,.portrait-stage,.focus>div,.project,.early-card,.education-card,.credential,.stack-card,.personal-heading,.personal-card,.language-card,.contact').forEach((e,i)=>{e.style.setProperty('--delay',`${i%3*65}ms`);e.classList.add('scene-reveal');observer.observe(e)});
  document.addEventListener('focusin',e=>{const item=e.target.closest('.scene-reveal');if(item){item.classList.add('in-view');observer.unobserve(item)}});
 }
 const hero=document.querySelector('.cinematic-hero'),objects=[...document.querySelectorAll('[data-depth]')];
 if(matchMedia('(hover: hover) and (pointer: fine)').matches){
  hero.addEventListener('pointermove',e=>{if(paused||reduced.matches)return;const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;objects.forEach(o=>{const d=Number(o.dataset.depth);o.style.setProperty('--dx',`${x*d}px`);o.style.setProperty('--dy',`${y*d}px`)});});
  hero.addEventListener('pointerleave',()=>objects.forEach(o=>{o.style.setProperty('--dx','0px');o.style.setProperty('--dy','0px')}));
 }
 // Stop ambient animation while the scene is outside the viewport.
 if('IntersectionObserver' in window){new IntersectionObserver(entries=>{entries.forEach(e=>hero.classList.toggle('scene-away',!e.isIntersecting))}).observe(hero)}
})();
