/* BrandVault sell 3D — inject readable stills into section.sell
   No kickers, no empty depth slabs. Entrance keeps 3D on each node.
*/
(function () {
  const BASE = (function () {
    const src = document.querySelector('script[src*="sell-3d"]')?.src || '';
    const i = src.lastIndexOf('assets/sell-3d.js');
    return i >= 0 ? src.slice(0, i) : '/design-portfolio/brandvault/';
  })();
  const IMG = BASE + 'brand/sell/';

  const SCENES = [
    { side: 'right', extra: '', num: '01', title: 'Logo check', body: 'Check your name and logo for similar trademarks before you file.', chip: 'Live scan', img: 'check-01.webp' },
    { side: 'left', extra: ' mid', num: '02', title: 'Creative logo<br>design', body: 'Ask the Agent to develop a creative logo direction.', chip: 'Agent draft', img: 'logo-01.webp' },
    { side: 'right', extra: ' long', num: '03', title: 'Asset infringement<br>monitoring', body: 'Watch journals and marketplaces for infringement of your assets.', chip: '24/7 watch', img: 'watch-01.webp' },
    { side: 'left', extra: ' mid', num: '04', title: 'Contact our<br>lawyer team', body: 'Talk to a trademark lawyer and prepare a referral.', chip: 'Lawyer desk', img: 'law-01.webp' },
  ];

  function theme() {
    return document.documentElement.getAttribute('data-theme') === 'day' ? 'day' : 'night';
  }

  function buildBoard() {
    const scenes = SCENES.map(function (s) {
      return (
        '<article class="bv-scene ' + s.side + s.extra + '" data-bv3d-num="' + s.num + '">' +
          '<div class="bv-stage">' +
            '<div class="bv-ghost">' + s.num + '</div>' +
            '<div class="bv-photo-ring"></div>' +
            '<div class="bv-photo"><img src="' + IMG + s.img + '" alt="" loading="eager" /></div>' +
            '<div class="bv-copy"><h2>' + s.title + '</h2><div class="bv-body">' + s.body + '</div></div>' +
            '<div class="bv-chip">' + s.chip + '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');
    return (
      '<div class="bv-stills-board ' + theme() + '" id="bv-stills-board">' +
        '<div class="bv-wash"></div>' +
        '<div class="bv-scenes">' + scenes + '</div>' +
        '<div class="bv-try-wrap"><button type="button" class="bv-try">TRY for free</button></div>' +
      '</div>'
    );
  }

  function syncTheme() {
    const board = document.getElementById('bv-stills-board');
    if (!board) return;
    board.classList.toggle('day', theme() === 'day');
    board.classList.toggle('night', theme() === 'night');
  }

  let io = null;
  function setupEntrance() {
    const scenes = document.querySelectorAll('.bv-scene');
    if (!scenes.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      scenes.forEach(function (s) { s.classList.add('is-in'); s.dataset.bvEntered = '1'; });
      return;
    }
    if (io) io.disconnect();
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        const el = en.target;
        if (el.dataset.bvEntered === '1') return;
        el.dataset.bvEntered = '1';
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { threshold: 0.85 });
    scenes.forEach(function (s) {
      if (s.dataset.bvEntered === '1') { s.classList.add('is-in'); return; }
      io.observe(s);
    });
  }

  function mount() {
    const section = document.querySelector('section.sell');
    if (!section) return false;
    if (section.dataset.bvStills === '1') {
      syncTheme();
      setupEntrance();
      return true;
    }
    Array.prototype.forEach.call(section.children, function (el) {
      if (el.id === 'bv-stills-board' || (el.classList && el.classList.contains('bv-stills-board'))) return;
      el.style.display = 'none';
      el.setAttribute('aria-hidden', 'true');
    });
    section.insertAdjacentHTML('beforeend', buildBoard());
    section.dataset.bvStills = '1';
    section.classList.add('bv-stills-host');
    syncTheme();
    setupEntrance();
    return true;
  }

  function boot() {
    if (!mount()) return;
    syncTheme();
    setupEntrance();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(boot, 400);
  setTimeout(boot, 1200);
  setTimeout(boot, 2500);

  const mo = new MutationObserver(function () { boot(); syncTheme(); });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });
  mo.observe(document.body, { childList: true, subtree: true });
})();
