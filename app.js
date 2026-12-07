'use strict';
const appNav = [...document.querySelectorAll('.app-nav a')];
const appSections = [...new Set(appNav.map(a => a.getAttribute('href')))].map(href => document.querySelector(href));
function syncAppNav() {
  const cutoff = Math.min(190, window.innerHeight * .32);
  let current = 0;
  appSections.forEach((view, i) => { if (view.getBoundingClientRect().top <= cutoff) current = i; });
  appNav.forEach(link => {
    if (link.getAttribute('href') === '#' + appSections[current].id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
let pendingNav = false;
window.addEventListener('scroll', () => {
  if (pendingNav) return;
  pendingNav = true;
  requestAnimationFrame(() => { pendingNav = false; syncAppNav(); });
}, {passive:true});
window.addEventListener('resize', syncAppNav, {passive:true});
syncAppNav();
