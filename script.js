// The only script on the site: show the sticky WhatsApp bar on phones
// once the hero has scrolled away, and hide it at the contact section.
(function () {
  'use strict';
  var dock = document.getElementById('dock');
  var hero = document.getElementById('top');
  var contact = document.getElementById('contact');
  if (!dock || !hero || !contact || !('IntersectionObserver' in window)) return;

  var heroOut = false, contactIn = false;
  function update() { dock.classList.toggle('is-on', heroOut && !contactIn); }

  new IntersectionObserver(function (e) { heroOut = !e[0].isIntersecting; update(); }).observe(hero);
  new IntersectionObserver(function (e) { contactIn = e[0].isIntersecting; update(); }, { threshold: 0.12 }).observe(contact);
})();
