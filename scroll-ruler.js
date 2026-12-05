document.addEventListener('DOMContentLoaded', () => {
  // ------------------------------
  // 8. Scroll Ruler (HUD progress rail)
  // ------------------------------
  function createScrollRuler() {
    if (document.querySelector('.scroll-ruler')) return;

    const ruler = document.createElement('div');
    ruler.className = 'scroll-ruler';
    ruler.setAttribute('aria-hidden', 'true');

    const label = document.createElement('span');
    label.className = 'scroll-ruler__label';

    const setRulerLabel = (text) => {
      label.textContent = '';
      Array.from(text).forEach((char, index) => {
        const letter = document.createElement('span');
        letter.className = 'scroll-ruler__char';
        letter.style.setProperty('--i', index);
        letter.textContent = char === ' ' ? '\u00A0' : char;
        label.appendChild(letter);
      });
    };

    setRulerLabel('00 / Home');

    const track = document.createElement('div');
    track.className = 'scroll-ruler__track';

    const ticks = document.createElement('div');
    ticks.className = 'scroll-ruler__ticks';
    const TICK_COUNT = 21;
    for (let i = 0; i < TICK_COUNT; i += 1) {
      const tick = document.createElement('span');
      tick.className = 'scroll-ruler__tick' + (i % 5 === 0 ? ' major' : '');
      ticks.appendChild(tick);
    }

    const fill = document.createElement('div');
    fill.className = 'scroll-ruler__fill';

    const thumb = document.createElement('div');
    thumb.className = 'scroll-ruler__thumb';

    const percent = document.createElement('span');
    percent.className = 'scroll-ruler__percent';
    percent.textContent = '000%';

    track.append(ticks, fill, thumb, percent);
    ruler.append(label, track);
    document.body.appendChild(ruler);

    window.requestAnimationFrame(() => ruler.classList.add('is-ready'));

    // Section stops: full list on the home page, a static label elsewhere.
    const isIndex = !!document.getElementById('home');
    const isDetail = !!document.querySelector('.project-detail-page-view');
    const indexStops = [
      { id: 'home', label: '00 / Home' },
      ...Object.entries((window.PCSectionLabels || {})).map(([id, text]) => ({ id, label: text }))
    ];
    const pageLabel = isIndex ? null : (isDetail ? 'Project Detail' : 'Projects / All Work');

    let lastLabel = '';
    let ticking = false;

    function paintRuler() {
      ticking = false;

      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;

      ruler.style.setProperty('--p', progress.toFixed(4));
      percent.textContent = `${String(Math.round(progress * 100)).padStart(3, '0')}%`;

      let current = pageLabel;
      if (isIndex) {
        const marker = window.innerHeight * 0.35;
        current = indexStops[0].label;
        indexStops.forEach((stop) => {
          const section = document.getElementById(stop.id);
          if (section && section.getBoundingClientRect().top <= marker) {
            current = stop.label;
          }
        });
      } else if (isDetail) {
        const projectTitle = document.querySelector('.project-detail-title');
        const projectName = projectTitle ? projectTitle.textContent.trim() : '';
        if (projectName) current = projectName;
      }

      if (current && current !== lastLabel) {
        lastLabel = current;
        setRulerLabel(current);
      }
    }

    function requestPaint() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(paintRuler);
    }

    window.PCRuler = { update: requestPaint };

    window.addEventListener('scroll', requestPaint, { passive: true });
    window.addEventListener('resize', requestPaint);
    window.addEventListener('load', requestPaint);

    if ('ResizeObserver' in window) {
      new ResizeObserver(requestPaint).observe(document.body);
    }

    paintRuler();
  }

  createScrollRuler();

});
