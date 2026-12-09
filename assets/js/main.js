(() => {
  const header = document.querySelector('[data-header]');
  const toggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open');
    }));
  }

  const onScroll = () => header && header.classList.toggle('is-scrolled', window.scrollY > 12);
  onScroll(); window.addEventListener('scroll', onScroll, { passive: true });

  document.querySelectorAll('img[data-fallback]').forEach(img => {
    img.addEventListener('error', () => {
      const fallback = img.dataset.fallback;
      if (fallback && img.src !== fallback) img.src = fallback;
    }, { once: true });
  });

  document.querySelectorAll('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const original = btn.textContent;
      try { await navigator.clipboard.writeText(btn.dataset.copy); btn.textContent = 'Copied'; }
      catch { btn.textContent = btn.dataset.copy; }
      setTimeout(() => btn.textContent = original, 1600);
    });
  });

  const filterRoot = document.querySelector('[data-publication-filter]');
  if (filterRoot) {
    const cards = [...document.querySelectorAll('[data-publication-card]')];
    const buttons = [...filterRoot.querySelectorAll('[data-filter]')];
    const input = filterRoot.querySelector('[data-search]');
    let active = 'all';
    const apply = () => {
      const term = (input?.value || '').trim().toLowerCase();
      cards.forEach(card => {
        const tags = (card.dataset.tags || '').split(',');
        const text = card.textContent.toLowerCase();
        const matchFilter = active === 'all' || tags.includes(active);
        const matchText = !term || text.includes(term);
        card.hidden = !(matchFilter && matchText);
      });
    };
    buttons.forEach(btn => btn.addEventListener('click', () => {
      active = btn.dataset.filter;
      buttons.forEach(b => b.classList.toggle('is-active', b === btn));
      buttons.forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
      apply();
    }));
    input?.addEventListener('input', apply);
  }
})();

(() => {
  const carousel = document.querySelector('[data-carousel]');
  if (!carousel) return;
  const prev = document.querySelector('[data-carousel-prev]');
  const next = document.querySelector('[data-carousel-next]');
  const step = () => Math.min(620, carousel.clientWidth * 0.78);
  prev?.addEventListener('click', () => carousel.scrollBy({ left: -step(), behavior: 'smooth' }));
  next?.addEventListener('click', () => carousel.scrollBy({ left: step(), behavior: 'smooth' }));
  carousel.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') carousel.scrollBy({ left: step(), behavior: 'smooth' });
    if (e.key === 'ArrowLeft') carousel.scrollBy({ left: -step(), behavior: 'smooth' });
  });
})();
