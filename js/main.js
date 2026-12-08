(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const config = window.TANISH_CONFIG || {};
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Loading curtain: gives the entry a deliberate, cinematic beat.
  const preloader = $('#preloader');
  const loaderBar = $('#loaderBar');
  const loaderPercent = $('#loaderPercent');
  let progress = 0;
  const loaderTimer = setInterval(() => {
    progress = Math.min(100, progress + Math.ceil(Math.random() * 13));
    if (loaderBar) loaderBar.style.width = `${progress}%`;
    if (loaderPercent) loaderPercent.textContent = `${String(progress).padStart(2, '0')}%`;
    if (progress >= 100) clearInterval(loaderTimer);
  }, 65);
  const finishLoading = () => {
    if (loaderBar) loaderBar.style.width = '100%';
    if (loaderPercent) loaderPercent.textContent = '100%';
    window.setTimeout(() => preloader?.classList.add('is-done'), 180);
  };
  if (document.readyState === 'complete') finishLoading();
  else window.addEventListener('load', finishLoading, { once: true });
  window.setTimeout(finishLoading, 1800);

  // Header: compact on scroll, active section tracking, and mobile menu.
  const header = $('#header');
  const nav = $('#nav');
  const menuButton = $('#menuToggle');
  const navLinks = $$('#nav a');
  const sections = navLinks.map(link => $(link.getAttribute('href'))).filter(Boolean);
  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 24);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const progressWidth = max > 0 ? (y / max) * 100 : 0;
    $('#scrollProgress').style.width = `${progressWidth}%`;
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  menuButton?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
  });
  navLinks.forEach(link => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }));
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // India Standard Time.
  const updateClock = () => {
    const now = new Date();
    const time = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(now);
    const headerTime = $('#headerTime');
    const nowTime = $('#nowTime');
    if (headerTime) headerTime.textContent = `${time} IST`;
    if (nowTime) nowTime.textContent = time;
    const footerYear = $('#year');
    if (footerYear) footerYear.textContent = new Date().getFullYear();
  };
  updateClock();
  window.setInterval(updateClock, 30000);

  // Persisted theme switch.
  const themeButton = $('#themeToggle');
  const savedTheme = localStorage.getItem('tanish-theme');
  if (savedTheme === 'light') document.documentElement.dataset.theme = 'light';
  themeButton?.addEventListener('click', () => {
    const light = document.documentElement.dataset.theme !== 'light';
    if (light) document.documentElement.dataset.theme = 'light';
    else delete document.documentElement.dataset.theme;
    localStorage.setItem('tanish-theme', light ? 'light' : 'dark');
    showToast(light ? 'LIGHT MODE' : 'DARK MODE');
  });

  // Populate "Now" section from the central configuration.
  const nowStack = $('#nowStack');
  if (nowStack && Array.isArray(config.now)) {
    nowStack.innerHTML = config.now.map((item, index) => `
      <article class="now-item reveal is-visible">
        <span>${String(index + 1).padStart(2, '0')}</span>
        <div><small>${escapeHTML(item.label || 'CURRENTLY')}</small><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.description)}</p></div><b>↗</b>
      </article>`).join('');
  }

  // Contact details and real external links from config.
  const emailButton = $('#emailButton');
  if (emailButton && config.email) emailButton.href = `mailto:${config.email}`;
  const socialMap = { youtube: '#youtubeLink', github: '#githubLink', instagram: '#instagramLink' };
  Object.entries(socialMap).forEach(([key, selector]) => {
    const link = $(selector);
    const url = config.social?.[key] || '#';
    if (link) {
      link.href = url;
      if (url === '#') link.addEventListener('click', event => { event.preventDefault(); showToast(`ADD YOUR ${key.toUpperCase()} URL IN js/config.js`); });
    }
  });

  // Reveal on scroll.
  const revealElements = $$('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealElements.forEach(element => revealObserver.observe(element));
  } else revealElements.forEach(element => element.classList.add('is-visible'));

  // Hero image depth effect and ambient pointer light (desktop only).
  const heroStage = $('#heroStage');
  const heroPhoto = $('#heroPhotoWrap');
  const pointerGlow = $('#pointerGlow');
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reducedMotion) {
    document.addEventListener('pointermove', event => {
      pointerGlow.style.opacity = '1';
      pointerGlow.style.left = `${event.clientX}px`;
      pointerGlow.style.top = `${event.clientY}px`;
    }, { passive: true });
    heroStage?.addEventListener('pointermove', event => {
      const rect = heroStage.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      heroPhoto.style.transform = `rotate(${2 + x * 3}deg) rotateY(${x * 7}deg) rotateX(${-y * 6}deg) translate3d(${x * 4}px,${y * 4}px,0)`;
    });
    heroStage?.addEventListener('pointerleave', () => { heroPhoto.style.transform = 'rotate(2deg)'; });
  }

  // Gentle magnetic pull on primary CTAs.
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches && !reducedMotion) {
    $$('.magnetic-button').forEach(button => {
      button.addEventListener('pointermove', event => {
        const rect = button.getBoundingClientRect();
        const dx = event.clientX - rect.left - rect.width / 2;
        const dy = event.clientY - rect.top - rect.height / 2;
        button.style.transform = `translate(${dx * .08}px,${dy * .12}px)`;
      });
      button.addEventListener('pointerleave', () => { button.style.transform = ''; });
    });
  }

  // Gallery category filtering and accessible lightbox.
  const galleryCards = $$('.gallery-card');
  const filterButtons = $$('.filter-tab');
  filterButtons.forEach(button => button.addEventListener('click', () => {
    filterButtons.forEach(item => item.classList.toggle('active', item === button));
    const filter = button.dataset.filter;
    galleryCards.forEach(card => card.classList.toggle('is-hidden', filter !== 'all' && card.dataset.category !== filter));
  }));
  const lightbox = $('#lightbox');
  const lightboxImage = $('#lightboxImage');
  const lightboxCaption = $('#lightboxCaption');
  const lightboxCounter = $('#lightboxCounter');
  let visibleCards = [];
  let lightboxIndex = 0;
  let lastFocused = null;
  const visibleGalleryCards = () => galleryCards.filter(card => !card.classList.contains('is-hidden'));
  const openLightbox = (index, card) => {
    visibleCards = visibleGalleryCards();
    lightboxIndex = Math.max(0, index);
    lastFocused = card || document.activeElement;
    renderLightbox();
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    $('#lightboxClose').focus();
  };
  const renderLightbox = () => {
    const card = visibleCards[lightboxIndex];
    if (!card) return;
    lightboxImage.src = card.dataset.image;
    lightboxImage.alt = card.querySelector('img')?.alt || '';
    lightboxCaption.textContent = card.dataset.caption || '';
    lightboxCounter.textContent = `${String(lightboxIndex + 1).padStart(2, '0')} / ${String(visibleCards.length).padStart(2, '0')}`;
  };
  const moveLightbox = direction => {
    lightboxIndex = (lightboxIndex + direction + visibleCards.length) % visibleCards.length;
    renderLightbox();
  };
  const closeLightbox = () => {
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    lightboxImage.src = '';
    lastFocused?.focus?.();
  };
  galleryCards.forEach(card => card.addEventListener('click', () => openLightbox(visibleGalleryCards().indexOf(card), card)));
  $('#lightboxClose').addEventListener('click', closeLightbox);
  $('#lightboxPrev').addEventListener('click', () => moveLightbox(-1));
  $('#lightboxNext').addEventListener('click', () => moveLightbox(1));
  lightbox.addEventListener('click', event => { if (event.target === lightbox) closeLightbox(); });

  // Thought generator.
  const thoughts = Array.isArray(config.thoughts) ? config.thoughts : [];
  const thoughtText = $('#thoughtText');
  let lastThought = -1;
  $('#newThought')?.addEventListener('click', () => {
    if (!thoughts.length) return;
    let next = Math.floor(Math.random() * thoughts.length);
    if (thoughts.length > 1 && next === lastThought) next = (next + 1) % thoughts.length;
    lastThought = next;
    thoughtText.animate?.([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }], { duration: 360, easing: 'ease-out' });
    thoughtText.textContent = thoughts[next];
  });

  // Quick-command terminal. Use / anywhere outside an input to open it.
  const terminalModal = $('#terminalModal');
  const terminalInput = $('#terminalInput');
  const terminalOutput = $('#terminalOutput');
  const commands = {
    help: 'Commands: about, work, now, gallery, contact, time, clear, help.',
    about: 'A curious creator exploring technology, creativity, fitness, and intentional living.',
    work: 'Current experiments: Mimi, Unlocked Tan, Desktop Lab, and Side Quests.',
    now: 'Currently exploring Linux, frontend fundamentals, AI tools, and consistent training.',
    gallery: 'Personal archive: gym sessions, portraits, and everyday moments. Scroll to #gallery.',
    contact: `Reach out at ${config.email || 'your email address'}.`,
    time: `Current time in India: ${new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date())} IST.`,
    clear: ''
  };
  const openTerminal = () => {
    terminalModal.classList.add('open');
    terminalModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    setTimeout(() => terminalInput.focus(), 30);
  };
  const closeTerminal = () => {
    terminalModal.classList.remove('open');
    terminalModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    $('#terminalOpen').focus();
  };
  $('#terminalOpen').addEventListener('click', openTerminal);
  $('#terminalClose').addEventListener('click', closeTerminal);
  terminalModal.addEventListener('click', event => { if (event.target === terminalModal) closeTerminal(); });
  $('#terminalForm').addEventListener('submit', event => {
    event.preventDefault();
    const command = terminalInput.value.trim().toLowerCase();
    if (!command) return;
    if (command === 'clear') terminalOutput.innerHTML = '';
    else {
      const inputLine = document.createElement('p');
      inputLine.className = 'terminal-output';
      inputLine.textContent = `tanish@web:~$ ${command}`;
      const response = document.createElement('p');
      response.className = 'terminal-muted';
      response.textContent = commands[command] || `Command not found: ${command}. Type "help".`;
      terminalOutput.append(inputLine, response);
    }
    terminalInput.value = '';
    $('.terminal-content').scrollTop = $('.terminal-content').scrollHeight;
  });
  document.addEventListener('keydown', event => {
    const target = event.target;
    const typing = target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName));
    if (event.key === '/' && !typing && !terminalModal.classList.contains('open') && !lightbox.classList.contains('open')) {
      event.preventDefault(); openTerminal();
    }
    if (event.key === 'Escape') {
      if (lightbox.classList.contains('open')) closeLightbox();
      else if (terminalModal.classList.contains('open')) closeTerminal();
    }
    if (lightbox.classList.contains('open')) {
      if (event.key === 'ArrowLeft') moveLightbox(-1);
      if (event.key === 'ArrowRight') moveLightbox(1);
    }
  });

  // Toast feedback for small UI actions.
  let toastTimer;
  function showToast(message) {
    const toast = $('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2300);
  }

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  }
})();
