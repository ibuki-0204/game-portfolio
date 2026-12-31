
(() => {
  'use strict';
  const root = document.documentElement;
  const header = document.querySelector('.site-header');
  if (!header || root.classList.contains('motion-ready')) return;
  root.classList.add('motion-ready');

  const wide = matchMedia('(min-width: 1001px)');
  const techNav = document.querySelector('.tech-nav');
  const mainNav = document.querySelector('.main-nav');

  function getEntries(nav) {
    if (!nav) return [];
    return [...nav.querySelectorAll('a[href^="#"]')].flatMap(link => {
      const target = document.getElementById(link.getAttribute('href').slice(1));
      return target && !link.hidden && !target.hidden ? [{ link, target }] : [];
    });
  }
  const homeEntries = document.body.classList.contains('page-home') ? getEntries(mainNav) : [];
  const techEntries = getEntries(techNav);
  let activeHome;
  let activeTech;
  let frame = 0;
  let headerHeight = 0;
  let techHeight = 0;

  function measure() {
    headerHeight = Math.ceil(header.getBoundingClientRect().height);
    techHeight = 0; // Sidebar navigation does not overlap document content.
    root.style.setProperty('--motion-header-height', `${headerHeight}px`);
    root.style.setProperty('--motion-tech-height', `${techHeight}px`);
  }

  function choose(entries, line, defaultFirst, atBottom) {
    if (!entries.length) return null;
    if (atBottom) return entries[entries.length - 1];
    let result = defaultFirst ? entries[0] : null;
    for (const entry of entries) {
      if (entry.target.getBoundingClientRect().top <= line) result = entry;
    }
    return result;
  }

  function setCurrent(entries, previous, next) {
    if (previous === next) return next;
    for (const { link } of entries) {
      if (next && link === next.link) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
    return next;
  }

  function update() {
    frame = 0;
    const scrollMax = Math.max(0, root.scrollHeight - root.clientHeight);
    const atBottom = scrollMax > 0 && window.scrollY >= scrollMax - 3;
    const homeLine = headerHeight + Math.min(100, Math.max(32, (innerHeight - headerHeight) * .2));
    const techLine = headerHeight + techHeight + 34;
    activeHome = setCurrent(homeEntries, activeHome, choose(homeEntries, homeLine, true, atBottom));
    activeTech = setCurrent(techEntries, activeTech, choose(techEntries, techLine, false, atBottom));
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  function onResize() { measure(); schedule(); }

  measure();
  update();
  addEventListener('scroll', schedule, { passive: true });
  addEventListener('resize', onResize, { passive: true });
  addEventListener('hashchange', schedule);
  addEventListener('pageshow', onResize);
  if (typeof ResizeObserver === 'function') {
    const observer = new ResizeObserver(onResize);
    observer.observe(header);
    if (techNav) observer.observe(techNav);
    const main = document.querySelector('main');
    if (main) observer.observe(main);
  }


  const initialId = location.hash.slice(1);
  const initialTarget = document.getElementById(initialId);
  const navType = performance.getEntriesByType('navigation')[0]?.type;
  if (initialTarget?.classList.contains('tech-section') && wide.matches &&
      navType !== 'back_forward' && navType !== 'reload') {
    requestAnimationFrame(() => {
      if (location.hash !== `#${initialId}`) return;
      const top = initialTarget.getBoundingClientRect().top;
      const limit = headerHeight + techHeight + 20;
      if (top >= 0 && top < limit) {
        initialTarget.scrollIntoView({ block: 'start', behavior: 'instant' });
        schedule();
      }
    });
  }
})();
