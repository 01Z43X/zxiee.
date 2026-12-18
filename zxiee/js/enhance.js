/* zxiee. — page enhancements
   Theme toggle, 3D avatar parallax & motion control, skill ring progress,
   navigation state, scroll progress, reveals, counters, card tilt,
   command palette, copy-to-clipboard, back to top. */
(function () {
  'use strict';

  var doc = document;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(pointer: fine)').matches;
  var hasIO = 'IntersectionObserver' in window;

  function $(sel, root) { return (root || doc).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }

  var kbdHint = $('#paletteKbd');
  if (kbdHint) {
    var isMac = /Mac|iPhone|iPad|iPod/i.test(navigator.platform || navigator.userAgent);
    kbdHint.textContent = isMac ? '⌘K' : 'Ctrl K';
  }

  /* ---------------------------------------------------------
     Toast
     --------------------------------------------------------- */
  var toastEl = $('#toast');
  var toastTimer = 0;

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.classList.remove('is-visible');
    }, 2400);
  }

  /* ---------------------------------------------------------
     Dual Theme Toggle (dark plum-charcoal <-> light porcelain)
     --------------------------------------------------------- */
  var themeToggle = $('#themeToggle');
  var themeMeta = $('meta[name="theme-color"]');
  var THEME_KEY = 'zxiee_theme';

  function getSavedTheme() {
    try {
      var saved = window.localStorage.getItem(THEME_KEY);
      return saved === 'light' || saved === 'dark' ? saved : 'dark';
    } catch (err) {
      return 'dark';
    }
  }

  function applyTheme(theme, persist) {
    var next = theme === 'light' ? 'light' : 'dark';
    doc.documentElement.setAttribute('data-theme', next);
    if (themeMeta) themeMeta.setAttribute('content', next === 'light' ? '#FBF8F9' : '#0E0B0D');
    if (themeToggle) {
      var isLight = next === 'light';
      themeToggle.setAttribute('aria-pressed', isLight ? 'true' : 'false');
      themeToggle.setAttribute('aria-label', isLight ? 'Ganti ke mode gelap' : 'Ganti ke mode terang');
    }
    if (persist) {
      try { window.localStorage.setItem(THEME_KEY, next); } catch (err) { /* ignore storage restrictions */ }
    }
  }

  applyTheme(getSavedTheme(), false);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = doc.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      var next = current === 'light' ? 'dark' : 'light';
      applyTheme(next, true);
      toast(next === 'light' ? 'Mode terang aktif' : 'Mode gelap aktif');
    });
  }

  /* ---------------------------------------------------------
     3D Avatar Motion Toggle + Touch Pinch-Zoom & Drag/Swipe (R-39)
     --------------------------------------------------------- */
  var heroStage = $('#heroStage');
  var avatarShowcase = $('#avatarShowcase');
  var motionToggle = $('#motionToggle');
  var motionLabel = $('.stage-motion-toggle__label', motionToggle);
  var motionPaused = false;
  var avatarZoom = 1;
  var avatarTx = 0;
  var avatarTy = 0;
  var avatarRx = 0;
  var avatarRy = 0;
  var avatarFrame = 0;

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function commitAvatarTransform() {
    avatarFrame = 0;
    if (!avatarShowcase) return;
    avatarShowcase.style.setProperty('--avatar-tx', avatarTx.toFixed(1) + 'px');
    avatarShowcase.style.setProperty('--avatar-ty', avatarTy.toFixed(1) + 'px');
    avatarShowcase.style.setProperty('--avatar-rx', avatarRx.toFixed(2) + 'deg');
    avatarShowcase.style.setProperty('--avatar-ry', avatarRy.toFixed(2) + 'deg');
    avatarShowcase.style.setProperty('--avatar-zoom', avatarZoom.toFixed(3));
  }

  function scheduleAvatarTransform() {
    if (avatarFrame) return;
    avatarFrame = window.requestAnimationFrame(commitAvatarTransform);
  }

  function resetAvatarPose(resetZoom) {
    if (!avatarShowcase) return;
    avatarShowcase.classList.remove('is-interacting');
    avatarTx = 0;
    avatarTy = 0;
    avatarRx = 0;
    avatarRy = 0;
    if (resetZoom) avatarZoom = 1;
    commitAvatarTransform();
  }

  function setMotionPaused(paused) {
    motionPaused = Boolean(paused);
    if (heroStage) heroStage.classList.toggle('is-motion-paused', motionPaused);
    if (motionToggle) {
      motionToggle.setAttribute('aria-pressed', motionPaused ? 'true' : 'false');
      motionToggle.setAttribute('aria-label', motionPaused ? 'Putar animasi avatar' : 'Jeda animasi avatar');
    }
    if (motionLabel) motionLabel.textContent = motionPaused ? 'Putar gerak' : 'Jeda gerak';
    if (motionPaused) resetAvatarPose(true);
  }

  if (motionToggle) {
    motionToggle.addEventListener('click', function () {
      setMotionPaused(!motionPaused);
    });
  }

  if (heroStage && hasIO) {
    new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        heroStage.classList.toggle('is-offscreen', !entry.isIntersecting);
      });
    }, { threshold: 0.02 }).observe(heroStage);
  }

  if (heroStage && avatarShowcase) {
    var touchState = {
      mode: '',
      startX: 0,
      startY: 0,
      startDist: 0,
      baseZoom: 1,
      lastTapTime: 0
    };
    var mouseDragging = false;
    var dragStartX = 0;
    var dragStartY = 0;

    function getTouchDistance(t1, t2) {
      var dx = t2.clientX - t1.clientX;
      var dy = t2.clientY - t1.clientY;
      return Math.sqrt(dx * dx + dy * dy);
    }

    avatarShowcase.addEventListener('touchstart', function (event) {
      if (!event.touches || !event.touches.length) return;
      if (event.touches.length === 2) {
        event.preventDefault();
        touchState.mode = 'pinch';
        touchState.startDist = getTouchDistance(event.touches[0], event.touches[1]) || 1;
        touchState.baseZoom = avatarZoom;
        avatarShowcase.classList.add('is-interacting');
        return;
      }
      if (event.touches.length === 1) {
        var t = event.touches[0];
        var now = Date.now();
        if (now - touchState.lastTapTime < 280) {
          touchState.lastTapTime = 0;
          resetAvatarPose(true);
          return;
        }
        touchState.lastTapTime = now;
        touchState.mode = 'pending';
        touchState.startX = t.clientX;
        touchState.startY = t.clientY;
      }
    }, { passive: false });

    avatarShowcase.addEventListener('touchmove', function (event) {
      if (!event.touches || !event.touches.length) return;
      if (event.touches.length === 2) {
        event.preventDefault();
        if (touchState.mode !== 'pinch') {
          touchState.mode = 'pinch';
          touchState.startDist = getTouchDistance(event.touches[0], event.touches[1]) || 1;
          touchState.baseZoom = avatarZoom;
        }
        var dist = getTouchDistance(event.touches[0], event.touches[1]);
        avatarZoom = clamp(touchState.baseZoom * (dist / touchState.startDist), 0.72, 2.25);
        avatarShowcase.classList.add('is-interacting');
        scheduleAvatarTransform();
        return;
      }
      if (event.touches.length === 1 && (touchState.mode === 'pending' || touchState.mode === 'drag')) {
        var t = event.touches[0];
        var dx = t.clientX - touchState.startX;
        var dy = t.clientY - touchState.startY;
        if (touchState.mode === 'pending') {
          if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
          if (Math.abs(dy) > Math.abs(dx) * 1.25) {
            touchState.mode = 'scroll';
            return;
          }
          touchState.mode = 'drag';
          avatarShowcase.classList.add('is-interacting');
        }
        if (touchState.mode === 'drag') {
          event.preventDefault();
          avatarTx = clamp(dx * 0.36, -54, 54);
          avatarTy = clamp(dy * 0.14, -18, 18);
          avatarRy = clamp(dx * 0.24, -34, 34);
          avatarRx = clamp(-dy * 0.12, -16, 16);
          scheduleAvatarTransform();
        }
      }
    }, { passive: false });

    function finishTouch(event) {
      if (event.touches && event.touches.length === 1 && touchState.mode === 'pinch') {
        touchState.mode = 'pending';
        touchState.startX = event.touches[0].clientX;
        touchState.startY = event.touches[0].clientY;
        return;
      }
      if (!event.touches || event.touches.length === 0) {
        touchState.mode = '';
        avatarZoom = clamp(avatarZoom, 0.8, 2.15);
        resetAvatarPose(false);
      }
    }

    avatarShowcase.addEventListener('touchend', finishTouch, { passive: true });
    avatarShowcase.addEventListener('touchcancel', finishTouch, { passive: true });

    if (finePointer) {
      avatarShowcase.addEventListener('pointerdown', function (event) {
        if (event.pointerType !== 'mouse' || event.button !== 0) return;
        mouseDragging = true;
        dragStartX = event.clientX;
        dragStartY = event.clientY;
        avatarShowcase.classList.add('is-interacting');
        if (avatarShowcase.setPointerCapture) {
          try { avatarShowcase.setPointerCapture(event.pointerId); } catch (err) { /* ignore */ }
        }
      });

      avatarShowcase.addEventListener('pointermove', function (event) {
        if (!mouseDragging) return;
        var dx = event.clientX - dragStartX;
        var dy = event.clientY - dragStartY;
        avatarTx = clamp(dx * 0.36, -54, 54);
        avatarTy = clamp(dy * 0.14, -18, 18);
        avatarRy = clamp(dx * 0.24, -34, 34);
        avatarRx = clamp(-dy * 0.12, -16, 16);
        scheduleAvatarTransform();
      });

      function endMouseDrag(event) {
        if (!mouseDragging) return;
        mouseDragging = false;
        if (avatarShowcase.releasePointerCapture && event && event.pointerId !== undefined) {
          try { avatarShowcase.releasePointerCapture(event.pointerId); } catch (err) { /* ignore */ }
        }
        resetAvatarPose(false);
      }

      avatarShowcase.addEventListener('pointerup', endMouseDrag);
      avatarShowcase.addEventListener('pointercancel', endMouseDrag);

      avatarShowcase.addEventListener('dblclick', function () {
        resetAvatarPose(true);
      });

      avatarShowcase.addEventListener('wheel', function (event) {
        if (!event.ctrlKey) return;
        event.preventDefault();
        avatarZoom = clamp(avatarZoom - event.deltaY * 0.004, 0.78, 2.15);
        scheduleAvatarTransform();
      }, { passive: false });

      if (!reduced.matches) {
        heroStage.addEventListener('pointermove', function (event) {
          if (motionPaused || mouseDragging || reduced.matches) return;
          if (event.pointerType && event.pointerType !== 'mouse') return;
          var rect = avatarShowcase.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          var px = clamp((event.clientX - rect.left) / rect.width, -0.6, 1.6);
          var py = clamp((event.clientY - rect.top) / rect.height, -0.6, 1.6);
          avatarRx = (py - 0.5) * -10;
          avatarRy = (px - 0.5) * 14;
          scheduleAvatarTransform();
        }, { passive: true });

        heroStage.addEventListener('pointerleave', function () {
          if (!mouseDragging) resetAvatarPose(false);
        });
      }
    }
  }

  /* ---------------------------------------------------------
     Skill Progress Rings
     --------------------------------------------------------- */
  var RING_CIRCUMFERENCE = 2 * Math.PI * 30;

  function parseSkillRatio(raw) {
    if (!raw) return null;
    var text = String(raw).trim();
    if (/^\[.*\]$/.test(text)) return null;
    var slash = text.match(/^(\d+(?:\.\d+)?)\s*\/\s*(\d+(?:\.\d+)?)$/);
    if (slash) {
      var num = parseFloat(slash[1]);
      var den = parseFloat(slash[2]);
      if (den > 0) return Math.max(0, Math.min(1, num / den));
    }
    var pct = text.match(/^(\d+(?:\.\d+)?)\s*%?$/);
    if (pct) {
      return Math.max(0, Math.min(1, parseFloat(pct[1]) / 100));
    }
    return null;
  }

  $$('.skill-card').forEach(function (card) {
    var ratio = parseSkillRatio(card.getAttribute('data-skill-progress'));
    if (ratio === null) return;
    var fill = $('.skill-ring__fill', card);
    if (fill) {
      fill.style.setProperty('--ring-offset', (RING_CIRCUMFERENCE * (1 - ratio)).toFixed(2));
    }
  });

  /* ---------------------------------------------------------
     Scroll progress + navbar state + back to top
     --------------------------------------------------------- */
  var progressBar = $('#scrollProgress span');
  var navbar = $('#navbar');
  var toTop = $('#toTop');
  var ticking = false;

  function onScrollFrame() {
    ticking = false;
    var y = window.scrollY || doc.documentElement.scrollTop;
    var max = doc.documentElement.scrollHeight - window.innerHeight;
    var ratio = max > 0 ? Math.min(1, y / max) : 0;

    if (progressBar) progressBar.style.width = (ratio * 100).toFixed(2) + '%';
    if (navbar) navbar.classList.toggle('is-scrolled', y > 8);
    if (toTop) toTop.classList.toggle('is-visible', y > 640);
  }

  function requestScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(onScrollFrame);
  }

  window.addEventListener('scroll', requestScroll, { passive: true });
  window.addEventListener('resize', requestScroll, { passive: true });
  onScrollFrame();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduced.matches ? 'auto' : 'smooth' });
    });
  }

  /* ---------------------------------------------------------
     Mobile menu: owned by main.js; keep aria-expanded synced
     + close on Escape or outside tap
     --------------------------------------------------------- */
  var mobileMenu = $('#mobileMenu');
  var burger = $('#burgerBtn');
  if (mobileMenu && window.MutationObserver) {
    new MutationObserver(function () {
      var open = mobileMenu.classList.contains('is-open');
      if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }).observe(mobileMenu, { attributes: true, attributeFilter: ['class'] });

    doc.addEventListener('click', function (event) {
      if (!mobileMenu.classList.contains('is-open')) return;
      if (mobileMenu.contains(event.target) || (burger && burger.contains(event.target))) return;
      if (burger) burger.click();
    });

    doc.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && mobileMenu.classList.contains('is-open') && burger) {
        burger.click();
      }
    });
  }

  /* ---------------------------------------------------------
     Active section link
     --------------------------------------------------------- */
  var sectionLinks = $$('.navbar__link[data-section]');

  if (hasIO && sectionLinks.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        sectionLinks.forEach(function (link) {
          link.classList.toggle('active', link.dataset.section === id);
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

    $$('main section[id]').forEach(function (section) {
      navObserver.observe(section);
    });
  }

  /* ---------------------------------------------------------
     Reveals (also catches fast/anchor jumps past sections)
     --------------------------------------------------------- */
  function revealPassed() {
    var vh = window.innerHeight || 900;
    $$('.reveal:not(.is-visible)').forEach(function (el) {
      if (el.getBoundingClientRect().top < vh * 0.96) {
        el.classList.add('is-visible');
        if (revealObserver) revealObserver.unobserve(el);
      }
    });
  }

  var revealObserver = hasIO
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting && entry.boundingClientRect.top >= 0) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' })
    : null;

  function observeReveals(root) {
    $$('.reveal', root).forEach(function (el) {
      if (el.classList.contains('is-visible') || el.dataset.revealBound) return;
      el.dataset.revealBound = '1';
      if (!revealObserver || reduced.matches) {
        el.classList.add('is-visible');
      } else {
        revealObserver.observe(el);
      }
    });
    revealPassed();
  }

  observeReveals(doc);
  window.addEventListener('scroll', revealPassed, { passive: true });
  window.addEventListener('hashchange', function () {
    window.requestAnimationFrame(revealPassed);
  });

  /* ---------------------------------------------------------
     Replace AI-style arrow on project cards with Liquid Glass "Detail" pill
     and render helpful empty state for categories with 0 projects
     --------------------------------------------------------- */
  var allProjectsMeta = [];

  function snapshotProjectsCatalog(root, force) {
    var cards = $$('.project-card', root);
    if (!force && (!cards.length || allProjectsMeta.length >= cards.length)) return;
    if (force && !cards.length) {
      allProjectsMeta = [];
      return;
    }
    allProjectsMeta = cards.map(function (card) {
      var title = $('.project-card__title', card);
      var tag = $('.project-card__tag', card);
      var status = $('.project-card__status', card);
      return {
        id: card.dataset.id,
        title: title ? title.textContent.trim() : '',
        tag: tag ? tag.textContent.trim() : '',
        status: status ? status.textContent.trim() : '',
        category: card.dataset.category || ''
      };
    }).filter(function (p) { return p.title; });
  }

  doc.addEventListener('zxiee:projects-updated', function (event) {
    var detail = event && event.detail;
    if (detail && detail.filter === 'all') {
      snapshotProjectsCatalog(doc, true);
    }
  });

  function upgradeProjectCards(root) {
    $$('.project-card__arrow', root).forEach(function (el) {
      if (el.dataset.upgraded === '1') return;
      var pill = doc.createElement('span');
      pill.className = 'project-card__arrow';
      pill.dataset.upgraded = '1';
      pill.textContent = 'Detail';
      if (el.parentNode) el.parentNode.replaceChild(pill, el);
    });
  }

  function syncProjectsEmptyState(gridEl) {
    if (!gridEl) return;
    var hasCards = !!gridEl.querySelector('.project-card');
    var existing = gridEl.querySelector('.projects-empty');
    if (hasCards) {
      if (existing) existing.remove();
      return;
    }
    if (existing) return;

    var box = doc.createElement('div');
    box.className = 'projects-empty';
    var msg = doc.createElement('span');
    msg.textContent = 'Belum ada proyek pada kategori ini.';
    var resetBtn = doc.createElement('button');
    resetBtn.type = 'button';
    resetBtn.className = 'lg-glass lg-btn lg-btn--compact';
    resetBtn.textContent = 'Tampilkan semua';
    resetBtn.addEventListener('click', function () {
      var allBtn = $('#filterBar [data-filter="all"]');
      if (allBtn) allBtn.click();
    });
    box.appendChild(msg);
    box.appendChild(resetBtn);
    gridEl.appendChild(box);
  }

  upgradeProjectCards(doc);
  snapshotProjectsCatalog(doc);
  doc.addEventListener('DOMContentLoaded', function () {
    upgradeProjectCards(doc);
    snapshotProjectsCatalog(doc);
    syncProjectsEmptyState($('#projectsGrid'));
    revealPassed();
  });
  window.addEventListener('load', function () {
    upgradeProjectCards(doc);
    snapshotProjectsCatalog(doc);
    syncProjectsEmptyState($('#projectsGrid'));
    revealPassed();
  }, { once: true });

  var projectsGrid = $('#projectsGrid');
  if (projectsGrid && window.MutationObserver) {
    var gridSyncing = false;
    new MutationObserver(function () {
      if (gridSyncing) return;
      gridSyncing = true;
      try {
        observeReveals(projectsGrid);
        upgradeProjectCards(projectsGrid);
        snapshotProjectsCatalog(projectsGrid);
        syncProjectsEmptyState(projectsGrid);
      } finally {
        gridSyncing = false;
      }
    }).observe(projectsGrid, { childList: true, subtree: true });
  }

  /* ---------------------------------------------------------
     Modal link guard (disable empty href on private/joki projects)
     --------------------------------------------------------- */
  var modalLink = $('#modalLink');
  if (modalLink && window.MutationObserver) {
    var syncModalLink = function () {
      var href = (modalLink.getAttribute('href') || '').trim();
      var labelSpan = $('span', modalLink) || modalLink;
      if (!href || href === '#' || href.indexOf('http') !== 0) {
        if (modalLink.hasAttribute('href')) modalLink.removeAttribute('href');
        modalLink.setAttribute('aria-disabled', 'true');
        modalLink.setAttribute('tabindex', '-1');
        modalLink.classList.add('lg-btn--disabled');
        labelSpan.textContent = 'Proyek privat (klien)';
      } else {
        modalLink.setAttribute('aria-disabled', 'false');
        modalLink.removeAttribute('tabindex');
        modalLink.classList.remove('lg-btn--disabled');
        labelSpan.textContent = 'Mainkan di Roblox';
      }
    };
    var linkSyncing = false;
    new MutationObserver(function () {
      if (linkSyncing) return;
      linkSyncing = true;
      try { syncModalLink(); } finally { linkSyncing = false; }
    }).observe(modalLink, { attributes: true, attributeFilter: ['href'] });
    syncModalLink();
  }

  /* ---------------------------------------------------------
     Contact form validation guard (prevents empty novalidate submit)
     --------------------------------------------------------- */
  var contactForm = $('#contactForm');
  var formNote = $('#formNote');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      var nameInput = $('#name', contactForm);
      var emailInput = $('#email', contactForm);
      var msgInput = $('#message', contactForm);
      var nameVal = nameInput ? nameInput.value.trim() : '';
      var emailVal = emailInput ? emailInput.value.trim() : '';
      var msgVal = msgInput ? msgInput.value.trim() : '';

      var errorField = null;
      var errorMsg = '';
      if (nameVal.length < 2) {
        errorField = nameInput;
        errorMsg = 'Mohon isi nama minimal 2 karakter.';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        errorField = emailInput;
        errorMsg = 'Mohon masukkan alamat email yang valid.';
      } else if (msgVal.length < 5) {
        errorField = msgInput;
        errorMsg = 'Mohon tulis detail pesan minimal 5 karakter.';
      }

      if (errorMsg) {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (formNote) {
          formNote.textContent = errorMsg;
          formNote.classList.remove('is-success');
          formNote.classList.add('is-error');
        }
        if (errorField && typeof errorField.focus === 'function') errorField.focus();
      }
    }, true);
  }

  /* ---------------------------------------------------------
     Counters
     --------------------------------------------------------- */
  function formatCount(value, decimals) {
    return decimals > 0 ? value.toFixed(decimals) : String(Math.round(value));
  }

  function runCounter(el) {
    var target = parseFloat(el.dataset.count);
    if (isNaN(target)) return;
    var suffix = el.dataset.suffix || '';
    var decimals = (String(el.dataset.count).split('.')[1] || '').length;
    var duration = 1100;
    var startTime = 0;

    function tick(now) {
      if (!startTime) startTime = now;
      var progress = Math.min(1, (now - startTime) / duration);
      var eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatCount(target * eased, decimals) + suffix;
      if (progress < 1) window.requestAnimationFrame(tick);
    }

    if (reduced.matches) {
      el.textContent = formatCount(target, decimals) + suffix;
    } else {
      window.requestAnimationFrame(tick);
    }
  }

  if (hasIO) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.dataset.counted = '1';
        runCounter(entry.target);
        counterObserver.unobserve(entry.target);
      });
    }, { threshold: 0.5 });

    $$('.stat-card__number[data-count]').forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  doc.addEventListener('zxiee:about-updated', function () {
    $$('.stat-card__number[data-count]').forEach(function (el) {
      if (el.dataset.counted === '1') {
        var target = parseFloat(el.dataset.count);
        var suffix = el.dataset.suffix || '';
        var decimals = (String(el.dataset.count).split('.')[1] || '').length;
        if (!isNaN(target)) el.textContent = formatCount(target, decimals) + suffix;
      }
    });
  });

  /* ---------------------------------------------------------
     Card tilt (rAF throttled, fine pointers only)
     --------------------------------------------------------- */
  if (finePointer && !reduced.matches) {
    var tiltCard = null;
    var cardRaf = 0;
    var cardEvent = null;

    doc.addEventListener('pointermove', function (event) {
      cardEvent = event;
      if (cardRaf) return;
      cardRaf = window.requestAnimationFrame(function () {
        cardRaf = 0;
        if (!cardEvent) return;
        var card = cardEvent.target && cardEvent.target.closest ? cardEvent.target.closest('.project-card') : null;
        if (!card) {
          if (tiltCard) {
            resetCard(tiltCard);
            tiltCard = null;
          }
          return;
        }
        if (tiltCard && tiltCard !== card) resetCard(tiltCard);
        tiltCard = card;

        var rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        var px = (cardEvent.clientX - rect.left) / rect.width;
        var py = (cardEvent.clientY - rect.top) / rect.height;

        card.style.setProperty('--rx', ((py - 0.5) * -6).toFixed(2) + 'deg');
        card.style.setProperty('--ry', ((px - 0.5) * 7).toFixed(2) + 'deg');
      });
    }, { passive: true });

    doc.addEventListener('pointerleave', function () {
      if (cardRaf) {
        window.cancelAnimationFrame(cardRaf);
        cardRaf = 0;
      }
      cardEvent = null;
      if (tiltCard) {
        resetCard(tiltCard);
        tiltCard = null;
      }
    });

    function resetCard(card) {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
    }
  }

  /* ---------------------------------------------------------
     Copy email
     --------------------------------------------------------- */
  var copyBtn = $('#copyEmail');

  function fallbackCopy(text) {
    var area = doc.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    doc.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = doc.execCommand('copy'); } catch (err) { ok = false; }
    doc.body.removeChild(area);
    return ok;
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.dataset.email || '';
      if (!email) return;

      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(function () {
          toast('Email disalin: ' + email);
        }, function () {
          toast(fallbackCopy(email) ? 'Email disalin: ' + email : 'Salin manual: ' + email);
        });
      } else {
        toast(fallbackCopy(email) ? 'Email disalin: ' + email : 'Salin manual: ' + email);
      }
    });
  }

  /* ---------------------------------------------------------
     Command palette
     --------------------------------------------------------- */
  var palette = $('#commandPalette');
  var paletteInput = $('#paletteInput');
  var paletteList = $('#paletteList');
  var paletteEmpty = $('#paletteEmpty');
  var paletteOpen = $('#paletteOpen');
  var paletteBackdrop = $('[data-palette-close]');

  var paletteItems = [];
  var filtered = [];
  var activeIndex = 0;
  var lastFocus = null;

  function buildPaletteItems() {
    var items = [
      { label: 'Beranda', hint: 'Bagian', run: function () { goTo('#home'); } },
      { label: 'Tentang', hint: 'Bagian', run: function () { goTo('#about'); } },
      { label: 'Skill', hint: 'Bagian', run: function () { goTo('#skills'); } },
      { label: 'Karya', hint: 'Bagian', run: function () { goTo('#projects'); } },
      { label: 'Kontak', hint: 'Bagian', run: function () { goTo('#contact'); } },
      { label: 'Ganti tema (Terang / Gelap)', hint: 'Aksi', run: function () { if (themeToggle) themeToggle.click(); } },
      { label: 'Jeda / Putar animasi avatar', hint: 'Aksi', run: function () { if (motionToggle) motionToggle.click(); } },
      { label: 'Kembali ke atas', hint: 'Aksi', run: function () { window.scrollTo({ top: 0, behavior: reduced.matches ? 'auto' : 'smooth' }); } },
      { label: 'Salin email', hint: 'Aksi', run: function () { if (copyBtn) copyBtn.click(); } },
      { label: 'Buka GitHub', hint: 'Tautan', run: function () { window.open('https://github.com/01Z43X', '_blank', 'noopener'); } },
      { label: 'Buka Discord', hint: 'Tautan', run: function () { window.open('https://discord.gg/k5sW2RhJUQ', '_blank', 'noopener'); } },
      { label: 'Buka profil Roblox', hint: 'Tautan', run: function () { window.open('https://www.roblox.com/id/users/2249908330/profile', '_blank', 'noopener'); } }
    ];

    snapshotProjectsCatalog(doc);
    var sourceList = allProjectsMeta.length ? allProjectsMeta : $$('.project-card').map(function (card) {
      var title = $('.project-card__title', card);
      var tag = $('.project-card__tag', card);
      var status = $('.project-card__status', card);
      return {
        id: card.dataset.id,
        title: title ? title.textContent.trim() : '',
        tag: tag ? tag.textContent.trim() : '',
        status: status ? status.textContent.trim() : '',
        category: card.dataset.category || ''
      };
    });

    sourceList.forEach(function (proj) {
      if (!proj.title) return;
      items.push({
        label: proj.title,
        hint: 'Proyek' + (proj.tag ? ' · ' + proj.tag : ''),
        keywords: [proj.tag, proj.status, proj.category].join(' '),
        run: function () {
          var fresh = proj.id ? doc.querySelector('.project-card[data-id="' + proj.id + '"]') : null;
          if (!fresh) {
            var allBtn = $('#filterBar [data-filter="all"]');
            if (allBtn) allBtn.click();
            fresh = proj.id ? doc.querySelector('.project-card[data-id="' + proj.id + '"]') : null;
          }
          if (fresh) fresh.click();
        }
      });
    });

    return items;
  }

  function goTo(hash) {
    var target = doc.querySelector(hash);
    if (!target) return;
    closePalette(false);
    target.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
    window.setTimeout(revealPassed, 120);
  }

  function renderPalette(query) {
    if (!paletteList) return;
    var q = (query || '').trim().toLowerCase();
    filtered = paletteItems.filter(function (item) {
      var haystack = (item.label + ' ' + item.hint + ' ' + (item.keywords || '')).toLowerCase();
      return !q || haystack.indexOf(q) !== -1;
    });

    if (activeIndex >= filtered.length) activeIndex = Math.max(0, filtered.length - 1);

    paletteList.innerHTML = '';
    filtered.forEach(function (item, index) {
      var li = doc.createElement('li');
      li.setAttribute('role', 'presentation');
      var btn = doc.createElement('button');
      btn.type = 'button';
      btn.className = 'palette__item' + (index === activeIndex ? ' is-active' : '');
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', index === activeIndex ? 'true' : 'false');
      btn.innerHTML = '<span class="palette__item-label"></span><span class="palette__item-hint"></span>';
      btn.children[0].textContent = item.label;
      btn.children[1].textContent = item.hint;
      btn.addEventListener('click', function () {
        closePalette(false);
        item.run();
      });
      li.appendChild(btn);
      paletteList.appendChild(li);
    });

    if (paletteEmpty) paletteEmpty.hidden = filtered.length !== 0;
  }

  function moveActive(delta) {
    if (!filtered.length) return;
    activeIndex = (activeIndex + delta + filtered.length) % filtered.length;
    $$('.palette__item', paletteList).forEach(function (btn, index) {
      var on = index === activeIndex;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var active = $('.palette__item.is-active', paletteList);
    if (active) active.scrollIntoView({ block: 'nearest' });
  }

  var prevOverflow = '';

  function openPalette() {
    if (!palette) return;
    lastFocus = doc.activeElement;
    prevOverflow = doc.body.style.overflow;
    doc.body.style.overflow = 'hidden';
    paletteItems = buildPaletteItems();
    activeIndex = 0;
    if (paletteInput) paletteInput.value = '';
    renderPalette('');
    palette.classList.add('is-open');
    palette.setAttribute('aria-hidden', 'false');
    window.setTimeout(function () {
      if (palette.classList.contains('is-open') && paletteInput) paletteInput.focus();
    }, 60);
  }

  function closePalette(restoreFocus) {
    if (!palette) return;
    palette.classList.remove('is-open');
    palette.setAttribute('aria-hidden', 'true');
    doc.body.style.overflow = prevOverflow || '';
    if (restoreFocus !== false && lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  }

  if (palette && paletteInput) {
    if (paletteOpen) {
      paletteOpen.addEventListener('click', function (event) {
        event.preventDefault();
        openPalette();
      });
    }
    if (paletteBackdrop) paletteBackdrop.addEventListener('click', closePalette);

    paletteInput.addEventListener('input', function () {
      activeIndex = 0;
      renderPalette(paletteInput.value);
    });

    paletteInput.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        moveActive(1);
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        moveActive(-1);
      } else if (event.key === 'Enter') {
        event.preventDefault();
        var item = filtered[activeIndex];
        if (item) { closePalette(false); item.run(); }
      } else if (event.key === 'Escape') {
        event.preventDefault();
        closePalette();
      }
    });

    doc.addEventListener('keydown', function (event) {
      var key = event.key.toLowerCase();
      if ((event.metaKey || event.ctrlKey) && key === 'k') {
        event.preventDefault();
        if (palette.classList.contains('is-open')) closePalette();
        else openPalette();
      } else if (event.key === 'Escape' && palette.classList.contains('is-open')) {
        closePalette();
      }
    });
  }

})();
