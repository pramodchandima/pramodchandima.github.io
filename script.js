/**
 * Portfolio Website - Pramod Chandima
 * Features: Web3Forms Contact Handling, Scroll Reveal Engine,
 * Three.js & p5.js Visuals, Featured Works Carousel
 */

document.addEventListener('DOMContentLoaded', () => {
  // 0. Initial Scroll Settings
  window.scrollTo({ top: 0, behavior: 'instant' });
  if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
  }

  // ------------------------------
  // 1. Bento Card Dynamic Spotlight
  // ------------------------------
  const bentoCards = document.querySelectorAll('.bento-card');
  bentoCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // ------------------------------
  // 2. Contact Form Handler (Web3Forms API)
  // ------------------------------
  const contactForm = document.getElementById('contactForm');
  const feedbackDiv = document.getElementById('formFeedback');

  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      // Form data gathering
      const formData = new FormData(contactForm);
      const name = formData.get('name');
      const email = formData.get('email');
      const message = formData.get('message');

      // Basic Client-side Validation
      if (!name || !email || !message) {
        showFeedback('Ã¢Å¡Â Ã¯Â¸Â Please fill in all required fields.', 'error');
        return;
      }

      // Show loading state on button
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin ml-2"></i>';

      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          body: formData
        });

        const result = await response.json();

        if (response.ok && result.success) {
          showFeedback(`Ã¢Å“â€¦ Thanks ${name}! Your message has been sent successfully.`, 'success');
          contactForm.reset();
        } else {
          throw new Error(result.message || 'Submission failed');
        }

      } catch (error) {
        console.error('Form submission error:', error);
        showFeedback('Ã¢ÂÅ’ Oops! Something went wrong. Please try again later.', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    });
  }

  // Modern Feedback Message Helper
  function showFeedback(msg, type) {
    if (!feedbackDiv) return;

    if (feedbackDiv._hideTimer) clearTimeout(feedbackDiv._hideTimer);
    if (feedbackDiv._removeTimer) clearTimeout(feedbackDiv._removeTimer);

    feedbackDiv.innerHTML = msg;
    feedbackDiv.className = `form-feedback ${type}`; // Using a base class for styling

    feedbackDiv.style.display = 'block';
    feedbackDiv.style.opacity = '0';
    feedbackDiv.style.transform = 'translateX(-50%) translateY(-20px)';

    requestAnimationFrame(() => {
      feedbackDiv.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
      feedbackDiv.style.opacity = '1';
      feedbackDiv.style.transform = 'translateX(-50%) translateY(0)';
    });

    feedbackDiv._hideTimer = setTimeout(() => {
      feedbackDiv.style.opacity = '0';
      feedbackDiv.style.transform = 'translateX(-50%) translateY(-20px)';
      feedbackDiv._removeTimer = setTimeout(() => {
        feedbackDiv.style.display = 'none';
      }, 500);
    }, 5000);
  }

  // ------------------------------
  // 3. CV Download Handler
  // ------------------------------
  const downloadBtn = document.getElementById('downloadCV');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', () => {
      showFeedback('Ã¢Å“â€¦ CV download started!', 'success');
    });
  }

  // ------------------------------
  // 4. Scroll Reveal Engine
  // ------------------------------
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Background animation density (lower = lighter GPU load).
  const BG = {
    particles: 1000,
    stars: 60
  };

  // Shared power/visibility budget for the continuous animations.
  const PERF = {
    hidden: document.hidden,
    powerSaver: false,
    canAnimate() {
      return !this.hidden && !this.powerSaver;
    }
  };

  const syncPerfClasses = () => {
    document.documentElement.classList.toggle('is-page-hidden', PERF.hidden);
    document.documentElement.classList.toggle('is-low-power', PERF.powerSaver);
  };

  document.addEventListener('visibilitychange', () => {
    PERF.hidden = document.hidden;
    syncPerfClasses();
  });

  if (typeof navigator.getBattery === 'function') {
    navigator.getBattery().then((battery) => {
      const updateBatteryState = () => {
        // Freeze the continuous background motion whenever the device
        // is running on battery, then resume when it is plugged in.
        PERF.powerSaver = !battery.charging;
        syncPerfClasses();
      };

      updateBatteryState();
      battery.addEventListener('chargingchange', updateBatteryState);
      battery.addEventListener('levelchange', updateBatteryState);
    }).catch(() => {});
  }

  const REVEAL_PRESETS = {
    'fade-up': { x: '0px', y: '28px', scale: '1' },
    'fade-down': { x: '0px', y: '-28px', scale: '1' },
    'fade-right': { x: '-32px', y: '0px', scale: '1' },
    'fade-left': { x: '32px', y: '0px', scale: '1' },
    'zoom-in': { x: '0px', y: '0px', scale: '0.94' },
    'zoom-in-up': { x: '0px', y: '24px', scale: '0.94' },
    'zoom-out': { x: '0px', y: '0px', scale: '1.06' }
  };

  const STAGGER_GROUPS = [
    { container: '.services-grid', items: '.service-card' },
    { container: '.bento-grid-projects', items: '.bento-card' },
    { container: '.bento-grid-skills', items: '.bento-card' },
    { container: '.why-grid', items: '.why-card' },
    { container: '.related-projects-grid', items: '.bento-card' },
    { container: '.project-detail-grid', items: '.project-detail-panel' }
  ];

  const SECTION_LABELS = {
    about: '01 / About',
    services: '02 / Services',
    projects: '03 / Featured Works',
    'why-me': '04 / Approach',
    'tech-stack': '05 / Stack',
    contact: '06 / Contact'
  };

  const REVEAL_SELECTOR = [
    '[data-aos]',
    '.section-title',
    '.section-eyebrow',
    '.service-card',
    '.bento-card',
    '.why-card',
    '.project-detail-panel',
    '.related-project-card',
    '.project-detail-title',
    '.project-detail-lead',
    '.detail-eyebrow',
    '.project-split-media'
  ].join(',');

  function addSectionEyebrows() {
    Object.entries(SECTION_LABELS).forEach(([id, label]) => {
      const section = document.getElementById(id);
      if (!section || section.querySelector('.section-eyebrow')) return;
      const title = section.querySelector('.section-title');
      if (!title) return;

      const eyebrow = document.createElement('p');
      eyebrow.className = 'section-eyebrow';
      eyebrow.textContent = label;
      title.parentNode.insertBefore(eyebrow, title);
    });

    const introTitle = document.querySelector('.project-details-intro .section-title');
    if (introTitle && !introTitle.parentNode.querySelector('.section-eyebrow')) {
      const eyebrow = document.createElement('p');
      eyebrow.className = 'section-eyebrow';
      eyebrow.textContent = 'Projects / All Work';
      introTitle.parentNode.insertBefore(eyebrow, introTitle);
    }
  }

  const revealObserver = ('IntersectionObserver' in window)
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const el = entry.target;
          el.classList.add('is-visible');
          revealObserver.unobserve(el);

          // Return the element to its base styles once revealed so the
          // hover transforms/transitions defined elsewhere are untouched.
          window.setTimeout(() => {
            el.classList.remove('reveal', 'is-visible');
            el.style.removeProperty('--reveal-delay');
          }, 1100);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' })
    : null;

  function applyPreset(el) {
    const presetName = (el.getAttribute('data-aos') || '').trim();
    const preset = REVEAL_PRESETS[presetName] || REVEAL_PRESETS['fade-up'];
    el.style.setProperty('--reveal-x', preset.x);
    el.style.setProperty('--reveal-y', preset.y);
    el.style.setProperty('--reveal-scale', preset.scale);

    // Honour legacy data-aos-delay for elements outside a stagger group.
    const delayAttr = parseInt(el.getAttribute('data-aos-delay'), 10);
    if (!el.dataset.revealDelay && !Number.isNaN(delayAttr)) {
      el.style.setProperty('--reveal-delay', `${Math.min(delayAttr, 420)}ms`);
    }
  }

  function initReveal() {
    addSectionEyebrows();

    if (reduceMotion || !revealObserver) return;

    // Stagger cards inside each grid so rows cascade in.
    STAGGER_GROUPS.forEach(({ container, items }) => {
      document.querySelectorAll(container).forEach((group) => {
        group.querySelectorAll(items).forEach((item, index) => {
          if (item.dataset.revealDelay) return;
          item.dataset.revealDelay = 'true';
          item.style.setProperty('--reveal-delay', `${Math.min(index * 70, 420)}ms`);
        });
      });
    });

    document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
      if (el.dataset.revealInit === 'true') return;
      el.dataset.revealInit = 'true';

      // Split headings run their own letter animation.
      if (el.dataset.split === 'true') return;

      // Cards inside the horizontal Featured Works carousel are not all
      // inside the viewport, so an IntersectionObserver would leave the
      // off-screen ones hidden. Let them render normally.
      if (el.closest('#projects .bento-grid-projects')) return;

      applyPreset(el);

      // Already on screen at load: show it immediately, no flash.
      const isDynamic = !!el.closest('#projectDetailContent');
      if (!isDynamic && el.getBoundingClientRect().top < window.innerHeight * 0.92) {
        el.classList.remove('reveal');
        el.classList.add('is-visible');
        return;
      }

      el.classList.add('reveal');
      revealObserver.observe(el);
    });
  }

  // ------------------------------
  // 4b. ArtCraft-style split text reveal
  // ------------------------------
  const SPLIT_SELECTOR = '.hero h1, .section-title, .project-detail-title, .project-section-title';

  const splitObserver = ('IntersectionObserver' in window)
    ? new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-split-in');
          splitObserver.unobserve(entry.target);
        });
      }, { threshold: 0.18, rootMargin: '0px 0px -8% 0px' })
    : null;

  function buildSplitContent(node, counter) {
    const frag = document.createDocumentFragment();

    node.childNodes.forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const parts = (child.nodeValue || '').replace(/\s+/g, ' ').split(/(\s+)/);
        parts.forEach((part) => {
          if (!part) return;

          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(' '));
            return;
          }

          const word = document.createElement('span');
          word.className = 'split-word';
          word.setAttribute('aria-hidden', 'true');

          Array.from(part).forEach((char) => {
            const charEl = document.createElement('span');
            charEl.className = 'split-char';
            charEl.style.setProperty('--i', counter.i);
            charEl.textContent = char;
            counter.i += 1;
            word.appendChild(charEl);
          });

          frag.appendChild(word);
        });
        return;
      }

      if (child.nodeName === 'BR') {
        frag.appendChild(document.createElement('br'));
        return;
      }

      if (child.nodeType === Node.ELEMENT_NODE) {
        const clone = child.cloneNode(false);
        clone.appendChild(buildSplitContent(child, counter));
        frag.appendChild(clone);
      }
    });

    return frag;
  }

  function initSplitText() {
    if (reduceMotion || !splitObserver) return;

    document.querySelectorAll(SPLIT_SELECTOR).forEach((el) => {
      if (el.dataset.splitInit === 'true') return;
      el.dataset.splitInit = 'true';
      el.dataset.split = 'true';

      const accessibleText = el.innerText.replace(/\s+/g, ' ').trim();
      if (!accessibleText) return;

      el.setAttribute('aria-label', accessibleText);
      el.replaceChildren(buildSplitContent(el, { i: 0 }));

      if (el.classList.contains('section-title')) {
        el.classList.add('title-split');
      }

      const isHero = !!el.closest('.hero');
      const inView = el.getBoundingClientRect().top < window.innerHeight * 0.92;

      if (isHero || inView) {
        window.setTimeout(() => el.classList.add('is-split-in'), isHero ? 420 : 120);
      } else {
        splitObserver.observe(el);
      }
    });
  }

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

  window.PCSplit = { refresh: initSplitText };

  // Manual re-scan hook (used after async content injection).
  window.PCReveal = { refresh: initReveal };

  initSplitText();
  initReveal();
  initSectionRail();

  // Pause the hero's continuous glow while it is off-screen.
  const heroHome = document.getElementById('home');
  if (heroHome && 'IntersectionObserver' in window) {
    const heroObserver = new IntersectionObserver(([entry]) => {
      document.documentElement.classList.toggle('is-hero-offscreen', !entry.isIntersecting);
    }, { threshold: 0 });

    heroObserver.observe(heroHome);
  }

  // Re-scan when project-detail.js injects its component markup.
  const detailContent = document.getElementById('projectDetailContent');
  if (detailContent) {
    let refreshTimer;
    const detailObserver = new MutationObserver(() => {
      if (window.PCSplit) window.PCSplit.refresh();
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        window.PCReveal.refresh();
        if (window.PCMedia) window.PCMedia.refresh();
        if (window.PCRuler) window.PCRuler.update();
      }, 80);
    });
    detailObserver.observe(detailContent, { childList: true, subtree: true });
  }

  // ------------------------------
  // 5. Three.js Background
  // ------------------------------
  const threeContainer = document.getElementById('threejs-canvas-container');
  if (threeContainer && typeof THREE !== 'undefined' && !reduceMotion) {
    let scene, camera, renderer, particles;
    const initThree = () => {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.z = 20;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      threeContainer.appendChild(renderer.domElement);

      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(BG.particles * 3);
      for (let i = 0; i < BG.particles * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 40;
      }
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        size: 0.035,
        color: 0x06b6d4,
        transparent: true,
        opacity: 0.4,
        blending: THREE.AdditiveBlending
      });

      particles = new THREE.Points(geometry, material);
      scene.add(particles);
      renderer.render(scene, camera);
      window.requestAnimationFrame(animateThree);
    };

    let lastThreeFrame = 0;

    const animateThree = (timestamp = 0) => {
      window.requestAnimationFrame(animateThree);

      if (!PERF.canAnimate()) return;
      if (timestamp - lastThreeFrame < 1000 / 24) return;
      lastThreeFrame = timestamp;

      const time = Date.now() * 0.00005;
      particles.rotation.x = time * 0.25;
      particles.rotation.y = time * 0.2;
      renderer.render(scene, camera);
    };

    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    initThree();
  }

  // ------------------------------
  // 6. p5.js Starfield
  // ------------------------------
  const p5Container = document.getElementById('p5js-canvas-container');
  if (p5Container && typeof p5 !== 'undefined' && !reduceMotion) {
    new p5((p) => {
      let stars = [];
      let drewStaticFrame = false;
      p.setup = () => {
        let canvas = p.createCanvas(p.windowWidth, p.windowHeight);
        canvas.parent(p5Container);
        p.pixelDensity(1);
        p.frameRate(24);
        for (let i = 0; i < BG.stars; i++) stars.push(new Star(p));
      };
      p.draw = () => {
        if (!PERF.canAnimate()) {
          if (drewStaticFrame) return;
          drewStaticFrame = true;
        }
        p.clear();
        p.translate(p.width / 2, p.height / 2);
        let speed = p.map(p.mouseX || p.width / 2, 0, p.width, 0.1, 1.5);
        stars.forEach(s => { s.update(speed); s.show(); });
      };
      p.windowResized = () => p.resizeCanvas(p.windowWidth, p.windowHeight);

      class Star {
        constructor(p) { this.p = p; this.respawn(); }
        respawn() {
          this.x = this.p.random(-this.p.width, this.p.width);
          this.y = this.p.random(-this.p.height, this.p.height);
          this.z = this.p.random(this.p.width);
        }
        update(speed) {
          this.z -= speed * 5;
          if (this.z < 1) this.respawn();
        }
        show() {
          let sx = this.p.map(this.x / this.z, 0, 1, 0, this.p.width);
          let sy = this.p.map(this.y / this.z, 0, 1, 0, this.p.height);
          let r = this.p.map(this.z, 0, this.p.width, 5, 0);
          this.p.fill(150, 150, 200, 110);
          this.p.noStroke();
          if (r > 0) this.p.ellipse(sx, sy, r, r);
        }
      }
    });
  }

  // ------------------------------
  // 7. Disable Image Context Menu & Drag
  // ------------------------------
  document.addEventListener('contextmenu', (e) => {
    if (e.target.tagName === 'IMG' || e.target.classList.contains('profile-image-overlay')) {
      e.preventDefault();
    }
  });

  document.addEventListener('dragstart', (e) => {
    if (e.target.tagName === 'IMG') {
      e.preventDefault();
    }
  });

  const projectCarousel = document.querySelector('#projects .bento-grid-projects');

  if (projectCarousel && window.matchMedia('(pointer: fine)').matches) {
    const maxSpeed = 14;
    const minSpeed = 2;
    let targetSpeed = 0;
    let currentSpeed = 0;
    let scrollFrame = null;

    const edgeScroll = () => {
      const maxScroll = projectCarousel.scrollWidth - projectCarousel.clientWidth;

      currentSpeed += (targetSpeed - currentSpeed) * 0.18;

      if ((currentSpeed < 0 && projectCarousel.scrollLeft <= 0) || (currentSpeed > 0 && projectCarousel.scrollLeft >= maxScroll)) {
        currentSpeed = 0;
        targetSpeed = 0;
        scrollFrame = null;
        return;
      }

      if (!targetSpeed && Math.abs(currentSpeed) < 0.1) {
        currentSpeed = 0;
        scrollFrame = null;
        return;
      }

      projectCarousel.scrollLeft += currentSpeed;
      scrollFrame = requestAnimationFrame(edgeScroll);
    };

    const setTargetSpeed = speed => {
      targetSpeed = speed;

      if (!scrollFrame) {
        scrollFrame = requestAnimationFrame(edgeScroll);
      }
    };

    const speedFromDistance = (distance, zone) => {
      const ratio = Math.min(1, Math.max(0, distance / zone));
      return minSpeed + (maxSpeed - minSpeed) * Math.pow(ratio, 1.4);
    };

    document.addEventListener('mousemove', event => {
      const rect = projectCarousel.getBoundingClientRect();
      const edgeZone = window.innerWidth * 0.25;
      const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

      if (!isVisible) {
        setTargetSpeed(0);
        return;
      }

      if (event.clientX < edgeZone) {
        setTargetSpeed(-speedFromDistance(edgeZone - event.clientX, edgeZone));
      } else if (event.clientX > window.innerWidth - edgeZone) {
        setTargetSpeed(speedFromDistance(event.clientX - (window.innerWidth - edgeZone), edgeZone));
      } else {
        setTargetSpeed(0);
      }
    });

    document.addEventListener('mouseleave', () => setTargetSpeed(0));
    window.addEventListener('blur', () => setTargetSpeed(0));
  }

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
      ...Object.entries(SECTION_LABELS).map(([id, text]) => ({ id, label: text }))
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

  // ------------------------------
  // 10. Lenis Smooth Scrolling
  // ------------------------------
  if (!reduceMotion && typeof Lenis !== 'undefined' && window.matchMedia('(pointer: fine)').matches) {
    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.2,
      autoRaf: false
    });

    window.lenis = lenis;

    const lenisFrame = (time) => {
      lenis.raf(time);
      window.requestAnimationFrame(lenisFrame);
    };

    window.requestAnimationFrame(lenisFrame);
  }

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
