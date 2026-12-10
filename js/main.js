(() => {
  document.getElementById('yr').textContent = new Date().getFullYear();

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

  /* Document links open a request email by default (in the HTML).
     Once the file is uploaded, switch the link to open the file instead. */
  if (!location.protocol.startsWith('http')) return;
  const seen = new Map();
  const isUploaded = (url) => {
    if (!seen.has(url)) {
      seen.set(url, fetch(url, { method: 'HEAD', cache: 'no-store' })
        // a missing file can come back as an HTML page, so check the type too
        .then((r) => r.ok && !(r.headers.get('content-type') || '').includes('text/html'))
        .catch(() => false));
    }
    return seen.get(url);
  };
  document.querySelectorAll('[data-file]').forEach(async (el) => {
    if (!(await isUploaded(el.dataset.file))) return;
    el.href = el.dataset.file;
    el.target = '_blank';
    el.rel = 'noopener';
    if (el.dataset.fileLabel) el.textContent = el.dataset.fileLabel;
    const s = el.querySelector('.i-s');
    if (s) s.textContent = 'PDF ↗';
  });
})();
