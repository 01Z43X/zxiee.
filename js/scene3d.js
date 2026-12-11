/* zxiee. — hero 3D viewport
   One ambient WebGL scene. Pauses off-screen, renders a single frame
   when the visitor prefers reduced motion. No textures, no remote assets. */
import * as THREE from './vendor/three.module.min.js';

(function () {
  'use strict';

  var canvas = document.getElementById('scene3d');
  if (!canvas) return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  var finePointer = window.matchMedia('(pointer: fine)').matches;

  var renderer, scene, camera, pivot, spin, particles;
  var clock = new THREE.Clock();
  var raf = 0;
  var inView = true;
  var started = false;

  var pointer = { x: 0, y: 0 };
  var eased = { x: 0, y: 0 };
  var width = 0;
  var height = 0;
  var baseY = 0;

  function buildScene() {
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

    var bodyGeo = new THREE.IcosahedronGeometry(2.02, 1);
    var bodyMat = new THREE.MeshStandardMaterial({
      color: 0x10150f,
      roughness: 0.48,
      metalness: 0.32,
      flatShading: true
    });
    spin.add(new THREE.Mesh(bodyGeo, bodyMat));

    var wire = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(2.08, 1)),
      new THREE.LineBasicMaterial({ color: 0x63e6be, transparent: true, opacity: 0.22 })
    );
    spin.add(wire);

    var ring = new THREE.Mesh(
      new THREE.TorusGeometry(3.05, 0.006, 6, 180),
      new THREE.MeshBasicMaterial({ color: 0x63e6be, transparent: true, opacity: 0.16 })
    );
    ring.rotation.x = Math.PI * 0.42;
    ring.rotation.y = Math.PI * 0.08;
    pivot.add(ring);

    var ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.5, 0.004, 6, 180),
      new THREE.MeshBasicMaterial({ color: 0xf2efe6, transparent: true, opacity: 0.07 })
    );
    ring2.rotation.x = Math.PI * 0.62;
    ring2.rotation.z = Math.PI * 0.24;
    pivot.add(ring2);

    var count = 900;
    var positions = new Float32Array(count * 3);
    for (var i = 0; i < count; i++) {
      var radius = 3.4 + Math.random() * 5.4;
      var theta = Math.random() * Math.PI * 2;
      var phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.72;
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) * 0.6;
    }
    var particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particles = new THREE.Points(
      particleGeo,
      new THREE.PointsMaterial({
        color: 0xa7ada5,
        size: 0.035,
        transparent: true,
        opacity: 0.62,
        sizeAttenuation: true,
        depthWrite: false
      })
    );
    scene.add(particles);

    scene.add(new THREE.AmbientLight(0x9fb4a8, 0.55));

    var key = new THREE.DirectionalLight(0x63e6be, 1.25);
    key.position.set(-3.4, 4.2, 5.6);
    scene.add(key);

    var rim = new THREE.PointLight(0xffb27a, 22, 16, 2);
    rim.position.set(4.4, -3.2, 2.2);
    scene.add(rim);

    var fill = new THREE.DirectionalLight(0xf2efe6, 0.22);
    fill.position.set(3, -1, -4);
    scene.add(fill);
  }

  function resize() {
    if (!renderer) return;
    var w = canvas.clientWidth || canvas.parentElement.clientWidth || 0;
    var h = canvas.clientHeight || canvas.parentElement.clientHeight || 0;
    if (!w || !h) return;

    width = w;
    height = h;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();

    if (camera.aspect < 1) {
      pivot.position.x = 0;
      pivot.scale.setScalar(0.74);
      baseY = -0.62;
    } else {
      pivot.position.x = Math.min(1.9, camera.aspect * 0.62);
      pivot.scale.setScalar(1);
      baseY = 0;
    }
    pivot.position.y = baseY;

    if (reduced.matches) drawStill();
  }

  function scrollFactor() {
    return Math.min(1, Math.max(0, window.scrollY / (height || 1)));
  }

  function frame() {
    raf = requestAnimationFrame(frame);
    if (!inView || document.hidden) return;

    eased.x += (pointer.x - eased.x) * 0.045;
    eased.y += (pointer.y - eased.y) * 0.045;

    var t = clock.getElapsedTime();
    var scroll = scrollFactor();

    spin.rotation.y = t * 0.14;
    spin.rotation.x = Math.sin(t * 0.22) * 0.07;
    spin.rotation.z = t * 0.03;

    pivot.rotation.x = eased.y * 0.24;
    pivot.rotation.y = eased.x * 0.38;
    pivot.position.y = baseY - scroll * 0.7;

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
    if (started || reduced.matches) return;
    started = true;
    clock.start();
    frame();
  }

  function stop() {
    started = false;
    cancelAnimationFrame(raf);
  }

  function sync() {
    if (reduced.matches) {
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
