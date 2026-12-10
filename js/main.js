(() => {
  const yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();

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

/* ------------------------------------------------------------------
   Email links: a link starting with "mailto:" only works when the
   device has an email app set up to open it (on many computers it
   does nothing). So every email link opens a small panel instead:
   Gmail, the device's email app, or copy the address.
------------------------------------------------------------------- */
(() => {
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const isAndroid = /Android/.test(ua);

  const parse = (href) => {
    const u = new URL(href);
    return {
      to: decodeURIComponent(u.pathname),
      subject: u.searchParams.get('subject') || '',
      body: (u.searchParams.get('body') || '').replace(/\r\n/g, '\n'),
    };
  };
  const enc = encodeURIComponent;
  const gmailLink = ({ to, subject, body }) => {
    if (isIOS) return `googlegmail:///co?to=${enc(to)}&subject=${enc(subject)}&body=${enc(body)}`; // Gmail app
    if (isAndroid) return null; // Android sends "mailto:" to Gmail; the email-app option covers it
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${enc(to)}&su=${enc(subject)}&body=${enc(body)}`;
  };

  const sheet = document.createElement('div');
  sheet.className = 'mail-sheet';
  sheet.hidden = true;
  sheet.innerHTML = `
    <div class="mail-sheet__backdrop" data-close></div>
    <div class="mail-sheet__panel" role="dialog" aria-modal="true" aria-labelledby="mail-sheet-title">
      <button class="mail-sheet__x" type="button" data-close aria-label="Close">×</button>
      <p class="mail-sheet__label" id="mail-sheet-title">Send an email</p>
      <p class="mail-sheet__subject"></p>
      <nav class="mail-sheet__opts">
        <a data-opt="gmail" target="_blank" rel="noopener">Open in Gmail</a>
        <a data-opt="app">Open in my email app</a>
        <button type="button" data-opt="copy">Copy email address</button>
      </nav>
      <p class="mail-sheet__addr"></p>
    </div>`;
  document.body.appendChild(sheet);

  const gmail = sheet.querySelector('[data-opt="gmail"]');
  const app = sheet.querySelector('[data-opt="app"]');
  const copy = sheet.querySelector('[data-opt="copy"]');
  let lastFocus;

  const close = () => { sheet.hidden = true; document.body.classList.remove('sheet-open'); lastFocus?.focus(); };
  const open = (href) => {
    const m = parse(href);
    const g = gmailLink(m);
    gmail.hidden = !g;
    if (g) gmail.href = g;
    app.href = href;
    app.textContent = isAndroid ? 'Open in Gmail / email app' : 'Open in my email app';
    sheet.querySelector('.mail-sheet__subject').textContent = m.subject || m.to;
    sheet.querySelector('.mail-sheet__addr').textContent = m.to;
    copy.textContent = 'Copy email address';
    copy.dataset.value = m.to;
    lastFocus = document.activeElement;
    sheet.hidden = false;
    document.body.classList.add('sheet-open');
    (g ? gmail : app).focus();
  };

  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="mailto:"]');
    if (!a || sheet.contains(a)) return;
    e.preventDefault();
    open(a.href);
  });
  sheet.addEventListener('click', async (e) => {
    if (e.target.closest('[data-close]')) return close();
    if (e.target.closest('[data-opt="gmail"], [data-opt="app"]')) return setTimeout(close, 300);
    if (e.target === copy) {
      try { await navigator.clipboard.writeText(copy.dataset.value); } catch {
        const t = document.createElement('textarea');
        t.value = copy.dataset.value; document.body.appendChild(t); t.select();
        document.execCommand('copy'); t.remove();
      }
      copy.textContent = 'Copied ✓';
    }
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !sheet.hidden) close(); });
})();
