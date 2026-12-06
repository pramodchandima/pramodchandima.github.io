/**
 * Portfolio Website - Pramod Chandima
 * Shared scroll-reveal engine, section labels, and motion state.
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

  window.PCBackgroundEffects = { reduceMotion, BG, PERF };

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

  window.PCSectionLabels = SECTION_LABELS;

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

  window.PCSplit = { refresh: initSplitText };

  // Manual re-scan hook (used after async content injection).
  window.PCReveal = { refresh: initReveal };

  initSplitText();
  initReveal();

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


  // 10. AI Chat Assistant Widget
  // ------------------------------
  const aiChatWidget = document.getElementById('aiChatWidget');
  const aiChatToggle = document.getElementById('aiChatToggle');
  const aiChatClose = document.getElementById('aiChatClose');
  const aiChatForm = document.getElementById('aiChatForm');
  const aiChatInput = document.getElementById('aiChatInput');
  const aiChatMessages = document.getElementById('aiChatMessages');
  const chatChips = document.querySelectorAll('.chat-chip');

  if (aiChatWidget && aiChatToggle && aiChatForm && aiChatInput && aiChatMessages) {
    const WORKER_URL = 'https://pramod-bot.pramodfernando49.workers.dev';
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ghostIcon = aiChatToggle.querySelector('.chat-icon-open');
    const chatHint = aiChatToggle.querySelector('.chat-toggle-hint');

    // Keep the ghost's eyes following the pointer in both directions.
    if (ghostIcon && !prefersReducedMotion) {
      window.addEventListener('pointermove', (event) => {
        const rect = ghostIcon.getBoundingClientRect();
        const ghostCenterX = rect.left + rect.width / 2;
        const ghostCenterY = rect.top + rect.height / 2;
        const gazeX = Math.max(-9, Math.min(9, (event.clientX - ghostCenterX) * 0.045));
        const gazeY = Math.max(-6, Math.min(6, (event.clientY - ghostCenterY) * 0.04));
        ghostIcon.style.setProperty('--ghost-gaze-x', `${gazeX}px`);
        ghostIcon.style.setProperty('--ghost-gaze-y', `${gazeY}px`);
      }, { passive: true });

      window.addEventListener('pointerleave', () => {
        ghostIcon.style.setProperty('--ghost-gaze-x', '0px');
        ghostIcon.style.setProperty('--ghost-gaze-y', '0px');
      }, { passive: true });
    }

    // Let the assistant drift to a new, safe spot in the viewport from time to time.
    const moveAssistant = () => {
      if (prefersReducedMotion || aiChatWidget.classList.contains('active') || aiChatToggle.matches(':hover, :focus-within')) return;

      const edge = 20;
      const buttonSize = aiChatToggle.offsetWidth || 56;
      const maxX = Math.max(edge, window.innerWidth - buttonSize - edge);
      const maxY = Math.max(edge, window.innerHeight - buttonSize - edge);
      const bandX = Math.min(window.innerWidth * 0.3, 280);
      const bandY = Math.min(window.innerHeight * 0.3, 220);
      const x = Math.random() < 0.5
        ? edge + Math.random() * Math.min(bandX, Math.max(0, maxX / 2 - edge))
        : maxX - Math.random() * Math.min(bandX, Math.max(0, maxX / 2 - edge));
      const y = Math.random() < 0.5
        ? edge + Math.random() * Math.min(bandY, Math.max(0, maxY / 2 - edge))
        : maxY - Math.random() * Math.min(bandY, Math.max(0, maxY / 2 - edge));

      aiChatToggle.style.setProperty('--assistant-x', `${x}px`);
      aiChatToggle.style.setProperty('--assistant-y', `${y}px`);
      if (chatHint) chatHint.classList.toggle('hint-right', x + buttonSize / 2 < window.innerWidth / 2);
    };

    if (!prefersReducedMotion) {
      window.setInterval(moveAssistant, 6500);
      window.addEventListener('resize', moveAssistant);
    }

    const toggleChat = () => {
      const isActive = aiChatWidget.classList.toggle('active');
      if (isActive) {
        setTimeout(() => aiChatInput.focus(), 150);
      }
    };

    aiChatToggle.addEventListener('click', toggleChat);
    if (aiChatClose) {
      aiChatClose.addEventListener('click', () => {
        aiChatWidget.classList.remove('active');
      });
    }

    // Quick suggestion chips
    chatChips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const prompt = chip.getAttribute('data-prompt') || chip.textContent.trim();
        aiChatInput.value = prompt;
        sendMessage(prompt);
      });
    });

    // Formatting helper
    const formatBotMessage = (text) => {
      // Escape HTML
      const div = document.createElement('div');
      div.textContent = text;
      let safe = div.innerHTML;

      // Bold markdown
      safe = safe.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

      // URLs to clickable links
      safe = safe.replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>');

      // Newlines
      safe = safe.replace(/\n/g, '<br>');
      return safe;
    };

    const appendMessage = (sender, htmlContent) => {
      const msgDiv = document.createElement('div');
      msgDiv.className = `chat-msg ${sender}`;
      msgDiv.innerHTML = `<div class="msg-bubble">${htmlContent}</div>`;
      aiChatMessages.appendChild(msgDiv);
      aiChatMessages.scrollTo({ top: aiChatMessages.scrollHeight });
      return msgDiv;
    };

    const sendMessage = async (messageText) => {
      const text = (messageText || aiChatInput.value).trim();
      if (!text) return;

      // Add user message
      const div = document.createElement('div');
      div.textContent = text;
      appendMessage('user', div.innerHTML);
      aiChatInput.value = '';

      // Keep simple greetings warm and brief instead of returning the full portfolio overview.
      if (/^(hi|hello|hey|hiya|good morning|good afternoon|good evening)[!,.\s]*$/i.test(text)) {
        appendMessage('bot', 'Hi! How can I help you?');
        return;
      }

      // Disable inputs while waiting
      aiChatInput.disabled = true;
      const sendBtn = aiChatForm.querySelector('button[type="submit"]');
      if (sendBtn) sendBtn.disabled = true;

      // Show typing indicator
      const typingDiv = document.createElement('div');
      typingDiv.className = 'chat-msg bot typing';
      typingDiv.innerHTML = '<div class="msg-bubble"><div class="typing-dots" role="status" aria-live="polite"><span class="typing-orb" aria-hidden="true"></span><span class="typing-status">AI is searching</span></div></div>';
      aiChatMessages.appendChild(typingDiv);
      aiChatMessages.scrollTo({ top: aiChatMessages.scrollHeight });

      try {
        const response = await fetch(WORKER_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            message: `Answer only the user's specific question in one concise paragraph. Do not add unrelated portfolio summaries, skills, projects, availability, or contact details. If the user is only greeting you, reply with one brief greeting. User's question: ${text}`
          }),
        });

        const data = await response.json();
        typingDiv.remove();

        if (response.ok && data.reply) {
          appendMessage('bot', formatBotMessage(data.reply));
        } else {
          const errMsg = data.error || 'Sorry, I encountered an issue. Please feel free to check out Pramod\'s GitHub: https://github.com/pramodchandima';
          appendMessage('bot', formatBotMessage(errMsg));
        }
      } catch (err) {
        typingDiv.remove();
        appendMessage('bot', 'Network error reaching assistant. You can check out Pramod\'s work directly on GitHub: https://github.com/pramodchandima');
      } finally {
        aiChatInput.disabled = false;
        if (sendBtn) sendBtn.disabled = false;
        aiChatInput.focus();
      }
    };

    aiChatForm.addEventListener('submit', (e) => {
      e.preventDefault();
      sendMessage();
    });
  }
});
