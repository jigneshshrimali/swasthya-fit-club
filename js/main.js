/* File-protocol safe runtime: this is a standard deferred script, not an ES module. */
(function () {
  'use strict';
  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header = document.querySelector('.site-header');
  var menu = document.querySelector('.menu-button');
  var links = document.querySelector('.nav-links');
  var lightbox = document.querySelector('.lightbox');
  var lightboxImage = lightbox && lightbox.querySelector('img');
  document.querySelector('#year').textContent = new Date().getFullYear();

  function closeMenu() {
    links.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.querySelector('.sr-only').textContent = 'Open navigation';
  }
  menu.addEventListener('click', function () {
    var isOpen = links.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(isOpen));
    menu.querySelector('.sr-only').textContent = isOpen ? 'Close navigation' : 'Open navigation';
  });
  links.querySelectorAll('a').forEach(function (link) { link.addEventListener('click', closeMenu); });
  window.addEventListener('resize', function () { if (window.innerWidth > 760) closeMenu(); });

  document.querySelectorAll('.gallery-item').forEach(function (item) {
    item.addEventListener('click', function () {
      lightboxImage.src = item.dataset.full;
      lightboxImage.alt = item.dataset.alt;
      lightbox.showModal();
    });
  });
  lightbox.querySelector('.lightbox-close').addEventListener('click', function () { lightbox.close(); });
  lightbox.addEventListener('click', function (event) { if (event.target === lightbox) lightbox.close(); });

  if (!window.gsap || prefersReducedMotion) return;
  var gsap = window.gsap;
  var ScrollTrigger = window.ScrollTrigger;
  if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);
  gsap.set('.reveal', { autoAlpha: 0, y: 24 });
  gsap.to('.hero-copy .reveal', { autoAlpha: 1, y: 0, duration: .8, stagger: .13, ease: 'power3.out', delay: .12 });
  document.querySelectorAll('section .reveal:not(.hero-copy .reveal)').forEach(function (element) {
    if (ScrollTrigger) gsap.to(element, { autoAlpha: 1, y: 0, duration: .65, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 88%', once: true } });
    else gsap.to(element, { autoAlpha: 1, y: 0, duration: .5 });
  });
  if (ScrollTrigger) {
    ScrollTrigger.create({ start: 20, onUpdate: function (self) { header.classList.toggle('is-stuck', self.scroll() > 20); } });
    gsap.to('.hero-visual', { yPercent: -7, ease: 'none', scrollTrigger: { trigger: '.hero', scrub: true } });
    document.querySelectorAll('[data-count]').forEach(function (counter) { ScrollTrigger.create({ trigger: counter, start: 'top 85%', once: true, onEnter: function () { var end = Number(counter.dataset.count); gsap.to({ value: 0 }, { value: end, duration: 1.8, ease: 'power2.out', onUpdate: function () { counter.textContent = Math.round(this.targets()[0].value).toLocaleString() + (end === 98 ? '%' : '+'); } }); } }); });
  }

  if (window.THREE) {
    var canvas = document.querySelector('#hero-canvas');
    var scene = new THREE.Scene(); var camera = new THREE.PerspectiveCamera(55, innerWidth / innerHeight, .1, 100); camera.position.z = 8;
    var renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true }); renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    var group = new THREE.Group(); var geometry = new THREE.IcosahedronGeometry(.12, 1); var material = new THREE.MeshBasicMaterial({ color: 0x075a4e, transparent: true, opacity: .3 });
    for (var i = 0; i < 34; i++) { var dot = new THREE.Mesh(geometry, material); dot.position.set((Math.random() - .5) * 15, (Math.random() - .5) * 10, (Math.random() - .5) * 3); dot.scale.setScalar(.4 + Math.random()); group.add(dot); }
    scene.add(group); function resize() { renderer.setSize(innerWidth, innerHeight); camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix(); } resize(); window.addEventListener('resize', resize); window.addEventListener('pointermove', function (event) { gsap.to(group.rotation, { y: (event.clientX / innerWidth - .5) * .35, x: (event.clientY / innerHeight - .5) * .18, duration: 1 }); }); (function render() { group.rotation.z += .0008; renderer.render(scene, camera); requestAnimationFrame(render); }());
  }

  var type = document.querySelector('#type-effect'); var phrases = ['Find your balance.', 'Feel your best.', 'Build lasting habits.']; var phrase = 0;
  function rotatePhrase() { phrase = (phrase + 1) % phrases.length; gsap.to(type, { opacity: 0, y: -6, duration: .2, onComplete: function () { type.textContent = phrases[phrase]; gsap.to(type, { opacity: 1, y: 0, duration: .25 }); } }); }
  window.setInterval(rotatePhrase, 3600);
}());
