document.addEventListener('DOMContentLoaded', () => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function initSectionRail() {
    const sections = Array.from(document.querySelectorAll('main section:not(.hero)'))
      .map((section) => ({ section, title: section.querySelector('.section-title') }))
      .filter((item) => item.title);
    if (!sections.length) return;

    const rail = document.createElement('nav');
    rail.className = 'section-rail';
    rail.setAttribute('aria-label', 'Page sections');
    const links = sections.map(({ section, title }) => {
      const link = document.createElement('a');
      link.className = 'section-rail__link';
      link.href = `#${section.id}`;
      const label = title.getAttribute('aria-label') || title.textContent.replace(/\s+/g, ' ').trim();
      link.setAttribute('aria-label', label);
      Array.from(label).forEach((character) => {
        if (/\s/.test(character)) {
          link.appendChild(document.createTextNode(' '));
          return;
        }
        const letter = document.createElement('span');
        letter.className = 'section-rail__letter';
        letter.textContent = character;
        link.appendChild(letter);
      });
      link.addEventListener('click', (event) => {
        event.preventDefault();
        section.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' });
        history.replaceState(null, '', `#${section.id}`);
      });
      rail.appendChild(link);
      return { section, title, link, label };
    });
    document.body.appendChild(rail);

    const flyer = document.createElement('div');
    flyer.className = 'section-rail__flyer';
    flyer.setAttribute('aria-hidden', 'true');
    document.body.appendChild(flyer);

    let frame = null;
    let flyerLabel = '';
    let flyerItem = null;
    const cubic = (p0, p1, p2, p3, t) => {
      const u = 1 - t;
      return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3;
    };
    const update = () => {
      frame = null;
      const viewport = window.innerHeight || 1;
      let active = null;
      let activeProgress = 0;
      links.forEach((item) => {
        const sectionTop = item.section.getBoundingClientRect().top;
        const progress = reduceMotion ? 1 : Math.min(1, Math.max(0, (viewport - sectionTop) / (viewport * 0.82)));
        if (sectionTop < viewport * 0.98 && sectionTop > -item.section.offsetHeight * 0.7) active = item;
        if (active === item) activeProgress = progress;
        item.link.classList.toggle('is-current', active === item);
      });

      if (!active || activeProgress >= 1 || reduceMotion) {
        flyer.classList.remove('is-flying');
        links.forEach((item) => {
          item.title.style.visibility = '';
          item.link.style.visibility = '';
          item.title.classList.remove('is-rail-target');
        });
        return;
      }

      if (flyerItem !== active || flyerLabel !== active.label) {
        const word = document.createElement('span');
        word.className = 'section-rail__flyer-word';
        word.textContent = active.label;
        flyer.replaceChildren(word);
        flyerLabel = active.label;
        flyerItem = active;
      }

      active.title.classList.add('is-rail-target');
      const word = flyer.firstElementChild;
      const from = active.link.getBoundingClientRect();
      const to = active.title.getBoundingClientRect();
      const fromStyle = getComputedStyle(active.link);
      const toStyle = getComputedStyle(active.title);
      const edgeX = window.innerWidth - 18;
      const progress = Math.max(0, activeProgress);
      const startX = from.left + from.width / 2;
      const startY = from.top + from.height / 2;
      const endX = to.left + to.width / 2;
      const endY = to.top + to.height / 2;
      const x = cubic(startX, edgeX, edgeX - 20, endX, progress);
      const y = cubic(startY, startY - viewport * 0.35, endY + 30, endY, progress);
      const startSize = parseFloat(fromStyle.fontSize) || 12;
      const endSize = parseFloat(toStyle.fontSize) || startSize;
      const startSpacing = parseFloat(fromStyle.letterSpacing) || 0;
      const endSpacing = parseFloat(toStyle.letterSpacing) || 0;
      word.style.left = `${x}px`;
      word.style.top = `${y}px`;
      word.style.width = `${from.width + (to.width - from.width) * progress}px`;
      word.style.height = `${from.height + (to.height - from.height) * progress}px`;
      word.style.fontSize = `${startSize + (endSize - startSize) * progress}px`;
      word.style.letterSpacing = `${startSpacing + (endSpacing - startSpacing) * progress}px`;
      flyer.classList.add('is-flying');
      active.title.style.visibility = 'hidden';
      active.link.style.visibility = 'hidden';
      links.forEach((item) => {
        if (item !== active) {
          item.title.style.visibility = '';
          item.link.style.visibility = '';
          item.title.classList.remove('is-rail-target');
        }
      });
    };
    const requestUpdate = () => {
      if (frame === null) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate, { passive: true });
  }

  initSectionRail();
});
