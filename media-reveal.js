document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ------------------------------
  // 13. Media Wipe Reveal
  // ------------------------------
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const MEDIA_SELECTOR = [
      '.profile-image',
      '.bento-card img',
      '.project-split-media > img',
      '.project-split-media .project-gallery-main'
    ].join(',');

    // IntersectionObserver measures clipping, so observe the image's
    // container instead of the clipped image itself.
    const wipeTargets = new Map();

    const revealMedia = (img) => {
      img.classList.add('is-wiped');
    };

    const mediaLoader = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const trigger = entry.target;
        mediaLoader.unobserve(trigger);

        (wipeTargets.get(trigger) || []).forEach((img) => {
          if (!img.complete && img.loading === 'lazy') {
            img.loading = 'eager';
          }
        });
      });
    }, { rootMargin: '300px 0px', threshold: 0 });

    const mediaObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const trigger = entry.target;
        mediaObserver.unobserve(trigger);

        const images = wipeTargets.get(trigger) || [];
        wipeTargets.delete(trigger);

        images.forEach((img) => {
          // Native lazy-loading skips images hidden by clip-path, so request
          // the image as soon as its container is close to the viewport.
          if (!img.complete && img.loading === 'lazy') {
            img.loading = 'eager';
          }

          if (img.complete && img.naturalWidth > 0) {
            revealMedia(img);
          } else {
            img.addEventListener('load', () => revealMedia(img), { once: true });
            img.addEventListener('error', () => revealMedia(img), { once: true });
          }
        });
      });
    }, { threshold: 0.15 });

    const initMediaWipe = (root = document) => {
      root.querySelectorAll(MEDIA_SELECTOR).forEach((img) => {
        if (img.dataset.wipeInit === 'true') return;
        img.dataset.wipeInit = 'true';
        img.classList.add('media-wipe');

        const trigger = img.parentElement || img;

        if (!wipeTargets.has(trigger)) {
          wipeTargets.set(trigger, []);
          mediaLoader.observe(trigger);
          mediaObserver.observe(trigger);
        }

        wipeTargets.get(trigger).push(img);
      });
    };

    window.PCMedia = { refresh: initMediaWipe };
    initMediaWipe();
  }
});
