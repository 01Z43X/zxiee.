/* zxiee. — clean portfolio controller synced with Pages CMS JSON files */
(function () {
  'use strict';

  var doc = document;
  function $(sel, root) { return (root || doc).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }

  var FALLBACK_ABOUT = {
    completedProjects: '12+',
    yearsExperience: '2',
    totalVisits: '15.4K+'
  };

  var FALLBACK_PROJECTS = [
    {
      title: 'Relapse Danau Fantasy',
      status: 'Rilis',
      category: 'Map Rilis',
      image: 'images/projects/project-1.jpg',
      shortDesc: 'Relapse Danau Fantasy adalah map hangout bertema fantasy.',
      desc: 'Relapse Danau Fantasy adalah proyek map hangout dengan tema danau fantasy yang sedang dalam tahap BETA. Fokus utama saya adalah menciptakan atmosfer magis lewat desain lingkungan, lighting dinamis, dan interaksi sederhana seperti day-night cycle.',
      role: 'MAP',
      genre: 'Sosial, Fantasy, Hangout',
      year: '2026',
      stack: ['Sosial', 'Fantasy'],
      highlights: [
        'Mancing interaktif dengan animasi kail & ikan',
        'Mulung sampah di sekitar danau untuk hadiah kecil',
        'Nambang batu di area pegunungan',
        'Suasana romantis dan santai dengan musik ambient dan lighting dinamis'
      ],
      link: 'https://www.roblox.com/id/games/99238671961622/Relapse-Danau-Fantasy'
    },
    {
      title: 'Ngaji Santri',
      status: 'Rilis',
      category: 'Map Rilis',
      image: 'images/projects/project-2.jpg',
      shortDesc: 'Map ngaji adalah map dakwah.',
      desc: 'Map Ngaji Santri adalah map dakwah yang berfokus pada pengalaman bermain dalam konteks pendidikan dan spiritual.',
      role: 'MAP Dakwah',
      genre: 'dakwah, pendidikan, spiritual',
      year: '2025',
      stack: ['dakwah', 'pendidikan'],
      highlights: [
        'Area belajar interaktif dengan papan tulis dan buku digital',
        'player bisa duduk di karpet dan mendengarkan ceramah singkat',
        'Tersedia quiz singkat untuk menguji pengetahuan setelah ceramah',
        'Desain lingkungan yang menenangkan dengan elemen alam dan arsitektur tradisional'
      ],
      link: 'https://www.roblox.com/id/games/108492504425083/NGAJI-SANTRI'
    },
    {
      title: 'Kampung passobis',
      status: 'Rilis',
      category: 'Map Rilis',
      image: 'images/projects/project-3.jpg',
      shortDesc: 'Kampung Passobis adalah map hangout nuansa kampung indonesia',
      desc: 'Kampung passobis adalah map hangout dengan tema kampung indonesia yang memiliki fitur cocok untuk bersosialisasi dan bermain santai. Saya bertanggung jawab untuk merancang dan membangun lingkungan kampung yang kaya akan detail, termasuk rumah tradisional, jalan setapak, dan area interaktif seperti warung kopi dan lapangan bermain.',
      role: 'MAP DIJUAL',
      genre: 'Sosial, Hangout',
      year: '2026',
      stack: ['Sosial', 'Hangout'],
      highlights: [
        'Sistem Sawah| Tanam, rawat, dan panen hasil pertanian',
        'Sistem Mancing|  Tangkap berbagai jenis ikan di kolam & sungai',
        'Sistem Mulung|  Cari barang bekas untuk dijual & menghasilkan uang',
        'Sistem Rongsok / Rayap'
      ],
      link: 'https://www.roblox.com/id/games/83463748383799/KAMPUNG-PASOBIS'
    },
    {
      title: 'Building Forum kajian',
      status: 'Joki',
      category: 'Building',
      image: 'images/projects/project-4.jpg',
      shortDesc: 'Jasa joki building untuk klien: bagunan forum kajian.',
      desc: 'Jasa joki building untuk klien: bagunan forum kajian.',
      role: 'Building (Joki)',
      genre: 'joki, building, Roblox Studio',
      year: '2024',
      stack: ['joki', 'building'],
      highlights: [
        'Bangunan forum kajian dengan desain interior dan eksterior yang sesuai permintaan klien',
        'Menggunakan modular building untuk efisiensi pembangunan',
        'Detail interior seperti kursi, podium, dan dekorasi sesuai tema',
        'Optimasi bangunan agar ringan dan lancar di Roblox Studio'
      ],
      link: ''
    },
    {
      title: 'TANAH HITAM',
      status: 'Rilis',
      category: 'Map Rilis',
      image: 'images/projects/project-5.jpg',
      shortDesc: 'Tanah Hitam adalah map dugem dengan outdoor club, bar.',
      desc: 'Tanah Hitam adalah map dugem dengan outdoor club, bar, dan area lounge. Saya bertanggung jawab untuk membangun lingkungan yang realistis dan menarik, termasuk pencahayaan dinamis, tekstur PBR, dan detail interior yang mendukung suasana malam hari.',
      role: 'World Builder',
      genre: 'Sosial, Dugem',
      year: '2026',
      stack: ['Sosial', 'Dugem'],
      highlights: [
        'Outdoor club dengan panggung DJ dan area dansa',
        'Bar dengan berbagai minuman dan interaksi sederhana',
        'Area lounge dengan sofa dan pencahayaan ambient',
        'Efek pencahayaan dinamis untuk menciptakan suasana malam yang hidup'
      ],
      link: 'https://www.roblox.com/id/games/119268125428995/TANAH-HITAM'
    },
    {
      title: 'Bukit HTS',
      status: 'Rilis',
      category: 'Map Rilis',
      image: 'images/projects/project-6.jpg',
      shortDesc: 'Bukit HTS adalah map gunung dengan pemandangan indah.',
      desc: 'Bukit HTS adalah map gunung yang menawarkan pemandangan indah dan area hiking yang menarik. Saya bertanggung jawab untuk merancang lingkungan yang realistis dan menarik, termasuk detail topografi, vegetasi, dan pencahayaan yang mendukung suasana alami.',
      role: 'World Builder',
      genre: 'Adventure, Nature, Exploration',
      year: '2025',
      stack: ['Adventure', 'Nature'],
      highlights: [
        'Jalur hiking dengan pemandangan alam yang menakjubkan',
        'Area perkemahan dengan tenda dan api unggun',
        'Vegetasi yang beragam dan realistis',
        'Efek cuaca dinamis untuk pengalaman yang lebih imersif'
      ],
      link: 'https://www.roblox.com/id/games/6152705342/Bukit-HTS'
    }
  ];

  /* ---------------------------------------------------------
     Footer year
     --------------------------------------------------------- */
  var yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------------------------------------------------------
     Mobile menu toggle
     --------------------------------------------------------- */
  var burgerBtn = $('#burgerBtn');
  var mobileMenu = $('#mobileMenu');

  function setMenuOpen(open) {
    if (!burgerBtn || !mobileMenu) return;
    burgerBtn.classList.toggle('is-open', open);
    mobileMenu.classList.toggle('is-open', open);
    burgerBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  if (burgerBtn && mobileMenu) {
    burgerBtn.addEventListener('click', function () {
      setMenuOpen(!mobileMenu.classList.contains('is-open'));
    });

    $$('.mobile-menu__link', mobileMenu).forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });
  }

  /* ---------------------------------------------------------
     About stats sync (from data/about.json)
     --------------------------------------------------------- */
  function applyStatValue(el, rawValue) {
    if (!el || rawValue === undefined || rawValue === null) return;
    var text = String(rawValue).trim();
    if (!text) return;
    var match = text.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (match) {
      el.setAttribute('data-count', match[1]);
      if (match[2]) el.setAttribute('data-suffix', match[2]);
      else el.removeAttribute('data-suffix');
    } else {
      el.removeAttribute('data-count');
      el.removeAttribute('data-suffix');
    }
    el.textContent = text;
  }

  function applyAboutStats(data) {
    var src = data || FALLBACK_ABOUT;
    var numbers = $$('.about-stats .stat-card__number');
    if (numbers[0]) applyStatValue(numbers[0], src.completedProjects);
    if (numbers[1]) applyStatValue(numbers[1], src.yearsExperience);
    if (numbers[2]) applyStatValue(numbers[2], src.totalVisits);
    doc.dispatchEvent(new CustomEvent('zxiee:about-updated'));
  }

  /* ---------------------------------------------------------
     Projects grid, filter, and modal (from data/projects.json)
     --------------------------------------------------------- */
  var projectsGrid = $('#projectsGrid');
  var filterButtons = $$('#filterBar .filter-chip');
  var modal = $('#projectModal');
  var modalBackdrop = $('#modalBackdrop');
  var modalClose = $('#modalClose');
  var modalImage = $('#modalImage');
  var modalCategory = $('#modalCategory');
  var modalIndex = $('#modalIndex');
  var modalTitle = $('#modalTitle');
  var modalDesc = $('#modalDesc');
  var modalRole = $('#modalRole');
  var modalGenre = $('#modalgenre');
  var modalYear = $('#modalYear');
  var modalHighlights = $('#modalHighlights');
  var modalLink = $('#modalLink');
  var modalPrev = $('#modalPrev');
  var modalNext = $('#modalNext');

  var allProjects = FALLBACK_PROJECTS.slice();
  var visibleProjects = allProjects.slice();
  var currentFilter = 'all';
  var activeModalIdx = 0;
  var prevModalOverflow = '';
  var lastModalFocus = null;

  function normalizeImagePath(src) {
    if (!src) return 'images/projects/project-1.jpg';
    var clean = String(src).trim();
    if (/^(https?:|data:)/i.test(clean)) return clean;
    return clean.replace(/^\/+/, '');
  }

  function matchesFilter(project, filter) {
    if (!filter || filter === 'all') return true;
    var f = filter.toLowerCase();
    var cat = String(project.category || '').toLowerCase();
    var status = String(project.status || '').toLowerCase();
    if (f === 'rilis') return cat.indexOf('rilis') !== -1 || status.indexOf('rilis') !== -1;
    if (f === 'joki') return cat.indexOf('joki') !== -1 || status.indexOf('joki') !== -1;
    if (f === 'ui') return /\bui\b/i.test(cat) || cat.indexOf('ui/ux') !== -1;
    return cat.indexOf(f) !== -1;
  }

  function createEl(tag, className, text) {
    var el = doc.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }

  function renderProjects(filter) {
    if (!projectsGrid) return;
    currentFilter = filter || 'all';
    visibleProjects = allProjects.filter(function (p) { return matchesFilter(p, currentFilter); });
    projectsGrid.innerHTML = '';

    visibleProjects.forEach(function (project, idx) {
      var id = String(project._id || idx + 1);
      var card = createEl('article', 'project-card reveal');
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.dataset.id = id;
      card.dataset.category = String(project.category || '').toLowerCase();

      var media = createEl('div', 'project-card__media');
      var img = doc.createElement('img');
      img.src = normalizeImagePath(project.image);
      img.alt = 'Thumbnail proyek ' + (project.title || 'Karya');
      img.loading = 'lazy';
      img.decoding = 'async';
      media.appendChild(img);

      if (project.status) {
        media.appendChild(createEl('span', 'project-card__status', project.status));
      }
      if (project.category) {
        media.appendChild(createEl('span', 'project-card__tag', project.category));
      }

      var body = createEl('div', 'project-card__body');
      body.appendChild(createEl('h3', 'project-card__title', project.title || 'Proyek tanpa judul'));
      body.appendChild(createEl('p', 'project-card__desc', project.shortDesc || project.desc || ''));

      var footer = createEl('div', 'project-card__footer');
      var stackWrap = createEl('div', 'project-card__stack');
      (Array.isArray(project.stack) ? project.stack : []).forEach(function (tag) {
        if (tag) stackWrap.appendChild(createEl('span', 'stack-pill', tag));
      });
      footer.appendChild(stackWrap);

      var action = createEl('span', 'project-card__arrow', 'Detail');
      action.dataset.upgraded = '1';
      footer.appendChild(action);

      body.appendChild(footer);
      card.appendChild(media);
      card.appendChild(body);

      card.addEventListener('click', function () {
        openModal(idx);
      });
      card.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openModal(idx);
        }
      });

      projectsGrid.appendChild(card);
    });

    doc.dispatchEvent(new CustomEvent('zxiee:projects-updated', { detail: { filter: currentFilter } }));
  }

  function renderModalContent(idx) {
    if (!visibleProjects.length) return;
    activeModalIdx = ((idx % visibleProjects.length) + visibleProjects.length) % visibleProjects.length;
    var project = visibleProjects[activeModalIdx];
    var total = visibleProjects.length;
    var pad = function (n) { return (n < 10 ? '0' : '') + n; };

    if (modalImage) {
      modalImage.src = normalizeImagePath(project.image);
      modalImage.alt = 'Preview ' + (project.title || 'proyek');
    }
    if (modalCategory) {
      var parts = [project.status, project.category].filter(Boolean).map(function (s) {
        return String(s).toUpperCase();
      });
      modalCategory.textContent = parts.join(' · ') || 'PROYEK';
    }
    if (modalIndex) modalIndex.textContent = pad(activeModalIdx + 1) + ' / ' + pad(total);
    if (modalTitle) modalTitle.textContent = project.title || '';
    if (modalDesc) modalDesc.textContent = project.desc || project.shortDesc || '';
    if (modalRole) modalRole.textContent = project.role || '-';
    if (modalGenre) modalGenre.textContent = project.genre || '-';
    if (modalYear) modalYear.textContent = project.year || '-';

    if (modalHighlights) {
      modalHighlights.innerHTML = '';
      (Array.isArray(project.highlights) ? project.highlights : []).forEach(function (item) {
        if (item) modalHighlights.appendChild(createEl('li', '', item));
      });
    }

    if (modalLink) {
      var href = String(project.link || '').trim();
      if (href && /^https?:\/\//i.test(href)) {
        modalLink.setAttribute('href', href);
      } else {
        modalLink.setAttribute('href', '');
      }
    }
  }

  function openModal(idx) {
    if (!modal || !visibleProjects.length) return;
    lastModalFocus = doc.activeElement;
    prevModalOverflow = doc.body.style.overflow;
    renderModalContent(idx);
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    doc.body.style.overflow = 'hidden';
    window.setTimeout(function () {
      if (modal.classList.contains('is-open') && modalClose) modalClose.focus();
    }, 50);
  }

  function closeModal() {
    if (!modal || !modal.classList.contains('is-open')) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    doc.body.style.overflow = prevModalOverflow || '';
    if (lastModalFocus && typeof lastModalFocus.focus === 'function') lastModalFocus.focus();
  }

  if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalPrev) modalPrev.addEventListener('click', function () { renderModalContent(activeModalIdx - 1); });
  if (modalNext) modalNext.addEventListener('click', function () { renderModalContent(activeModalIdx + 1); });

  doc.addEventListener('keydown', function (event) {
    if (!modal || !modal.classList.contains('is-open')) return;
    if (event.key === 'Escape') closeModal();
    else if (event.key === 'ArrowLeft') renderModalContent(activeModalIdx - 1);
    else if (event.key === 'ArrowRight') renderModalContent(activeModalIdx + 1);
  });

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      renderProjects(btn.dataset.filter || 'all');
    });
  });

  /* ---------------------------------------------------------
     Contact form demo feedback
     --------------------------------------------------------- */
  var contactForm = $('#contactForm');
  var formNote = $('#formNote');
  if (contactForm && formNote) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      formNote.textContent = 'Pesan terkirim! Saya akan balas secepatnya. (Demo, belum terhubung ke server)';
      formNote.classList.remove('is-error');
      formNote.classList.add('is-success');
      contactForm.reset();
    });
  }

  /* ---------------------------------------------------------
     Initial render + live JSON sync (Pages CMS data files)
     --------------------------------------------------------- */
  allProjects = allProjects.map(function (item, idx) {
    item._id = String(idx + 1);
    return item;
  });
  renderProjects('all');

  if (typeof window.fetch === 'function') {
    window.fetch('data/about.json', { cache: 'no-cache' })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) { if (data && typeof data === 'object') applyAboutStats(data); })
      .catch(function () { /* keep fallback stats */ });

    window.fetch('data/projects.json', { cache: 'no-cache' })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) {
        var list = Array.isArray(data) ? data : (data && Array.isArray(data.projects) ? data.projects : null);
        if (!list) return;
        allProjects = list.map(function (item, idx) {
          var copy = Object.assign({}, item);
          copy._id = String(idx + 1);
          return copy;
        });
        renderProjects(currentFilter);
      })
      .catch(function () { /* keep fallback projects */ });
  }
})();
