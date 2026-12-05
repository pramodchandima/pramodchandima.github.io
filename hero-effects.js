document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------
  // 11. Magnetic CTA Buttons
  // ------------------------------
  if (!reduceMotion && window.matchMedia('(pointer: fine)').matches) {
    const MAGNET_PULL = 0.28;
    const MAGNET_MAX = 9;

    document.querySelectorAll('.btn').forEach((btn) => {
      if (btn.classList.contains('w-full')) return;

      const handleMove = (event) => {
        const rect = btn.getBoundingClientRect();
        const relX = event.clientX - (rect.left + rect.width / 2);
        const relY = event.clientY - (rect.top + rect.height / 2);

        const x = Math.max(-MAGNET_MAX, Math.min(MAGNET_MAX, relX * MAGNET_PULL));
        const y = Math.max(-MAGNET_MAX, Math.min(MAGNET_MAX, relY * MAGNET_PULL));

        btn.classList.add('magnet-moving');
        btn.style.translate = `${x.toFixed(2)}px ${y.toFixed(2)}px`;
      };

      const resetMagnet = () => {
        btn.classList.remove('magnet-moving');
        btn.style.translate = '0px 0px';
      };

      btn.addEventListener('mousemove', handleMove);
      btn.addEventListener('mouseleave', resetMagnet);
      btn.addEventListener('blur', resetMagnet);
    });
  }

  // ------------------------------
  // 12. Hero Scroll Parallax
  // ------------------------------
  const heroSection = document.getElementById('home');
  const heroText = heroSection ? heroSection.querySelector('.hero-text-content') : null;
  const heroVisual = heroSection ? heroSection.querySelector('.hero-visual') : null;

  if (!reduceMotion && heroSection && heroText && heroVisual && window.matchMedia('(pointer: fine)').matches) {
    heroSection.classList.add('hero-parallax-active');
    let heroFrame = null;

    const paintHeroParallax = () => {
      heroFrame = null;

      const heroHeight = Math.max(heroSection.offsetHeight, 1);
      const y = window.scrollY;
      const progress = Math.min(1, Math.max(0, y / heroHeight));

      heroText.style.translate = `0 ${(y * 0.06).toFixed(2)}px`;
      heroVisual.style.translate = `0 ${(y * 0.16).toFixed(2)}px`;
      heroText.style.opacity = (1 - progress * 0.3).toFixed(3);
      heroVisual.style.opacity = (1 - progress * 0.2).toFixed(3);
    };

    const requestHeroParallax = () => {
      if (heroFrame) return;
      heroFrame = window.requestAnimationFrame(paintHeroParallax);
    };

    window.addEventListener('scroll', requestHeroParallax, { passive: true });
    window.addEventListener('resize', requestHeroParallax);
    window.addEventListener('load', requestHeroParallax);
    paintHeroParallax();
  }

});
