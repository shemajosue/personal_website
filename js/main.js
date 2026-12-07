(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const toastEl = document.querySelector('.toast');
  let toastTimer;
  const toast = (msg) => {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
  };

  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------- reveal on scroll ---------- */
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el, i) => { el.style.transitionDelay = `${(i % 3) * 80}ms`; io.observe(el); });
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* ---------- scroll progress + mobile dock ---------- */
  const bar = document.querySelector('.flow-progress span');
  const dock = document.querySelector('.dock');
  const hero = document.querySelector('.hero');
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = `${max > 0 ? (scrollY / max) * 100 : 0}%`;
    dock.classList.toggle('show', scrollY > hero.offsetHeight * 0.55);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- copy email ---------- */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const t = document.createElement('textarea');
        t.value = value; document.body.appendChild(t); t.select();
        document.execCommand('copy'); t.remove();
      }
      btn.textContent = 'Copied ✓';
      toast('Email copied to clipboard');
      setTimeout(() => { btn.textContent = 'Copy'; }, 2000);
    });
  });

  /* ---------- share ---------- */
  const shareBtn = document.getElementById('share-btn');
  shareBtn?.addEventListener('click', async () => {
    const data = { title: 'SHEMA Josue — Water Engineer', text: 'Connect with SHEMA Josue', url: location.href.split('#')[0] };
    if (navigator.share) {
      try { await navigator.share(data); } catch { /* cancelled */ }
    } else {
      await navigator.clipboard.writeText(data.url);
      toast('Link copied to clipboard');
    }
  });

  /* ---------- documents: mark files not uploaded yet ---------- */
  if (location.protocol.startsWith('http')) {
    const cache = new Map();
    const exists = (url) => {
      if (!cache.has(url)) {
        cache.set(url, fetch(url, { method: 'HEAD', cache: 'no-store' }).then((r) => r.ok).catch(() => true));
      }
      return cache.get(url);
    };
    document.querySelectorAll('[data-doc]').forEach(async (el) => {
      const href = el.getAttribute('href');
      if (await exists(href)) return;
      el.classList.add('is-pending');
      el.removeAttribute('target');
      el.href = `mailto:shemajosue250@gmail.com?subject=${encodeURIComponent('Document request: ' + (el.querySelector('h3')?.textContent || 'project report'))}`;
      const go = el.querySelector('.doc__go');
      if (go) go.textContent = 'Available on request — email me →';
      else if (el.classList.contains('btn')) el.lastChild.textContent = ' Request the project report';
    });
  }

  /* ---------- rising bubbles in the hero ---------- */
  const canvas = document.querySelector('.bubbles');
  if (!canvas || reduceMotion) return;
  const ctx = canvas.getContext('2d');
  let w, h, dpr, bubbles = [], running = true;
  const resize = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    w = canvas.clientWidth; h = canvas.clientHeight;
    canvas.width = w * dpr; canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.round(Math.min(60, (w * h) / 18000));
    bubbles = Array.from({ length: count }, () => spawn(true));
  };
  const spawn = (anywhere) => ({
    x: Math.random() * w,
    y: anywhere ? Math.random() * h : h + 10,
    r: 1 + Math.random() * 3.5,
    s: 0.25 + Math.random() * 0.7,
    a: Math.random() * Math.PI * 2,
    o: 0.15 + Math.random() * 0.45,
  });
  const tick = () => {
    if (!running) return;
    ctx.clearRect(0, 0, w, h);
    for (const b of bubbles) {
      b.y -= b.s; b.a += 0.02; b.x += Math.sin(b.a) * 0.3;
      if (b.y < -10) Object.assign(b, spawn(false));
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(150, 240, 248, ${b.o})`;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = `rgba(94, 231, 240, ${b.o * 0.25})`;
      ctx.fill();
    }
    requestAnimationFrame(tick);
  };
  resize();
  addEventListener('resize', resize);
  // pause when hero is off-screen (saves battery on phones)
  new IntersectionObserver(([e]) => {
    const was = running; running = e.isIntersecting;
    if (running && !was) tick();
  }).observe(hero);
  tick();
})();
