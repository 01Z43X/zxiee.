/* zxiee. — page enhancements
   Navigation state, scroll progress, reveals, counters, card tilt,
   command palette, copy-to-clipboard, back to top.
   Everything degrades to static content without this file. */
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
     Mobile menu: owned by the existing site script (main.js).
     This file only re-applies the icon state after it runs.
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

  if (hasIO && window.MutationObserver) {
    var grid = $('#projectsGrid');
    if (grid) {
      new MutationObserver(function () { observeReveals(grid); })
        .observe(grid, { childList: true, subtree: true });
    }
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
      { label: 'Kembali ke atas', hint: 'Aksi', run: function () { window.scrollTo({ top: 0, behavior: 'smooth' }); } },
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
