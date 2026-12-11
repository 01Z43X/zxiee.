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
     3D Avatar Motion Pause Toggle + Interactive 3D Parallax (R-39)
     --------------------------------------------------------- */
  var heroStage = $('#heroStage');
  var avatarShowcase = $('#avatarShowcase');
  var motionToggle = $('#motionToggle');
  var motionLabel = $('.stage-motion-toggle__label', motionToggle);
  var motionPaused = false;

  function resetAvatarPose() {
    if (!avatarShowcase) return;
    avatarShowcase.style.setProperty('--avatar-rx', '0deg');
    avatarShowcase.style.setProperty('--avatar-ry', '0deg');
    avatarShowcase.style.setProperty('--avatar-scale', '1');
  }

  function setMotionPaused(paused) {
    motionPaused = Boolean(paused);
    if (heroStage) heroStage.classList.toggle('is-motion-paused', motionPaused);
    if (motionToggle) {
      motionToggle.setAttribute('aria-pressed', motionPaused ? 'true' : 'false');
      motionToggle.setAttribute('aria-label', motionPaused ? 'Putar animasi avatar' : 'Jeda animasi avatar');
    }
    if (motionLabel) motionLabel.textContent = motionPaused ? 'Putar gerak' : 'Jeda gerak';
    if (motionPaused) resetAvatarPose();
  }

  if (motionToggle) {
    motionToggle.addEventListener('click', function () {
      setMotionPaused(!motionPaused);
    });
  }

  if (heroStage && avatarShowcase && finePointer && !reduced.matches) {
    heroStage.addEventListener('pointermove', function (event) {
      if (motionPaused || reduced.matches) return;
      var rect = avatarShowcase.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var px = Math.max(-0.6, Math.min(1.6, (event.clientX - rect.left) / rect.width));
      var py = Math.max(-0.6, Math.min(1.6, (event.clientY - rect.top) / rect.height));
      avatarShowcase.style.setProperty('--avatar-rx', ((py - 0.5) * -10).toFixed(2) + 'deg');
      avatarShowcase.style.setProperty('--avatar-ry', ((px - 0.5) * 14).toFixed(2) + 'deg');
      avatarShowcase.style.setProperty('--avatar-scale', '1.03');
    }, { passive: true });

    heroStage.addEventListener('pointerleave', resetAvatarPose);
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
     --------------------------------------------------------- */
  var mobileMenu = $('#mobileMenu');
  var burger = $('#burgerBtn');
  if (mobileMenu && window.MutationObserver) {
    new MutationObserver(function () {
      var open = mobileMenu.classList.contains('is-open');
      if (burger) burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    }).observe(mobileMenu, { attributes: true, attributeFilter: ['class'] });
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
     Reveals
     --------------------------------------------------------- */
  var revealObserver = hasIO
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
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
  }

  observeReveals(doc);

  /* ---------------------------------------------------------
     Replace AI-style thin Lucide arrow circle on project cards
     with clean Liquid Glass "Detail" label pill
     --------------------------------------------------------- */
  function upgradeProjectCards(root) {
    $$('.project-card__arrow', root).forEach(function (el) {
      if (el.dataset.upgraded || el.tagName === 'SPAN') return;
      var pill = doc.createElement('span');
      pill.className = 'project-card__arrow';
      pill.dataset.upgraded = '1';
      pill.textContent = 'Detail';
      if (el.parentNode) el.parentNode.replaceChild(pill, el);
    });
  }

  upgradeProjectCards(doc);
  doc.addEventListener('DOMContentLoaded', function () { upgradeProjectCards(doc); });
  window.addEventListener('load', function () { upgradeProjectCards(doc); }, { once: true });

  if (hasIO && window.MutationObserver) {
    var grid = $('#projectsGrid');
    if (grid) {
      new MutationObserver(function () {
        observeReveals(grid);
        upgradeProjectCards(grid);
      }).observe(grid, { childList: true, subtree: true });
    }
  }

  /* ---------------------------------------------------------
     Projects empty/error state guard (R-27)
     --------------------------------------------------------- */
  window.addEventListener('load', function () {
    var gridEl = $('#projectsGrid');
    if (!gridEl) return;
    if (!gridEl.querySelector('.project-card') && !gridEl.querySelector('.projects-empty')) {
      var msg = doc.createElement('p');
      msg.className = 'projects-empty';
      msg.textContent = 'Belum ada proyek yang dapat ditampilkan saat ini. Coba muat ulang halaman atau hubungi lewat email.';
      gridEl.appendChild(msg);
    }
  }, { once: true });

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
        runCounter(entry.target);
        counterObserver.unobserve(entry.target);
      });
    }, { threshold: 0.5 });

    $$('.stat-card__number[data-count]').forEach(function (el) {
      counterObserver.observe(el);
    });
  }

  /* ---------------------------------------------------------
     Card tilt + spotlight (fine pointers only)
     --------------------------------------------------------- */
  if (finePointer && !reduced.matches) {
    var tiltCard = null;

    doc.addEventListener('pointermove', function (event) {
      var card = event.target.closest ? event.target.closest('.project-card') : null;
      if (!card) {
        if (tiltCard) resetCard(tiltCard);
        return;
      }
      if (tiltCard && tiltCard !== card) resetCard(tiltCard);
      tiltCard = card;

      var rect = card.getBoundingClientRect();
      var px = (event.clientX - rect.left) / rect.width;
      var py = (event.clientY - rect.top) / rect.height;

      card.style.setProperty('--rx', ((py - 0.5) * -6).toFixed(2) + 'deg');
      card.style.setProperty('--ry', ((px - 0.5) * 7).toFixed(2) + 'deg');
      card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
      card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    }, { passive: true });

    doc.addEventListener('pointerleave', function () {
      if (tiltCard) resetCard(tiltCard);
    });

    function resetCard(card) {
      card.style.setProperty('--rx', '0deg');
      card.style.setProperty('--ry', '0deg');
      card.style.setProperty('--mx', '50%');
      card.style.setProperty('--my', '50%');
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

    $$('.project-card').forEach(function (card) {
      var title = $('.project-card__title', card);
      if (!title) return;
      var id = card.dataset.id;
      var tag = $('.project-card__tag', card);
      var status = $('.project-card__status', card);
      items.push({
        label: title.textContent.trim(),
        hint: 'Proyek' + (tag ? ' · ' + tag.textContent.trim() : ''),
        keywords: [(tag && tag.textContent) || '', (status && status.textContent) || '', card.dataset.category || ''].join(' '),
        run: function () {
          var fresh = id ? doc.querySelector('.project-card[data-id="' + id + '"]') : card;
          if (fresh) fresh.click();
        }
      });
    });

    return items;
  }

  function goTo(hash) {
    var target = doc.querySelector(hash);
    if (!target) return;
    closePalette();
    target.scrollIntoView({ behavior: reduced.matches ? 'auto' : 'smooth', block: 'start' });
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
        closePalette();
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

  function openPalette() {
    if (!palette) return;
    lastFocus = doc.activeElement;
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

  function closePalette() {
    if (!palette) return;
    palette.classList.remove('is-open');
    palette.setAttribute('aria-hidden', 'true');
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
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
        if (item) { closePalette(); item.run(); }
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

  /* ---------------------------------------------------------
     Icons
     --------------------------------------------------------- */
  function renderIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      try { window.lucide.createIcons(); } catch (err) { /* icons are decorative */ }
    }
  }

  renderIcons();
  window.addEventListener('load', renderIcons, { once: true });
})();
