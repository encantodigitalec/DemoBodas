(function () {
  const config = window.WEDDING || {};
  const root = document.documentElement;
  const content = document.querySelector('.content');
  const opening = document.getElementById('openingScreen');
  if (!content || !opening) return;

  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const motion = config.motion || {};
  const decoration = config.decoration || {};
  const choices = (value, allowed, fallback) => allowed.includes(value) ? value : fallback;
  const motionOptions = (override = {}) => {
    const intensity = choices(override.intensity, ['subtle', 'cinematic', 'off'], 'cinematic');
    const speed = typeof override.speed === 'number' && Number.isFinite(override.speed)
      ? Math.min(2, Math.max(0.5, override.speed)) : 1;
    return {
      intensity: override.enabled === false ? 'off' : intensity,
      speed,
      ambient: override.ambient !== false,
      iconLoops: override.iconLoops !== false,
      photoEffect: choices(override.photoEffect, ['reveal', 'zoom', 'none'], 'reveal')
    };
  };
  const globalMotion = motionOptions(motion);
  const applyMotion = (section, key) => {
    const local = motionOptions({ ...motion, ...motion.sectionOverrides?.[key] });
    section.dataset.motion = globalMotion.intensity === 'off' ? 'off' : local.intensity;
    section.dataset.photoEffect = local.photoEffect;
    section.style.setProperty('--motion-time', `${(local.intensity === 'subtle' ? 0.78 : 1) / local.speed}ms`);
    if (!local.ambient) section.dataset.ambient = 'off';
    if (!local.iconLoops) section.dataset.iconLoops = 'off';
    return (local.intensity === 'subtle' ? 0.78 : 1) / local.speed;
  };

  const ornamentArt = {
    botanical: `<path d="M10 95C32 75 54 65 77 13M29 78c4-13 1-22-10-29-3 14 2 24 10 29zm12-8c13 1 22-4 28-14-14-2-24 3-28 14zm11-12c3-9 1-18-8-25-5 11-1 19 8 25zm8-13c11 0 20-5 23-15-10 1-19 5-23 15zm10-17c1-7-1-14-7-20-3 9-1 16 7 20zM14 88c-1-10-6-15-12-17 0 8 4 14 12 17z"/>`,
    floral: `<path d="M9 96c24-22 41-43 51-68M25 79c-2-12-9-19-19-21 2 11 8 19 19 21zm14-16c11 0 19-6 23-15-12 1-19 6-23 15zm8-17c-6-5-7-12-3-18M59 40c7 5 13 4 18-2M60 23c-9-6-5-15 1-11 2-10 12-9 11-1 9-3 13 6 6 11 4 7-4 13-11 7-5 7-13 1-7-6z"/><circle cx="68" cy="19" r="3"/><path d="M28 64c-7-3-13-9-11-13 2-3 6-2 8 2 2-7 9-6 9-1 0 6-3 9-6 12z"/>`,
    classic: `<path d="M8 93c22-28 41-14 53-29 10-14-5-24-13-14-4 6 2 11 6 6M24 83c29 2 41-3 51-16 7-9 8-19 6-31M32 74c-3-11 4-21 12-20 5 1 4 8 0 8M54 80c8 4 17 4 23-1 5-4 2-9-3-7M81 36l-4-8 6-6 4 9zM20 83c-1-7-8-12-14-11 0 7 6 11 14 11z"/>`
  };

  function localAsset(value) {
    if (typeof value !== 'string' || !value.trim() || /^[a-z]+:|^[\\/]{2}/i.test(value.trim())) return '';
    try {
      const url = new URL(value, document.baseURI);
      return url.protocol === location.protocol && url.host === location.host ? url.href : '';
    } catch (_) {
      return '';
    }
  }

  function addDecoration(section, key) {
    const local = decoration.sections?.[key];
    const style = local === false ? 'minimal' : choices(local?.style ?? decoration.style,
      ['botanical', 'floral', 'classic', 'minimal'], 'botanical');
    section.dataset.decoration = style;
    if (local !== false && (local?.textures ?? decoration.textures) !== false) {
      section.classList.add('has-texture');
      const texture = localAsset(decoration.assets?.texture);
      if (texture) section.style.setProperty('--decoration-texture', `url(${JSON.stringify(texture)})`);
    }
    const color = local?.iconColor ?? decoration.iconColor;
    if (typeof color === 'string' && window.CSS?.supports('color', color)) {
      section.style.setProperty('--invitation-icon-color', color);
    }
    if (style === 'minimal' || key !== 'closingImage') return;
    const layer = document.createElement('div');
    layer.className = 'ornament-layer';
    layer.setAttribute('aria-hidden', 'true');
    const asset = localAsset(decoration.assets?.[style]);
    ['start', 'end'].forEach((side) => {
      const ornament = document.createElement('span');
      ornament.className = `ornament ornament-${side}`;
      ornament.dataset.loop = 'ambient';
      const drawDefault = () => {
        ornament.innerHTML = `<svg viewBox="0 0 92 100" focusable="false">${ornamentArt[style]}</svg>`;
      };
      if (asset) {
        const image = document.createElement('img');
        image.alt = '';
        image.decoding = 'async';
        image.loading = 'lazy';
        image.addEventListener('error', drawDefault, { once: true });
        image.src = asset;
        ornament.append(image);
      } else {
        drawDefault();
      }
      layer.append(ornament);
    });
    section.prepend(layer);
  }

  const openingTime = applyMotion(opening, 'opening');
  addDecoration(opening, 'opening');
  content.querySelectorAll('section[data-section]').forEach((section) => {
    const key = section.dataset.section;
    applyMotion(section, key);
    if (!section.hidden) addDecoration(section, key);
  });
  content.querySelectorAll('.wedding-divider').forEach((divider) => {
    applyMotion(divider, 'divider');
    if (decoration.style === 'minimal' || decoration.sections?.divider === false) divider.hidden = true;
    const style = decoration.sections?.divider?.style || decoration.style;
    if (['floral', 'classic'].includes(style)) divider.dataset.decoration = style;
  });
  const quote = content.querySelector('.quote');
  if (quote) applyMotion(quote, 'quote');

  const reveals = new Set();
  function register(section, entries) {
    if (!section || section.closest('[hidden], [data-motion="off"]')) return;
    entries.forEach(([selector, delay = 0, effect = 'up', duration = 740, step = 0]) => {
      section.querySelectorAll(selector).forEach((target, index) => {
        if (target.closest('[hidden]')) return;
        if (['photo', 'zoom'].includes(effect) && section.dataset.photoEffect === 'none') return;
        target.dataset.reveal = effect;
        target.style.setProperty('--reveal-delay', Math.min(2300, delay + index * step));
        target.style.setProperty('--reveal-duration', duration);
        reveals.add(target);
      });
    });
  }

  const hero = content.querySelector('.hero');
  register(hero, [
    ['.hero-image', 0, 'zoom', 1100], ['.badge', 420], ['.small-title', 520],
    ['.hero-names > span', 650, 'up', 850, 130],
    ['.hero-rings-icon', 920, 'draw', 900], ['.date-card', 1100, 'up', 700],
    ['.scroll-cue', 1500, 'up', 600]
  ]);
  register(content, [['.quote'], ['.wedding-divider:not([hidden])', 0, 'divider', 900]]);
  const effects = {
    event: [['.final-names', 0, 'up'], ['.event-details-section > p', 70, 'up', 710, 110],
      ['.event-large-icon', 0, 'draw', 950], ['.event-label', 80], ['.event-time', 180],
      ['.event-large-content h3', 260], ['.event-address', 340],
      ['.button-location', 100], ['.calendar-link', 200]],
    agenda: [['h2'], ['.agenda-item', 0, 'timeline', 850], ['.agenda-marker', 0, 'draw', 850],
      ['.agenda-item:nth-child(odd) .agenda-activity', 85, 'left', 830],
      ['.agenda-item:nth-child(even) .agenda-activity', 85, 'right', 830]],
    countdown: [['.section-illustration', 0, 'draw', 900], ['h2', 80], ['p', 160],
      ['.countdown > div', 160, 'up', 700, 105]],
    dressCode: [['h2'], ['.dress-card:first-child', 105, 'left', 940],
      ['.dress-card:last-child', 230, 'right', 940], ['.dress-art', 210, 'draw', 940], ['.dress-note', 180]],
    gifts: [['.gift-illustration', 0, 'draw', 950], ['h2', 105], ['.gift-section > p', 200],
      ['.bank-disclosure', 215]],
    rsvp: [['.section-illustration', 0, 'draw', 940], ['h2', 120], ['p', 200], ['.actions', 285, 'cta', 800]],
    closing: [['.final-names > span', 0, 'up', 760, 110], ['.final-message > p', 270, 'up', 760, 160]]
  };
  const photoEffects = [['.photo-card img', 0, 'photo', 1100],
    ['.ornament-start', 150, 'left', 900], ['.ornament-end', 260, 'right', 900],
    ['.photo-message h2', 220], ['.photo-message p', 350]];
  content.querySelectorAll('.agenda-item').forEach((item, index) => {
    item.style.setProperty('--agenda-delay', (index % 3) * 125);
  });
  Object.entries(effects).forEach(([key, entries]) => register(content.querySelector(`section[data-section="${key}"]`), entries));
  content.querySelectorAll('.photo-section').forEach((section) => register(section, photoEffects));

  const allowed = () => !preference.matches && globalMotion.intensity !== 'off';
  let started = false;
  let observer;
  const reveal = (target, animate) => {
    target.dataset.revealState = animate ? 'entered' : 'static';
    if (!target.hasAttribute('data-visibility')) observer?.unobserve(target);
  };

  function syncPreference() {
    root.classList.toggle('motion-disabled', !allowed());
    root.classList.toggle('motion-suspended', document.hidden);
    if (!allowed() && started) {
      reveals.forEach((target) => {
        if (target.dataset.revealState === 'entered') reveal(target, false);
      });
    }
  }

  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const target = entry.target;
        const visible = entry.isIntersecting;
        if (target.hasAttribute('data-visibility')) {
          target.classList.toggle('is-on-screen', visible);
          if (visible && target.dataset.loop) target.classList.add('has-loop');
        }
        const tall = entry.boundingClientRect.height > (entry.rootBounds?.height || 1) * 0.85;
        if (target.dataset.revealState === 'pending' && visible && (entry.intersectionRatio >= 0.15 || tall)) {
          reveal(target, allowed() && !document.hidden);
        }
      });
    }, { root: content, threshold: [0, 0.15] });
  }

  function start() {
    if (started) return;
    started = true;
    if (observer) {
      content.querySelectorAll('[data-loop], .countdown-section, .gift-section').forEach((target) => {
        if (target.closest('[hidden], [data-motion="off"]')) return;
        if (target.dataset.loop === 'icon' && target.closest('[data-icon-loops="off"]')) return;
        if (target.dataset.loop === 'ambient' && target.closest('[data-ambient="off"]')) return;
        target.setAttribute('data-visibility', '');
        observer.observe(target);
      });
      reveals.forEach((target) => {
        if (!allowed() || target.closest('[data-motion="off"]')) {
          reveal(target, false);
        } else if (hero?.contains(target)) {
          reveal(target, true);
        } else {
          target.dataset.revealState = 'pending';
          observer.observe(target);
        }
      });
    }
    syncPreference();
  }

  content.addEventListener('focusin', (event) => {
    let target = event.target;
    while (target && target !== content) {
      if (target.dataset.revealState === 'pending') reveal(target, false);
      target = target.parentElement;
    }
  });
  if (preference.addEventListener) preference.addEventListener('change', syncPreference);
  else preference.addListener(syncPreference);
  document.addEventListener('visibilitychange', syncPreference);
  syncPreference();

  window.WeddingMotion = {
    start,
    openingDuration: () => allowed() && opening.dataset.motion !== 'off' ? 700 * openingTime : 0
  };
})();
