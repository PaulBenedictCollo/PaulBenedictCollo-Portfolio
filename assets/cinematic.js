(() => {
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const root=document.documentElement,buttons=[...document.querySelectorAll('.motion-toggle')];
 let paused=reduced.matches;
 const apply=()=>{root.classList.toggle('motion-paused',paused);buttons.forEach(button=>{button.setAttribute('aria-pressed',String(paused));button.textContent=paused?'Resume motion ':'Pause motion ';const icon=document.createElement('span');icon.className='vector-icon '+(paused?'icon-play':'icon-pause');icon.setAttribute('aria-hidden','true');button.append(icon);});};
 apply();buttons.forEach(button=>button.addEventListener('click',()=>{paused=!paused;apply();}));reduced.addEventListener('change',e=>{paused=e.matches;apply();});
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

/* Each ribbon contains two exactly equal groups, each at least one viewport wide.
   Measuring a real text unit keeps the loop seamless at any zoom or screen width. */
(() => {
 const ribbons=[...document.querySelectorAll('.marquee')];
 ribbons.forEach(ribbon=>{
  const track=ribbon.querySelector('.marquee-track');
  const unit=track.querySelector('span').cloneNode(true);
  const build=()=>{
   track.replaceChildren();
   const group=document.createElement('div');group.className='ribbon-group';
   group.append(unit.cloneNode(true));track.append(group);
   const width=group.getBoundingClientRect().width;
   const count=Math.max(1,Math.ceil((ribbon.clientWidth+1)/Math.max(width,1)));
   for(let i=1;i<count;i++)group.append(unit.cloneNode(true));
   const distance=group.getBoundingClientRect().width;
   track.append(group.cloneNode(true));
   track.style.setProperty('--loop-duration',`${Math.max(20,distance/32)}s`);
  };
  build();
  let previous=ribbon.clientWidth;
  if('ResizeObserver' in window)new ResizeObserver(()=>{const width=ribbon.clientWidth;if(Math.abs(width-previous)>1){previous=width;build();}}).observe(ribbon);
  if(document.fonts)document.fonts.ready.then(build);
 });
 if('IntersectionObserver' in window){
  const visibility=new IntersectionObserver(entries=>entries.forEach(e=>e.target.classList.toggle('motion-outside',!e.isIntersecting)),{rootMargin:'80px'});
  document.querySelectorAll('.motion-section,.marquee').forEach(e=>visibility.observe(e));
 }
})();
