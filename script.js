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
        showFeedback('âš ï¸ Please fill in all required fields.', 'error');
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
          showFeedback(`âœ… Thanks ${name}! Your message has been sent successfully.`, 'success');
          contactForm.reset();
        } else {
          throw new Error(result.message || 'Submission failed');
        }

      } catch (error) {
        console.error('Form submission error:', error);
        showFeedback('âŒ Oops! Something went wrong. Please try again later.', 'error');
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
      showFeedback('âœ… CV download started!', 'success');
    });
  }

  // ------------------------------
  // 4. Scroll Reveal Engine
  // ------------------------------
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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

  // Manual re-scan hook (used after async content injection).
  window.PCReveal = { refresh: initReveal };

  initReveal();

  // Re-scan when project-detail.js injects its component markup.
  const detailContent = document.getElementById('projectDetailContent');
  if (detailContent) {
    let refreshTimer;
    const detailObserver = new MutationObserver(() => {
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => window.PCReveal.refresh(), 80);
    });
    detailObserver.observe(detailContent, { childList: true, subtree: true });
  }

  // ------------------------------
  // 5. Three.js Background
  // ------------------------------
  const threeContainer = document.getElementById('threejs-canvas-container');
  if (threeContainer && typeof THREE !== 'undefined') {
    let scene, camera, renderer, particles;
    const initThree = () => {
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.z = 20;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      threeContainer.appendChild(renderer.domElement);

      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(5000 * 3);
      for (let i = 0; i < 5000 * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 40;
      }
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

      const material = new THREE.PointsMaterial({
        size: 0.035,
        color: 0x06b6d4,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
      });

      particles = new THREE.Points(geometry, material);
      scene.add(particles);
      animateThree();
    };

    const animateThree = () => {
      requestAnimationFrame(animateThree);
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
  if (p5Container && typeof p5 !== 'undefined') {
    new p5((p) => {
      let stars = [];
      p.setup = () => {
        let canvas = p.createCanvas(p.windowWidth, p.windowHeight);
        canvas.parent(p5Container);
        for (let i = 0; i < 400; i++) stars.push(new Star(p));
      };
      p.draw = () => {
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
          this.p.fill(150, 150, 200, 180);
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

});
