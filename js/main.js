/* zxiee. portfolio controller synced with Pages CMS JSON files */
(function () {
  'use strict';

  var doc = document;
  function $(sel, root) { return (root || doc).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || doc).querySelectorAll(sel)); }

  var FALLBACK_ABOUT = {
    completedProjects: '50',
    yearsExperience: '3',
    totalVisits: '15.4K+'
  };

  var FALLBACK_PROJECTS = [
    {
      title: 'Relapse Danau Fantasy',
      status: 'Terjual',
      price: '',
      category: 'Map Rilis',
      image: 'images/projects/project-1.jpg',
      shortDesc: 'Map hangout bernuansa danau fantasy dengan pencahayaan malam.',
      desc: 'Map hangout bertema danau fantasy (tahap BETA) dengan penataan area danau, pegunungan, pencahayaan dinamis, serta siklus siang dan malam.',
      role: 'Map Builder',
      genre: 'Sosial, Fantasy, Hangout',
      year: '2026',
      stack: ['Sosial', 'Fantasy'],
      highlights: [
        'Mancing interaktif dengan animasi kail & ikan',
        'Mulung sampah di sekitar danau untuk hadiah kecil',
        'Nambang batu di area pegunungan',
        'Musik ambient dan pencahayaan malam di tepi danau'
      ],
      link: 'https://www.roblox.com/id/games/99238671961622/Relapse-Danau-Fantasy'
    },
    {
      title: 'Ngaji Santri',
      status: 'Rilis',
      price: '',
      category: 'Map Rilis',
      image: 'images/projects/project-2.jpg',
      shortDesc: 'Map dakwah dan edukasi bernuansa masjid tradisional.',
      desc: 'Map dakwah bertema masjid dan pesantren yang dibuat untuk aktivitas belajar bersama maupun mendengarkan kajian di dalam game.',
      role: 'Map Builder',
      genre: 'Dakwah, Pendidikan, Spiritual',
      year: '2025',
      stack: ['Dakwah', 'Pendidikan'],
      highlights: [
        'Area belajar interaktif dengan papan tulis dan buku digital',
        'Pemain bisa duduk di karpet untuk mendengarkan kajian singkat',
        'Quiz singkat untuk latihan setelah materi selesai',
        'Lingkungan alam dan bangunan masjid bergaya tradisional'
      ],
      link: 'https://www.roblox.com/id/games/108492504425083/NGAJI-SANTRI'
    },
    {
      title: 'Kampung passobis',
      status: 'Terjual',
      price: '',
      category: 'Map Rilis',
      image: 'images/projects/project-3.jpg',
      shortDesc: 'Map hangout bernuansa kampung Indonesia lengkap dengan warung dan sawah.',
      desc: 'Map hangout bertema kampung Indonesia dengan rumah tradisional, jalan setapak, warung kopi, area bermain, dan aktivitas santai untuk komunitas.',
      role: 'Map Builder',
      genre: 'Sosial, Hangout',
      year: '2026',
      stack: ['Sosial', 'Hangout'],
      highlights: [
        'Sistem sawah: tanam, rawat, dan panen hasil pertanian',
        'Sistem mancing di area kolam dan sungai',
        'Sistem mulung barang bekas untuk dijual dalam game',
        'Sistem rongsok / rayap'
      ],
      link: 'https://www.roblox.com/id/games/83463748383799/KAMPUNG-PASOBIS'
    },
    {
      title: 'Building Forum kajian',
      status: 'Joki',
      price: '',
      category: 'Building',
      image: 'images/projects/project-4.jpg',
      shortDesc: 'Jasa joki building bangunan forum kajian sesuai permintaan klien.',
      desc: 'Pesanan joki building berupa gedung forum kajian lengkap dengan penataan interior dan eksterior sesuai kebutuhan acara klien.',
      role: 'Building (Joki)',
      genre: 'Joki, Building, Roblox Studio',
      year: '2024',
      stack: ['Joki', 'Building'],
      highlights: [
        'Desain interior dan eksterior gedung forum sesuai request klien',
        'Susunan part modular agar pengerjaan rapi dan mudah diedit ulang',
        'Detail kursi, podium, dan dekorasi ruang kajian',
        'Optimasi jumlah part supaya tetap ringan di Roblox Studio'
      ],
      link: ''
    },
    {
      title: 'TANAH HITAM',
      status: 'Terjual',
      price: '',
      category: 'Jasa Joki',
      image: 'images/projects/project-5.jpg',
      shortDesc: 'Map outdoor club dengan area bar, lounge, dan panggung DJ.',
      desc: 'Map hangout malam dengan konsep outdoor club, bar, dan area lounge yang menonjolkan pencahayaan panggung serta tekstur PBR.',
      role: 'Map Builder',
      genre: 'Sosial, Dugem',
      year: '2026',
      stack: ['Sosial', 'Dugem'],
      highlights: [
        'Outdoor club dengan panggung DJ dan lantai dansa',
        'Area bar dengan beragam minuman dan interaksi ringan',
        'Ruang lounge dengan sofa dan lampu ambient malam',
        'Tata cahaya dinamis di seluruh area panggung'
      ],
      link: 'https://www.roblox.com/id/games/119268125428995/TANAH-HITAM'
    },
    {
      title: 'Bukit HTS',
      status: 'Rilis',
      price: '',
      category: 'Map Rilis',
      image: 'images/projects/project-6.jpg',
      shortDesc: 'Map gunung dengan jalur mendaki dan area perkemahan.',
      desc: 'Map petualangan gunung yang berisi jalur hiking, area perkemahan, pepohonan, serta variasi cuaca untuk aktivitas santai bersama teman.',
      role: 'Map Builder',
      genre: 'Adventure, Nature',
      year: '2025',
      stack: ['Adventure', 'Nature'],
      highlights: [
        'Jalur pendakian dengan titik pandang ke area lembah',
        'Area kemah dengan tenda dan api unggun',
        'Penataan vegetasi gunung dan topografi bertingkat',
        'Variasi cuaca siang, senja, dan malam'
      ],
      link: 'https://www.roblox.com/id/games/6152705342/Bukit-HTS'
    },
    {
      title: 'SISI LAIN',
      status: 'Terjual',
      price: '',
      category: 'Map Rilis',
      image: 'images/projects/RobloxScreenShot20261210_001555176.png',
      shortDesc: 'Map club modern dengan banyak spot foto dan 500 playlist lagu.',
      desc: 'Map club bertema modern dengan penataan interior, pencahayaan panggung, spot foto khusus, serta pilihan playlist lagu yang lengkap.',
      role: 'Map Builder',
      genre: 'Sosial, Club, Hiburan',
      year: '2026',
      stack: ['Sosial', 'Club', 'Hiburan'],
      highlights: [
        'Interior club modern dengan tata lampu rapi',
        'Spot foto khusus untuk pemain dan komunitas',
        'Tersedia 500 playlist lagu di dalam map'
      ],
      link: 'https://www.roblox.com/share?code=ecfac90cf47d03438517586a5119602c&type=ExperienceDetails&stamp=1797568639578'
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
     Projects grid, filter, price/sold metadata, and modal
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
  var modalPriceWrap = $('#modalPriceWrap');
  var modalPriceLabel = $('#modalPriceLabel');
  var modalPrice = $('#modalPrice');
  var modalMediaSwitch = $('#modalMediaSwitch');
  var mediaTabPhoto = $('#mediaTabPhoto');
  var mediaTabVideo = $('#mediaTabVideo');
  var modalVideoSlot = $('#modalVideoSlot');
  var modalHighlights = $('#modalHighlights');
  var modalLink = $('#modalLink');
  var modalPrev = $('#modalPrev');
  var modalNext = $('#modalNext');

  var allProjects = FALLBACK_PROJECTS.slice();
  var visibleProjects = allProjects.slice();
  var currentFilter = 'all';
  var activeModalIdx = 0;
  var activeVideoSpec = null;
  var activePosterSrc = '';
  var activeProjectTitle = '';
  var prevModalOverflow = '';
  var lastModalFocus = null;

  function normalizeImagePath(src) {
    if (!src) return 'images/projects/project-1.jpg';
    var clean = String(src).trim();
    if (/^(https?:|data:)/i.test(clean)) return clean;
    return clean.replace(/^\/+/, '');
  }

  function parseVideoSource(project) {
    var raw = String((project && (project.videoUrl || project.videoFile || project.video)) || '').trim();
    if (!raw) return null;

    var ytMatch = raw.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([A-Za-z0-9_-]{6,15})/i);
    if (ytMatch && ytMatch[1]) {
      return {
        kind: 'youtube',
        src: 'https://www.youtube-nocookie.com/embed/' + ytMatch[1] + '?rel=0'
      };
    }
    return {
      kind: 'file',
      src: /^(https?:|data:)/i.test(raw) ? raw : raw.replace(/^\/+/, '')
    };
  }

  function clearModalVideo() {
    if (modalVideoSlot) {
      var vid = $('video', modalVideoSlot);
      if (vid && typeof vid.pause === 'function') {
        try { vid.pause(); } catch (err) { /* ignore */ }
      }
      modalVideoSlot.innerHTML = '';
      modalVideoSlot.hidden = true;
    }
    if (modalImage) modalImage.hidden = false;
    if (modalCategory) modalCategory.hidden = false;
    if (mediaTabPhoto) {
      mediaTabPhoto.classList.add('active');
      mediaTabPhoto.setAttribute('aria-selected', 'true');
    }
    if (mediaTabVideo) {
      mediaTabVideo.classList.remove('active');
      mediaTabVideo.setAttribute('aria-selected', 'false');
    }
  }

  function setModalMediaMode(mode) {
    if (mode !== 'video' || !activeVideoSpec || !modalVideoSlot) {
      clearModalVideo();
      return;
    }
    if (modalImage) modalImage.hidden = true;
    if (modalCategory) modalCategory.hidden = true;
    modalVideoSlot.hidden = false;
    modalVideoSlot.innerHTML = '';

    if (activeVideoSpec.kind === 'youtube') {
      var iframe = doc.createElement('iframe');
      iframe.src = activeVideoSpec.src;
      iframe.title = 'Video review ' + (activeProjectTitle || 'map');
      iframe.loading = 'lazy';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.setAttribute('allowfullscreen', '');
      modalVideoSlot.appendChild(iframe);
    } else {
      var video = doc.createElement('video');
      video.src = activeVideoSpec.src;
      if (activePosterSrc) video.poster = activePosterSrc;
      video.controls = true;
      video.playsInline = true;
      video.preload = 'metadata';
      video.setAttribute('controlsList', 'nodownload');
      modalVideoSlot.appendChild(video);
    }

    if (mediaTabPhoto) {
      mediaTabPhoto.classList.remove('active');
      mediaTabPhoto.setAttribute('aria-selected', 'false');
    }
    if (mediaTabVideo) {
      mediaTabVideo.classList.add('active');
      mediaTabVideo.setAttribute('aria-selected', 'true');
    }
  }

  function getPriceMeta(project) {
    var rawPrice = String(project.soldPrice || project.price || '').trim();
    var status = String(project.status || '').trim();
    var role = String(project.role || '').trim();
    var cat = String(project.category || '').trim();
    var isSold = /terjual|sold/i.test(status) || /^sold$/i.test(role);
    var isForSale = !isSold && (/dijual|jual/i.test(status) || /jual\s*map/i.test(cat));

    if (isSold) {
      return {
        kind: 'sold',
        label: 'Harga terjual',
        value: rawPrice || 'Terjual (harga privat)',
        hasNumericPrice: Boolean(rawPrice),
        cardText: rawPrice ? 'Terjual · ' + rawPrice : ''
      };
    }
    if (isForSale) {
      return {
        kind: 'sale',
        label: 'Harga map',
        value: rawPrice || 'Tanya harga via kontak',
        hasNumericPrice: Boolean(rawPrice),
        cardText: rawPrice ? 'Harga · ' + rawPrice : 'Siap dibeli'
      };
    }
    if (rawPrice) {
      return {
        kind: 'price',
        label: 'Harga',
        value: rawPrice,
        hasNumericPrice: true,
        cardText: 'Harga · ' + rawPrice
      };
    }
    return null;
  }

  function matchesFilter(project, filter) {
    if (!filter || filter === 'all') return true;
    var f = filter.toLowerCase();
    var cat = String(project.category || '').toLowerCase();
    var status = String(project.status || '').toLowerCase();
    var role = String(project.role || '').toLowerCase();
    var isSold = /terjual|sold/.test(status) || role === 'sold';

    if (f === 'jual') {
      return !isSold && (/dijual|jual/.test(status) || /jual\s*map/.test(cat));
    }
    if (f === 'terjual') return isSold;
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
      var priceMeta = getPriceMeta(project);
      var card = createEl('article', 'project-card reveal');
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.dataset.id = id;
      card.dataset.category = String(project.category || '').toLowerCase();
      card.dataset.status = String(project.status || '').toLowerCase();

      var media = createEl('div', 'project-card__media');
      var img = doc.createElement('img');
      img.src = normalizeImagePath(project.image);
      img.alt = 'Thumbnail map ' + (project.title || 'Zxiee');
      img.loading = 'lazy';
      img.decoding = 'async';
      media.appendChild(img);

      if (project.status) {
        var statusChip = createEl('span', 'project-card__status', project.status);
        if (priceMeta && priceMeta.kind === 'sold') statusChip.classList.add('is-sold');
        else if (priceMeta && priceMeta.kind === 'sale') statusChip.classList.add('is-sale');
        media.appendChild(statusChip);
      }
      if (project.category) {
        media.appendChild(createEl('span', 'project-card__tag', project.category));
      }

      var body = createEl('div', 'project-card__body');
      body.appendChild(createEl('h3', 'project-card__title', project.title || 'Map tanpa judul'));
      body.appendChild(createEl('p', 'project-card__desc', project.shortDesc || project.desc || ''));

      if (priceMeta && priceMeta.cardText) {
        var priceEl = createEl('div', 'project-card__price', priceMeta.cardText);
        if (priceMeta.kind === 'sold') priceEl.classList.add('is-sold');
        else if (priceMeta.kind === 'sale') priceEl.classList.add('is-sale');
        body.appendChild(priceEl);
      }

      var footer = createEl('div', 'project-card__footer');
      var stackWrap = createEl('div', 'project-card__stack');
      (Array.isArray(project.stack) ? project.stack : []).forEach(function (tag) {
        if (tag) stackWrap.appendChild(createEl('span', 'stack-pill', tag));
      });
      if (parseVideoSource(project)) {
        stackWrap.appendChild(createEl('span', 'stack-pill stack-pill--video', 'Video'));
      }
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
    var priceMeta = getPriceMeta(project);

    activePosterSrc = normalizeImagePath(project.image);
    activeProjectTitle = project.title || '';
    activeVideoSpec = parseVideoSource(project);
    clearModalVideo();
    if (modalMediaSwitch) modalMediaSwitch.hidden = !activeVideoSpec;

    if (modalImage) {
      modalImage.src = activePosterSrc;
      modalImage.alt = 'Preview ' + (project.title || 'map');
    }
    if (modalCategory) {
      var parts = [project.status, project.category].filter(Boolean).map(function (s) {
        return String(s).toUpperCase();
      });
      modalCategory.textContent = parts.join(' · ') || 'MAP';
    }
    if (modalIndex) modalIndex.textContent = pad(activeModalIdx + 1) + ' / ' + pad(total);
    if (modalTitle) modalTitle.textContent = project.title || '';
    if (modalDesc) modalDesc.textContent = project.desc || project.shortDesc || '';
    if (modalRole) modalRole.textContent = project.role || '-';
    if (modalGenre) modalGenre.textContent = project.genre || '-';
    if (modalYear) modalYear.textContent = project.year || '-';

    if (modalPriceWrap && modalPriceLabel && modalPrice) {
      if (priceMeta) {
        modalPriceLabel.textContent = priceMeta.label;
        modalPrice.textContent = priceMeta.value;
        modalPriceWrap.hidden = false;
      } else {
        modalPriceWrap.hidden = true;
      }
    }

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
    clearModalVideo();
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    doc.body.style.overflow = prevModalOverflow || '';
    if (lastModalFocus && typeof lastModalFocus.focus === 'function') lastModalFocus.focus();
  }

  if (mediaTabPhoto) mediaTabPhoto.addEventListener('click', function () { setModalMediaMode('photo'); });
  if (mediaTabVideo) mediaTabVideo.addEventListener('click', function () { setModalMediaMode('video'); });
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
     Direct Email Contact Form (FormSubmit AJAX -> ozkae004@gmail.com)
     --------------------------------------------------------- */
  var contactForm = $('#contactForm');
  var contactSubmit = $('#contactSubmit');
  var formNote = $('#formNote');
  var OWNER_EMAIL = 'ozkae004@gmail.com';
  var EMAIL_ENDPOINT = 'https://formsubmit.co/ajax/' + OWNER_EMAIL;

  function setFormNote(text, isSuccess, mailtoHref) {
    if (!formNote) return;
    formNote.textContent = text;
    formNote.classList.toggle('is-success', Boolean(isSuccess));
    formNote.classList.toggle('is-error', !isSuccess);
    if (mailtoHref) {
      var fallback = doc.createElement('a');
      fallback.className = 'form-fallback';
      fallback.href = mailtoHref;
      fallback.textContent = 'Buka aplikasi email';
      formNote.appendChild(fallback);
    }
  }

  if (contactForm && formNote) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      var nameInput = $('#name', contactForm);
      var emailInput = $('#email', contactForm);
      var msgInput = $('#message', contactForm);
      var nameVal = nameInput ? nameInput.value.trim() : '';
      var emailVal = emailInput ? emailInput.value.trim() : '';
      var msgVal = msgInput ? msgInput.value.trim() : '';

      var submitSpan = contactSubmit ? ($('span', contactSubmit) || contactSubmit) : null;
      var origBtnText = submitSpan ? submitSpan.textContent : 'Kirim ke email';
      var mailtoHref = 'mailto:' + OWNER_EMAIL +
        '?subject=' + encodeURIComponent('Pesan Portofolio dari ' + nameVal) +
        '&body=' + encodeURIComponent('Nama: ' + nameVal + '\nEmail: ' + emailVal + '\n\n' + msgVal);

      if (contactSubmit) {
        contactSubmit.disabled = true;
        contactSubmit.setAttribute('aria-busy', 'true');
        if (submitSpan) submitSpan.textContent = 'Mengirim...';
      }
      formNote.classList.remove('is-error', 'is-success');
      formNote.textContent = 'Mengirim pesan ke ' + OWNER_EMAIL + '...';

      if (typeof window.fetch !== 'function') {
        window.location.href = mailtoHref;
        return;
      }

      window.fetch(EMAIL_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: nameVal,
          email: emailVal,
          message: msgVal,
          _subject: 'Pesan Baru dari Portofolio zxiee.',
          _replyto: emailVal,
          _template: 'table'
        })
      })
        .then(function (res) {
          return res.json().catch(function () { return {}; }).then(function (data) {
            return { ok: res.ok, data: data };
          });
        })
        .then(function (result) {
          var ok = result.ok && result.data && (result.data.success === true || result.data.success === 'true');
          var apiMsg = String((result.data && result.data.message) || '');
          if (ok) {
            setFormNote('Pesan berhasil dikirim ke ' + OWNER_EMAIL + '. Terima kasih!', true);
            contactForm.reset();
          } else if (/activate|confirm/i.test(apiMsg)) {
            setFormNote('Pesan menunggu aktivasi email pertama di inbox/spam ' + OWNER_EMAIL + '. ', false, mailtoHref);
          } else {
            setFormNote('Pengiriman otomatis gagal sementara. ', false, mailtoHref);
          }
        })
        .catch(function () {
          setFormNote('Koneksi pengiriman diblokir atau offline. ', false, mailtoHref);
        })
        .finally(function () {
          if (contactSubmit) {
            contactSubmit.disabled = false;
            contactSubmit.removeAttribute('aria-busy');
            if (submitSpan) submitSpan.textContent = origBtnText;
          }
        });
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
