/* Animated background + floating section pill */
(() => {
  const d = document, root = d.documentElement;
  const bg = d.createElement('div'); bg.className = 'bg'; bg.setAttribute('aria-hidden', 'true');
  bg.innerHTML = '<span class="blob b1"></span><span class="blob b2"></span><span class="blob b3"></span>';
  for (let i = 0; i < 16; i++) {
    const s = d.createElement('span'); s.className = 'sp'; s.textContent = i % 3 ? '✦' : '✧';
    s.style.cssText = `left:${Math.random() * 100}%;font-size:${8 + Math.random() * 14}px;animation-duration:${16 + Math.random() * 22}s;animation-delay:${-Math.random() * 30}s`;
    bg.appendChild(s);
  }
  d.body.prepend(bg);

  const ids = ['home', 'about', 'education', 'skills', 'experience', 'services', 'projects', 'achievements', 'contact'];
  const isAr = () => root.lang === 'ar';
  const label = id => { const a = d.querySelector(`.links a[href="#${id}"]`); return a ? a.textContent : id; };

  /* side rail: clickable dots, one per section */
  const rail = d.createElement('nav'); rail.className = 'rail';
  rail.innerHTML = ids.map(id => `<a href="#${id}"><i></i><span></span></a>`).join('');
  d.body.appendChild(rail);
  const rl = [...rail.querySelectorAll('a')];

  /* round back-to-top button with scroll progress ring */
  const C = 2 * Math.PI * 22;
  const top = d.createElement('a'); top.className = 'totop'; top.href = '#home';
  top.innerHTML = `<svg viewBox="0 0 52 52" width="52" height="52" aria-hidden="true"><circle class="trk" cx="26" cy="26" r="22"/><circle class="bar" cx="26" cy="26" r="22" stroke-dasharray="${C}" stroke-dashoffset="${C}"/></svg><svg class="ar" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;
  d.body.appendChild(top);
  const bar = top.querySelector('.bar');

  let cur = 0;
  const render = () => {
    rl.forEach((a, i) => {
      const t = label(ids[i]);
      a.setAttribute('aria-label', t); a.querySelector('span').textContent = t;
      a.classList.toggle('on', i === cur);
      i === cur ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current');
    });
    top.setAttribute('aria-label', isAr() ? 'العودة للأعلى' : 'Back to top');
  };
  const onScroll = () => {
    const max = d.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    bar.style.strokeDashoffset = C * (1 - p);
    top.classList.toggle('show', scrollY > 400);
  };
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { cur = ids.indexOf(e.target.id); render(); } }), { rootMargin: '-45% 0px -50% 0px' });
  ids.forEach(id => { const el = d.getElementById(id); if (el) io.observe(el); });
  new MutationObserver(() => setTimeout(render, 0)).observe(root, { attributes: true, attributeFilter: ['lang'] });
  render(); onScroll();
})();
