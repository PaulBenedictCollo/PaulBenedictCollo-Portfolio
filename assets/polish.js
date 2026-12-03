/* Progressive enhancement: page content remains readable without this file. */
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const progress = document.querySelector('.scroll-progress');
  const header = document.querySelector('header');
  let ticking = false;
  function updateScroll() {
    const distance = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.transform = `scaleX(${distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0})`;
    header.classList.toggle('scrolled', window.scrollY > 12);
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(updateScroll); }
  }, { passive: true });
  window.addEventListener('resize', updateScroll);
  window.addEventListener('load', updateScroll);
  updateScroll();
  if (!reducedMotion.matches) {
    document.querySelectorAll('.hero .eyebrow,.hero h1,.hero .intro,.hero .actions,.portrait-stage').forEach((el,i) => {
      el.style.setProperty('--entrance-delay', `${i * 100}ms`);
      el.classList.add('hero-enter');
      el.addEventListener('animationend', () => el.classList.remove('hero-enter'), { once: true });
    });
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
          entry.target.addEventListener('transitionend', () => {
            entry.target.classList.remove('reveal-ready', 'is-visible');
          }, { once: true });
        });
      }, { threshold: 0.08 });
      document.querySelectorAll('.section-head,.about-copy,.focus>div,.badge-image-link,.project,.early-title,.early-card,.stack-card,.education-card,.personal-heading,.personal-card,.language-card,.contact').forEach((el,i) => {
        el.style.setProperty('--reveal-delay', `${(i % 3) * 65}ms`);
        el.classList.add('reveal-ready');
        observer.observe(el);
      });
      // Keyboard navigation must never land on an invisible animated element.
      document.addEventListener('focusin', event => {
        const item = event.target.closest('.reveal-ready');
        if (item) { item.classList.remove('reveal-ready'); observer.unobserve(item); }
      });
      reducedMotion.addEventListener('change', event => {
        if (event.matches) { observer.disconnect(); document.querySelectorAll('.reveal-ready').forEach(el => el.classList.remove('reveal-ready')); }
      });
    }
  }
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.credential-card').forEach(card => {
      card.addEventListener('pointermove', event => {
        if(reducedMotion.matches) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--pointer-x', `${event.clientX - rect.left}px`);
        card.style.setProperty('--pointer-y', `${event.clientY - rect.top}px`);
      });
    });
  }
})();
