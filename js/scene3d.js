/* zxiee. — hero 3D viewport
   One ambient WebGL scene harmonized with the sakura & sage palette.
   Pauses off-screen or when paused by the visitor, and renders a single
   still frame when prefers-reduced-motion is set. */
import * as THREE from './vendor/three.module.min.js';

(function () {
  'use strict';

  var canvas = document.getElementById('scene3d');
  if (!canvas) return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(pointer: fine)').matches;

  var renderer, scene, camera, pivot, spin, particles;
  var bodyMat, wireMat, ringMat, ring2Mat, particleMat, ambientLight, keyLight, rimLight, fillLight;
  var clock = new THREE.Clock();
  var raf = 0;
  var inView = true;
  var userPaused = false;
  var started = false;

  var pointer = { x: 0, y: 0 };
  var eased = { x: 0, y: 0 };
  var height = 0;
  var baseY = 0;

  var THEME_COLORS = {
    dark: {
      body: 0x1d141a,
      wire: 0xf49ac1,
      wireOpacity: 0.24,
      ring: 0xf49ac1,
      ringOpacity: 0.20,
      ring2: 0x8ec59b,
      ring2Opacity: 0.14,
      particles: 0xc5b9c0,
      particleOpacity: 0.55,
      ambient: 0xb69faa,
      key: 0xf49ac1,
      rim: 0x8ec59b,
      fill: 0xf7f1ed
    },
    light: {
      body: 0xf6edf1,
      wire: 0xb8326a,
      wireOpacity: 0.22,
      ring: 0xb8326a,
      ringOpacity: 0.18,
      ring2: 0x2b6843,
      ring2Opacity: 0.15,
      particles: 0x8e7581,
      particleOpacity: 0.34,
      ambient: 0xffffff,
      key: 0xf49ac1,
      rim: 0x8ec59b,
      fill: 0xffffff
    }
  };

  function currentTheme() {
    return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function applyTheme(theme) {
    if (!bodyMat) return;
    var c = THEME_COLORS[theme] || THEME_COLORS.dark;
    bodyMat.color.setHex(c.body);
    wireMat.color.setHex(c.wire);
    wireMat.opacity = c.wireOpacity;
    ringMat.color.setHex(c.ring);
    ringMat.opacity = c.ringOpacity;
    ring2Mat.color.setHex(c.ring2);
    ring2Mat.opacity = c.ring2Opacity;
    particleMat.color.setHex(c.particles);
    particleMat.opacity = c.particleOpacity;
    ambientLight.color.setHex(c.ambient);
    ambientLight.intensity = theme === 'light' ? 1.15 : 0.62;
    keyLight.color.setHex(c.key);
    rimLight.color.setHex(c.rim);
    fillLight.color.setHex(c.fill);
    if (!started && renderer) renderer.render(scene, camera);
  }

  function buildScene() {
    var c = THEME_COLORS[currentTheme()];

    renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setClearColor(0x000000, 0);

    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(42, 1, 0.1, 80);
    camera.position.set(0, 0, 7.4);

    pivot = new THREE.Group();
    spin = new THREE.Group();
    pivot.add(spin);
    scene.add(pivot);

    var bodyGeo = new THREE.IcosahedronGeometry(1.92, 1);
    bodyMat = new THREE.MeshStandardMaterial({
      color: c.body,
      roughness: 0.5,
      metalness: 0.28,
      flatShading: true
    });
    spin.add(new THREE.Mesh(bodyGeo, bodyMat));

    wireMat = new THREE.LineBasicMaterial({ color: c.wire, transparent: true, opacity: c.wireOpacity });
    var wire = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.98, 1)),
      wireMat
    );
    spin.add(wire);

    ringMat = new THREE.MeshBasicMaterial({ color: c.ring, transparent: true, opacity: c.ringOpacity });
    var ring = new THREE.Mesh(new THREE.TorusGeometry(3.0, 0.007, 6, 180), ringMat);
    ring.rotation.x = Math.PI * 0.42;
    ring.rotation.y = Math.PI * 0.08;
    pivot.add(ring);

    ring2Mat = new THREE.MeshBasicMaterial({ color: c.ring2, transparent: true, opacity: c.ring2Opacity });
    var ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.45, 0.005, 6, 180), ring2Mat);
    ring2.rotation.x = Math.PI * 0.62;
    ring2.rotation.z = Math.PI * 0.24;
    pivot.add(ring2);

    var count = 780;
    var positions = new Float32Array(count * 3);
    for (var i = 0; i < count; i++) {
      var radius = 3.3 + Math.random() * 5.2;
      var theta = Math.random() * Math.PI * 2;
      var phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.72;
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
    }
    var particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleMat = new THREE.PointsMaterial({
      color: c.particles,
      size: 0.035,
      transparent: true,
      opacity: c.particleOpacity,
      sizeAttenuation: true,
      depthWrite: false
    });
    particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    ambientLight = new THREE.AmbientLight(c.ambient, currentTheme() === 'light' ? 1.15 : 0.62);
    scene.add(ambientLight);

    keyLight = new THREE.DirectionalLight(c.key, 1.3);
    keyLight.position.set(-3.4, 4.2, 5.6);
    scene.add(keyLight);

    rimLight = new THREE.PointLight(c.rim, 20, 16, 2);
    rimLight.position.set(4.4, -3.2, 2.2);
    scene.add(rimLight);

    fillLight = new THREE.DirectionalLight(c.fill, 0.25);
    fillLight.position.set(3, -1, -4);
    scene.add(fillLight);
  }

  function resize() {
    if (!renderer) return;
    var w = canvas.clientWidth || canvas.parentElement.clientWidth || 0;
    var h = canvas.clientHeight || canvas.parentElement.clientHeight || 0;
    if (!w || !h) return;

    height = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();

    if (camera.aspect < 1) {
      pivot.position.x = 0;
      pivot.scale.setScalar(0.72);
      baseY = -0.35;
    } else {
      pivot.position.x = Math.min(1.65, camera.aspect * 0.56);
      pivot.scale.setScalar(1);
      baseY = 0;
    }
    pivot.position.y = baseY;

    if (reduced.matches || userPaused) drawStill();
  }

  function scrollFactor() {
    return Math.min(1, Math.max(0, window.scrollY / (height || 1)));
  }

  function frame() {
    raf = requestAnimationFrame(frame);
    if (!inView || document.hidden || userPaused || reduced.matches) return;

    eased.x += (pointer.x - eased.x) * 0.045;
    eased.y += (pointer.y - eased.y) * 0.045;

    var t = clock.getElapsedTime();
    var scroll = scrollFactor();

    spin.rotation.y = t * 0.14;
    spin.rotation.x = Math.sin(t * 0.22) * 0.07;
    spin.rotation.z = t * 0.03;

    pivot.rotation.x = eased.y * 0.24;
    pivot.rotation.y = eased.x * 0.38;
    pivot.position.y = baseY - scroll * 0.6;

    particles.rotation.y = -t * 0.018;
    particles.rotation.x = eased.y * 0.05;

    renderer.render(scene, camera);
  }

  function drawStill() {
    if (!renderer) return;
    spin.rotation.set(0.18, 0.72, 0.05);
    pivot.rotation.set(0, 0, 0);
    pivot.position.y = baseY;
    particles.rotation.set(0.1, 0.4, 0);
    renderer.render(scene, camera);
  }

  function start() {
    if (started || reduced.matches || userPaused) return;
    started = true;
    clock.start();
    frame();
  }

  function stop() {
    started = false;
    cancelAnimationFrame(raf);
  }

  function sync() {
    if (reduced.matches || userPaused) {
      stop();
      drawStill();
    } else if (inView && !document.hidden) {
      start();
    }
  }

  function onMove(event) {
    pointer.x = (event.clientX / window.innerWidth - 0.5) * 2;
    pointer.y = (event.clientY / window.innerHeight - 0.5) * 2;
  }

  try {
    buildScene();
  } catch (err) {
    canvas.style.display = 'none';
    return;
  }

  resize();

  window.addEventListener('resize', resize, { passive: true });
  window.addEventListener('orientationchange', resize, { passive: true });

  window.addEventListener('zxiee:themechange', function (event) {
    applyTheme(event && event.detail && event.detail.theme ? event.detail.theme : currentTheme());
  });

  window.addEventListener('zxiee:motiontoggle', function (event) {
    userPaused = Boolean(event && event.detail && event.detail.paused);
    sync();
  });

  if (finePointer && !reduced.matches) {
    window.addEventListener('pointermove', onMove, { passive: true });
  }

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      inView = entries[0].isIntersecting;
      sync();
    }, { threshold: 0.02 }).observe(canvas.closest('.viewport-section') || canvas);
  }

  document.addEventListener('visibilitychange', sync);

  if (reduced.addEventListener) {
    reduced.addEventListener('change', sync);
  } else if (reduced.addListener) {
    reduced.addListener(sync);
  }

  sync();
})();
