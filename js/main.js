(() => {
  const year = new Date().getFullYear();
  document.getElementById('year').textContent = year;
  document.getElementById('yr').textContent = year;

  /* Kigali local time in the portrait caption */
  const clock = document.getElementById('clock');
  const tick = () => {
    clock.textContent = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Kigali',
    }).format(new Date());
  };
  tick();
  setInterval(tick, 20000);

  /* copy email */
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(btn.dataset.copy); } catch {
        const t = document.createElement('textarea');
        t.value = btn.dataset.copy; document.body.appendChild(t); t.select();
        document.execCommand('copy'); t.remove();
      }
      btn.textContent = 'copied';
      setTimeout(() => { btn.textContent = 'copy'; }, 1800);
    });
  });

  /* documents not uploaded yet become "on request" email links */
  if (!location.protocol.startsWith('http')) return;
  const seen = new Map();
  const exists = (url) => {
    if (!seen.has(url)) {
      seen.set(url, fetch(url, { method: 'HEAD', cache: 'no-store' }).then((r) => r.ok).catch(() => true));
    }
    return seen.get(url);
  };
  document.querySelectorAll('[data-doc]').forEach(async (el) => {
    if (await exists(el.getAttribute('href'))) return;
    const name = el.querySelector('.i-t')?.textContent || 'Project report — Nyakarera Mugali GWSS';
    el.classList.add('is-pending');
    el.removeAttribute('target');
    el.href = `mailto:shemajosue250@gmail.com?subject=${encodeURIComponent('Request: ' + name)}`;
    if (el.dataset.pending) el.textContent = el.dataset.pending;
    const s = el.querySelector('.i-s');
    if (s) s.textContent = 'On request ✉';
  });
})();
